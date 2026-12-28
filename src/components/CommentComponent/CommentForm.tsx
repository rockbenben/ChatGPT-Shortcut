import React, { Suspense, useEffect, useId, useMemo } from "react";
import { flushSync } from "react-dom";
import { translate } from "@docusaurus/Translate";
import { Form, Modal, Spin } from "antd";
import debounce from "lodash/debounce";
import CommentEditor from "./CommentEditor";
import { lazyOptional } from "@site/src/utils/lazyRetry";

// GiphySelector 拉入 @giphy/react-components + styled-components(~3MB lib)；
// 仅用户点 GIF 按钮才渲染，懒加载省 common chunk ~400-700KB gzipped
const GiphySelector = lazyOptional(() => import("./GiphySelector").then((m) => ({ default: m.GiphySelector })));
// EmojiPicker 拉入 @emoji-mart/data + @emoji-mart/react。
// 注意 @emoji-mart/data 在 node_modules 里是 27MB，但那是全部表情集（14/15 两代 ×
// apple/google/facebook/twitter/native）；package.json main 只指向 sets/15/native.json，
// 实际进 bundle 的是单独一个 chunk：533KB raw / 108KB gzip。
// 仅用户点 😀 才渲染，懒加载省 common chunk ~80-120KB gzipped
const EmojiPickerLazy = lazyOptional(() => import("./EmojiPickerLazy"));

export type PanelType = "emoji" | "gif";

interface CommentFormProps {
  /** localStorage 草稿键。主评论 draft_comment_<pageId>，回复 draft_reply_<pageId>_<commentId>（沿用旧键，老草稿可恢复） */
  draftKey: string;
  requiredMessage: string;
  submitting: boolean;
  isLoggedIn: boolean;
  isDarkMode: boolean;
  onLogin: () => void;
  /** 返回 true 表示已成功发表 → 清空输入与草稿；false / 抛错则原样保留 */
  onSubmit: (text: string) => Promise<boolean>;
  /** 回复框专用：点取消时清草稿并收起 */
  onCancel?: () => void;
  /** emoji/GIF 面板跨表单全局互斥，由父组件持有唯一 open 状态 */
  activePanel: PanelType | null;
  onTogglePanel: (panel: PanelType) => void;
}

function saveDraft(key: string, value: string) {
  try {
    if (value) localStorage.setItem(key, value);
    else localStorage.removeItem(key);
  } catch {
    // 存储空间不足时不要打断输入或发送流程。
  }
}

/** 主评论框与回复框的统一实现：草稿持久化、emoji/GIF 插入、校验规则都在这一处 */
const CommentForm: React.FC<CommentFormProps> = ({ draftKey, requiredMessage, submitting, isLoggedIn, isDarkMode, onLogin, onSubmit, onCancel, activePanel, onTogglePanel }) => {
  const [form] = Form.useForm();
  const formName = useId();
  const [sheet, setSheet] = React.useState(false);
  const editor = React.useRef<React.ComponentRef<typeof CommentEditor>>(null);
  const togglePicker = (panel: PanelType) => {
    // 打开时决定展示方式，旋转屏幕或键盘收起时不重新挂载搜索框。
    setSheet(window.matchMedia("(max-width: 767px), (pointer: coarse)").matches);
    onTogglePanel(panel);
  };

  const debouncedDraftSave = useMemo(
    () => debounce((value: string) => saveDraft(draftKey, value), 500),
    [draftKey],
  );

  useEffect(() => {
    // 刷新和切后台时，浏览器不一定会先卸载 React 树。
    const flush = () => debouncedDraftSave.flush();
    const onVisibility = () => {
      if (document.visibilityState === "hidden") flush();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", flush);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [debouncedDraftSave]);

  useEffect(() => {
    let saved = "";
    try {
      saved = localStorage.getItem(draftKey) ?? "";
    } catch {
      // 禁用本地存储时仍可编辑、发送。
    }
    form.setFieldsValue({ content: saved });
  }, [draftKey, form]);

  const handleValuesChange = (changedValues: any) => {
    if (changedValues.content !== undefined) {
      debouncedDraftSave(changedValues.content);
    }
  };

  // 取消在途的草稿保存再删除，避免 removeItem 后草稿被 debounce 重新写回
  const clearDraft = () => {
    debouncedDraftSave.cancel();
    saveDraft(draftKey, "");
  };

  const handleFinish = async (values: any) => {
    if (submitting) return;
    debouncedDraftSave.flush();
    const ok = await onSubmit(values.content);
    if (ok) {
      clearDraft();
      form.resetFields();
    }
  };

  const handleCancel = onCancel
    ? () => {
        clearDraft();
        form.resetFields();
        onCancel();
      }
    : undefined;

  const insertContent = (value: string) => {
    if (submitting) return;
    const field = editor.current?.resizableTextArea?.textArea;
    const text = form.getFieldValue("content") ?? "";
    const start = field?.selectionStart ?? text.length;
    const end = field?.selectionEnd ?? start;
    const content = text.slice(0, start) + value + text.slice(end);
    // 在当前点击中提交受控值并卸载选择器，避免下一次渲染把光标推到末尾。
    flushSync(() => {
      form.setFieldsValue({ content });
      if (sheet && activePanel) onTogglePanel(activePanel);
    });
    if (sheet) field?.focus({ preventScroll: true });
    field?.setSelectionRange(start + value.length, start + value.length);
    // setFieldsValue 不会触发 onValuesChange。
    debouncedDraftSave(content);
  };

  const picker = activePanel && (
    <Suspense fallback={<Spin size="small" />}>
      {activePanel === "emoji" ? (
        <EmojiPickerLazy isDarkMode={isDarkMode} onEmojiSelect={(emoji) => insertContent(emoji.native)} />
      ) : (
        <GiphySelector onGifSelect={(gif) => insertContent(`![Gif](${gif.images.fixed_height.url})`)} />
      )}
    </Suspense>
  );

  return (
    <>
      <Form name={formName} form={form} onFinish={handleFinish} onValuesChange={handleValuesChange} scrollToFirstError={{ focus: true }}>
        <Form.Item
          name="content"
          rules={[
            { required: true, message: requiredMessage },
            {
              max: 2000,
              message: translate({
                id: "validation.comment.maxLength",
                message: "评论不能超过 2000 个字符",
              }),
            },
          ]}>
          <CommentEditor
            ref={editor}
            onSubmit={form.submit}
            submitting={submitting}
            isLoggedIn={isLoggedIn}
            onLogin={onLogin}
            onEmojiToggle={() => togglePicker("emoji")}
            onGifToggle={() => togglePicker("gif")}
            onCancel={handleCancel}
            placeholder={translate({
              id: "placeholder.comment",
              message: "写下评论… 支持 Markdown",
            })}
          />
        </Form.Item>
      </Form>
      {/* 放在表单外，避免 GIF 搜索的回车触发评论提交。 */}
      {sheet && activePanel ? (
        <Modal
          open
          rootClassName="share-sheet comment-picker-sheet"
          classNames={{ body: "keyboard-scroll" }}
          width="min(420px, 100vw)"
          footer={null}
          title={activePanel === "emoji"
            ? translate({ id: "comments.emoji.label", message: "插入表情" })
            : translate({ id: "comments.gif.label", message: "插入 GIF" })}
          closable={{ "aria-label": translate({ id: "action.close", message: "关闭" }) }}
          onCancel={() => onTogglePanel(activePanel)}>
          {picker}
        </Modal>
      ) : picker}
    </>
  );
};

export default CommentForm;
