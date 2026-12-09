---
sidebar_label: Custom Prompts
title: AI Short Custom Prompts | Create, Edit & Share
description: Create your own AI prompts and save them to your account for instant access. Share them to the community or keep them private, and export a backup in one click.
---

# Custom Prompts

Once signed in, you can create your own prompts and save them to your account for whenever you need them. Custom prompts appear in the "My collection" view.

## Creating a prompt

1. Once signed in, click the "**Create prompt**" button at the top of the page
2. Fill in the form in the "Create prompt" dialog:
   - **Prompt name** (required): give your prompt a name
   - **Prompt content** (required): the body of the prompt — text in square brackets [...] is recognized as a variable
   - **Usage** (optional): briefly describe what the prompt does, up to 100 characters
   - **Notes** (optional): source, other language versions, or supplementary notes, up to 2,000 characters
3. Below the content box you will see live **placeholder tags**, the character count, and a token estimate; very long content prompts a hint to trim or split it
4. The share switch at the bottom is on by default — turn it off to keep the prompt private
5. Click "**Create prompt**" to submit

![Create prompt dialog](/img/docs/user-prompts-create.png)

> 💡 **Example** — a "Weekly report writing assistant" prompt:
> - **Prompt name**: Weekly report writing assistant
> - **Prompt content**: You are a workplace writing assistant. Turn the following notes into this week's work report, keeping it well organized and highlighting the key points: [what I finished this week]
> - **Usage**: Turns a running list of tasks into a structured weekly report
> - **Notes**: Used once every Monday morning

## Editing a prompt

In the My collection view, click the edit (pencil) button on a prompt card you created to open the "Edit prompt" dialog, where you can:

- Change the name, content, usage, and notes
- Toggle the sharing status (public / private)
- Click "**Save**" to update

If the prompt is already shared publicly, your changes also update the community copy.

![Edit prompt view](/img/docs/user-prompts-edit.png)

## Deleting a prompt

In the My collection view, click the delete (trash) button on a prompt card you created and confirm. Deletion cannot be undone, so proceed with care.

## Sharing to the community

When creating or editing, the share switch at the bottom controls visibility:

- **On (default)**: the prompt appears on the [Community prompts](./community) page, where other users can see it, vote on it, and favorite it
- **Off**: a private prompt, visible only to you; a lock icon appears next to the card title

Sharing status can be switched at any time. Public prompts accumulate likes, which count toward your [level](./account#my-level).

## Variables inside prompts

Wrap the parts users need to fill in with square brackets, for example [topic] or [target audience]:

- They are listed below the input as "placeholder tags" when creating or editing
- The detail page turns them into **Fill placeholders** inputs, and you can copy the finished prompt once filled in
- Keep variable names short and self-explanatory so users understand them

## Exporting a backup

1. Go to "My account" → "Data management"
2. Click the "**Export data**" button
3. The system generates a JSON file and downloads it automatically

The export includes:

- Prompt names, content, usage, notes, and sharing status
- Your favorites (curated favorites + community favorites)
- Favorite ordering and custom tags (saved as backup fields)

Regular exports are recommended to prevent data loss.

## Importing prompts

Import prompts and favorites from a JSON file:

1. Go to "My account" → "Data management"
2. Click the "**Import data**" button to pick a file, or drag a JSON file onto that row
3. The system merges the data automatically:
   - **Same ID as an existing prompt**: updated if the content changed, skipped if it is identical
   - **No ID**: imported as a new prompt (sharing status follows the file; public by default)
   - **ID belongs to someone else**: imported as a new prompt and forced private
   - Favorites: additions only — existing favorites are never overwritten
4. Data refreshes automatically when the import finishes

> The online edition's import only restores prompts and favorites; the ordering and custom tag fields in the exported file are kept for backup only and never overwrite your current ordering or tag system.

### Team collaboration

Recommended workflow for sharing prompts within a team:

1. **Filter and share**: after exporting, manually delete the favorites you don't need, or keep only the prompts you want to share, then send the file to your team members
2. **Import**: members import it from "My account → Data management"; prompts with someone else's ID automatically become private, so each member's data stays separate
3. **Privacy**: importing never makes anything public; when something needs to be public, each member turns the share switch on themselves

## Related Documentation

- [My collection](./my-collection) - Favorites and tag management
- [Community prompts](./community) - Share and vote
- [Account](./account) - Sign-in, levels, and data management
