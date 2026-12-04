# Contributing

Thanks for helping improve MangoTalk. Keep changes focused and include tests for behavior that can regress.

## Development

1. Install Node.js 20.9 or newer and pnpm 12.10.1.
2. Run `pnpm install --frozen-lockfile` and configure `.env` from `.env.example`.
3. Run `pnpm dev` to start the web client.

## Before Opening a Pull Request

- Run `pnpm lint`, `pnpm typecheck`, and `pnpm test`.
- Describe user-visible changes and any configuration changes.
- Do not commit `.env`, credentials, generated output, or unrelated formatting changes.
- Keep dependencies aligned with the lockfile and include lockfile changes when dependencies change.

## Pull Requests

Use a descriptive title, explain the reason for the change, and link related issues. Keep reviewable changes small; screenshots are useful for visual changes.