import type { ProductType } from "@/lib/kontent/models/types/product-type.generated";

export function getProductSlug(product: ProductType): string {
  return product.elements.untitled_url_slug?.value ?? product.system.codename;
}

export function getProductTitle(product: ProductType): string {
  return product.elements.product_name?.value?.trim() || product.system.codename;
}

export function getPrimaryProductImageUrl(product: ProductType): string | undefined {
  const imgs = product.elements.product_images_new?.value;
  return imgs?.[0]?.url;
}

export function getProductGalleryAssets(product: ProductType) {
  return product.elements.product_images_new?.value ?? [];
}

/** `product_price` is a text element in the retail model; parse a number for cart and display. */
export function parseProductPrice(product: ProductType): number | undefined {
  const raw = product.elements.product_price?.value?.trim();
  if (raw) {
    const n = parseFloat(raw.replace(/[^0-9.]/g, ""));
    if (!Number.isNaN(n)) return n;
  }
  const compare = product.elements.compare_at_price?.value;
  if (typeof compare === "number") return compare;
  return undefined;
}

/** Plain-text excerpt from rich text `short_description`. */
export function getProductExcerpt(product: ProductType): string {
  const html = product.elements.short_description?.value;
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getCategoryTermLabels(product: ProductType): string {
  const terms = product.elements.product_category_tax?.value;
  if (!terms?.length) return "";
  return terms.map((t) => t.name).filter(Boolean).join(", ");
}

export function getAvailabilityLabel(product: ProductType): string | undefined {
  const opts = product.elements.availability_status?.value;
  if (!opts?.length) return undefined;
  return opts.map((o) => o.name).join(", ");
}
