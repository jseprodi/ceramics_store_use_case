import { getPageBySlug } from "@/lib/kontent/queries";
import Link from "next/link";
import { notFound } from "next/navigation";

type CmsPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CmsPage({ params }: CmsPageProps) {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const title = page.elements.untitled_text?.value?.trim() || page.system.codename;
  const assets = page.elements.untitled_asset?.value ?? [];

  return (
    <article className="max-w-2xl">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      {assets.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-3">
          {assets.map((asset, idx) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={idx}
              src={asset.url}
              alt={asset.description ?? ""}
              className="max-h-64 rounded-lg object-cover"
            />
          ))}
        </div>
      ) : null}
      <p className="mt-8 text-xs text-zinc-400">
        <Link href="/" className="underline underline-offset-4">
          Back to home
        </Link>
      </p>
    </article>
  );
}
