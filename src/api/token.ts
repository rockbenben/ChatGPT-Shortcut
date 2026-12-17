import ExecutionEnvironment from "@docusaurus/ExecutionEnvironment";

// Token Management
// 约定：对 auth_token 的**写入**统一走 persistAuthToken，不直接调用 localStorage.setItem/removeItem。
// 独立于 client.ts（不引入 axios），让 AuthContext 与登出路径无需把 axios 打进主包。
let authToken: string | null = null;

if (ExecutionEnvironment.canUseDOM) {
  authToken = localStorage.getItem("auth_token");
}

/**
 * Get current auth token
 */
export const getAuthToken = (): string | null => {
  if (ExecutionEnvironment.canUseDOM) {
    return localStorage.getItem("auth_token");
  }
  return authToken;
};

/**
 * Persist auth token to storage
 */
export const persistAuthToken = (token: string | null): string | null => {
  authToken = token || null;
  if (!ExecutionEnvironment.canUseDOM) {
    return authToken;
  }

  if (token) {
    localStorage.setItem("auth_token", token);
  } else {
    localStorage.removeItem("auth_token");
  }

  return authToken;
};

// 本地校验 JWT exp：解析失败拒绝，无 exp 时保留；提前 60 秒处理时钟偏差
function isValidToken(token: string | null): boolean {
  if (!token) return false;
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const pad = b64.length % 4;
    const padded = pad ? b64 + "=".repeat(4 - pad) : b64;
    const payload = JSON.parse(atob(padded));
    if (typeof payload.exp !== "number") return true;
    return payload.exp * 1000 - 60_000 > Date.now();
  } catch {
    return false;
  }
}

// 本地过期 token 的清理（供初始化与 fetchUser 共用）
export function readValidToken(): string | null {
  const raw = getAuthToken();
  if (!raw) return null;
  if (isValidToken(raw)) return raw;
  // 走 persistAuthToken 而非直接 removeItem：同步清掉 client.ts 的模块级 authToken
  persistAuthToken(null);
  return null;
}
