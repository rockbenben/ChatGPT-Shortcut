---
sidebar_label: Keeping Your Fork in Sync
title: AI Short Sync Updates | Keep Your Fork Following Upstream
description: Keep your AI Short fork following upstream updates — fix the "new version available" problem on Vercel deployments by using GitHub's Sync fork or a manual merge.
---

# Keeping Your Fork in Sync

When you deploy to Vercel with one click, Vercel **creates a new repository** rather than forking, so it can't detect upstream updates and the project stays on the old version forever. The fix is to fork first, then import the fork into Vercel:

1. Click the **Fork** button in the top-right corner of the GitHub project page
2. Open the [Vercel new-project page](https://vercel.com/new), choose the repository you just forked under Import Git Repository, and deploy it
3. From then on, every upstream sync triggers a Vercel rebuild automatically

## Syncing upstream code

### Option 1: Sync from the GitHub page (recommended)

1. Open your forked repository page
2. Click **Sync fork** above the branch
3. Click **Update branch**

Vercel then triggers a deployment automatically. This is a native GitHub feature and needs no extra Actions setup.

### Option 2: Merge locally by hand

```bash
# add the upstream repository (once only)
git remote add upstream https://github.com/rockbenben/ChatGPT-Shortcut.git

# fetch upstream updates
git fetch upstream

# merge into your branch (pick main or speedup/data-retrieval depending on your deployment)
git checkout main
git merge upstream/main

# push back to your fork
git push origin main
```

You can also refer to the [GitHub documentation on syncing a fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork).

## Notes

- **Branch choice**: `main` is the open-source baseline (no ads or analytics), `speedup/data-retrieval` is the production deployment branch, and the offline edition uses `offline`. Sync whichever branch matches how you deploy.
- **Keep customizations together**: after changing the site title, prompts, or configuration, syncing upstream may produce conflicts. Put your custom changes in a separate commit and keep your own edits when conflicts arise.
- **Don't sync `gh-pages`**: that's the deployment artifact branch, updated automatically by Actions.
- Star / Watch the project to hear about new features promptly.
