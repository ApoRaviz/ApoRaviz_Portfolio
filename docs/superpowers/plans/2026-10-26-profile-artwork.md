# Profile Artwork Trial

## Approved direction

The user approved the static poster concept, asked for a more visible RAVIZ wordmark, and then requested integration into the main application. Replace the simple centered character with a layered Profile poster: oversized APO/RAVIZ behind the full transparent character, an orange diagonal accent, and the existing chapter heading below the wordmark. RAVIZ uses a 2px light-orange outline and 22% orange fill. Keep the biography, contact links, and original Margin Notes below the poster.

The reference was Kigo Studio's public static share image and its illustration/type layering, adapted to the existing black/orange book palette without copying assets. The earlier centered-character layout and standalone HTML mockup are superseded by the integrated Profile. Work was prepared on `feat/profile-artwork`; on 26 October 2026, the user approved merging it into local `main`. Remote publishing is outside this integration step.

## Implementation and verification

- [x] Encode the user-supplied PNG as 640px and 960px WebP assets in `public/images/`, preserving proportions and content; leave the original outside the repository untouched.
- [x] Store asset paths, dimensions, and alt text in `PortfolioDataService`. Use a frameless image with responsive sources, reserved dimensions, and lazy loading.
- [x] Integrate the approved poster into AboutComponent; keep copy in PortfolioDataService and expose a working Meet the person anchor to the biography below. Preserve contact links and all original profile copy.
- [x] Build with SSR/prerender and run the existing tests. No new unit tests are needed for this static visual change.
- [x] Inspect 375, 768, 1024, and 1440px layouts, image loading, overflow, focus navigation, and reduced motion. Save screenshots locally and update `docs/progress.md`.

The source PNG already contains transparency, and the WebP exports preserve it. Remove the CSS white image background and ivory frame; do not edit the character. An unnecessary background-extraction request was stopped after the user clarified the source. No generated image is used. No dependencies, new chapter, or animation are needed. Assets use relative URLs to support the existing deployment base path.

## Results

- Commit `eee6c05` was merged into local `main` by fast-forward on 26 October 2026 after independent review found no actionable issues. Tests (9/9) and the production SSR/prerender build passed again on `main`. This integration has not been pushed.
- WebP outputs: 640 × 852 (201,228 bytes) and 960 × 1278 (348,366 bytes), down from the supplied 20,999,152-byte PNG. The original art is not copied into the website.
- `npm run test:ci`: 9/9 passing. `npm run build`: passing, including SSR bundles and one prerendered route.
- Browser checks after integration: all four widths (375/768/1024/1440) load the poster within the viewport; all eight real chapter choices, next/previous controls, keyboard Enter, and the biography anchor work. The actual book folio reflects the selected chapter. Reduced motion is respected, and no new animation is added. Tests 9/9 and production build/prerender passed again.
- Screenshots, optimization script, and browser checks: `tmp/profile-review/` (local, git-ignored). Use `integrated-desktop.png`, `integrated-375.png`, and `integrated-results.json` for the current application; older screenshots and `poster-concept.html` are design iterations only.
