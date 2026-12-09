---
sidebar_label: Interface Guide
title: AI Short Interface Guide | Tag Filtering & Smart Search
description: Master the AI Short interface! Learn the homepage layout, tag filters, keyword search, card details, and variable filling so you can locate the prompt you want fast.
---

# Interface Guide

The AI Short homepage is divided top to bottom into four blocks: the **brand header**, the **category filter bar**, the **search box**, and the **prompt card list**. Once you sign in, a view switcher, prompt creation, and an account menu appear as well. This section explains how to use them to find what you want quickly.

![AiShort homepage](/img/docs/interface-home.png)

## Brand header

The top of the page shows the brand name, a tagline, and the supported models (ChatGPT, DeepSeek, Claude, Gemini, and more); the entry buttons sit right below:

- **Signed out**: "**Community prompts**" + "**Sign in**"
- **Signed in**: the view switcher ("**Explore**" ⇄ "**My collection**"), "**Create prompt**", and a settings menu on the right ("**My account**", "**Sign out**")

> 💡 You can browse, search, and copy every curated prompt without signing in. Signing in is only needed for favorites, creating, syncing, and sharing.

## Category filters

Filter prompts by domain and function. The 8 most-used categories show by default; the rest are tucked under "**More (17)**", which expands to reveal all 25 tags.

- Click "**All**" to clear the tag filter
- Once a tag is selected, "**Clear filters (n)**" appears on the left and wipes both tags and keywords in one click
- With **2 or more tags** selected, an **OR / AND** switcher appears at the top right:
  - **OR** (default): show prompts matching any of the selected tags
  - **AND**: show only prompts matching all selected tags

On mobile the tag row scrolls horizontally, and "More" wraps onto new lines when expanded.

![Tag filters](/img/docs/interface-filter.png)

## Keyword search

Searches prompt titles, descriptions, content, and notes.

- On desktop press **`Ctrl + K`** (`⌘ + K` on macOS) to focus the search box; press `Esc` to exit
- Homepage search covers the **curated prompts**; once signed in it also searches your **favorites** and **custom prompts**
- With tags selected, search is limited to those tags
- Search and filter results are sorted by **copy popularity**
- When the homepage finds nothing, it automatically searches [Community prompts](./community) again; community results are labelled with their source

![Keyword search](/img/docs/interface-search.png)

> A search failure (network or service error) and "no matching results" are two different states: a failure shows "Couldn't load the data" with a **Try again** button instead of pretending that nothing matched.

## Prompt cards

Curated prompts default to editorial order; after a search or filter they are sorted by copy popularity.

### Card info

Each card shows the title, description, tags, and source link. The flame icon and number in the top-right corner are the cumulative copy count; community prompts also show the author and the like/dislike counts.

### View details

- Click anywhere on a card to open the **detail modal**: read the full content, translation, and notes, and fill in variables and copy right there
- Click the card title to open the **detail page**: besides the content you get related prompts, FAQs, share buttons, and a discussion section

![Prompt card](/img/docs/prompt-card.webp)

### Copy a prompt

Click the **Copy** button on a card, or **Copy prompt** in the detail view. For prompts with [placeholders], you can fill them in first with **Fill placeholders** and then copy the **Copy filled prompt** result.

### Favorite a prompt

Once signed in, a heart button appears on each card — click it to add the prompt to [My collection](./my-collection).

## List loading

The curated prompt list **loads more automatically as you scroll to the bottom** — no manual paging. If loading fails, "Couldn't load the data" and a **Try again** button appear at the bottom of the list.

The floating share button in the bottom-right corner lets you share AiShort with friends — through the system share sheet, by copying the link, and on X, Telegram, LinkedIn, WhatsApp, Facebook, Reddit, and Weibo.

## My collection view

Once signed in, switch to "**My collection**" — the layout differs from the prompt library: your stats and level badge are at the top, followed by a type filter, custom tags, and a search box. See [My collection](./my-collection) for details.

## Related Documentation

- [Getting Started](./getting-started) - Basic usage
- [My collection](./my-collection) - Favorites, tags, and sorting
- [Community prompts](./community) - Discover and share
