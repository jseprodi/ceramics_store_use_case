import {
  getProductExcerpt,
  getPrimaryProductImageUrl,
  getProductSlug,
  getProductTitle,
  parseProductPrice,
} from "@/lib/kontent/product-helpers";
import { getProducts, getCategories } from "@/lib/kontent/queries";
import Link from "next/link";

type ProductsPageProps = {
  searchParams?: Promise<{ category?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const category = searchParams ? (await searchParams).category : undefined;

  const [products, categories] = await Promise.all([
    getProducts({ categoryCodename: category }),
    getCategories(),
  ]);

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight">All ceramics</h1>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-medium text-zinc-500">Filter:</span>
          <Link
            href="/products"
            className={`rounded-full border px-3 py-1 ${
              !category
                ? "border-black bg-black text-white"
                : "border-zinc-200 hover:bg-zinc-100"
            }`}
          >
            All
          </Link>
          {categories.map((c) => (
            <Link
              key={c.codename}
              href={`/products?category=${c.codename}`}
              className={`rounded-full border px-3 py-1 ${
                category === c.codename
                  ? "border-black bg-black text-white"
                  : "border-zinc-200 hover:bg-zinc-100"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>

      {products.length === 0 ? (
        <p className="text-sm text-zinc-500">
          No products found{category ? ` in category "${category}"` : ""}.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {products.map((product) => {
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
                    <h2 className="truncate text-sm font-medium">{getProductTitle(product)}</h2>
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
    </div>
  );
}
