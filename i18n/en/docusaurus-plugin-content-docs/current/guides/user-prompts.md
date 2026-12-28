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
   - **Name** helps you identify the prompt later. This field is required.
   - **Prompt content** (required): the body of the prompt — text in square brackets [...] is recognized as a variable
   - **Purpose** briefly describes when to use the prompt. Optional, up to 100 characters.
   - **Notes** (optional): source, other language versions, or supplementary notes, up to 2,000 characters
3. Select the character count below the prompt to see placeholders and the estimated token count. Warnings about long prompts appear automatically.
4. New prompts are public by default. Turn off **Publish to the community** before creating a prompt if you want to keep it private.
5. Select **Create and publish** or **Create privately**.

![Create prompt dialog](/img/docs/user-prompts-create.png)

If you close the editor or go back with unsaved changes, choose whether to keep editing or discard them. Your browser may show its own prompt.

> **Weekly report example**
> - **Name** — Weekly report assistant
> - **Prompt content** — Turn [tasks completed this week] into a clear weekly report. Highlight key outcomes, risks and next steps.
> - **Purpose** — Turn daily notes into a structured weekly report
> - **Notes** — Use every Monday morning

## Editing a prompt

In **My collection**, select the pencil icon on a prompt you created.

- Edit the name, prompt content, purpose or notes.
- To make a prompt private, turn off **Publish to the community**.
- Select **Save** to apply your changes.

If the prompt is already shared publicly, your changes also update the community copy.

![Edit prompt view](/img/docs/user-prompts-edit.png)

On mobile, scroll between fields with the keyboard open. The submit button stays at the bottom.

![On mobile, scroll between fields with the keyboard open. The submit button stays at the bottom.](/img/docs/user-prompts-mobile.png)

On mobile, the form keeps your place when you switch fields or dismiss the keyboard. Tap the character count to show or hide the details.

While the prompt is saving, you can’t change its content or visibility. If saving fails, both are preserved so you can edit and try again.

![Saving a prompt](/img/docs/user-prompts-saving.png)

## Deleting a prompt

In the My collection view, click the delete (trash) button on a prompt card you created and confirm. Deletion cannot be undone, so proceed with care.

## Sharing to the community

Use **Publish to the community** to control who can see your prompt.

- **On (default)**: the prompt appears on the [Community prompts](./community) page, where other users can see it, vote on it, and favorite it
- **Off**: a private prompt, visible only to you; a lock icon appears next to the card title

Sharing status can be switched at any time. Public prompts accumulate likes, which count toward your [level](./account#my-level).

## Variables inside prompts

Wrap the parts users need to fill in with square brackets, for example [topic] or [target audience]:

- The detail page turns them into **Fill placeholders** inputs, and you can copy the finished prompt once filled in
- Keep variable names short and self-explanatory so users understand them

## Exporting a backup

1. Go to "My account" → "Data management"
2. Click the "**Export**" button
3. The system generates a JSON file and downloads it automatically

The export includes:

- Prompt names, content, purpose, notes and visibility
- Your favorites (curated favorites + community favorites)
- Favorite ordering and custom tags (saved as backup fields)

Regular exports are recommended to prevent data loss.

## Importing prompts

Import prompts and favorites from a JSON file:

1. Go to "My account" → "Data management"
2. Click the "**Import**" button to pick a file, or drag a JSON file onto that row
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
3. Check sharing settings before import. To keep prompts without an ID private, set `"share": false` explicitly.

## Related Documentation

- [My collection](./my-collection) - Favorites and tag management
- [Community prompts](./community) - Share and vote
- [Account](./account) - Sign-in, levels, and data management
