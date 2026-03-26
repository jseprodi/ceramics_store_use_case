import { isKontentConfigured } from "./config";
import { getDeliveryClient } from "./deliveryClient";
import type { PageType } from "@/lib/kontent/models/types/page-type.generated";
import type { ProductType } from "@/lib/kontent/models/types/product-type.generated";

export type { ProductType, PageType };

export type Category = {
  codename: string;
  name: string;
};

export type GetProductsOptions = {
  categoryCodename?: string;
  limit?: number;
  skip?: number;
  /** Newest first (e.g. home “featured” strip). Default for catalog is name A–Z. */
  sort?: "recent" | "name";
};

export async function getProducts(options?: GetProductsOptions) {
  if (!isKontentConfigured()) {
    return [] as ProductType[];
  }

  const client = await getDeliveryClient();
  let query = client.items<ProductType>().type("product");

  if (options?.categoryCodename) {
    query = query.containsFilter("elements.product_category_tax", [options.categoryCodename]);
  }

  if (options?.sort === "recent") {
    query = query.orderByDescending("system.last_modified");
  } else {
    query = query.orderByAscending("elements.product_name");
  }

  if (typeof options?.limit === "number") {
    query = query.limitParameter(options.limit);
  }

  if (typeof options?.skip === "number") {
    query = query.skipParameter(options.skip);
  }

  const response = await query.toPromise();
  return response.data.items;
}

export async function getProductBySlug(slug: string) {
  if (!isKontentConfigured()) {
    return null;
  }

  const client = await getDeliveryClient();

  const response = await client
    .items<ProductType>()
    .type("product")
    .equalsFilter("elements.untitled_url_slug", slug)
    .depthParameter(2)
    .limitParameter(1)
    .toPromise();

  return response.data.items[0] ?? null;
}

export async function getCategories() {
  if (!isKontentConfigured()) {
    return [];
  }

  const client = await getDeliveryClient();

  const response = await client.taxonomy("product_categories").toPromise();
  const terms = response.data.taxonomy.terms ?? [];

  const flatten = (items: { codename: string; name: string; terms?: unknown[] }[], acc: Category[] = []): Category[] => {
    for (const term of items) {
      acc.push({ codename: term.codename, name: term.name });
      if (term.terms?.length) {
        flatten(term.terms as { codename: string; name: string; terms?: unknown[] }[], acc);
      }
    }
    return acc;
  };

  return flatten(terms);
}

export async function getPageBySlug(slug: string) {
  if (!isKontentConfigured()) {
    return null;
  }

  const client = await getDeliveryClient();
  const response = await client
    .items<PageType>()
    .type("page")
    .equalsFilter("elements.untitled_url_slug", slug)
    .depthParameter(1)
    .limitParameter(1)
    .toPromise();

  return response.data.items[0] ?? null;
}
