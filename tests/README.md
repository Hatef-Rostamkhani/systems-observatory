# QA guide

## Automated checks

- `npm test` runs fast Vitest content-integrity tests.
- `npm run test:e2e` starts Next.js and runs the Playwright matrix in Chromium, Firefox, WebKit, Pixel 5, and iPhone 13 profiles.
- Use `npx playwright test --project=desktop-chromium` for a quick local pass.
- Set `PLAYWRIGHT_BASE_URL=https://preview.example.com` to test an already-deployed build.
- Install browser binaries once with `npx playwright install` (or `npx playwright install --with-deps` in CI).

Failed E2E runs retain screenshots, video, traces, and the full Axe report under `test-results/`; open the HTML summary with `npx playwright show-report`.

## Manual release checklist

- [ ] Review the narrative and every metric against the source resume; confirm that TSETAB is not described as having “2M+ daily active users.”
- [ ] Verify email, PDF download, GitHub, canonical, Open Graph, and all three shareable case-study links on the production domain.
- [ ] Navigate the entire page with keyboard only: skip link, navigation, effects toggle, cards, and CTAs have visible focus and logical order.
- [ ] Check at 320, 375, 768, and 1440px: no clipped text, horizontal scrolling, hidden controls, or scroll trapping.
- [ ] Enable reduced motion and data saving; verify the static SVG/CSS fallback, readable content, and no persistent animation.
- [ ] Test effects on/off, tab visibility changes, offscreen scene pausing, WebGL context loss, and page restoration.
- [ ] Check contrast, zoom to 200%, screen-reader landmarks/headings, descriptive link names, and decorative-canvas hiding.
- [ ] Review Chrome, Edge, Firefox, Safari, iOS, and Android; target smooth 60fps desktop and a stable 30fps mobile.
- [ ] Run Lighthouse on a production build and confirm LCP <= 2.5s, INP <= 200ms, and CLS <= 0.1.
- [ ] Confirm `/fa` remains unpublished until translation and RTL review are complete.
