---
sidebar_label: Interface Guide
title: AI Short Interface Guide | Tag Filtering & Smart Search
description: Master the AI Short interface! Learn the homepage layout, tag filters, keyword search, card details, and variable filling so you can locate the prompt you want fast.
---

# Interface Guide

The homepage shows the header, **search box**, **category filters**, and **prompt cards**, in that order.

![AiShort homepage](/img/docs/interface-home.png)

## Page header

The actions in the header depend on whether you’re signed in.

- **Signed out**: "**Community prompts**" + "**Sign in**"
- **Signed in**: the view switcher ("**Explore**" ⇄ "**My collection**"), "**Create prompt**", and a settings menu ("**My account**", "**Sign out**")

> 💡 You can browse, search, copy curated prompts, and share links as a guest. Sign in to save favorites, create prompts, or sync your collection.

On mobile, the view switcher, create button (+), and settings appear in one row after you sign in. Submitting a search closes the keyboard and keeps your query.

To share a prompt, select its card title, then choose **Share link** on the details page.

## Keyword search

Searches prompt titles, descriptions, content, and notes.

- On desktop press **`Ctrl + K`** (`⌘ + K` on macOS) to focus the search box; press `Esc` to exit
- Homepage search covers the **curated prompts**; once signed in it also searches your **favorites** and **custom prompts**
- With tags selected, search is limited to those tags
- Search and filter results are sorted by **copy popularity**
- When the homepage finds nothing, it automatically searches [Community prompts](./community) again; community results are labelled with their source

The search bar stays in place when you switch views. Searching collapses the category list and keeps your selections. Use × in the search field to clear just the keywords.

Search ignores spaces at the start and end of your query and keeps spaces between words. Submitting only spaces clears the query.

![Keyword search](/img/docs/interface-search.png)

> If you see “No matching prompts”, try another keyword or clear the filters. If you see “Couldn’t load data”, select **Try again**.

On mobile, results appear below the filters. The page stays in place, so scroll down if needed.

![Retry button after a community search fails](/img/docs/search-retry/search-retry-en.png)

## Category filters

Filter prompts by domain and function. The 8 most-used categories show by default; the rest are tucked under "**More (17)**", which expands to reveal all 25 tags.

- Click "**All**" to clear the tag filter
- Once a tag is selected, "**Clear filters (n)**" appears on the left and wipes both tags and keywords in one click
- With **2 or more tags** selected, an **Match any / Match all** switcher appears at the top right:
  - **Match any** (default): show prompts matching any of the selected tags
  - **Match all**: show only prompts matching all selected tags

On mobile, swipe through categories or tap the arrow to expand or collapse the list.

![Tag filters](/img/docs/interface-filter.png)

![On mobile, swipe through categories or tap the arrow to expand or collapse the list.](/img/docs/interface-mobile.png)

## Prompt cards

Curated prompts default to editorial order; after a search or filter they are sorted by copy popularity.

### Card info

Each card shows the title, description, tags, and source link. The flame icon and number in the top-right corner are the cumulative copy count; community prompts also show the author and the like/dislike counts.

### View details

- Click the card body to **preview** the full prompt, fill in variables, or copy it. With the title focused, press `Tab` then `Enter` to open the preview.
- Click the card title to open the **detail page**: besides the content you get related prompts, FAQs, share buttons, and a discussion section

![Prompt card](/img/docs/prompt-card.webp)

### Copy a prompt

Click the **Copy** button on a card, or **Copy prompt** in the detail view. For prompts with [placeholders], you can fill them in first with **Fill placeholders** and then copy the **Copy filled prompt** result.

### Favorite a prompt

Once signed in, a heart button appears on each card — click it to add the prompt to [My collection](./my-collection).

## List loading

More prompts load automatically as you scroll. If you see “Couldn’t load data”, select **Try again**.

## My collection view

In [My collection](./my-collection), use the search bar at the top, then filter by type or custom tag.

## Related Documentation

- [Getting Started](./getting-started) - Basic usage
- [My collection](./my-collection) - Favorites, tags, and sorting
- [Community prompts](./community) - Discover and share
