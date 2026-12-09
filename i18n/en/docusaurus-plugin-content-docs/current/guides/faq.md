---
sidebar_label: FAQ
title: AI Short FAQ | Usage, Optimization, Commercial Use & Privacy
description: Is AiShort free? Do prompts work across models? Can I use them commercially? This guide answers 14 common questions covering usage, optimization, levels, commercial licensing, and data privacy.
---

# FAQ

## Is AiShort an AI prompt generator?

No. AiShort is a **curated and organized** library of human-written prompt templates, not a tool that uses an LLM to auto-generate prompts. Every prompt is hand-picked and sorted into tags, ready to copy and paste into any AI chat tool such as ChatGPT / Claude / Gemini / DeepSeek. If you are looking for tools that "generate a prompt automatically from a requirement", PromptPerfect and ChatGPT prompt generator are a different category of product.

## Is AiShort free? Do I need an API Key?

Completely free — **no API Key and no registration required**. Browsing, searching, and copying prompts need no account at all.

Registering unlocks extended features such as favorites with drag-and-drop sorting, custom tags, creating and managing private prompts, community sharing and voting, comments, JSON data export, and the level system — all still free. All the code is open source on [GitHub](https://github.com/rockbenben/ChatGPT-Shortcut).

One note: AiShort only provides prompts. **Whether calling the AI model itself costs money depends on the AI service you use** (for example a free vs. paid ChatGPT tier, or API billing).

## How many prompts are there? Which scenarios are covered?

AiShort hosts **5,000+ prompts** in total, split across two libraries:

- **Curated library** — hand-picked and sorted by **25 scenario tags**, fully translated into 18 languages. Tags include: Writing Aid, IT/Programming, Article/Report, SEO, Corporate Functions, Academic/Teacher, Education/Student, Language/Translation, Psychology/Social, Mind Training, Productivity Tools, Terminal/Interpreter, Debate/Speech, Review/Appraisal, Fun Trivia, Everyday Life, Medical Health, Financial Advisor, Music & Arts, Philosophy/Religion, Text/Words, Fun Games, Professional Consultant, and more.
- **[Community library](./community)** — the vast majority, contributed continuously by users; sortable by popularity or newest, with search and filtering, and covering a finer and broader range of scenarios than the curated library.

If the curated library doesn't have a good match, search the community library again.

## Which AI models are supported? Does the same prompt work across models?

AiShort prompts are universal — they suit **any AI setting where you can type a prompt**: not just chat pages, but also coding tools like Cursor, API calls, AI agents, and more. Here are the common chat-style models:

- International: ChatGPT, Gemini, Claude, Grok
- Mainland China: DeepSeek, Tongyi Qianwen, Ernie Bot, Doubao, Kimi, ChatGLM, iFLYTEK Spark, Tencent Yuanbao
- API platforms: OpenRouter, SiliconFlow, Groq

See [Getting Started → Common AI Models](./getting-started#common-ai-models) for a longer list.

**Cross-model compatibility**: text prompts basically don't mind which model runs them — for general tasks such as writing, translation, coding, and Q&A, the same prompt produces useful results on every mainstream large language model, and AiShort prompts are model-agnostic by default. The one exception is image-generation prompts (Midjourney / Stable Diffusion / DALL·E), which need adjusting to each tool's own syntax.

## Why are the prompts in English?

AI models understand English more accurately and produce more consistent output. Chinese prompts work too, but running the same Chinese prompt several times tends to give noticeably different results. For important scenarios, English is recommended.

> 💡 Want a Chinese reply? Add `respond in Chinese` at the end of the prompt.

## Do I need to type the prompt every time?

**API calls**: set the prompt as the `system prompt` and it applies automatically to the following conversation.

**Web version**: as long as you don't switch conversations, ChatGPT remembers the current prompt. When replies start drifting, it has "forgotten" — just paste the prompt again.

**Tip**: save frequently used conversations as browser bookmarks, or favorite frequently used prompts into [My collection](./my-collection) and open them straight from there next time.

## How do I pick a suitable prompt?

Work backwards from the output you want: to write an article use the [`write`](/?tags=write) or [`article`](/?tags=article) tag; to write code use [`code`](/?tags=code) or [`interpreter`](/?tags=interpreter); to translate use [`language`](/?tags=language); for role-play use [`games`](/?tags=games); if you're unfamiliar with the tags, just search by keyword, or click "**More**" to see them all. Each prompt card shows its popularity (copy count) — prompts that have been copied a lot are usually more reliable.

## Why can't I find a relevant prompt?

Homepage search covers the **curated prompt library**; once signed in it also searches your favorites and custom prompts. When the homepage finds nothing, AiShort automatically searches [Community prompts](./community) again and labels community results with their source; you can also search the community page directly, where **no sign-in is required**.

If neither finds it, try a shorter keyword, or clear the tag filters and search again — selected tags restrict the search to those tags.

## What if the AI outputs false information?

AI sometimes "hallucinates", producing information that sounds plausible but is actually wrong. How to handle it:

1. **Verify key information**, especially figures, citations, and code
2. **Iterate**: ask the AI to review and improve its answer
3. **Cross-check**: use different prompts or models to verify important conclusions

A suitable prompt can reduce hallucinations.

## The prompt isn't giving good results — how do I tune it?

Don't simply swap the prompt; tune in these directions first:

1. **Make the variables concrete first** — fill in the [placeholders] with the **Fill placeholders** bar on the detail page, adding style, length, domain, reader profile, and other details, then copy the **Copy filled prompt** result
2. **Ask the AI to refine it**: for a reply you're unhappy with, follow up with "please make it more X" or "please rewrite this in a Y style" — usually one or two rounds get you close to the goal. You can also ask the AI to score its own answer and improve it
3. **Compare models**: run the same prompt on a different model (Claude / ChatGPT / Gemini / DeepSeek, etc.); models have different strengths, and results can differ quite a bit
4. **Try the community**: [Community prompts](./community) may have a better version — and you're welcome to share your own good prompts there
5. **Send feedback**: hit a problem or have an improvement in mind? [Feedback](https://www.aishort.top/en/feedback) is welcome

## How do I back up my prompts?

1. Go to "My account" → "Data management"
2. Click "**Export data**" and the system generates a JSON file for download

The export contains prompts, favorites, ordering, and custom tags. To restore, click "**Import data**" in "Data management" or drag the JSON file in (merge rules in [Custom prompts → Import prompts](./user-prompts#importing-prompts)).

> The online edition's import restores only prompts and favorites; ordering and tag fields are kept as a backup and never overwrite your current ordering or tags.

## Can I use AiShort prompts in commercial projects?

Yes, but the license depends on the source:

1. Content from [Awesome ChatGPT Prompts](https://github.com/f/awesome-chatgpt-prompts) is under the **CC0 public domain**, with no restrictions
2. AiShort's own and community-contributed content is licensed by default under **CC BY-SA 4.0** — commercial use, redistribution, and adaptation are all allowed, provided you keep the AiShort / original author attribution and let downstream users share alike under the same open license
3. **The AI content you generate with a prompt** is owned according to the terms of the AI provider you use (OpenAI / Anthropic / Google, etc.); in most cases it belongs to you
4. The very few entries explicitly marked "personal use only" in the prompt card description are the exception

## How do I level up? What's it for?

Your level is calculated automatically from **the number of prompts you have shared publicly in the community**. There are 10 levels (L0–L9, displayed as L00–L09), running from Newcomer to Stardust, with thresholds of 0 / 1 / 3 / 8 / 18 / 35 / 60 / 100 / 160 / 260 prompts.

- The level badge at the top of "My collection" and the [My account](./account#my-level) page show your current level and progress
- Levels are just a community achievement display — they don't affect using, favoriting, or exporting prompts

## Does copying prompts on AiShort leak my data?

No. AiShort's prompts are bundled into the site as static JSON, and **the copy action itself happens in your browser's local clipboard**.

**The details you fill into the square-bracket placeholders, and the replies the AI gives you** — those travel directly between you and the AI platform you chose (ChatGPT / Claude / Gemini / DeepSeek, etc.); AiShort can't see them.

One thing worth spelling out: when you copy a **curated prompt**, an **anonymous count event** is sent to the backend (POST `/cards/<id>/copy`), used only to count each prompt's popularity (the "copy count" shown on the card). **Only the card ID is sent** — not the content you filled in, not personal information, and nothing linked to your identity. Copying community prompts is not counted.

Only after you **sign in** are your favorites list, custom prompts, and community submissions synced to the backend for cross-device sync, and you can export them as JSON at any time.

The live site also counts anonymous traffic sources (such as which AI service visitors arrive from) and page views to improve the product; it is never used to identify individuals. The browser extension keeps preferences and sign-in state in local extension storage and does not read the pages you visit. See the [Privacy Policy](../privacy-policy) for more details.

## Related Documentation

- [Getting Started](./getting-started) - Basic usage
- [My collection](./my-collection) - Favorites and tag management
- [Community prompts](./community) - Discover and share
- [Account](./account) - Sign-in, levels, and data management
