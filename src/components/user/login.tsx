import React, { useState, useEffect, useCallback } from "react";
import { Button, Form, Input, Checkbox, Typography, Flex, Divider, Segmented } from "antd";
import { useAppFeedback } from "@site/src/contexts/AppFeedbackContext";
import { GoogleOutlined } from "@ant-design/icons";
import Translate, { translate } from "@docusaurus/Translate";
import ExecutionEnvironment from "@docusaurus/ExecutionEnvironment";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { login, register, forgotPassword, sendPasswordlessLink, getGoogleAuthUrl, googleLogin, persistAuthToken } from "@site/src/api";
import { setCache, PASSWORDLESS_LOCALE_KEY } from "@site/src/utils/cache";
import type { LoginView } from "./LoginModal";

const { Text } = Typography;

// Validation rules
const rules = {
  username: [
    {
      required: true,
      message: translate({
        id: "validation.username.required",
        message: "请输入用户名或注册邮箱",
      }),
    },
  ],
  password: [
    {
      required: true,
      message: translate({ id: "validation.password.required", message: "请输入密码" }),
    },
    {
      min: 6,
      message: translate({
        id: "validation.password.length",
        message: "密码长度至少为 6 个字符",
      }),
    },
  ],
  email: [
    {
      required: true,
      message: translate({
        id: "validation.email.required",
        message: "请输入邮箱",
      }),
    },
    {
      type: "email" as const,
      message: translate({
        id: "validation.email.invalid",
        message: "请输入有效的邮箱地址",
      }),
    },
  ],
  confirm: [
    {
      required: true,
      message: translate({
        id: "validation.confirmPassword.required",
        message: "请确认新密码",
      }),
    },
    ({ getFieldValue }) => ({
      validator(_, value) {
        if (!value || getFieldValue("password") === value) {
          return Promise.resolve();
        }
        return Promise.reject(
          new Error(
            translate({
              id: "validation.password.match",
              message: "两次输入的密码不一致",
            })
          )
        );
      },
    }),
  ],
};

const LoginPage = ({ viewState, setViewState }: { viewState: LoginView; setViewState: (view: LoginView) => void }) => {
  const [loginType, setLoginType] = useState<"password" | "code">("password");
  const { message: messageApi } = useAppFeedback();
  const { i18n } = useDocusaurusContext();
  const [identifier, setIdentifier] = useState("");
  const [loading, setLoading] = useState(false);

  // Form hook
  // Use a single form instance to avoid creating unmounted/unconnected form instances,
  // which triggers: "Instance created by useForm is not connected to any Form element".
  const [form] = Form.useForm();

  const switchView = (view: LoginView) => {
    if (viewState === "login") setIdentifier(form.getFieldValue("username") || "");
    setViewState(view);
  };

  const previousView = React.useRef(viewState);
  useEffect(() => {
    if (previousView.current === viewState) return;
    previousView.current = viewState;
    if (viewState === "login") form.setFieldValue("username", identifier);
    if (viewState === "forgot-password" && identifier.includes("@")) form.setFieldValue("email", identifier);
    form.focusField(viewState === "forgot-password" ? "email" : "username");
  }, [viewState, identifier, form]);

  const handleSuccess = useCallback((username, jwt) => {
    if (ExecutionEnvironment.canUseDOM) {
      // 走 persistAuthToken 而非直接 setItem：同步更新 client.ts 的模块级 authToken
      persistAuthToken(jwt);

      // Send message to extension
      window.postMessage({ action: "login", username, jwt }, "*");

      setTimeout(() => {
        window.location.reload();
      }, 500);
    }
  }, []);

  // Handle Google Authentication
  useEffect(() => {
    const messageHandler = async (event: MessageEvent) => {
      if (event?.source === window) {
        return;
      }

      const data = event?.data;
      if (!data) {
        return;
      }

      const isGooglePayload = data.provider === "google" || data.jwt || data.access_token || data.id_token || data.code;
      if (!isGooglePayload) {
        return;
      }

      setLoading(true);

      try {
        const authRespond = await googleLogin(data);
        if (!authRespond?.token || !authRespond?.user?.username) {
          throw new Error("Invalid Google authentication response.");
        }
        handleSuccess(authRespond.user.username, authRespond.token);
      } catch (error) {
        console.error("Google login handler failed:", error);
        const errorMessage = error instanceof Error ? error.message : "Unknown error";
        messageApi.error(translate({ id: "login.google.failed", message: "Google 登录失败" }) + ": " + errorMessage);
      } finally {
        setLoading(false);
      }
    };

    window.addEventListener("message", messageHandler, false);

    return () => {
      window.removeEventListener("message", messageHandler);
    };
  }, [messageApi, handleSuccess]);

  const handleGoogleLogin = async () => {
    setLoading(true);
    let popup: Window | null = null;

    try {
      popup = window.open("", "gauth-login", "popup,location=yes,height=570,width=520,scrollbars=yes,status=yes,resizable=yes");

      if (!popup || popup.closed || typeof popup.closed === "undefined") {
        throw new Error("Pop-up window blocked. Please allow pop-ups and try again.");
      }

      // Avoid deprecated Document.write(). Build a minimal loading page via DOM instead.
      const doc = popup.document;
      doc.title = "Google Login";

      const metaViewport = doc.createElement("meta");
      metaViewport.name = "viewport";
      metaViewport.content = "width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no";

      const styleEl = doc.createElement("style");
      styleEl.textContent =
        "html,body{margin:0;padding:0;height:100%;}" +
        "body{display:flex;align-items:center;justify-content:center;font-family:Arial,sans-serif;color:#444;background:#f7f7f7;}" +
        ".wrapper{box-sizing:border-box;text-align:center;padding:24px 16px;width:100%;max-width:320px;margin:0 auto;}" +
        ".spinner{margin:0 auto 16px;border:4px solid #e0e0e0;border-top:4px solid #4285f4;border-radius:50%;width:40px;height:40px;animation:spin 1s linear infinite;}" +
        "@keyframes spin{0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}}";

      // Ensure head/body exist in the blank popup document.
      if (!doc.head) {
        doc.documentElement.appendChild(doc.createElement("head"));
      }
      if (!doc.body) {
        doc.documentElement.appendChild(doc.createElement("body"));
      }

      doc.head.innerHTML = "";
      doc.body.innerHTML = "";
      doc.head.appendChild(metaViewport);
      doc.head.appendChild(styleEl);

      const wrapper = doc.createElement("div");
      wrapper.className = "wrapper";

      const spinner = doc.createElement("div");
      spinner.className = "spinner";

      const text = doc.createElement("p");
      text.textContent = translate({ id: "login.google.redirecting", message: "正在跳转到 Google 登录…" });

      wrapper.appendChild(spinner);
      wrapper.appendChild(text);
      doc.body.appendChild(wrapper);

      const url = await getGoogleAuthUrl();
      if (!url) {
        throw new Error("Failed to generate Google authentication URL.");
      }

      popup.location.href = url;
      popup.focus();
    } catch (error) {
      if (popup && !popup.closed) {
        popup.close();
      }

      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      messageApi.open({
        type: "error",
        // 原始错误走 {error} 占位符而非字符串拼接：拼在句尾会渲染成"…请稍后重试: Network Error"
        content: translate({ id: "login.google.error", message: "Google 登录出错，请稍后重试（{error}）" }, { error: errorMessage }),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleErrors = (err) => {
    try {
      if (err.message === "Request timed out. Please try again.") {
        messageApi.error(translate({ id: "message.requestTimeout", message: "请求超时，请重试" }));
      } else if (err.response?.status === 400) {
        messageApi.error(err.response.data.error.message);
      } else if (err.response?.status === 429) {
        messageApi.error(translate({ id: "message.tooManyRequests", message: "操作太频繁，请稍后再试" }));
      } else {
        messageApi.error(<Translate id="message.error">发生错误，请稍后再试</Translate>);
      }
    } catch (err) {
      messageApi.error(<Translate id="message.error">发生错误，请稍后再试</Translate>);
    }
  };

  const handleAuth = useCallback(
    async (values, authFunction, successMessage) => {
      setLoading(true);
      try {
        const response = await authFunction(values);
        handleSuccess(response.data.user.username, response.data.jwt);
        messageApi.success(successMessage);
      } catch (err) {
        handleErrors(err);
      } finally {
        setLoading(false);
      }
    },
    [messageApi, handleSuccess]
  );

  const onFinishLogin = async (values) => {
    handleAuth(values, login, <Translate id="message.success.login">已登录</Translate>);
  };

  const onFinishRegister = async (values) => {
    handleAuth(values, register, <Translate id="message.success.register">已注册</Translate>);
  };

  const handleForgotPassword = async (values) => {
    setLoading(true);
    try {
      await forgotPassword(values.email);
      messageApi.success(<Translate id="message.success.forgotPassword">密码重置邮件已发送</Translate>);
    } catch (error) {
      console.error(
        translate({
          id: "message.error.forgotPassword",
          message: "发送密码重置邮件失败，请稍后重试",
        }),
        error
      );
      messageApi.error(<Translate id="message.error.forgotPassword">发送密码重置邮件失败，请稍后重试</Translate>);
    } finally {
      setLoading(false);
    }
  };

  // Passwordless login implementation
  const handleSendPasswordlessLink = async (values) => {
    setLoading(true);
    const target = values.username;

    // Check if input is in email format
    const isValidEmail = (email) => {
      return /\S+@\S+\.\S+/.test(email);
    };

    // 存储当前语言前缀：Strapi Confirmation URL 固定为 /user/auth（默认语言），
    // 回调页用此前缀还原用户原始语言首页。
    // 走带 TTL 的 lscache（30 分钟）而非裸 localStorage：裸写入只在免密回调那一条分支里
    // 删除，用户放弃/发送失败/走 Google 登录都不会清理，残值会无限期留着，
    // 几周后点开一封旧邮件仍会被导到当时那个语言的首页。
    // 独立 try：Safari 无痕/配额满时写入会抛，若与发信共用 try 会让邮件根本没发出去
    // 却提示"发送失败"。写入失败只是丢掉语言还原（回落默认语言），不该阻断登录。
    try {
      const localePrefix = i18n.currentLocale === i18n.defaultLocale ? "" : `/${i18n.currentLocale}`;
      setCache(PASSWORDLESS_LOCALE_KEY, localePrefix, 30);
    } catch {}

    try {
      // Dynamically determine parameters to pass to backend
      const payload = isValidEmail(target) ? { email: target } : { username: target };
      await sendPasswordlessLink(payload);
      messageApi.success(<Translate id="message.success.passwordlessLink">登录链接已发送到你的邮箱</Translate>);
    } catch (error) {
      console.error("Error sending passwordless login link:", error);
      messageApi.error(<Translate id="message.error.passwordlessLink">发送失败，请检查邮箱或用户名</Translate>);
    } finally {
      setLoading(false);
    }
  };

  const renderLoginForm = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Segmented
        block
        className="site-choice"
        size="large"
        options={[
          { label: <Translate id="login.method.password">密码</Translate>, value: "password" },
          { label: <Translate id="login.method.code">邮件链接</Translate>, value: "code" },
        ]}
        value={loginType}
        onChange={(value) => setLoginType(value as "password" | "code")}
      />

      <Form scrollToFirstError={{ focus: true }} form={form} preserve={false} requiredMark={false} onFinish={loginType === "password" ? onFinishLogin : handleSendPasswordlessLink} layout="vertical" size="large">
        <Form.Item name="username" label={<Translate id="placeholder.usernameOrEmail">用户名/邮箱</Translate>} rules={rules.username} style={{ marginBottom: 14 }}>
          <Input autoComplete="username" />
        </Form.Item>
        {loginType === "password" ? (
          <>
            <Form.Item name="password" label={<Translate id="placeholder.password">密码</Translate>} rules={rules.password} style={{ marginBottom: 6 }}>
              <Input.Password autoComplete="current-password" />
            </Form.Item>
            <Flex justify="flex-end" style={{ marginBottom: 12 }}>
              <Button type="link" onClick={() => switchView("forgot-password")} style={{ padding: 0, height: "auto", fontSize: 14 }}>
                <Translate id="action.forgotPassword">忘记密码</Translate>
              </Button>
            </Flex>
          </>
        ) : (
          <Text type="secondary" style={{ display: "block", marginBottom: 16 }}>
            <Translate id="login.passwordless.info">登录链接将发送至你的邮箱，点击即可登录</Translate>
          </Text>
        )}
        <Button className="keyboard-submit" type="primary" htmlType="submit" loading={loading} block size="large">
          {loginType === "password" ? <Translate id="action.login">登录</Translate> : <Translate id="action.sendLink">获取登录链接</Translate>}
        </Button>
      </Form>

      <div className="login-alternatives">
        <Divider plain style={{ margin: "0 0 16px", color: "var(--site-color-text-tertiary)", fontSize: 12, fontFamily: "inherit", letterSpacing: "0.04em", borderColor: "var(--site-color-hairline)" }}>
          <Translate id="login.or">或</Translate>
        </Divider>

        <Button block size="large" onClick={handleGoogleLogin} icon={<GoogleOutlined />} style={{ marginBottom: 16 }}>
          <Translate id="login.google.button">通过 Google 登录</Translate>
        </Button>

        <Flex justify="center" align="center" wrap gap="0 8px">
          <Text type="secondary">
            <Translate id="login.register.prompt">还没有账号？</Translate>
          </Text>
          <Button type="link" onClick={() => switchView("register")} style={{ padding: 0, fontWeight: 500 }}>
            <Translate id="action.registerNow">立即注册</Translate>
          </Button>
        </Flex>
      </div>
    </div>
  );

  const renderRegisterForm = () => (
    <Form scrollToFirstError={{ focus: true }} form={form} preserve={false} requiredMark={false} noValidate onFinish={onFinishRegister} layout="vertical" size="large">
      <Form.Item name="username" label={<Translate id="placeholder.username">用户名</Translate>} rules={rules.username} style={{ marginBottom: 16 }}>
        <Input autoComplete="username" />
      </Form.Item>
      <Form.Item name="email" label={<Translate id="placeholder.email">邮箱</Translate>} rules={rules.email} style={{ marginBottom: 16 }}>
        <Input type="email" autoComplete="email" />
      </Form.Item>
      <Form.Item name="password" label={<Translate id="placeholder.password">密码</Translate>} rules={rules.password} hasFeedback style={{ marginBottom: 16 }}>
        <Input.Password autoComplete="new-password" />
      </Form.Item>
      <Form.Item
        name="agreement"
        valuePropName="checked"
        rules={[
          {
            validator: (_, value) => (value ? Promise.resolve() : Promise.reject(new Error(translate({ id: "validation.agreement.required", message: "使用前须同意服务条款和隐私政策" })))),
          },
        ]}
        style={{ marginBottom: 24 }}>
        <Checkbox>
          <Translate
            id="label.agreement"
            values={{
              terms: (
                <a href="/docs/terms-of-service" target="_blank" rel="noopener noreferrer">
                  <Translate id="link.terms">服务条款</Translate>
                </a>
              ),
              privacy: (
                <a href="/docs/privacy-policy" target="_blank" rel="noopener noreferrer">
                  <Translate id="link.privacy">隐私政策</Translate>
                </a>
              ),
            }}>
            {"我同意{terms}和{privacy}"}
          </Translate>
        </Checkbox>
      </Form.Item>
      <Button className="keyboard-submit" type="primary" htmlType="submit" loading={loading} block size="large" style={{ marginBottom: 16 }}>
        <Translate id="action.register">注册</Translate>
      </Button>
      <Flex justify="center" align="center" wrap gap="0 8px">
        <Text type="secondary">
          <Translate id="login.login.prompt">已有账号？</Translate>
        </Text>
        <Button type="link" onClick={() => switchView("login")} style={{ padding: 0, fontWeight: 500 }}>
          <Translate id="action.loginInstead">直接登录</Translate>
        </Button>
      </Flex>
    </Form>
  );

  const renderForgotPasswordForm = () => (
    <Form scrollToFirstError={{ focus: true }} form={form} preserve={false} requiredMark={false} noValidate onFinish={handleForgotPassword} layout="vertical" size="large">
      <Text type="secondary">
        <Translate id="login.subtitle.forgotPassword">重置链接将发送至你的邮箱</Translate>
      </Text>
      <Form.Item name="email" label={<Translate id="placeholder.email">邮箱</Translate>} rules={rules.email} style={{ margin: "12px 0 24px" }}>
        <Input type="email" autoComplete="email" />
      </Form.Item>
      <Button className="keyboard-submit" type="primary" htmlType="submit" loading={loading} block size="large" style={{ marginBottom: 16 }}>
        <Translate id="action.sendResetEmail">发送重置邮件</Translate>
      </Button>

      <Flex justify="center">
        <Button type="link" onClick={() => switchView("login")} style={{ padding: 0 }}>
          <Translate id="action.backToLogin">返回登录</Translate>
        </Button>
      </Flex>
    </Form>
  );

  return (
    <div style={{ maxWidth: 360, margin: "0 auto", padding: "0 4px 4px" }}>
      <div key={viewState}>
        {viewState === "login" && renderLoginForm()}
        {viewState === "register" && renderRegisterForm()}
        {viewState === "forgot-password" && renderForgotPasswordForm()}
      </div>
    </div>
  );
};

export default LoginPage;
