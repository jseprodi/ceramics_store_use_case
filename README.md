## Ceramics Storefront (Kontent.ai + Next.js)

This app is a ceramics storefront powered by [Kontent.ai Delivery SDK](https://github.com/kontent-ai/delivery-sdk-js), [Management SDK](https://github.com/kontent-ai/management-sdk-js), and [Model Generator](https://github.com/kontent-ai/model-generator-js), built with the Next.js App Router and Tailwind CSS.

### 1. Environment setup

1. Copy `.env.example` to `.env.local` and fill in values from your Kontent.ai project:

   - `KONTENT_ENVIRONMENT_ID`
   - `KONTENT_DELIVERY_API_KEY` (optional, public delivery key)
   - `KONTENT_PREVIEW_API_KEY` (optional, for preview mode)
   - `KONTENT_SECURE_API_KEY` (optional, for secured Delivery API)
   - `KONTENT_MANAGEMENT_API_KEY` (for model generation and scripts)

2. Ensure your Kontent.ai environment contains at least:

   - `product` content type (with fields like `title`, `slug`, `description`, `price`, `main_image`, `gallery`, `category`, `stock`, `featured`)
   - `category` taxonomy
   - Optional: `page` content type for marketing pages at `/{slug}` (e.g. `title`, `slug`, rich text `body` — align element codenames in `queries.ts` if yours differ)

Without `KONTENT_ENVIRONMENT_ID`, the app still builds and runs; the home page shows a reminder to configure `.env.local`.

### 2. Install dependencies

From the project root:

```bash
npm install
```

### 3. Generate Kontent.ai models (optional but recommended)

The model generator uses the Management API to generate strongly typed models for the Delivery SDK:

```bash
npm run kontent:generate
```

The script loads `.env` and then `.env.local` (same idea as Next.js), so variables like `KONTENT_ENVIRONMENT_ID` do not need to be exported manually in the shell.

Models are written to `src/lib/kontent/models` (see `system/main.system.generated.ts` for `CoreClientTypes` and `CoreDeliveryClient`). The storefront imports these types directly in `deliveryClient.ts` and `queries.ts`.

If a future `kontent:generate` overwrites `models/index.ts` with `export * from "...generated.ts"` paths and the build errors on `.ts` extensions, remove the `.ts` suffix from those export paths (or enable `allowImportingTsExtensions` in `tsconfig.json`).

### 4. Run the development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser:

- Home page shows featured products and category filters.
- `/products` lists all products with optional `?category=<codename>` filtering.
- `/products/[slug]` shows a product detail page with **Add to cart** (header shows cart count).
- `/cart` shows a simple client-side cart and demo checkout form.
- `/{slug}` resolves CMS pages of type `page` when `elements.slug` matches (e.g. `/about`). Product URLs stay under `/products/...`.

### 5. Preview mode

Preview mode is controlled with a cookie and wired into the Delivery client:

- Enable preview (sets `__kontent_preview` cookie) and redirect:

  ```text
  /api/preview?redirect=/products
  ```

- Disable preview:

  ```text
  /api/exit-preview?redirect=/products
  ```

When preview is active, the Delivery client uses the preview API key and `usePreviewMode`.

### 6. Management SDK utilities

There is a small example script using the Management SDK:

- `npm run kontent:list-items` – lists the first 20 content items from your Kontent.ai environment.

You can add more scripts in `scripts/` that reuse the same environment variables.
