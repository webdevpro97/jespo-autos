import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { client, urlFor } from "@/sanity/lib/client";
import { CAR_BY_SLUG } from "@/sanity/lib/queries";
import { formatPrice } from "@/components/CarCard";
import CarGallery, { GalleryImage } from "@/components/CarGallery";

// export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Car = Record<string, any>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const car = await client.fetch<Car | null>(CAR_BY_SLUG, { slug });
  return { title: car?.title ?? "Car" };
}

export default async function CarPage({ params }: Props) {
  const { slug } = await params;
  const car = await client.fetch<Car | null>(CAR_BY_SLUG, { slug });
  if (!car) notFound();

  const images: GalleryImage[] = (car.images ?? []).map((img: unknown) => ({
    full: urlFor(img).width(1200).height(800).fit("crop").url(),
    thumb: urlFor(img).width(240).height(160).fit("crop").url(),
  }));

  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP;
  const msg = encodeURIComponent(`Good Day Jespo Autos, my name is ___. I want to make and enquiry concerning the  ${car.title} (${car.year}). How do I begin the importation process for this car?`);

  const specs: [string, string | number | undefined][] = [
    ["Brand", car.brandName ?? car.make],
    ["Model", car.model],
    ["Year", car.year],
    ["Condition", car.condition],
    ["Mileage", car.mileage ? `${car.mileage.toLocaleString()} km` : undefined],
    ["Transmission", car.transmission],
    ["Fuel", car.fuel],
    ["Colour", car.color],
    ["VIN", car.vin],
    ["Availability", car.availability],
  ];

  return (
    <section className="container section car-detail">
      <CarGallery images={images} title={car.title} />

      <aside className="detail-side">
        <h1>{car.title}</h1>
        <p className="price big">{formatPrice(car.price, car.currency)}</p>
        {whatsapp && (
          <a className="btn" href={`https://wa.me/${whatsapp}?text=${msg}`}>
            Enquire on WhatsApp
          </a>
        )}
        <dl className="specs">
          {specs.filter(([, v]) => v).map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        {car.description && <p>{car.description}</p>}
      </aside>
    </section>
  );
}
