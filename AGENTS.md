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

Next.js (App Router) + TypeScript, Tailwind CSS v4 (PostCSS), Biome, pnpm,
deployed on Vercel. New packages go through the `add-dependency` skill.

## Architecture decisions

- The 3D scene uses the papercraft kit's own imperative harness (it owns the
  renderer and the animation loop), not react-three-fiber: the two would
  fight over the loop.
- React owns the UI only. The scene is created once in a client component
  loaded with `dynamic(..., { ssr: false })`; the kit touches `window`,
  `document` and WebGL.

## Commits

- Author: Ramy Chu. Add the `Co-Authored-By` trailer for the agent that helped.
- Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`), review-sized.
