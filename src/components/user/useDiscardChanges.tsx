import { useEffect } from "react";
import { useHistory } from "@docusaurus/router";
import Translate, { translate } from "@docusaurus/Translate";
import { useAppFeedback } from "@site/src/contexts/AppFeedbackContext";

export function useDiscardChanges(onDiscard: () => void, dirty: boolean) {
  const history = useHistory();
  useEffect(() => {
    if (!dirty) return;
    // SPA 导航由路由拦截，跨文档返回和刷新只能由浏览器显示原生确认。
    const unblock = history.block(translate({ id: "draft.confirm", message: "放弃未保存的更改？" }));
    const guard = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = true;
    };
    window.addEventListener("beforeunload", guard);
    return () => {
      unblock();
      window.removeEventListener("beforeunload", guard);
    };
  }, [dirty, history]);

  const { modal } = useAppFeedback();
  return () => {
    if (!dirty) return onDiscard();
    modal.confirm("discard-changes", {
      title: <Translate id="draft.confirm">放弃未保存的更改？</Translate>,
      icon: null,
      centered: true,
      autoFocusButton: "cancel",
      cancelText: <Translate id="draft.continue">继续编辑</Translate>,
      okText: <Translate id="draft.discard">放弃更改</Translate>,
      okButtonProps: { danger: true },
      onOk: onDiscard,
    });
  };
}
