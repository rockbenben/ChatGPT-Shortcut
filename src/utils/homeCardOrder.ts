export function createCardOrder(initial: { id: number }[], allIds: readonly number[]) {
  const ids = new Set([...initial.map((card) => card.id), ...allIds]);
  return new Map(Array.from(ids, (id, index) => [id, index]));
}

export function splitCards<T extends { id: number }>(
  loaded: ReadonlyMap<number, T>,
  favorites: readonly number[],
  order: ReadonlyMap<number, number>,
) {
  const favoritePrompts = favorites.map((id) => loaded.get(id)).filter((card) => card !== undefined);
  const favoriteIds = new Set(favorites);
  const otherPrompts = [...loaded.values()].filter((card) => !favoriteIds.has(card.id));
  const rank = (card: T) => order.get(card.id) ?? order.size;
  otherPrompts.sort((a, b) => rank(a) - rank(b));
  return { favoritePrompts, otherPrompts };
}
