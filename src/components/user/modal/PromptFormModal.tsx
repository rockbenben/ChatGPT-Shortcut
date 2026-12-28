import React, { useEffect } from "react";
import { Form, Input, Modal, Switch, Typography } from "antd";
import { CheckOutlined, CloseOutlined } from "@ant-design/icons";
import Translate, { translate } from "@docusaurus/Translate";
import styles from "./PromptFormModal.module.css";
import { useDiscardChanges } from "../useDiscardChanges";
import PromptEditorFormItem from "./PromptEditorFormItem";

type PromptFormMode = "add" | "edit";

interface PromptFormModalProps {
  open: boolean;
  mode: PromptFormMode;
  loading: boolean;
  initialValues?: any;
  onSubmit: (values: any) => Promise<void>;
  onClose: () => void;
}

const PromptFormModal: React.FC<PromptFormModalProps> = ({ open, mode, loading, initialValues, onSubmit, onClose }) => {
  const [form] = Form.useForm();
  const initialShare = mode === "add" || Boolean(initialValues?.share);
  const share = Form.useWatch("share", form) ?? initialShare;
  const [dirty, setDirty] = React.useState(false);
  const visibilityHintId = React.useId();
  const shareLabel = translate({ id: "label.sharePrompt", message: "公开到社区" });

  useEffect(() => {
    setDirty(false);
    if (!open) return;

    if (mode === "edit" && initialValues) {
      form.resetFields();
      form.setFieldsValue(initialValues);
    }

    if (mode === "add") {
      form.resetFields();
      form.setFieldsValue({ share: initialShare });
    }
  }, [open, mode, initialValues, initialShare, form]);

  const requestClose = useDiscardChanges(onClose, open && dirty);
  const trackChanges = () => {
    const original = mode === "edit" ? initialValues : null;
    const changed = ["title", "description", "remark", "notes"].some(
      (key) => (form.getFieldValue(key) ?? "") !== (original?.[key] ?? ""),
    );
    setDirty(changed || Boolean(form.getFieldValue("share")) !== initialShare);
  };

  const optional = (
    <Typography.Text type="secondary" className={styles.optional}>
      (<Translate id="label.optional">选填</Translate>)
    </Typography.Text>
  );

  return (
    <Modal
      open={open}
      centered
      width={680}
      mask={{ closable: false }}
      className={styles.promptModal}
      confirmLoading={loading}
      okButtonProps={{ disabled: loading }}
      closable={{ disabled: loading }}
      keyboard={!loading}
      onOk={form.submit}
      onCancel={() => { if (!loading) requestClose(); }}
      cancelButtonProps={{ disabled: loading }}
      destroyOnHidden
      styles={{
        container: { display: "flex", flexDirection: "column", maxHeight: "calc(100dvh - 32px)" },
        header: { paddingInlineEnd: 36 },
        body: { minHeight: 0, display: "flex", flexDirection: "column", marginInline: -4 },
      }}
      title={mode === "add" ? <Translate id="action.addPrompt">创建提示词</Translate> : <Translate id="modal.editPrompt.title">编辑提示词</Translate>}
      okText={
        mode === "edit" ? <Translate id="action.updatePrompt">保存</Translate>
          : share ? <Translate id="prompt.createPublic">创建并公开</Translate>
          : <Translate id="prompt.createPrivate">私密创建</Translate>
      }
      cancelText={<Translate id="action.cancel">取消</Translate>}>
      <Form form={form} disabled={loading} aria-busy={loading} layout="vertical" requiredMark={false} preserve={false} onValuesChange={trackChanges} onFinish={(values) => { if (!loading) return onSubmit(values); }} scrollToFirstError={{ focus: true }} className={`${styles.form} keyboard-scroll`}>
        <div className={styles.fields}>
          <Form.Item
            name="title"
            label={<Translate id="label.promptTitle">名称</Translate>}
            rules={[
              {
                required: true,
                message: translate({
                  id: "validation.promptTitle.required",
                  message: "请输入名称",
                }),
              },
            ]}>
            <Input
              placeholder={translate({
                id: "placeholder.promptTitle",
                message: "周报写作助手",
              })}
            />
          </Form.Item>

          <Form.Item
            name="description"
            label={<Translate id="label.promptContent">提示词内容</Translate>}
            rules={[
              {
                required: true,
                message: translate({
                  id: "validation.promptContent.required",
                  message: "请输入提示词内容",
                }),
              },
            ]}>
            <PromptEditorFormItem />
          </Form.Item>

          <Form.Item
            name="remark"
            label={
              <>
                <Translate id="label.promptRemark">用途</Translate>
                {optional}
              </>
            }>
            <Input
              maxLength={100}
              placeholder={translate({
                id: "placeholder.promptRemark",
                message: "整理工作周报",
              })}
            />
          </Form.Item>

          <Form.Item
            name="notes"
            label={
              <>
                <Translate id="label.promptNotes">备注</Translate>
                {optional}
              </>
            }>
            <Input.TextArea
              autoSize={{ minRows: 2, maxRows: 6 }}
              maxLength={2000}
              placeholder={translate({
                id: "placeholder.promptNotes",
                message: "来源、其他语言版本或补充说明",
              })}
            />
          </Form.Item>
        </div>
        <label data-visibility className={styles.visibility}>
          <span>
            <Typography.Text>{shareLabel}</Typography.Text>
            <Typography.Text id={visibilityHintId} className={styles.hint} type="secondary" style={{ display: "block", fontSize: 13 }}>
              {share ? (
                <Translate id="prompt.publicHint">所有人可查看和收藏</Translate>
              ) : (
                <Translate id="prompt.privateHint">仅自己可见</Translate>
              )}
            </Typography.Text>
          </span>
          <Form.Item name="share" valuePropName="checked" noStyle>
            <Switch
              checkedChildren={<CheckOutlined />}
              unCheckedChildren={<CloseOutlined />}
              aria-label={shareLabel}
              aria-describedby={visibilityHintId}
              style={{ flexShrink: 0 }}
            />
          </Form.Item>
        </label>
      </Form>
    </Modal>
  );
};

export default PromptFormModal;
