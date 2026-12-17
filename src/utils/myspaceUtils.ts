import type { FavoriteDeltaResponse } from "../api/favorites";

export interface CustomTag {
  id: string;
  name: string;
  color: string;
  order: number;
}

export type FavoriteSource = "card" | "community";
export type MySpaceItem = {
  id: number;
  updatedAt?: string;
  tags?: string[];
} & ({ type: "favorite"; source: FavoriteSource } | { type: "prompt"; source: "userprompt"; share?: boolean });

export interface TagAssignments {
  definitions: CustomTag[];
  itemTags: Record<string, string[]>;
}

export interface MySpaceShape {
  id?: number;
  favoriteId: number | null;
  items: MySpaceItem[];
  customTags: CustomTag[] | TagAssignments;
}

export type MySpaceState = Omit<MySpaceShape, "customTags"> & { customTags: CustomTag[] };
export type MySpaceStatePatch = Partial<Omit<MySpaceState, "id">>;
export type MySpaceData = ReturnType<typeof enrichMySpaceData>;
export type UserAuth = null | { pending: true; data: null } | { pending?: false; data: MySpaceData };

type OrderItem = Pick<MySpaceItem, "type" | "source" | "id">;

export function itemKey(item: OrderItem) {
  return `${item.type}_${item.source}_${item.id}`;
}

export function tagAssignments(items: MySpaceItem[], definitions: CustomTag[]): TagAssignments {
  const itemTags: Record<string, string[]> = {};
  for (const item of items) {
    if (item.tags?.length) itemTags[itemKey(item)] = item.tags;
  }
  return { definitions, itemTags };
}

// 旧响应将分配放在 customTags.itemTags，新响应直接放在条目上。
export function normalizeMySpace(raw: MySpaceShape): MySpaceState {
  const tags = raw.customTags ?? [];
  const legacy = Array.isArray(tags) ? undefined : tags.itemTags;
  const items = (raw.items ?? []).filter((item) => item?.id != null).map((item) => {
    const assigned = legacy?.[itemKey(item)];
    return !item.tags && assigned ? { ...item, tags: assigned } : item;
  });
  return { id: raw.id, favoriteId: raw.favoriteId, items, customTags: Array.isArray(tags) ? tags : tags.definitions ?? [] };
}

export function enrichMySpaceData(raw: MySpaceShape) {
  const state = normalizeMySpace(raw);
  const { items, customTags } = state;
  const loves: number[] = [];
  const commLoves: number[] = [];
  const userprompts: { id: number; share: boolean; updatedAt?: string }[] = [];
  for (const item of items) {
    if (item.type === "prompt") {
      userprompts.push({ id: item.id, share: item.share ?? false, updatedAt: item.updatedAt });
    } else {
      (item.source === "card" ? loves : commLoves).push(item.id);
    }
  }
  return {
    ...state,
    favorites: { id: state.favoriteId, loves, commLoves, customTags: tagAssignments(items, customTags) },
    userprompts,
  };
}

export function reorderItems(items: MySpaceItem[], order: OrderItem[]) {
  const positions = new Map(order.map((item, index) => [itemKey(item), index]));
  const rank = (item: MySpaceItem) => positions.get(itemKey(item)) ?? order.length;
  return [...items].sort((a, b) => rank(a) - rank(b));
}

// 删除标签定义时同时移除条目上的孤儿分配，避免导出后重新出现。
export function pruneTags(items: MySpaceItem[], definitions: CustomTag[]) {
  const ids = new Set(definitions.map((tag) => tag.id));
  return items.map((item) => {
    if (!item.tags?.length) return item;
    const tags = item.tags.filter((id) => ids.has(id));
    return tags.length === item.tags.length ? item : { ...item, tags };
  });
}

export function changeFavorite(items: MySpaceItem[], id: number, source: FavoriteSource, action: "add" | "remove") {
  const matches = (item: MySpaceItem) => item.id === id && item.source === source;
  const index = items.findIndex(matches);
  if ((index >= 0) === (action === "add")) return null;
  const added: MySpaceItem = { id, source, type: "favorite", updatedAt: new Date().toISOString() };
  return {
    items: action === "add" ? [added, ...items] : items.filter((item) => !matches(item)),
    rollback(current: MySpaceItem[]) {
      if (action === "add") return current.filter((item) => !matches(item));
      if (current.some(matches)) return current;
      const positions = new Map(current.map((item, i) => [itemKey(item), i]));
      const next = items.slice(index + 1).find((item) => positions.has(itemKey(item)));
      const restored = current.slice();
      const position = next && positions.get(itemKey(next));
      restored.splice(position ?? current.length, 0, items[index]);
      return restored;
    },
  };
}

// PATCH 只带新增条目的详情。保留已有条目的顺序和标签，为其他设备新增的 ID 补齐条目。
export function reconcileFavorites(items: MySpaceItem[], delta: FavoriteDeltaResponse, pending: ReadonlyMap<string, number> = new Map()): MySpaceItem[] {
  const missing = { card: new Set(delta.loves), community: new Set(delta.commLoves) };
  const added = new Map(delta.added.map((item) => [itemKey(item), item]));
  const kept: MySpaceItem[] = [];
  for (const item of items) {
    if (item.type === "prompt") {
      kept.push(item);
    } else if (missing[item.source].delete(item.id) || pending.has(`${item.source}_${item.id}`)) {
      const confirmed = added.get(itemKey(item));
      kept.push(confirmed ? { ...item, ...confirmed } : item);
    }
  }
  const extra: MySpaceItem[] = [];
  for (const source of ["card", "community"] as const) {
    for (const id of missing[source]) {
      if (pending.has(`${source}_${id}`)) continue;
      const item: MySpaceItem = { id, source, type: "favorite" };
      extra.push(added.get(itemKey(item)) ?? item);
    }
  }
  return [...extra, ...kept];
}

export type SpaceEdit =
  | { kind: "assignment"; key: string; before: string[]; after: string[] }
  | { kind: "definitions"; before: CustomTag[]; after: CustomTag[] }
  | { kind: "order"; before: string[]; after: OrderItem[] };

// 单条标签只重放用户实际增删的 ID。排序和定义是整表编辑，基线变动时拒绝覆盖。
export function applySpaceEdit(state: MySpaceState, edit: SpaceEdit): MySpaceState | null {
  const { items, customTags } = state;
  if (edit.kind === "order") {
    // 另一端已完成同一拖拽，直接采用服务端顺序，不重写时间戳。
    if (items.length === edit.after.length && items.every((item, i) => itemKey(item) === itemKey(edit.after[i]))) return state;
    if (items.length !== edit.before.length || items.some((item, i) => itemKey(item) !== edit.before[i])) return null;
    return { ...state, items: reorderItems(items, edit.after) };
  }
  if (edit.kind === "definitions") {
    if (customTags.length !== edit.before.length || customTags.some(({ id, name, color, order }, i) => {
      const tag = edit.before[i];
      return id !== tag.id || name !== tag.name || color !== tag.color || order !== tag.order;
    })) return null;
    return { ...state, customTags: edit.after, items: pruneTags(items, edit.after) };
  }
  const target = items.find((item) => itemKey(item) === edit.key);
  if (!target) return null;
  const tags = new Set(target.tags);
  for (const id of edit.before) if (!edit.after.includes(id)) tags.delete(id);
  for (const id of edit.after) {
    if (edit.before.includes(id)) continue;
    if (!customTags.some((tag) => tag.id === id)) return null;
    tags.add(id);
  }
  const original = target.tags ?? [];
  if (tags.size === original.length && original.every((id) => tags.has(id))) return state;
  return { ...state, items: items.map((item) => item === target ? { ...item, tags: [...tags] } : item) };
}
