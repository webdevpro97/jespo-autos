import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { client, urlFor } from "@/sanity/lib/client";
import { ALL_BRANDS, BRAND_BY_SLUG, CARS_BY_BRAND } from "@/sanity/lib/queries";
import CarCard, { CarCardData } from "@/components/CarCard";
import BrandGrid, { BrandData } from "@/components/BrandGrid";

// export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = await client.fetch<BrandData | null>(BRAND_BY_SLUG, { slug });
  return { title: brand ? `${brand.name} cars` : "Brand" };
}

export default async function BrandPage({ params }: Props) {
  const { slug } = await params;

  const [brand, cars, allBrands] = await Promise.all([
    client.fetch<BrandData | null>(BRAND_BY_SLUG, { slug }),
    client.fetch<CarCardData[]>(CARS_BY_BRAND, { slug }),
    client.fetch<BrandData[]>(ALL_BRANDS),
  ]);

  if (!brand) notFound();

  const others = allBrands.filter((b) => b.slug !== brand.slug);

  return (
    <section className="container section">
      <p className="muted">
        <Link href="/cars">← All cars</Link>
      </p>

      <div className="brand-header">
        {brand.logo && (
          <Image
            src={urlFor(brand.logo).width(240).fit("max").url()}
            alt={`${brand.name} logo`}
            width={72}
            height={72}
            unoptimized
          />
        )}
        <div>
          <h1>{brand.name} cars</h1>
          <p className="muted">
            {cars.length} {cars.length === 1 ? "car" : "cars"} available
          </p>
        </div>
      </div>

      {cars.length ? (
        <div className="grid">
          {cars.map((c) => <CarCard key={c._id} car={c} />)}
        </div>
      ) : (
        <p className="muted">No {brand.name} cars listed right now. Check back soon or contact us to source one.</p>
      )}

      {others.length > 0 && (
        <div className="brands-bar">
          <h2>Other brands</h2>
          <BrandGrid brands={others} />
        </div>
      )}
    </section>
  );
}
