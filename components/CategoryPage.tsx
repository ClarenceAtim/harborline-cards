import Link from "next/link";
import { notFound } from "next/navigation";
import { activeCategories, categoryLabel } from "@/lib/products";
import { filterProducts } from "@/lib/shop";
import { categorySeo } from "@/lib/seo";
import { categoryGuides } from "@/lib/category-guides";
import { siteUrl } from "@/lib/config";
import ProductCard from "./ProductCard";

// One category's own page (e.g. /pokemon): the same product grid the old
// /shop?category=<slug> filter showed, with the intro paragraph from lib/seo.ts
// (categorySeo — edit the text there, not in this component).
export default function CategoryPage({ slug, page }: { slug: string; page: number }) {
  const cat = activeCategories().find((c) => c.slug === slug);
  if (!cat) notFound();

  const { items, total, page: safePage, totalPages } = filterProducts({ category: slug, page: String(page) });
  const seo = categorySeo[slug];
  const guide = categoryGuides[slug];
  const faqLd = guide ? { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: guide.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) } : null;
  const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl() }, { "@type": "ListItem", position: 2, name: "Shop", item: `${siteUrl()}/shop` }, { "@type": "ListItem", position: 3, name: categoryLabel(slug), item: `${siteUrl()}/${slug}` }] };
  const hrefFor = (p: number) => (p <= 1 ? `/${slug}` : `/${slug}?page=${p}`);

  return (
    <div className="container-x py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c") }} />
      {faqLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} /> : null}
      <nav aria-label="Breadcrumb" className="text-xs text-ink-faint">
        <Link href="/" className="hover:underline">Home</Link> /{" "}
        <Link href="/shop" className="hover:underline">Shop</Link> /{" "}
        <span>{categoryLabel(slug)}</span>
      </nav>
      <h1 className="mt-2 font-display text-3xl font-bold">{categoryLabel(slug)}</h1>
      <p className="mt-1 text-sm text-ink-soft" aria-live="polite">{total} product{total === 1 ? "" : "s"}</p>
      {seo && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">{seo.intro}</p>}

      <div className="mt-6">
        {items.length === 0 ? (
          <div className="rounded-lg border border-ink/10 bg-white p-10 text-center">
            <p className="font-semibold">{categoryLabel(slug)} products are coming soon.</p>
            <Link href="/shop" className="btn-primary mt-4">Browse all products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}

        {guide ? (
          <section className="mt-14 max-w-3xl" aria-labelledby="guide-h">
            <h2 id="guide-h" className="font-display text-2xl font-bold">{guide.heading}</h2>
            {guide.sections.map((section) => (
              <div key={section.title} className="mt-5">
                <h3 className="font-display text-lg font-bold">{section.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{section.body}</p>
              </div>
            ))}
            <h3 className="mt-8 font-display text-lg font-bold">Frequently asked questions</h3>
            {guide.faqs.map((faq) => (
              <div key={faq.question} className="mt-4">
                <p className="text-sm font-semibold">{faq.question}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{faq.answer}</p>
              </div>
            ))}
            <p className="mt-6 text-sm text-ink-soft">New to sealed cards? Read our <Link href="/blog" className="font-semibold text-harbor underline">collecting guides</Link> or see <Link href="/shipping-returns" className="font-semibold text-harbor underline">shipping & returns</Link> for Europe delivery details.</p>
          </section>
        ) : null}

        {totalPages > 1 && (
          <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-3 text-sm">
            {safePage > 1 ? <Link className="btn-ghost" href={hrefFor(safePage - 1)}>← Previous</Link> : <span />}
            <span>Page {safePage} of {totalPages}</span>
            {safePage < totalPages ? <Link className="btn-ghost" href={hrefFor(safePage + 1)}>Next →</Link> : <span />}
          </nav>
        )}
      </div>
    </div>
  );
}
