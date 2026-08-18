# Phsar Digital — Account Pages

Next.js 14 (App Router) + Tailwind + shadcn/ui-style components, matching the
Dashboard, Profile, Settings, and Orders screens.

## Getting started

```bash
npm install
npm run dev
```

Then open:
- `/dashboard` — greeting, stats, recent orders, recommended products
- `/profile` — avatar, stats, bio, social links, interests
- `/settings` — account details form, notification toggle, deactivate account
- `/orders` — order list with status badges

`/` redirects to `/dashboard`.

## Structure

```
app/
  layout.tsx              root layout
  globals.css              theme tokens (CSS variables) + Tailwind
  dashboard/page.tsx        stats, recent orders w/ progress bar, recommended products
  profile/page.tsx          profile view: bio, social links, interests, "Launch Your Store"
  profile/edit/page.tsx     edit form: name/location, profile strength, deactivate
  orders/page.tsx           "My Orders" — simple order list (linked from Dashboard "View All")
  purchases/page.tsx        "My Purchases" — tabs (All/In Transit/Delivered/Cancelled)
  favorites/page.tsx        "Saved Items" — wishlist grid w/ sale pricing + recommendation card
  messages/page.tsx         chat UI: conversation list + message thread
  settings/page.tsx         account security, notifications, addresses, danger zone
components/
  ui/                       shadcn-style primitives (button, card, input, switch, tabs, ...)
  site-header.tsx           logo, search, wishlist/account/cart badges, category+location bar
  account-sidebar.tsx       purple sidebar card (Dashboard/Purchases/Favorites/Messages/Profile/Settings)
  account-shell.tsx         shared page wrapper (header + sidebar + footer)
  site-footer.tsx           footer links + newsletter + trust badges + contact bar
```

## Pages ↔ screens

| Route | Screen |
|---|---|
| `/dashboard` | Hello, Alex! — stats, recent orders, recommended |
| `/profile` | Profile view — bio, socials, interests, seller CTA |
| `/profile/edit` | Edit profile form |
| `/orders` | My Orders (simple list) |
| `/purchases` | My Purchases (tabs + buy again / review actions) |
| `/favorites` | Saved Items (wishlist grid) |
| `/messages` | Messages (chat) |
| `/settings` | Settings (security, notifications, addresses, danger zone) |

## Notes

- Colors/spacing live as CSS variables in `app/globals.css` (`--primary`,
  `--radius`, etc.) — change those to re-theme everything at once.
- The build environment used to generate this project has no access to
  `fonts.googleapis.com`, so it ships with a system-font stack. If you have
  network access, swap back to `next/font/google`'s Inter — instructions are
  commented directly in `app/layout.tsx`.
- Product/avatar images are placeholder Unsplash URLs — swap for your own
  assets in `app/dashboard/page.tsx`, `app/orders/page.tsx`, and
  `app/profile/page.tsx`.
- Add more shadcn components the same way these were added (they're plain
  Radix + Tailwind, no CLI required) — or run `npx shadcn@latest add <name>`
  if you have network access.
