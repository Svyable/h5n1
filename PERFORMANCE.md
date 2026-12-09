# Display performance measurements

Run on a local static server (from the repository root):

```sh
npm install --no-save --no-package-lock playwright@1.56.1
npx playwright install chromium
python3 -m http.server 8765 --bind 127.0.0.1 --directory docs
```

In a second terminal: `node tests/browser-performance.mjs`.

The browser CI runs this after the smoke tests and uploads the JSON report. The measurement uses a fixed non-biological synthetic coastline, Chromium headless, viewport 1280 × 900 and device scale factor 1. Three startup-to-visible samples and five canvas draw measurements for each rendering quality are collected. These are elapsed CPU-side draw durations, not frame rates, GPU completion times, cold-cache guarantees or full-map performance. Compare like-for-like environments; do not use this fixture to claim physical GPU or real-world performance. No pass/fail speed budget is imposed before a meaningful baseline exists.

For a manually staged real basemap, the in-app System status shows the last measured canvas draw duration and backing pixel dimensions. The map uses on-demand animation-frame scheduling, cached graticule coordinates and bounded backing resolution. These features change presentation only.

Reference: [God's Eye View performance documentation](https://github.com/bilawalsidhu/gods-eye-view/blob/main/docs/PERFORMANCE.md).
