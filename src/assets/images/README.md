# Placeholder Food Photography Assets

All images currently stored in `src/assets/images/` are high-resolution representative food photography placeholders (bespoke studio compositions and Creative Commons food imagery) structured for easy replacement with actual store photographs from **Srirangam Home Foods (KPHB Colony, Hyderabad)**.

To replace any product or editorial image with an authentic store photograph:
1. Keep the exact filename (e.g., `prod-ariselu.jpg`, `hero-feast.jpg`, `festive-platter.jpg`).
2. Recommended aspect ratio: `4:3` (minimum `800 x 600 px`).
3. No code changes in `src/data/products.ts` or components are required when keeping the same filenames; alternatively, update the imports in `src/data/products.ts` and `src/data/categories.ts` and set `isPlaceholderImage: false` on updated items.
