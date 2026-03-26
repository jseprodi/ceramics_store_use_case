import Link from "next/link";
import { isKontentConfigured } from "@/lib/kontent/config";
import {
  getProductExcerpt,
  getPrimaryProductImageUrl,
  getProductSlug,
  getProductTitle,
  parseProductPrice,
} from "@/lib/kontent/product-helpers";
import { getProducts, getCategories } from "@/lib/kontent/queries";

export default async function Home() {
  const [featuredProducts, categories] = await Promise.all([
    getProducts({ sort: "recent", limit: 4 }),
    getCategories(),
  ]);

  return (
    <div className="flex w-full flex-col gap-10">
      {!isKontentConfigured() ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          Set <code className="rounded bg-white px-1">KONTENT_ENVIRONMENT_ID</code> in{" "}
          <code className="rounded bg-white px-1">.env.local</code> (see{" "}
          <code className="rounded bg-white px-1">.env.example</code>) to load your storefront
          content from Kontent.ai.
        </p>
      ) : null}
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight">
          Handcrafted ceramics for everyday rituals
        </h1>
        <p className="max-w-xl text-sm text-zinc-600">
          Browse a curated selection of mugs, bowls, plates, and vases – all
          managed in Kontent.ai and rendered with Next.js.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center rounded-full bg-black px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
        >
          View all products
        </Link>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Featured pieces</h2>
        {featuredProducts.length === 0 ? (
          <p className="text-sm text-zinc-500">
            No products yet. Add products in Kontent.ai (content type `product`).
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {featuredProducts.map((product) => {
              const imageUrl = getPrimaryProductImageUrl(product);
              const price = parseProductPrice(product);
              return (
                <Link
                  key={product.system.id}
                  href={`/products/${getProductSlug(product)}`}
                  className="group flex flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white"
                >
                  {imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={imageUrl}
                      alt=""
                      className="h-48 w-full object-cover transition-transform group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-48 w-full items-center justify-center bg-zinc-100 text-xs text-zinc-400">
                      No image
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-1 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="truncate text-sm font-medium">{getProductTitle(product)}</h3>
                      {typeof price === "number" && (
                        <span className="shrink-0 text-sm font-semibold">${price.toFixed(2)}</span>
                      )}
                    </div>
                    <p className="line-clamp-2 text-xs text-zinc-500">{getProductExcerpt(product)}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Browse by category</h2>
        {categories.length === 0 ? (
          <p className="text-sm text-zinc-500">
            No categories found. Configure the `product_categories` taxonomy in Kontent.ai.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Link
                key={category.codename}
                href={`/products?category=${category.codename}`}
                className="rounded-full border border-zinc-200 px-3 py-1 text-xs hover:bg-zinc-100"
              >
                {category.name}
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
