import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/client";

export type BrandData = {
  _id: string;
  name: string;
  slug: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  logo?: any;
  count?: number;
};

export default function BrandGrid({ brands }: { brands: BrandData[] }) {
  if (!brands.length) return null;

  return (
    <div className="brand-grid">
      {brands.map((b) => (
        <Link
          key={b._id}
          href={`/brands/${b.slug}`}
          className="brand-tile"
          aria-label={`View all ${b.name} cars`}
        >
          {b.logo ? (
            <Image
              src={urlFor(b.logo).width(240).fit("max").url()}
              alt={`${b.name} logo`}
              width={72}
              height={72}
              className="brand-logo"
              unoptimized
            />
          ) : (
            <span className="brand-fallback">{b.name.charAt(0)}</span>
          )}
          <span className="brand-name">{b.name}</span>
          {typeof b.count === "number" && (
            <span className="muted">
              {b.count} {b.count === 1 ? "car" : "cars"}
            </span>
          )}
        </Link>
      ))}
    </div>
  );
}
