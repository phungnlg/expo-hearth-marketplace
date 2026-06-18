# Hearth - trusted services & experiences marketplace (Expo / React Native)

Hearth is a two-sided **marketplace** mobile app for booking trusted local services -
massage, lessons, beauty and home pros. It is built to the "warm & human" Hearth iOS
design direction and demonstrates the full marketplace surface: **verified profiles,
search & filtering, booking, secure payment, reviews, in-app messaging, multi-currency,
push reminders and an admin / moderation console** - all running on realistic mockup
data with no backend required.

![Hearth demo](screenshots/demo.gif)

## What it shows

A complete trusted-marketplace experience, end to end:

| | | |
|---|---|---|
| ![Welcome](screenshots/01-welcome.png) | ![ID verification](screenshots/02-verify.png) | ![Discover](screenshots/03-discover.png) |
| **Onboarding** - Apple / email sign-in, trust messaging | **Identity verification** - email, photo-ID scan, selfie match (encrypted) | **Discover** - greeting, categories, featured & top-rated pros |
| ![Search](screenshots/04-search.png) | ![Filters](screenshots/05-filters.png) | ![Listing](screenshots/06-listing.png) |
| **Search** - live results, filter chips, sort | **Filter sheet** - category, price, distance, verified-only, instant book | **Listing detail** - trust stats, what's included, session picker |
| ![Booking](screenshots/07-booking.png) | ![Payment](screenshots/08-payment.png) | ![Messaging](screenshots/09-conversation.png) |
| **Booking** - date, time slots, location | **Confirm & pay** - price breakdown, Face ID pay, push reminder | **Messaging** - buyer/seller thread with live composer |
| ![Profile](screenshots/10-profile.png) | ![Admin](screenshots/11-admin.png) | |
| **Profile & reviews** - bookings, ratings, settings, "become a pro" | **Admin & moderation** - marketplace KPIs, report queue, suspend/dismiss | |

### Feature coverage

- **User registration & profiles** - Apple / email onboarding, member profile with stats and pro reviews.
- **User verification** - multi-step identity flow (email -> photo ID -> selfie match), with "ID-verified before booking" enforced across the marketplace and shown as trust badges on every listing.
- **Listing creation & management** - "Become a pro" create-listing flow (cover photos, category, sessions & pricing, publish for review).
- **Search & filtering** - text query, filter chips, and a full filter sheet (category, price, distance, verified-only, instant book) with live result counts.
- **Booking** - calendar + time-slot picker, at-my-place / studio location choice.
- **Secure payments** - price breakdown (session + service fee + travel), saved card, Face ID confirmation, funds held & released after the session.
- **Reviews & ratings** - listing reviews, "as a client" rating, "what pros say about you".
- **In-app messaging** - thread list + conversation with optimistic send and a booking-confirmed system pill.
- **Push notifications** - booking confirmation sets a 1h reminder (surfaced in the confirm sheet).
- **Multi-currency** - USD / EUR / GBP / SGD switcher that reformats every price app-wide.
- **Admin dashboard, reporting & moderation** - marketplace health KPIs and a moderation queue with dismiss / suspend actions.

## Architecture

- **Expo** + **React Native** with **expo-router** (typed, file-based routing) and **TypeScript**.
- **Zustand** store (`src/store.ts`) for all app state: currency, filters, saved pros,
  selected session, booking draft, and the moderation queue. Derived selectors handle
  filtered/sorted search results and multi-currency price formatting.
- **Feature routes** under `app/` (welcome, verify, `(tabs)`, listing/booking/payment,
  conversation, filters, currency, create-listing, admin) with shared `components/`,
  `src/theme.ts` and `src/data.ts`.
- **Design tokens** (`src/theme.ts`) capture the Hearth palette - warm cream surfaces,
  terracotta actions, sage trust accents, gold ratings - with Bricolage Grotesque
  display + Hanken Grotesk body fonts (`@expo-google-fonts`).
- **Mockup data only** (`src/data.ts`): listings, sessions, reviews, conversation and the
  moderation queue. No network, camera or hardware dependency - scans and payment are
  simulated behind a tap so the whole app is demoable on a bare simulator.

```mermaid
flowchart TD
    A[Welcome / Sign in] --> B[Identity verification]
    B -->|ID + selfie| C[Discover feed]
    C --> D[Search & filters]
    C --> E[Listing detail]
    D --> E
    E --> F[Pick date, time & place]
    F --> G[Confirm & pay - Face ID]
    G --> H[Booking confirmed + push reminder]
    H --> I[In-app messaging]
    C --> J[Profile & reviews]
    J --> K[Become a pro - create listing]
    J --> L[Admin & moderation queue]
    M[(Currency switcher USD / EUR / GBP / SGD)] -.reformats prices.- C
```

## Run

```bash
npm install
npx expo start --ios
```

The app launches into onboarding. Sign in with Apple or email, complete the simulated
verification, and explore the marketplace. Switch currency from the Discover header or
the Profile screen; open **Profile -> Admin & moderation** for the operator console.
