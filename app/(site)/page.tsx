import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { ALL_BRANDS, FEATURED_CARS } from "@/sanity/lib/queries";
import CarCard, { CarCardData } from "@/components/CarCard";
import BrandGrid, { BrandData } from "@/components/BrandGrid";

// export const revalidate = 60;

export default async function HomePage() {
  const [cars, brands] = await Promise.all([
    client.fetch<CarCardData[]>(FEATURED_CARS),
    client.fetch<BrandData[]>(ALL_BRANDS),
  ]);

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Import your dream car, stress-free.</h1>
          <p>We source, ship and clear your vehicle. Follow it from purchase to your doorstep.</p>
          <form action="/track" method="get" className="track-form">
            <input
              name="code"
              placeholder="Enter tracking code e.g. TRK-AB12CD34"
              required
              aria-label="Tracking code"
            />
            <button className="btn" type="submit">Track</button>
          </form>
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Featured cars</h2>
          <Link href="/cars">View all →</Link>
        </div>
        {cars.length ? (
          <div className="grid">
            {cars.map((c) => <CarCard key={c._id} car={c} />)}
          </div>
        ) : (
          <p className="muted">No featured cars yet. Add some in the dashboard at /studio.</p>
        )}
      </section>

      <section className="container section brands-section">
        <div className="section-head">
          <h2>Shop by brand</h2>
          <Link href="/cars">All cars →</Link>
        </div>
        {brands.length ? (
          <BrandGrid brands={brands} />
        ) : (
          <p className="muted">No brands yet. Add some in the dashboard at /studio.</p>
        )}
      </section>

      <section className="container section steps">
        <h2>How it works</h2>
        <ol>
          <li><strong>Choose</strong> a car from our stock or tell us what you want.</li>
          <li><strong>We buy &amp; ship</strong> it from the origin country.</li>
          <li><strong>Track</strong> every stage with your tracking code.</li>
          <li><strong>Receive</strong> your car after customs clearance.</li>
        </ol>
      </section>
    </>
  );
}
