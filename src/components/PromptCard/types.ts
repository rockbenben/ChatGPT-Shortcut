import type { ComponentProps } from "react";
import type { useSortable } from "@dnd-kit/sortable";
import type { PromptDetailModal } from "../PromptDetailModal";
import type { CommunityCard } from "./CommunityCard";
import type { DataCard } from "./DataCard";
import type { FavoriteCard } from "./FavoriteCard";
import type { UserCard } from "./UserCard";

export type PromptDetail = ComponentProps<typeof PromptDetailModal>["data"];
export type OpenPrompt = (data: PromptDetail) => void;

/**
 * 拖拽排序的注入口。useSortable 只在 user/myspace/SortableCard 里调用，卡片本身不 import
 * @dnd-kit：卡片被首页、社区列表这些不拖拽的页面共用，静态 import 会让它们每页多背 ~20 KB gz。
 */
export type SortableCardProps = Pick<ReturnType<typeof useSortable>, "setNodeRef" | "attributes" | "listeners"> & {
  style: React.CSSProperties;
};

export type PromptCardProps =
  | ({ type: "user" } & ComponentProps<typeof UserCard>)
  | ({ type: "favorite" } & ComponentProps<typeof FavoriteCard>)
  | ({ type: "data" } & ComponentProps<typeof DataCard>)
  | ({ type: "community" } & ComponentProps<typeof CommunityCard>);
