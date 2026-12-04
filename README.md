# MangoTalk

MangoTalk is an open-source real-time messaging application for direct and group conversations, community rooms, and voice calls. The web client uses Next.js App Router, React, TypeScript, and Tailwind CSS; a Tauri shell is also included.

## Requirements

- Node.js 20.9 or newer
- pnpm 12.10.1 (Corepack is recommended)
- A MangoTalk backend for authenticated features

## Getting Started

```bash
corepack enable
pnpm install --frozen-lockfile
cp .env.example .env
```

Set the environment variables described below, then start the client:

```bash
pnpm dev
```

Open <http://localhost:3000>. `pnpm preview` starts the local visual preview; do not enable preview mode in production. For the Tauri development shell, use `pnpm tauri:preview`.

## Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `BACKEND_URL` | Yes | Server-only URL for the backend, reachable from the Next.js server/container. |
| `NEXT_PUBLIC_SOCKET_URL` | Yes for realtime | Browser-facing Socket.IO service URL. |
| `NEXT_PUBLIC_LIVEKIT_URL` | Yes for voice | Browser-facing LiveKit server URL; it is not a secret. |
| `GOOGLE_CLIENT_ID` | For Drive Picker | Google OAuth client ID returned to the browser. |
| `GOOGLE_API_KEY` | For Drive Picker | Browser-visible API key; restrict by allowed origin and API in Google Cloud. |
| `GOOGLE_APP_ID` | For Drive Picker | Google project/app ID returned to the browser. |
| `GIF_KEY` | For GIF search | Server-only Giphy API key. |
| `PREVIEW_MODE` | Optional | Local-only preview mode; leave disabled in production. |

The frontend does not call the backend directly, so `NEXT_PUBLIC_BACKEND_URL` is not used. Never put secrets in variables prefixed with `NEXT_PUBLIC_`.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start Next.js development server. |
| `pnpm preview` | Start the local visual preview mode. |
| `pnpm lint` | Run ESLint. |
| `pnpm typecheck` | Run TypeScript without emitting files. |
| `pnpm test` | Run Vitest tests. |
| `pnpm build` | Create the production build. |
| `pnpm start` | Serve the production build. |
| `pnpm tauri:preview` | Start the Tauri desktop shell in development. |

## Project Structure

- `src/app`: App Router pages, layouts, actions, and route boundaries
- `src/components`: reusable atoms, molecules, organisms, and templates
- `src/contexts` and `src/hooks`: session, socket, voice, and UI state
- `src/lib` and `src/types`: API clients, utilities, validation, and domain types
- `src-tauri`: Tauri desktop application
- `public`: static assets

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Run lint, typecheck, and tests locally. Please report security issues privately as described in [SECURITY.md](SECURITY.md).
