# Hatef Rostamkhani — Systems Observatory

A production-oriented, English-first personal portfolio for CTO and Head of Engineering opportunities. The interface combines semantic, server-rendered résumé content with an optional procedural WebGL narrative.

Live site: [hatef.co](https://hatef.co)

## Run locally

```bash
npm ci
npm run dev
```

Open `http://127.0.0.1:3000`; the root route redirects to `/en`.

## Run with Docker

```bash
docker compose up --build -d
```

Open `http://127.0.0.1:3000/en`. To change the published port or canonical URL, copy `.env.example` to `.env` and edit its values.

Useful commands:

```bash
docker compose ps
docker compose logs -f portfolio
docker compose down
```

Production validation:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

The scripts use Next.js' Webpack path because the native Turbopack binding on the original Windows development machine could not be loaded. Next.js automatically uses its WASM compiler fallback there.

## Published routes

- `/en`
- `/en/work/behravan-quickhands`
- `/en/work/tsetab`
- `/en/work/hatef-ir`

Persian is registered as a planned RTL locale in the content model but is intentionally unpublished.

## Architecture

- `src/content`: typed, résumé-derived content and locale registry.
- `src/components/observatory`: procedural R3F scene, scroll formations, adaptive quality, effects preference, WebGL lifecycle, and SVG fallback.
- `src/components/site`: semantic homepage/case-study UI and GSAP orchestration.
- `src/app`: App Router pages, metadata, JSON-LD, sitemap, robots, icon, and generated Open Graph image.
- `tests`: Vitest content safeguards and Playwright route, accessibility, fallback, SEO, keyboard, and responsive checks.

Set `NEXT_PUBLIC_SITE_URL` when deploying somewhere other than `https://hatef.co`.

## Container publishing

The workflow in `.github/workflows/container.yml` validates the project and builds an OCI image for `linux/amd64` and `linux/arm64`.

- Pull requests run validation and a container build without publishing.
- Pushes to `main` publish `main`, `latest`, and `sha-<commit>` tags.
- tags such as `v1.2.3` publish semantic-version tags.
- `workflow_dispatch` supports a manual rebuild from the Actions tab.

Images are published as:

```text
ghcr.io/<github-owner>/<repository>:latest
```

GitHub creates a new package as private. After the first successful workflow run, open the package settings and change its visibility to **Public**. This is a one-time GitHub setting; a public GHCR package cannot later be changed back to private.

The workflow uses the repository-scoped `GITHUB_TOKEN`; no registry password or personal access token is required. An optional repository variable named `NEXT_PUBLIC_SITE_URL` can override the default `https://hatef.co` build argument.

Every published image includes an SBOM, BuildKit provenance, and a GitHub-signed build attestation. Verify a published image with:

```bash
gh attestation verify oci://ghcr.io/<github-owner>/<repository>:latest -R <github-owner>/<repository>
```

### Deploy the published image

On the production server, set the image in `.env`:

```dotenv
PORTFOLIO_IMAGE=ghcr.io/<github-owner>/<repository>:latest
HOST_BIND_ADDRESS=127.0.0.1
HOST_PORT=3000
NEXT_PUBLIC_SITE_URL=https://hatef.co
```

The default bind address exposes port 3000 only to a reverse proxy running on the same server. Set `HOST_BIND_ADDRESS=0.0.0.0` only when the application must be reached directly from another machine and the firewall is configured accordingly.

Then pull and replace the running container:

```bash
docker compose pull portfolio
docker compose up -d --no-build portfolio
```

For a reproducible release, deploy the digest printed in the GitHub Actions summary instead of a mutable tag.

`NEXT_PUBLIC_SITE_URL` is compiled into Next.js metadata during the image build. Changing only the runtime environment variable does not rewrite already-generated canonical URLs.

## Browser tests

Install Playwright browsers and run:

```bash
npx playwright install
npm run test:e2e
```

If the Playwright CDN is unavailable but system Chrome is installed on Windows:

```powershell
$env:PLAYWRIGHT_USE_SYSTEM_CHROME='1'
npx playwright test --project=desktop-chromium
```

## Content policy

`Hatef_Rostamkhani_CTO_Technical_Architect.pdf` is the source of truth. Metrics retain project scope and qualifiers; the implementation deliberately keeps TSETAB's 2M+ portfolio users separate from Baham's reported daily-active-user figure.

The résumé PDF intentionally includes the owner's current contact details. Local `.env` files, credentials, deployment keys, and server configuration must never be committed; only `.env.example` belongs in the public repository.

## License

This repository is public for portfolio review, but no open-source license is granted. Copyright remains with Hatef Rostamkhani except for third-party dependencies under their respective licenses. GitHub users retain the limited viewing and forking rights provided by GitHub's Terms of Service.
