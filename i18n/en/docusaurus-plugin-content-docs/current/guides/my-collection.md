---
sidebar_label: My Collection
title: AI Short My Collection | Tags & Drag-and-Drop Sorting
description: Favorite the AI prompts you love and organize them with custom tags. Drag-and-drop sorting and search help you build a personalized prompt library.
---

# My Collection

Once signed in, the **My collection** view lets you organize the prompts you like the way you manage bookmarks — drag to reorder, tag for context, and filter by tag for quick access. Prompts you create show up here too.

:::tip[Online vs. offline]

In the online edition, favorites are stored on the server (sign-in required); in the [offline edition](../deploy/offline), favorites are stored locally in the browser (localStorage, no sign-in required). The features are essentially the same.

:::

## Switching views

The view switcher at the top of the page offers two modes:

- **Explore**: browse the public curated prompts
- **My collection**: shows your favorites and custom prompts

The browser remembers your choice and returns to the same view next time. You can also target a view directly with the links `/?view=explore` and `/?view=collection`.

![My collection view](/img/docs/my-collection-view.webp)

## Collection overview

On desktop, the top of your collection shows your counts and level badge.

- Four stats: **Total** / **My prompts** / **Favorites** / **Custom tags**
- A **level badge** (L0–L9, displayed as L00–L09) — it advances with **the number of prompts you have shared publicly**; click the badge to see level details in [My account](./account)

## Adding favorites

Click the heart "**Favorites**" button on a prompt card or in the detail view to add the prompt to My collection.

Favoriting a community prompt automatically casts a like, helping quality content reach more people.

## Filtering and search

The toolbar at the top of the collection view helps you locate things fast:

- The **All / Prompts / Favorites** segmented switch filters by type
- Click a custom tag chip to filter by that tag (only one tag applies at a time; click it again to clear)
- The search box looks up keywords (press **`Ctrl + K`** on desktop to focus, `Esc` to exit)

With no filters applied, if nothing in your collection matches, search checks curated prompts first, then community prompts. If suggestions fail to load, select **Try again** to search again without retyping your query.

![No matches in your collection. Couldn’t load suggestions.](/img/docs/collection-retry/collection-retry-en.png)

## Custom tags

Tag the prompts you favorite to make them easier to classify.

### Adding a tag

1. Click "**Manage tags**" in the toolbar
2. Enter a tag name and pick one of **11 preset colors** by clicking a color dot
3. Select **+**, then **Save**. The new tag appears in the filter bar.

### Managing tags

In the "Manage tags" dialog you can:

- Rename tags
- Change a tag's color (11 preset colors)
- Delete tags

Tag names cannot be empty; while any tag is empty the "**Save**" button stays disabled. Deleting a tag removes only the tag itself — your prompts and favorites are unaffected.

![Tag management dialog](/img/docs/my-collection-tag.png)

Tag names must be unique. If a filtered search has no matches, clear the filters to keep searching with the same keywords.

Tap the error near Save to jump to a blank or duplicate tag name.

![Tap the error near Save to jump to a blank or duplicate tag name.](/img/docs/tag-validation.png)

### Assigning tags to prompts

Click the tag icon on a card (grey when the prompt has no tags) and tick the tags you want to bind in the dropdown:

- Several tags can be ticked at once
- Changes save automatically when the dropdown closes
- If you have no custom tags yet, clicking the tag icon opens the "Manage tags" dialog directly

## Drag-and-drop sorting

In the My collection view you can drag cards to reorder them:

1. Drag the handle on the left edge of a card
2. Release at the target position
3. The new order saves automatically (to the server in the online edition, to the browser in the offline edition)

While a filter is active, dragging only adjusts the relative order of the visible cards. If saving fails, the order rolls back to where it was before the drag and a message appears. Keyboard users can pick a card up with Space/Enter, move it with the arrow keys, and drop it with Space/Enter again.

![Drag-and-drop sorting](/img/docs/my-collection-drag.webp)

## Removing favorites and unavailable entries

Click the heart icon on a card to remove it from your favorites. When the original author of a community prompt stops sharing it, the card shows a notice:

- **Save a private copy** saves the content as your own private prompt and removes the original from your favorites.
- **Remove from favorites**: removes just this favorite

Unavailable entries with no local cache can only be removed — they cannot be converted.

## Related Documentation

- [Custom prompts](./user-prompts) - Create and manage prompts
- [Interface Guide](./interface) - Search and filters
- [Account](./account) - Sign-in and settings
