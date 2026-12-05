import React, { useContext, useEffect, useState, useCallback, Suspense } from "react";
import clsx from "clsx";
import Translate, { translate } from "@docusaurus/Translate";
import ExecutionEnvironment from "@docusaurus/ExecutionEnvironment";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { Input, Button, Space, Flex, Tooltip, Skeleton } from "antd";
import { SiteBreadcrumb } from "@site/src/components/SiteBreadcrumb";
import { useAppFeedback } from "@site/src/contexts/AppFeedbackContext";
import {
  HomeOutlined,
  EditOutlined,
  SaveOutlined,
  MailOutlined,
  UserOutlined,
  CloseOutlined,
  LoginOutlined,
  GoogleOutlined,
  RightOutlined,
} from "@ant-design/icons";
import { EmptyState } from "@site/src/components/EmptyState";
import { ActionLink } from "@site/src/components/ActionLink";
import { AuthContext } from "@site/src/components/AuthContext";
import { getLevelInfo } from "@site/src/components/LevelSystem";
import {
  getAuthToken,
  persistAuthToken,
  getUserAllInfo,
  updateUsername,
  clearUserProfileCache,
  clearMySpaceCache,
} from "@site/src/api";
import LevelSpecCard from "@site/src/components/user/account/LevelSpecCard";
import SecurityCard from "@site/src/components/user/account/SecurityCard";
import DataManagementCard from "@site/src/components/user/account/DataManagementCard";
import { useImportExport } from "@site/src/components/user/account/useImportExport";
import { lazyWithRetry } from "@site/src/utils/lazyRetry";
import styles from "@site/src/components/user/account/UserAccount.module.css";

const LoginModal = lazyWithRetry(() => import("@site/src/components/user/LoginModal").then((m) => ({ default: m.LoginModal })));

type FetchState = "loading" | "ready" | "unauthenticated" | "error";

const UserProfile = () => {
  const { userAuth, getUserAuth, refreshUserAuth, clearAuth } = useContext(AuthContext);
  const { message } = useAppFeedback();
  const { i18n } = useDocusaurusContext();
  const currentLanguage = i18n.currentLocale;

  const [userInfo, setUserInfo] = useState<any>(null);
  const [fetchState, setFetchState] = useState<FetchState>("loading");
  const [loading, setLoading] = useState(false);
  const [editUsername, setEditUsername] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);

  const { fileInputRef, importing, handleExportPrompts, handleImportPrompts, handleImportFile } = useImportExport({
    userAuth,
    getUserAuth,
    currentLanguage,
    refreshUserAuth,
  });

  // Fetch user info from /me endpoint, distinguishing unauthenticated vs transient error
  const fetchUserInfo = useCallback(async () => {
    if (!getAuthToken()) {
      setUserInfo(null);
      setFetchState("unauthenticated");
      return;
    }

    setFetchState("loading");
    try {
      const data = await getUserAllInfo();
      if (data?.data) {
        setUserInfo(data.data);
        setNewUsername(data.data.username);
        setFetchState("ready");
      } else {
        setUserInfo(null);
        setFetchState("unauthenticated");
      }
    } catch (error) {
      console.error("Failed to fetch user info:", error);
      if (!getAuthToken()) {
        setUserInfo(null);
        setFetchState("unauthenticated");
      } else {
        setFetchState("error");
      }
    }
  }, []);

  useEffect(() => {
    fetchUserInfo();
  }, [fetchUserInfo]);

  const handleClearCache = useCallback(async () => {
    try {
      clearUserProfileCache();
      clearMySpaceCache();
      await Promise.all([fetchUserInfo(), refreshUserAuth(true)]);
      message.success(<Translate id="message.cache.cleared">缓存已清除，数据已刷新</Translate>);
    } catch (error) {
      console.error("Clear cache error:", error);
      message.error(<Translate id="message.cache.clearError">清除缓存失败，请稍后重试</Translate>);
    }
  }, [fetchUserInfo, refreshUserAuth, message]);

  const handleLogout = useCallback(() => {
    if (ExecutionEnvironment.canUseDOM) {
      persistAuthToken(null);
    }
    clearAuth();
    const localePrefix = i18n.currentLocale === i18n.defaultLocale ? "" : `/${i18n.currentLocale}`;
    window.location.href = `${localePrefix}/`;
  }, [clearAuth, i18n.currentLocale, i18n.defaultLocale]);

  const handleEditUsernameClick = () => {
    setNewUsername(userInfo?.username || "");
    setEditUsername(true);
  };

  const submitNewUsername = async () => {
    const trimmed = newUsername.trim();
    if (!trimmed) {
      message.error(translate({ id: "validation.username.empty", message: "用户名不能为空" }));
      return;
    }

    if (trimmed === userInfo?.username) {
      setEditUsername(false);
      return;
    }

    setLoading(true);
    try {
      await updateUsername(trimmed);
      clearUserProfileCache();
      await fetchUserInfo();
      message.success(translate({ id: "message.username.updated", message: "用户名已更新" }));
      setEditUsername(false);
    } catch (error) {
      console.error("Error updating username:", error);
      const detail = error?.response?.data?.error?.message;
      message.error(detail || translate({ id: "message.username.updateError", message: "用户名更新失败，请稍后重试" }));
    } finally {
      setLoading(false);
    }
  };

  if (fetchState === "loading") {
    return (
      <Layout title={translate({ id: "link.myAccount", message: "我的账户" })}>
        <main className={styles.pageMain} aria-busy="true">
          <div className={clsx("container", styles.pageContainer)}>
            <div className={styles.sheetCard}>
              <div className={styles.skeletonCardBody}>
                <Skeleton active avatar={{ size: 56, shape: "square" }} title={{ width: "36%" }} paragraph={{ rows: 2 }} />
              </div>
            </div>
            <div className={styles.cardsGrid}>
              <div className={styles.sheetCard}>
                <div className={styles.skeletonCardBody}>
                  <Skeleton active title={{ width: "36%" }} paragraph={{ rows: 3 }} />
                </div>
              </div>
              <div className={styles.sheetCard}>
                <div className={styles.skeletonCardBody}>
                  <Skeleton active title={{ width: "36%" }} paragraph={{ rows: 3 }} />
                </div>
              </div>
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  if (fetchState === "unauthenticated") {
    return (
      <Layout title={translate({ id: "link.myAccount", message: "我的账户" })}>
        <main>
          <EmptyState
            fullPage
            icon={<UserOutlined />}
            title={<Translate id="account.signInRequired">登录后查看账户</Translate>}
            description={<Translate id="userPage.signInPrompt">登录以管理你的个人资料、备份提示词和账户安全</Translate>}
            action={
              <Flex gap={12} justify="center" wrap>
                <Button type="primary" icon={<LoginOutlined />} onClick={() => setLoginOpen(true)}>
                  <Translate id="button.login">登录</Translate>
                </Button>
                <ActionLink to="/" variant="secondary">
                  <Translate id="link.home">首页</Translate>
                </ActionLink>
              </Flex>
            }
          />
          {loginOpen && (
            <Suspense fallback={null}>
              <LoginModal open={loginOpen} onCancel={() => setLoginOpen(false)} />
            </Suspense>
          )}
        </main>
      </Layout>
    );
  }

  if (fetchState === "error" || !userInfo) {
    return (
      <Layout title={translate({ id: "link.myAccount", message: "我的账户" })}>
        <main>
          <EmptyState
            fullPage
            icon={<UserOutlined />}
            title={<Translate id="message.loadFailed">加载数据失败，请稍后重试</Translate>}
            action={
              <Button type="primary" onClick={fetchUserInfo}>
                <Translate id="action.retry">重试</Translate>
              </Button>
            }
          />
        </main>
      </Layout>
    );
  }

  const promptCount = userAuth?.data?.userprompts?.length ?? 0;
  const sharedCount = userAuth?.data?.userprompts?.filter((p: any) => p.share).length ?? 0;
  const favoriteCount = userAuth?.data?.items?.filter((item: any) => item.type === "favorite").length ?? 0;
  const tagCount = userAuth?.data?.customTags?.length ?? 0;
  const canExport = !!userAuth?.data?.items?.some((item: any) => item.type === "prompt" || item.type === "favorite");

  const levelInfo = getLevelInfo(sharedCount);
  const avatarInitial = Array.from(String(userInfo.username || "").trim())[0]?.toUpperCase() || "?";

  return (
    <Layout title={translate({ id: "link.myAccount", message: "我的账户" })}>
      <main className={styles.pageMain}>
        <div className={clsx("container", styles.pageContainer)}>
          <SiteBreadcrumb
            items={[
              {
                to: "/",
                title: (
                  <>
                    <HomeOutlined />
                    <span>
                      <Translate id="link.home">首页</Translate>
                    </span>
                  </>
                ),
              },
              {
                title: <Translate id="link.myAccount">我的账户</Translate>,
              },
            ]}
          />

          {/* Account Hero Sheet */}
          <section className={styles.sheetCard}>
            <div className={styles.heroTop}>
              <div className={styles.identityBlock}>
                <div
                  aria-hidden="true"
                  className={styles.monogramAvatar}
                  style={{
                    color: levelInfo.accentColor,
                    background: `color-mix(in srgb, ${levelInfo.accentColor} 10%, transparent)`,
                    border: `1px solid color-mix(in srgb, ${levelInfo.accentColor} 28%, transparent)`,
                  }}>
                  {avatarInitial}
                </div>
                <div className={styles.identityText}>
                  {editUsername ? (
                    <Space.Compact style={{ width: "100%", maxWidth: 300 }}>
                      <Input
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        onPressEnter={submitNewUsername}
                        onKeyDown={(e) => {
                          if (e.key === "Escape") {
                            setEditUsername(false);
                          }
                        }}
                        autoFocus
                      />
                      <Button
                        type="primary"
                        icon={<SaveOutlined />}
                        onClick={submitNewUsername}
                        loading={loading}
                        aria-label={translate({ id: "action.save", message: "保存" })}
                      />
                      <Button
                        icon={<CloseOutlined />}
                        onClick={() => setEditUsername(false)}
                        aria-label={translate({ id: "action.cancel", message: "取消" })}
                      />
                    </Space.Compact>
                  ) : (
                    <div className={styles.usernameRow}>
                      <h1 className={styles.usernameHeading}>{userInfo.username}</h1>
                      <Tooltip title={translate({ id: "action.edit", message: "编辑" })}>
                        <Button
                          type="text"
                          icon={<EditOutlined />}
                          onClick={handleEditUsernameClick}
                          size="small"
                          aria-label={translate({ id: "action.edit", message: "编辑" })}
                          style={{ color: "var(--site-color-text-tertiary)", flexShrink: 0 }}
                        />
                      </Tooltip>
                    </div>
                  )}
                  <div className={styles.identityMeta}>
                    <span className={styles.emailText}>
                      <MailOutlined aria-hidden style={{ flexShrink: 0 }} />
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{userInfo.email}</span>
                    </span>
                    <span className={styles.providerPill}>
                      {userInfo.provider === "google" ? (
                        <>
                          <GoogleOutlined aria-hidden />
                          <Translate id="userPage.provider.google">Google 账号</Translate>
                        </>
                      ) : (
                        <>
                          <MailOutlined aria-hidden />
                          <Translate id="userPage.provider.local">邮箱账号</Translate>
                        </>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <LevelSpecCard sharedCount={sharedCount} />
            </div>

            <div className={styles.statsStrip}>
              <div className={styles.statsList}>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>
                    <Translate id="myCollection.stats.prompts">我的提示词</Translate>
                  </span>
                  <span className={styles.statValue}>{promptCount}</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>
                    <Translate id="userPage.stats.shared">已公开</Translate>
                  </span>
                  <span className={styles.statValue}>{sharedCount}</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>
                    <Translate id="myCollection.stats.favorites">收藏</Translate>
                  </span>
                  <span className={styles.statValue}>{favoriteCount}</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statLabel}>
                    <Translate id="myCollection.stats.tags">自定义标签</Translate>
                  </span>
                  <span className={styles.statValue}>{tagCount}</span>
                </div>
              </div>

              <Link to="/?view=collection" className={styles.collectionLink}>
                <span>
                  <Translate id="nav.myCollection">我的收藏</Translate>
                </span>
                <RightOutlined aria-hidden className={styles.rtlFlip} style={{ fontSize: 11 }} />
              </Link>
            </div>
          </section>

          {/* Data Management & Security Settings (two-column balanced grid) */}
          <div className={styles.cardsGrid}>
            <DataManagementCard
              canExport={canExport}
              promptCount={promptCount}
              favoriteCount={favoriteCount}
              importing={importing}
              onExport={handleExportPrompts}
              onImportClick={() => fileInputRef.current?.click()}
              onImportFile={handleImportFile}
              onClearCache={handleClearCache}
            />

            <SecurityCard userInfo={userInfo} onLogout={handleLogout} />
          </div>
        </div>
      </main>
      <input type="file" ref={fileInputRef} accept=".json" style={{ display: "none" }} onChange={handleImportPrompts} />
    </Layout>
  );
};

const UserPage = () => <UserProfile />;

export default UserPage;
