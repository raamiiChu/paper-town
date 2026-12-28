# Paper Town

A pop-up paper town editor: place houses, trees and boats on a printed sheet
and watch them fold up, with day, dusk and night light. Built on the
[papercraft](https://github.com/xikhar/papercraft) kit (MIT).

## Working together

- Reply in Taiwanese Traditional Chinese; keep technical terms in English.
- If a request is unclear, ask before implementing.
- When suggesting a refactoring while reviewing code, name it (Extract
  Function, Rename Variable, …, from Fowler's _Refactoring_). Do not refactor
  as a side effect of other tasks.

## Commands

- `pnpm dev`, `pnpm build`
- `pnpm lint` (Biome: lint, format and import order), `pnpm format`
- `pnpm typecheck`

Run `pnpm lint && pnpm typecheck && pnpm build` before committing.

## Stack

Next.js (App Router) + TypeScript, Tailwind CSS v4 (PostCSS), shadcn/ui on
Base UI with lucide icons, Biome, pnpm, deployed on Vercel. New packages go
through the `add-dependency` skill.

## Architecture decisions

- The 3D scene uses the papercraft kit's own imperative harness (it owns the
  renderer and the animation loop), not react-three-fiber: the two would
  fight over the loop.
- React owns the UI only. The scene is created once in a client component
  loaded with `dynamic(..., { ssr: false })`; the kit touches `window`,
  `document` and WebGL.

## UI

- Avoid unnecessary secondary labels and descriptions. Let the layout do the
  explaining.
- Before adding a subtitle, helper line, status tag or hint, check whether
  position, grouping or the control itself already says it; add it only if
  removing it would leave the user unsure what to do.
- Components come from shadcn/ui (`base-nova` style, on Base UI, icons from
  lucide), set up in `components.json`. Add only the components a screen
  needs with `pnpm exec shadcn add <name>` (the pinned devDependency); they
  land in `src/components/ui/` and are ours to restyle.
- shadcn colours (`primary`, `muted`, `border`, ...) are mapped onto the
  Dusk palette in `src/app/globals.css`. Style with those or the Dusk tokens,
  never with literal colours.
- The app is always dark: `<html>` carries the `dark` class.

## Internationalisation

- next-intl with short locale prefixes in the URL: `/en/...` for `en-GB`
  and `/zh/...` for `zh-TW`; `en-GB` is the default. `src/proxy.ts` redirects `/` and unprefixed paths
  by the browser's `Accept-Language`.
- Locales are configured in `src/i18n/routing.ts`; messages live in
  `messages/en-GB.json` and `messages/zh-TW.json`, typed from the en-GB file.
  Add every key to both files.
- Never hard-code UI text in components: use `useTranslations` /
  `getTranslations`, and the `Link` from `@/i18n/navigation`, not
  `next/link`, so links keep the locale.
- Every page and layout under `src/app/[locale]/` calls
  `setupRouteLocale(locale)` from `@/i18n/setup-route-locale` (it validates
  the segment and calls `setRequestLocale`) so it can be rendered
  statically. Client Components do not call it.
- Shared scene URLs carry no locale (`/editor#...`): the proxy sends each
  visitor to their own language, and the browser keeps the `#` scene data
  across the redirect.
- English copy uses British spelling (colour, centre, initialise). Code
  identifiers use American spelling (`color`, `center`) to match three.js,
  CSS and the DOM.
- Chinese copy uses Taiwanese Traditional Chinese with 「」 quotes.

## Commits

- Author: Ramy Chu. Add the `Co-Authored-By` trailer for the agent that helped.
- Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`), review-sized.
