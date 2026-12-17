import type { CommunityPrompt } from "@site/src/utils/snapshotPrime";
import type { PromptCardProps } from "@site/src/components/PromptCard/types";

export type FavoriteData = Extract<PromptCardProps, { type: "favorite" }>["data"];
export type SpaceItem = { id: string; sourceId: number; customTags: readonly string[] } & (
  | { type: "prompt"; source: "userprompt"; data: CommunityPrompt }
  | { type: "favorite"; source: "card" | "community"; data: FavoriteData }
);

export type { CustomTag } from "@site/src/utils/myspaceUtils";

export type FilterType = "all" | "prompt" | "favorite";

export interface MySpaceStats {
  totalItems: number;
  totalPrompts: number;
  totalFavorites: number;
}
