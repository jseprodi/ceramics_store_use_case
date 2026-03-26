import { getProductBySlug } from "@/lib/kontent/queries";
import {
  getCategoryTermLabels,
  getPrimaryProductImageUrl,
  getProductGalleryAssets,
  getProductTitle,
  getAvailabilityLabel,
  parseProductPrice,
} from "@/lib/kontent/product-helpers";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import Link from "next/link";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-zinc-500">Product not found.</p>
        <Link
          href="/products"
          className="inline-flex text-sm text-black underline underline-offset-4"
        >
          Back to products
        </Link>
      </div>
    );
  }

  const mainImageUrl = getPrimaryProductImageUrl(product);
  const gallery = getProductGalleryAssets(product);
  const price = parseProductPrice(product);
  const longHtml = product.elements.long_description?.value;
  const categoriesLabel = getCategoryTermLabels(product);
  const availability = getAvailabilityLabel(product);

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div className="space-y-3">
        {mainImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mainImageUrl}
            alt=""
            className="h-80 w-full rounded-lg object-cover md:h-full"
          />
        ) : (
          <div className="flex h-80 w-full items-center justify-center rounded-lg bg-zinc-100 text-xs text-zinc-400">
            No image
          </div>
        )}
        {gallery.length > 1 ? (
          <div className="flex gap-2 overflow-x-auto">
            {gallery.slice(1).map((asset, idx) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={idx}
                src={asset.url}
                alt={asset.description ?? ""}
                className="h-20 w-20 rounded object-cover"
              />
            ))}
          </div>
        ) : null}
      </div>

      <div className="space-y-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">{getProductTitle(product)}</h1>
          {typeof price === "number" && (
            <p className="text-lg font-semibold">${price.toFixed(2)}</p>
          )}
        </div>
        {product.elements.short_description?.value ? (
          <div
            className="text-sm leading-relaxed text-zinc-700 [&_p]:mb-3"
            dangerouslySetInnerHTML={{ __html: product.elements.short_description.value }}
          />
        ) : null}
        {longHtml ? (
          <div
            className="text-sm leading-relaxed text-zinc-700 [&_p]:mb-3"
            dangerouslySetInnerHTML={{ __html: longHtml }}
          />
        ) : (
          <p className="text-sm text-zinc-500">
            No long description yet. Add one in Kontent.ai.
          </p>
        )}
        <div className="space-y-1 text-xs text-zinc-500">
          {categoriesLabel ? <p>Categories: {categoriesLabel}</p> : null}
          {availability ? <p>Availability: {availability}</p> : null}
        </div>
        {typeof price === "number" && (
          <AddToCartButton
            productId={product.system.id}
            name={getProductTitle(product)}
            price={price}
            imageUrl={mainImageUrl}
          />
        )}
      </div>
    </div>
  );
}
