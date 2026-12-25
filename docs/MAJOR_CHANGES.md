# Major Project Changes

## Summary

This document records the important dependency, environment, design, and code-quality changes made to CFlytics.

## Package Updates

Most project dependencies were updated to their latest compatible versions.

### Core package changes

- Next.js: `16.1.6` to `16.5.3`
- React and React DOM: `19.2.3` to `19.3.1`
- Tailwind CSS and PostCSS: updated to `4.3.5`
- TanStack React Query: updated to `5.108.9`
- Prisma and Prisma Client: retained at compatible `6.19.3`
- Radix UI packages: updated to their latest compatible releases
- Recharts: updated to `3.11.3`
- Zustand: updated to `5.1.1`
- Zod: updated to `4.6.7`
- Vitest: updated to `5.1.2`
- Testing dependencies and Jest: updated to compatible releases
- TypeScript: retained at `6.0.3` because Next.js and ESLint do not fully support the latest TypeScript release

### Compatibility decisions

- Prisma 7/8 was not applied because the existing schema uses the Prisma 6 datasource `url` configuration.
- ESLint 10 was not retained because `eslint-config-next` currently depends on ESLint 9 plugins.
- TypeScript 7 was not retained because `eslint-config-next` currently declares a TypeScript range below 6.1.
- Testing Library Jest DOM was kept on version 6 for the existing Vitest setup.

The Vitest setup now imports `@testing-library/jest-dom/vitest` so DOM matchers have the correct Vitest types.

## Environment Configuration

Dummy values were added to `.env` for local development and build verification.

Configured variables include:

- `NEXT_PUBLIC_APP_URL`
- `CFLYTICS_SESSION_PASSWORD`
- `DATABASE_URL`
- `REDIS_URL`
- `CF_API_KEY`
- `CF_API_SECRET`
- `JUDGE0_API_URL`
- `JUDGE0_API_KEY`
- `CODEFORCES_CLIENT_ID`
- `CODEFORCES_CLIENT_SECRET`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`

`CF_API_KEY` and `CF_API_SECRET` are empty so public Codeforces API calls remain unauthenticated. `REDIS_URL` is set to the local Redis default, but the application still disables Redis as intended.

The dummy database and service credentials must be replaced before real authentication, database, Redis, or compiler integration is used.

## Professional UI Redesign

The public landing page was rewritten to be cleaner and more product-focused.

### New design direction

- Neutral backgrounds and restrained borders
- Clear information hierarchy
- Short, direct product copy
- Small, consistent cards
- Minimal navigation
- Professional typography
- Useful profile search above the fold
- Reduced use of gradients and decorative effects
- Mobile-friendly layout
- Real user actions instead of promotional decoration

### Landing page updates

The previous oversized hero, decorative animated orbs, fake metrics, glass panels, and repeated calls to action were replaced with:

- A concise headline
- A practical Codeforces profile search
- A restrained profile preview card
- Four core feature categories
- A compact account-access section
- A simple footer

Core feature copy now explains the product in terms of analytics, recommendations, contest tracking, and profile comparison.

### Theme palette

- Light mode uses a warm off-white canvas, charcoal text, white surfaces, and teal primary actions.
- Dark mode uses deep charcoal surfaces with readable mint-teal accents.
- Shared chart and sidebar tokens use the same restrained palette.
- Success, warning, error, and Codeforces rating colors remain distinct to preserve their meaning.

## Dashboard Updates

- Removed the nonfunctional notification button.
- Changed the dashboard layout to use neutral application backgrounds.
- Corrected the “Back to handle” label in the dashboard header.
- Preserved the existing functional dashboard components and routes.
- Fixed React hook declaration and component-render lint issues exposed by the upgraded lint rules.

## Component and Hook Fixes

The following code-quality issues were fixed:

- Functions are now declared before their effects call them in the notes pages.
- The nested `StatRow` component in profile comparison was moved outside the render component.
- The Vitest DOM matcher setup now uses the Vitest-specific import.

## Items to Remove

The following items are no longer part of the redesigned landing page and should remain removed:

- Fake “1,240+ problems solved” and “rating 2100” decorations
- Decorative sample profile metrics
- Oversized “unlock your true potential” messaging
- “Elite circle,” “dominate,” “ascend,” and similar high-pressure copy
- Pulsing background orbs and blur effects
- Rotating decorative icons
- Large glassmorphism containers
- Excessive gradients
- Duplicate “Guest mode” and “Connect” promotions
- Trending handle chips unless they are backed by real popularity data
- Notification UI until a notification system exists
- Repeated calls to action leading to the same dashboard page
- Marketing-heavy footer wording

## Navigation Cleanup

The full navigation is currently broad for a mature first product. Recommended grouping:

### Keep in primary navigation

- Overview
- Analytics
- Problems
- Contests
- Compare
- Compiler

### Move under Productivity

- Goals
- Notes
- Bookmarks

### Move under Account

- Profile
- Submissions
- Settings

## Recommended Future Updates

### Data and functionality

- Replace demo values with real Codeforces metrics.
- Add robust database setup instructions and migration validation.
- Add Redis only when a real Redis service is configured.
- Make compiler availability visible when Judge0 is configured.
- Complete or remove the notification feature.
- Improve authentication and account-management states.

### Visual system

- Define a single spacing scale.
- Define one or two consistent border radius levels.
- Use consistent card borders and elevation.
- Replace broad gradients with neutral backgrounds and selective accent colors.
- Standardize heading weights and uppercase label usage.
- Limit page animation to useful transitions.
- Improve table density on desktop and readability on mobile.

### Content

- Replace promotional wording with concise descriptions of outcomes.
- Add page-level descriptions for every major product area.
- Provide clear empty states for unauthenticated users.
- Add meaningful onboarding rather than repeated generic calls to action.
- Remove claims that cannot be measured or verified.

### Engineering

- Add end-to-end smoke tests for the main user journey.
- Add route tests for authentication and guest mode.
- Add component tests for search and account navigation.
- Review `npm audit` findings and address dependency vulnerabilities selectively.
- Upgrade to Prisma 7/8 after migrating to `prisma.config.ts`.
- Upgrade ESLint and TypeScript only after compatible Next.js plugin support is available.
- Remove unused or duplicated UI components.

## Validation

The following checks passed after the changes:

- `npm run build`
- `npm test` with 27 passing tests
- ESLint error validation with `npx eslint . --quiet`
- Prisma client generation with Prisma `6.19.3`

The build only reports environment configuration warnings when variables such as session credentials are not supplied. The dummy `.env` currently removes those warnings.
