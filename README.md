# paper-town

A pop-up paper town editor in the browser. Pieces are printed on canvas at
load time and stand up on hinges like a pop-up book.

Work in progress.

## Development

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. It redirects to `/en` or `/zh` by your
browser language.

| Script           | What it does                              |
| ---------------- | ----------------------------------------- |
| `pnpm dev`       | Start the dev server                      |
| `pnpm build`     | Production build                          |
| `pnpm lint`      | Biome lint, format and import-order check |
| `pnpm format`    | Format with Biome                         |
| `pnpm typecheck` | TypeScript check                          |

## Stack

Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn/ui (Base UI, lucide),
next-intl (British English and Traditional Chinese), Biome, pnpm, Vercel.

## Credits

- The paper rendering kit comes from
  [xikhar/papercraft](https://github.com/xikhar/papercraft) (MIT).
- Agent skills in `.claude/skills/` are listed with their sources in
  [`.claude/skills/README.md`](.claude/skills/README.md).
