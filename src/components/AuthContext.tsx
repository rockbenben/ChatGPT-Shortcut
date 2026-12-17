import React, { createContext, useState, useEffect, useMemo, useCallback, useRef, startTransition } from "react";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { watchSpaceResume } from "@site/src/utils/spaceActivity";
import { readValidToken } from "@site/src/api/token";
import { clearMySpaceCache, clearUserSessionCaches } from "@site/src/api/sessionCache";
import { AUTH_EXPIRED_EVENT } from "@site/src/api/config";
import { enrichMySpaceData, type MySpaceData, type MySpaceItem, type MySpaceStatePatch, type UserAuth } from "@site/src/utils/myspaceUtils";
import { getCache, setCache, setCacheWithETag, CACHE_PREFIX, CACHE_TTL } from "@site/src/utils/cache";

function cachedAuth(): UserAuth {
  const snapshot = getCache("user_auth");
  return snapshot?.data ? { data: enrichMySpaceData(snapshot.data) } : null;
}

type FavoritePreview = (items: MySpaceItem[]) => MySpaceItem[];

export const AuthContext = createContext<{
  userAuth: UserAuth;
  refreshUserAuth: (forceRefresh?: boolean) => Promise<void>;
  /** 登出/失效时降登录态的唯一入口：清会话缓存 + 置 null。
   *  在飞的 GET /myspace 由写回前的 token 比对作废（见 fetchOnce）：
   *  各登出路径（UserStatus 手动 / 401 拦截器 / 本地过期）都先清 token，
   *  响应回来时与发起时刻的 token 必然失配。 */
  clearAuth: () => void;
  /** 读当前 userAuth 的权威即时值。
   *  消费方**不要**自己 `const ref = useRef(userAuth); ref.current = userAuth`——那是渲染期快照，
   *  `await refreshUserAuth()` 之后 React 尚未 commit，读到的仍是旧数据，
   *  拿它算出的 items 再写回去会把刚拉到的内容整个覆盖掉。 */
  getUserAuth: () => UserAuth;
  /** 统一更新 myspace 相关 state（userAuth + lscache-user_auth + lscache-myspace），
   *  各 mutation 路径（useFavorite reconcile、drag、tag 改动）共用此入口避免漏写一处。 */
  syncMySpaceState: (patch: MySpaceStatePatch, commitValidated?: () => void) => void;
  getConfirmedItems: () => MySpaceItem[] | undefined;
  previewFavorites: (project?: FavoritePreview) => void;
  confirmFavorites: (patch: Pick<MySpaceData, "items" | "favoriteId">, project?: FavoritePreview) => void;
  authLoading: boolean;
}>({
  userAuth: null,
  refreshUserAuth: async () => {},
  clearAuth: () => {},
  getUserAuth: () => null,
  syncMySpaceState: () => {},
  getConfirmedItems: () => undefined,
  previewFavorites: () => {},
  confirmFavorites: () => {},
  authLoading: false,
});

function withTimeout<T>(promise: Promise<T>, ms: number, label = "operation", controller?: AbortController): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      controller?.abort();
      reject(new Error(`[AuthProvider] ${label} timed out after ${ms}ms`));
    }, ms);
  });
  // race 结束后弃用的 timeout 仍挂着未触发的句柄（每次 SWR 刷新攒一个，最长 12s）。
  // 只是占位的 timer entry、不耗 CPU，但 settle 后 clearTimeout 让句柄即时回收，
  // 也让 devtools 的定时器列表只反映真实在等效的超时。
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const isBrowser = useIsBrowser();
  const [userAuth, setUserAuth] = useState<UserAuth>(() => {
    if (!readValidToken()) return null;
    return cachedAuth() ?? { pending: true, data: null };
  });
  // 有缓存或 pending 占位时不显示骨架；仅在未知状态（既无 token 又无缓存）或强制刷新时才可能开启
  const [authLoading, setAuthLoading] = useState(false);

  // 共享 in-flight fetch promise：避免 ensureAuthReady / mount effect 并发触发时
  // 多次 /myspace round-trip 互踩（last-write-wins 可能覆盖掉刚 reconcile 的 state）。
  // 仅对非 forceRefresh 复用；用户主动刷新（forceRefresh=true）始终单独跑，保留 UI loading 反馈。
  const inFlightFetchRef = useRef<Promise<void> | null>(null);

  // mutation 代际计数：每次 syncMySpaceState（客户端 mutation 的唯一本地同步入口）递增。
  // 后台 GET /myspace 在飞期间若 gen 变化，说明本地已发生更新，GET 不应覆盖（见 fetchOnce 竞态保护）。
  const mutationGenRef = useRef(0);
  const fetchGenRef = useRef(0);

  // 登录态的**权威**当前值。注意这里刻意没有 `userAuthRef.current = userAuth` 那样的
  // 渲染期镜像——镜像会在 React 19 并发渲染下被一次仍带旧 state 的渲染退回去，
  // 之前正是靠一层层守卫去堵这个洞，堵一次漏一个。现在反过来：ref 是唯一真相，
  // state 只是它的投影，所有写入必须经 applyAuth，任何地方都不得直接 setUserAuth。
  const userAuthRef = useRef(userAuth);
  // 只向缓存和其他标签页发布已确认的状态。外部快照到达时重新应用本页待提交操作。
  const confirmed = useRef(userAuth);
  const preview = useRef<FavoritePreview | undefined>(undefined);
  const getConfirmedItems = useCallback(() => confirmed.current?.data?.items, []);

  /** 登录态的唯一写入口：ref 与 state 一起改，两者永不脱节。 */
  const applyAuth = useCallback((next: UserAuth) => {
    confirmed.current = next;
    if (!next?.data) preview.current = undefined;
    if (preview.current && next?.data) {
      next = { data: enrichMySpaceData({ ...next.data, items: preview.current(next.data.items) }) };
    }
    userAuthRef.current = next;
    startTransition(() => setUserAuth(next));
  }, []);

  /**
   * 写 user_auth 快照：同时落 ref / state / lscache，三者永不脱节。
   */
  const writeAuthCache = useCallback(
    (auth: { data: MySpaceData }) => {
      setCache("user_auth", auth, CACHE_TTL.MYSPACE);
      applyAuth(auth);
    },
    [applyAuth],
  );

  const resetLocalAuth = useCallback(() => {
    fetchGenRef.current += 1;
    inFlightFetchRef.current = null;
    setAuthLoading(false);
    applyAuth(null);
  }, [applyAuth]);

  const clearAuth = useCallback(() => {
    clearUserSessionCaches();
    resetLocalAuth();
  }, [resetLocalAuth]);

  const fetchUser = useCallback(async (forceRefresh = false, stillIdle?: () => boolean, onUnchanged?: () => void): Promise<void> => {
    // 非 forceRefresh：如已有 fetch 在飞，共享 promise
    if (!forceRefresh && inFlightFetchRef.current) {
      return inFlightFetchRef.current;
    }

    const fetchGen = ++fetchGenRef.current;
    const work = (async () => {
      // 快速检查：无 token 或本地已判定过期，直接登出态并返回
      const token = readValidToken();
      if (!token) {
        // 无 token 是确定性的登出（readValidToken 已清掉过期 token），
        // 必须连缓存快照一起清：否则 下次挂载又从 lscache-user_auth
        // 恢复出登录态 UI，用户看着像登录着、每次交互都发注定 401 的请求，
        // 直到手动登出为止（TTL 30 天）。降 pending 占位不足以覆盖这种情况。
        clearAuth();
        return;
      }

      if (forceRefresh) {
        startTransition(() => setAuthLoading(true));
      }

      const genAtStart = mutationGenRef.current;
      const isCurrent = () => (!stillIdle || stillIdle()) && fetchGen === fetchGenRef.current && genAtStart === mutationGenRef.current;
      const fetchOnce = async () => {
        // chunk 也可能加载失败，和请求一起走重试及缓存回退。
        const { getMySpace } = await withTimeout(import("@site/src/api/myspace"), 12_000, "import myspace");
        if (!isCurrent()) return;
        const requestToken = readValidToken();
        if (requestToken !== token) {
          if (!requestToken) clearAuth();
          return;
        }
        if (forceRefresh) clearMySpaceCache();

        const controller = new AbortController();
        const result = await withTimeout(getMySpace(controller.signal), 12_000, "getMySpace", controller);

        if (!isCurrent()) return;
        const tokenNow = readValidToken();
        if (tokenNow !== token) {
          if (!tokenNow) clearAuth();
          return;
        }
        if (!result.data) return;

        result.commit();
        if (stillIdle && result.unchanged) {
          if (result.validated) onUnchanged?.();
          return;
        }
        const enrichedData = enrichMySpaceData(result.data);

        // 先更新 UI，再后台预取 —— 预取仅为填充二级缓存，不应阻塞登录态呈现
        // 缓存 userAuth 用于下次快速显示；state 与缓存用同一个对象，保持两边一致
        writeAuthCache({ data: enrichedData });

        // 后台预取提示词详情（fire-and-forget），消除 MySpace 首次挂载的请求瀑布
        // userprompts/commus 不依赖语言，cards 使用本地 JSON（已经很快）
        const { userprompts: promptIds, favorites: { commLoves: commuIds } } = enrichedData;
        if (promptIds.length > 0 || commuIds.length > 0) {
          withTimeout(
            import("@site/src/api/prompts").then(({ getPrompts }) => {
              if (readValidToken() !== token) return;
              return Promise.all([promptIds.length > 0 ? getPrompts("userprompts", promptIds) : null, commuIds.length > 0 ? getPrompts("commus", commuIds) : null]);
            }),
            8_000,
            "prefetch",
          ).catch(() => {
            // 预取超时或失败不阻塞，MySpace 挂载时会重新获取
          });
        }
      };

      try {
        await fetchOnce();
      } catch (error) {
        if (!isCurrent()) return;
        // One bounded retry for transient failures on the initial/background refresh.
        // Don't retry force refresh to keep user-triggered actions responsive.
        if (!forceRefresh && !stillIdle) {
          try {
            await delay(800);
            if (!isCurrent()) return;
            // 重试前复查 token：首次失败若是 401，拦截器已清掉 token，
            // 此时重试只会无 Authorization 头再打一发注定 401 的请求，白白压后端。
            if (!readValidToken()) {
              clearAuth();
              return;
            }
            await fetchOnce();
            return;
          } catch (retryError) {
            console.warn("Failed to fetch user data (after retry):", retryError);
          }
        } else if (stillIdle) {
          return;
        } else {
          console.error("Failed to fetch user data:", error);
        }

        // Keep any existing cached userAuth to avoid UX regression.
        // If there was no cached auth to begin with, fall back to logged-out UI by clearing userAuth.
        // 但 token 已被移除（401 吊销/密钥轮换，拦截器已清 token）时必须登出——否则当前会话保留
        // 旧缓存，呈"僵尸登录"。token 仍有效的瞬时失败（5xx/离线）下 readValidToken 非空，保留缓存不变。
        // token 已没了（401 吊销 / 本地过期）才是确定性登出，此时必须连缓存一起清。
        // 反之只是网络抖动 / 5xx：保留缓存与登录态，绝不能因为一次瞬时失败就把
        // 用户的 MySpace 缓存销毁——那会逼出一次完整的重新拉取。
        if (!isCurrent()) return;
        const currentToken = readValidToken();
        if (!currentToken) {
          clearAuth();
        } else if (currentToken === token && !getCache("user_auth")) {
          // 此刻确实没有可回退的快照，才降到登出态。
          // 注意要查**当前**缓存而非挂载时的一次性快照——否则"登录时没有缓存"的会话
          // 会在之后任何一次瞬时失败中被强制登出，尽管 token 和快照都还在。
          applyAuth(null);
        }
      } finally {
        if (fetchGen === fetchGenRef.current) startTransition(() => setAuthLoading(false));
      }
    })();

    inFlightFetchRef.current = work;
    work.finally(() => {
      if (inFlightFetchRef.current === work) inFlightFetchRef.current = null;
    });

    return work;
  }, [applyAuth, clearAuth, writeAuthCache]);

  useEffect(() => {
    fetchUser();
  }, []);

  const signedIn = !!userAuth?.data;
  useEffect(() => {
    if (signedIn) return watchSpaceResume((stillIdle, onUnchanged) => fetchUser(false, stillIdle, onUnchanged));
  }, [signedIn, fetchUser]);

  // 跨标签页同步：另一标签页登出或写入新 user_auth 快照时，当前标签实时跟进
  useEffect(() => {
    if (typeof window === "undefined") return;

    const onStorage = (e: StorageEvent) => {
      if (e.storageArea && e.storageArea !== localStorage) return;
      // 换号时新标签可能已提交新账号的缓存。旧标签只撤销本地会话，不能清共享缓存。
      if (e.key === "auth_token" || e.key === null) {
        if (readValidToken()) resetLocalAuth();
        else clearAuth();
        return;
      }
      // 只采纳，不回写或触发 GET，避免跨标签循环。
      if (e.key === "lscache-user_auth") {
        // 本地已无有效 token（401 吊销 / 过期）：不仅不能采纳对方快照（会把刚清掉的
        // 登录态装回来），本标签自己也该就地登出——否则它继续显示登录 UI，
        // 每次交互都发注定 401 的请求。
        if (!readValidToken()) {
          clearAuth();
          return;
        }
        const fresh = cachedAuth();
        if (fresh) {
          // 递增 gen：采纳外来快照同样让本地 state 领先于「在飞的后台 GET」发起时的世界，
          // 不递增的话那个 GET 回来会用更旧的服务端数据盖掉刚采纳的内容，并写回共享缓存。
          mutationGenRef.current += 1;
          applyAuth(fresh);
        }
      }
    };

    // 服务端吊销 token（401）：api 层清完缓存后派发此事件，这里把 React 登录态一并降下来
    const onAuthExpired = () => clearAuth();

    window.addEventListener("storage", onStorage);
    window.addEventListener(AUTH_EXPIRED_EVENT, onAuthExpired);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(AUTH_EXPIRED_EVENT, onAuthExpired);
    };
  }, [clearAuth, resetLocalAuth, applyAuth]);

  const syncMySpaceState = useCallback((patch: MySpaceStatePatch, commitValidated?: () => void) => {
    const current = confirmed.current?.data;
    if (!current) return;
    mutationGenRef.current += 1;
    const data = enrichMySpaceData({ ...current, ...patch });
    const { id, favoriteId, items, customTags } = data;
    // 先提交原始数据，最后发布触发跨标签通知的派生快照。
    if (commitValidated) commitValidated();
    else setCacheWithETag(CACHE_PREFIX.MYSPACE, { id, favoriteId, items, customTags }, CACHE_TTL.MYSPACE, null);
    writeAuthCache({ data });
  }, [writeAuthCache]);

  const previewFavorites = useCallback((project?: FavoritePreview) => {
    mutationGenRef.current++;
    preview.current = project;
    applyAuth(confirmed.current);
  }, [applyAuth]);

  const confirmFavorites = useCallback((patch: Pick<MySpaceData, "items" | "favoriteId">, project?: FavoritePreview) => {
    preview.current = project;
    syncMySpaceState(patch);
  }, [syncMySpaceState]);

  // 权威即时读取口：消费方不要各自持有渲染期 ref（见 AuthContext 类型定义上的说明）
  const getUserAuth = useCallback(() => userAuthRef.current, []);

  const value = useMemo(
    () => ({
      // 水合首帧沿用静态页的匿名界面，水合后再显示本地会话。
      userAuth: isBrowser ? userAuth : null,
      // 不再对外暴露 setUserAuth：全部合法写入（登出/mutation/跨标签采纳）已有
      // clearAuth / syncMySpaceState / applyAuth 三条受控通道，裸 setter 只会留 footgun。
      clearAuth,
      getUserAuth,
      refreshUserAuth: fetchUser,
      syncMySpaceState, getConfirmedItems, previewFavorites, confirmFavorites,
      authLoading: isBrowser && authLoading,
    }),
    [isBrowser, userAuth, clearAuth, getUserAuth, fetchUser, syncMySpaceState, getConfirmedItems, previewFavorites, confirmFavorites, authLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
