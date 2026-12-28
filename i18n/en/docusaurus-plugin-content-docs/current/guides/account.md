---
sidebar_label: Account
title: AI Short Account | Google & Passwordless Sign-In
description: One-click Google sign-in and passwordless email sign-in get you to your favorites fast. Learn about the level progress, data management, and security settings on your account page.
---

# Account Management

AiShort works without signing in — but **once you sign in** you can favorite prompts you like, create your own, share them to the community, and sync across devices. This page covers sign-in, registration, the account page, and data management.

## Sign-in methods

Click "**Sign in**" at the top of the homepage to open the sign-in dialog, which offers two methods plus one-click Google sign-in.

### Password sign-in

Select **Password**, then enter your username or registered email and your password. Forgot your password? Click "Forgot password" below the input.

Switching login methods keeps the username or email you entered. Password reset requires a valid registered email address.

### Passwordless sign-in

1. Select **Email link** and enter your registered email (a username works too)
2. Click "**Get sign-in link**" — the sign-in link is sent to your inbox
3. Open the link from the email to sign in

No password to remember, which suits people who only sign in now and then. The link expires, so click it soon after it arrives.

### Google sign-in

Click the Google button at the bottom of the sign-in dialog and complete the authorization in the popup. The first time you sign in, an account is created automatically.

![AiShort sign-in dialog](/img/docs/account-login.png)

## Creating an account

1. In the sign-in dialog, click "**Create account**" to switch to registration
2. Fill in a username, email, and password, and tick to accept the "Terms of Service" and "Privacy Policy"
3. Click "Create account" — you're signed in automatically on success

![AiShort registration dialog](/img/docs/account-register.png)

## My account page

Once signed in, open the settings menu at the top of the homepage → "**My account**" to reach the account page (you can also go straight to `/user`). The page has three parts:

- **Account card**: avatar (the first letter of your username), username, email, and account type (Google account / email account)
- **Level card**: your current level, progress to the next one, and a hint about the next level
- **Statistics**: my prompts, shared, favorites, custom tags, plus a shortcut into "My collection"

Below that are two cards: "Data management" and "Security settings".

![My account page](/img/docs/account-profile.png)

### Changing your username

Click the edit icon next to your username, type the new name, then press Enter or click the save button; press Esc to cancel.

### My level

Your level is calculated automatically from **the number of prompts you have shared publicly**. There are 10 levels (L0–L9, displayed on the page as L00–L09):

| Level | Name     | Shared prompts needed |
| ----- | -------- | --------------------- |
| L0    | Newcomer | 0                     |
| L1    | Bronze   | 1                     |
| L2    | Silver   | 3                     |
| L3    | Gold     | 8                     |
| L4    | Platinum | 18                    |
| L5    | Diamond  | 35                    |
| L6    | Sapphire | 60                    |
| L7    | Ruby     | 100                   |
| L8    | Emerald  | 160                   |
| L9    | Stardust | 260                   |

The level card shows your current level and the "Share N more for the next level" progress. Click the level card to open the "**View all tiers**" dialog, where you can preview the names, unlock conditions, and current progress of all 10 levels.

### Data management

- **Export prompts** — exports prompts, favorites, ordering, and custom tags as a JSON file (the number of prompts and favorites covered is shown above the button)
- **Import prompts** — click the button to pick a JSON file, or drag the file straight onto that row; the data is merged automatically (rules in [Custom prompts → Import prompts](./user-prompts#importing-prompts))
- **Clear local data** — permanently deletes everything this site stores in your browser: favorites, prompts, tags, ordering, and your display name. There is no backup and no undo; export first.

### Security settings

- **Password → Edit** — opens the password dialog; email accounts must enter their current password first, while Google accounts simply set a new one
- **Forgot password** — enter your registered email and click "Send reset email", then follow the link in the email
- **Sign out** — signs out on this device and clears the local session cache

## Opening the account page while signed out

If you open `/user` without signing in, the page shows "**Sign in to view your account**", with a sign-in button and a link back home. If loading fails it shows "**Try again**" instead of disguising the error as an empty page.

## Related Documentation

- [Getting Started](./getting-started) - Basic usage
- [My collection](./my-collection) - Favorites management
- [Custom prompts](./user-prompts) - Create and manage
