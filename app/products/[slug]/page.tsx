import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, getProduct, categoryLabel, categoryHref } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { siteUrl } from "@/lib/config";
import ProductImage from "@/components/ProductImage";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import { formatGuides } from "@/lib/category-guides";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Product not found" };
  return {
    title: p.seoTitle,
    description: p.seoDescription,
    alternates: {
      canonical: `/products/${p.slug}`,
      languages: { en: `/products/${p.slug}`, "x-default": `/products/${p.slug}` },
    },
    openGraph: {
      type: "website",
      locale: "en_IE",
      title: p.seoTitle,
      description: p.seoDescription,
      url: `/products/${p.slug}`,
      ...(p.image ? { images: [{ url: p.image, alt: p.name }] } : {}),
    },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const soldOut = p.stock <= 0 || p.availability !== "in_stock";
  const related = products
    .filter((x) => x.id !== p.id && (x.category === p.category))
    .sort((a, b) => Number(b.set === p.set) - Number(a.set === p.set))
    .slice(0, 4);
  const gallery = p.gallery.length ? p.gallery : [""];

  // Structured data: price/availability mirror the catalog exactly. No ratings or reviews.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    brand: { "@type": "Brand", name: p.brand },
    description: p.description,
    sku: p.id,
    ...(p.image ? { image: [`${siteUrl()}${p.image}`] } : {}),
    offers: {
      "@type": "Offer",
      url: `${siteUrl()}/products/${p.slug}`,
      priceCurrency: "EUR",
      price: p.price.toFixed(2),
      availability: soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: "50.00", currency: "EUR" },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "EU" },
      },
    },
  };

  const formatGuide = formatGuides[p.boxType];
  const breadcrumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl() }, { "@type": "ListItem", position: 2, name: "Shop", item: `${siteUrl()}/shop` }, { "@type": "ListItem", position: 3, name: categoryLabel(p.category), item: `${siteUrl()}${categoryHref(p.category)}` }, { "@type": "ListItem", position: 4, name: p.name, item: `${siteUrl()}/products/${p.slug}` }] };
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
    { "@type": "Question", name: `Is ${p.name} factory sealed?`, acceptedAnswer: { "@type": "Answer", text: "Yes. Harborline Cards lists sealed products only. Availability is confirmed by the seller when your order request is reviewed." } },
    { "@type": "Question", name: "How much is shipping within Europe?", acceptedAnswer: { "@type": "Answer", text: "Europe shipping is €50 flat per order, delivery in about 3 days, with import tax included." } },
    { "@type": "Question", name: "How do I pay?", acceptedAnswer: { "@type": "Answer", text: "Submit an order request and the seller emails SEPA bank transfer instructions after reviewing it. Nothing is charged online." } },
  ] };

  return (
    <div className="container-x py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
      <nav aria-label="Breadcrumb" className="text-xs text-ink-faint">
        <Link href="/" className="hover:underline">Home</Link> /{" "}
        <Link href="/shop" className="hover:underline">Shop</Link> /{" "}
        <Link href={categoryHref(p.category)} className="hover:underline">{categoryLabel(p.category)}</Link> /{" "}
        <span className="text-ink-soft">{p.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <div className="overflow-hidden rounded-lg border border-ink/10 bg-white">
            <ProductImage product={p} src={p.image || undefined} />
          </div>
          {p.gallery.length > 1 && (
            <ul className="grid grid-cols-4 gap-2">
              {gallery.map((g, i) => (
                <li key={i} className="overflow-hidden rounded border border-ink/10 bg-white"><ProductImage product={p} src={g} /></li>
              ))}
            </ul>
          )}
          {p.imageStatus === "placeholder" ? (
            <p className="text-xs text-ink-faint">Product photo not yet added. The graphic above is a placeholder, not the actual packaging.</p>
          ) : null}
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">{p.brand} · {p.set} · {p.year}</p>
          <h1 className="mt-1 font-display text-3xl font-bold leading-tight">{p.name}</h1>
          <p className="mt-4 text-3xl font-bold">{formatPrice(p.price, p.currency)}</p>
          <p className={`mt-1 text-sm font-semibold ${soldOut ? "text-red-700" : "text-emerald-700"}`}>
            {soldOut ? "Out of stock" : "In stock"}
          </p>
          <p className="mt-5 text-sm leading-relaxed text-ink-soft">{p.description}</p>

          <div className="mt-6 max-w-sm"><AddToCart product={p} withQuantity /></div>

          <div className="mt-6 rounded-lg border border-ink/10 bg-white p-4 text-sm">
            <p className="font-semibold">Shipping & payment</p>
            <p className="mt-1 text-ink-soft">
              Prices are in EUR. Europe shipping: €50 flat per order, delivery in about 3 days, import tax included. This is an order request; after you submit, the seller emails SEPA payment instructions. Nothing is charged online. See <Link href="/shipping-returns" className="font-semibold text-harbor underline">shipping & returns</Link>.
            </p>
          </div>

          <h2 className="mt-8 font-display text-xl font-bold">Specifications</h2>
          <dl className="mt-2 divide-y divide-ink/10 rounded-lg border border-ink/10 bg-white text-sm">
            {Object.entries(p.specifications).map(([k, v]) => (
              <div key={k} className="grid grid-cols-3 gap-3 px-4 py-2"><dt className="font-semibold text-ink-soft">{k}</dt><dd className="col-span-2">{v}</dd></div>
            ))}
          </dl>
          {formatGuide ? (
            <>
              <h2 className="mt-8 font-display text-xl font-bold">About this format</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{formatGuide}</p>
            </>
          ) : null}
          <h2 className="mt-8 font-display text-xl font-bold">Buying in Europe</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Browse more <Link href={categoryHref(p.category)} className="font-semibold text-harbor underline">{categoryLabel(p.category)} sealed products</Link>, read our <Link href="/blog" className="font-semibold text-harbor underline">collecting guides</Link>, or check <Link href="/payment-methods" className="font-semibold text-harbor underline">payment methods</Link> before ordering.
          </p>
          <p className="mt-3 text-[11px] text-ink-faint">Prices are in EUR and may change before your order is confirmed. Availability is confirmed by the seller when your order request is reviewed.</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14" aria-labelledby="rel-h">
          <h2 id="rel-h" className="font-display text-2xl font-bold">Related products</h2>
          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {related.map((r) => <ProductCard key={r.id} product={r} />)}
          </div>
        </section>
      )}
    </div>
  );
}
