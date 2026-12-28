import { useEffect, useState } from "react";
import { useHistory, useLocation } from "@docusaurus/router";

export interface PromptDraft {
  detailUrl: string;
  values: Record<string, string>;
}

const initialFocus = { key: null as string | null, nonce: 0 };

export function usePromptDraft(detailUrl: string, prompt: string) {
  const history = useHistory();
  const location = useLocation<{ promptDraft?: PromptDraft }>();
  const draft = location.state?.promptDraft;
  const initialValues = draft?.detailUrl === detailUrl ? draft.values : {};
  const [placeholderValues, setPlaceholderValues] = useState<Record<string, string>>(initialValues);
  const [focusState, setFocusState] = useState(initialFocus);
  const [source, setSource] = useState({ detailUrl, prompt });

  // 社区详情切换 ID 时会复用组件，避免先渲染上条提示词的填写内容。
  if (source.detailUrl !== detailUrl || source.prompt !== prompt) {
    setSource({ detailUrl, prompt });
    setPlaceholderValues(initialValues);
    setFocusState(initialFocus);
  }

  // 社区数据加载完成后再消费一次，刷新或前进时不恢复已清空的值。
  useEffect(() => {
    if (draft?.detailUrl !== detailUrl || history.location.key !== location.key) return;
    const { promptDraft, ...state } = location.state;
    history.replace({ ...location, state });
  }, [detailUrl, draft, history, location]);

  return { placeholderValues, setPlaceholderValues, focusState, setFocusState };
}
