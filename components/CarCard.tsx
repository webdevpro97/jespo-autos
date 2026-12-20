import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/client";

export type CarCardData = {
  _id: string;
  title: string;
  slug: string;
  year: number;
  price: number;
  currency?: string;
  mileage?: number;
  condition?: string;
  availability?: string;
  brandName?: string;
  brandSlug?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  image?: any;
};

export function formatPrice(price: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(price);
}

export default function CarCard({ car }: { car: CarCardData }) {
  return (
    <Link href={`/cars/${car.slug}`} className="card">
      <div className="card-img">
        {car.image ? (
          <Image
            src={urlFor(car.image).width(800).height(540).fit("crop").url()}
            alt={car.title}
            fill
            sizes="(max-width: 700px) 100vw, 33vw"
          />
        ) : null}
        {car.availability && car.availability !== "available" && (
          <span className="badge">{car.availability}</span>
        )}
      </div>
      <div className="card-body">
        <h3>{car.title}</h3>
        <p className="muted">
          {car.brandName ? `${car.brandName} · ` : ""}
          {car.year}
          {car.condition ? ` · ${car.condition}` : ""}
          {car.mileage ? ` · ${car.mileage.toLocaleString()} km` : ""}
        </p>
        <p className="price">{formatPrice(car.price, car.currency)}</p>
      </div>
    </Link>
  );
}
