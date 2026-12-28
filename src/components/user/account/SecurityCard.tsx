import React, { useState } from "react";
import Translate, { translate } from "@docusaurus/Translate";
import { Form, Input, Button, Space, Typography, Flex, Modal } from "antd";
import { useAppFeedback } from "@site/src/contexts/AppFeedbackContext";
import { LockOutlined, MailOutlined, LogoutOutlined } from "@ant-design/icons";
import { changePassword, forgotPassword } from "@site/src/api";
import styles from "./UserAccount.module.css";

const { Text } = Typography;

interface SecurityCardProps {
  userInfo: any;
  onLogout?: () => void;
}

/** 安全设置卡片：改密弹窗 + 忘记密码 modal + 退出登录（3 行与数据管理对齐） */
const SecurityCard: React.FC<SecurityCardProps> = ({ userInfo, onLogout }) => {
  const { message, modal } = useAppFeedback();
  const [loading, setLoading] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [changePasswordForm] = Form.useForm();
  const [forgotPasswordForm] = Form.useForm();

  const closePasswordModal = () => {
    if (loading) return;
    setPasswordModalOpen(false);
    changePasswordForm.resetFields();
  };

  const onFinishChangePassword = async (values) => {
    setLoading(true);
    try {
      await changePassword(values);
      message.success(<Translate id="message.success.passwordChanged">密码已修改</Translate>);
      setPasswordModalOpen(false);
      changePasswordForm.resetFields();
    } catch (error) {
      console.error("Error changing password:", error);
      message.error(<Translate id="message.error.passwordChangeFailed">密码修改失败，请稍后重试</Translate>);
    } finally {
      setLoading(false);
    }
  };

  const onFinishForgotPassword = async (values) => {
    setLoading(true);
    try {
      await forgotPassword(values.email);
      message.success(<Translate id="message.success.forgotPassword">密码重置邮件已发送</Translate>);
      forgotPasswordForm.resetFields();
    } catch (error) {
      console.error("Error sending forgot password email:", error);
      message.error(<Translate id="message.error.forgotPassword">发送密码重置邮件失败，请稍后重试</Translate>);
    } finally {
      setLoading(false);
    }
  };

  const openForgotPasswordModal = () => {
    modal.confirm("forgot-password", {
      className: "auth-editor-modal",
      title: (
        <Space>
          <MailOutlined style={{ color: "var(--ifm-color-primary)" }} />
          <Translate id="modal.forgotPassword.title">忘记密码</Translate>
        </Space>
      ),
      icon: null,
      content: (
        <div className="reset-email-content" style={{ marginTop: 16 }}>
          <Text type="secondary">
            <Translate id="message.forgotPassword.info">我们会向你的注册邮箱发送一封包含重置链接的邮件</Translate>
          </Text>
          <Form form={forgotPasswordForm} layout="vertical" scrollToFirstError={{ focus: true }}>
            <Form.Item
              name="email"
              label={<Translate id="placeholder.email">邮箱</Translate>}
              rules={[
                { required: true, message: translate({ id: "validation.email.required", message: "请输入邮箱" }) },
                { type: "email", message: translate({ id: "validation.email.invalid", message: "请输入有效的邮箱地址" }) },
              ]}
              initialValue={userInfo?.email || ""}>
              <Input type="email" autoComplete="email" prefix={<MailOutlined style={{ color: "var(--site-color-text-tertiary)" }} />} size="large" />
            </Form.Item>
          </Form>
        </div>
      ),
      onOk: async () => {
        try {
          await forgotPasswordForm.validateFields();
          const values = forgotPasswordForm.getFieldsValue();
          await onFinishForgotPassword(values);
        } catch (error) {
          return Promise.reject(error);
        }
      },
      okText: <Translate id="action.sendResetEmail">发送重置邮件</Translate>,
      cancelText: <Translate id="action.cancel">取消</Translate>,
      centered: true,
      width: 480,
    });
  };

  const confirmLogout = () => {
    if (!onLogout) return;
    modal.confirm("logout", {
      title: <Translate id="message.logout.confirm.content">确定要退出登录吗？</Translate>,
      icon: null,
      width: 400,
      onOk: onLogout,
      okText: <Translate id="button.logout">退出登录</Translate>,
      cancelText: <Translate id="action.cancel">取消</Translate>,
      centered: true,
    });
  };

  return (
    <section className={styles.sectionBlock}>
      <h2 className={styles.sectionHeading}>
        <Translate id="title.security">安全设置</Translate>
      </h2>
      <div className={styles.sheetCard}>
        {/* Change Password (opens Modal) */}
        <div className={styles.settingGroup}>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingTitle}>
                <Translate id="placeholder.password">密码</Translate>
              </span>
              <span className={styles.settingDesc}>
                <Translate id="userPage.security.passwordDesc">定期更换密码以保护账户安全</Translate>
              </span>
            </div>
            <div className={styles.settingAction}>
              <Button onClick={() => setPasswordModalOpen(true)}>
                <Translate id="action.edit">编辑</Translate>
              </Button>
            </div>
          </div>
        </div>

        {/* Forgot Password */}
        <div className={styles.settingGroup}>
          <div className={styles.settingRow}>
            <div className={styles.settingInfo}>
              <span className={styles.settingTitle}>
                <Translate id="action.forgotPassword">忘记密码</Translate>
              </span>
              <span className={styles.settingDesc}>
                <Translate id="message.forgotPassword.info">我们会向你的注册邮箱发送一封包含重置链接的邮件</Translate>
              </span>
            </div>
            <div className={styles.settingAction}>
              <Button onClick={openForgotPasswordModal}>
                <Translate id="action.sendResetEmail">发送重置邮件</Translate>
              </Button>
            </div>
          </div>
        </div>

        {/* Current Session / Sign Out */}
        {onLogout && (
          <div className={styles.settingGroup}>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingTitle}>
                  <Translate id="userPage.security.session">当前会话</Translate>
                </span>
                <span className={styles.settingDesc}>
                  <Translate id="userPage.security.sessionDesc">退出当前设备的登录状态</Translate>
                </span>
              </div>
              <div className={styles.settingAction}>
                <Button danger icon={<LogoutOutlined />} onClick={confirmLogout}>
                  <Translate id="button.logout">退出登录</Translate>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      <Modal
        className="auth-editor-modal"
        classNames={{ body: "keyboard-scroll" }}
        open={passwordModalOpen}
        onCancel={closePasswordModal}
        centered
        width={440}
        footer={null}
        destroyOnHidden
        closable={{ "aria-label": translate({ id: "action.close", message: "关闭" }) }}
        title={<Translate id="action.changePassword">修改密码</Translate>}>
        <Form
          scrollToFirstError={{ focus: true }}
          form={changePasswordForm}
          onFinish={onFinishChangePassword}
          layout="vertical"
          requiredMark={false}
          style={{ marginTop: 12 }}>
          {userInfo?.provider === "local" && (
            <Form.Item
              name="currentPassword"
              label={<Translate id="placeholder.currentPassword">当前密码</Translate>}
              rules={[{ required: true, message: translate({ id: "validation.currentPassword.required", message: "请输入当前密码" }) }]}>
              <Input.Password
                prefix={<LockOutlined style={{ color: "var(--site-color-text-tertiary)" }} />}
                autoComplete="current-password"
                size="large"
              />
            </Form.Item>
          )}
          <Form.Item
            name="newPassword"
            label={<Translate id="placeholder.newPassword">新密码</Translate>}
            rules={[
              { required: true, message: translate({ id: "input.newPassword", message: "请输入新密码" }) },
              { min: 6, message: translate({ id: "validation.password.length", message: "密码长度至少为 6 个字符" }) },
            ]}>
            <Input.Password
              prefix={<LockOutlined style={{ color: "var(--site-color-text-tertiary)" }} />}
              autoComplete="new-password"
              size="large"
            />
          </Form.Item>
          <Form.Item
            name="confirmPassword"
            label={<Translate id="placeholder.confirmPassword">确认新密码</Translate>}
            dependencies={["newPassword"]}
            rules={[
              { required: true, message: translate({ id: "validation.confirmPassword.required", message: "请确认新密码" }) },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("newPassword") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error(translate({ id: "validation.password.match", message: "两次输入的密码不一致" })));
                },
              }),
            ]}>
            <Input.Password
              prefix={<LockOutlined style={{ color: "var(--site-color-text-tertiary)" }} />}
              autoComplete="new-password"
              size="large"
            />
          </Form.Item>
          <Form.Item className="keyboard-submit" style={{ marginBottom: 0 }}>
            <Flex gap={8} justify="end">
              <Button onClick={closePasswordModal} disabled={loading}>
                <Translate id="action.cancel">取消</Translate>
              </Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                <Translate id="action.save">保存</Translate>
              </Button>
            </Flex>
          </Form.Item>
        </Form>
      </Modal>
    </section>
  );
};

export default SecurityCard;
