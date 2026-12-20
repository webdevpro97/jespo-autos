import Link from "next/link";
import type { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import { ALL_BRANDS, ALL_CARS } from "@/sanity/lib/queries";
import CarCard, { CarCardData } from "@/components/CarCard";
import BrandGrid, { BrandData } from "@/components/BrandGrid";

export const metadata: Metadata = { title: "Cars" };
// export const revalidate = 60;

type Group = { name: string; slug?: string; cars: CarCardData[] };

function groupByBrand(cars: CarCardData[]): Group[] {
  const map = new Map<string, Group>();
  for (const car of cars) {
    const name = car.brandName ?? "Other";
    if (!map.has(name)) map.set(name, { name, slug: car.brandSlug, cars: [] });
    map.get(name)!.cars.push(car);
  }
  // Brands A-Z, with cars that have no brand yet ("Other") last.
  return [...map.values()].sort((a, b) => {
    if (a.name === "Other") return 1;
    if (b.name === "Other") return -1;
    return a.name.localeCompare(b.name);
  });
}

export default async function CarsPage() {
  const [cars, brands] = await Promise.all([
    client.fetch<CarCardData[]>(ALL_CARS),
    client.fetch<BrandData[]>(ALL_BRANDS),
  ]);
  const groups = groupByBrand(cars);

  return (
    <section className="container section">
      <h1>Available cars</h1>

      {brands.length > 0 && (
        <div className="brands-bar">
          <BrandGrid brands={brands} />
        </div>
      )}

      {groups.length ? (
        groups.map((g) => (
          <div className="brand-group" key={g.name}>
            <div className="section-head">
              <h2>{g.name}</h2>
              {g.slug && <Link href={`/brands/${g.slug}`}>View all {g.name} →</Link>}
            </div>
            <div className="grid">
              {g.cars.map((c) => <CarCard key={c._id} car={c} />)}
            </div>
          </div>
        ))
      ) : (
        <p className="muted">No cars listed yet.</p>
      )}
    </section>
  );
}
