// export const instant = false;
import Image from "next/image";
import type { Metadata } from "next";
import { client, urlFor } from "@/sanity/lib/client";
import { SHIPMENT_BY_CODE } from "@/sanity/lib/queries";
import { SHIPMENT_STAGES } from "@/sanity/stages";

export const metadata: Metadata = { title: "Track Shipment" };
// export const dynamic = "force-dynamic"; // always show the latest status

type Props = { searchParams: Promise<{ code?: string }> };

type Shipment = {
  trackingCode: string;
  status: string;
  originPort?: string;
  destinationPort?: string;
  vessel?: string;
  estimatedArrival?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  car?: { title: string; year?: number; image?: any };
  updates?: { stage: string; date: string; location?: string; note?: string }[];
};

export default async function TrackPage({ searchParams }: Props) {
  const { code: raw } = await searchParams;
  const code = raw?.trim().toUpperCase().slice(0, 30);

  const shipment = code
    ? await client.fetch<Shipment | null>(SHIPMENT_BY_CODE, { code })
    : null;

  const currentIndex = shipment ? SHIPMENT_STAGES.indexOf(shipment.status) : -1;

  return (
    <section className="container section track">
      <h1>Track your shipment</h1>
      <form method="get" className="track-form">
        <input
          name="code"
          defaultValue={code ?? ""}
          placeholder="Enter tracking code e.g. TRK-AB12CD34"
          required
          aria-label="Tracking code"
        />
        <button className="btn" type="submit">Track</button>
      </form>

      {code && !shipment && (
        <p className="error">
          We couldn&apos;t find a shipment with code <strong>{code}</strong>. Please check it and try again.
        </p>
      )}

      {shipment && (
        <div className="result">
          <div className="result-head">
            {shipment.car?.image && (
              <Image
                src={urlFor(shipment.car.image).width(400).height(270).fit("crop").url()}
                alt={shipment.car.title}
                width={200}
                height={135}
              />
            )}
            <div>
              <p className="muted">Tracking code</p>
              <h2>{shipment.trackingCode}</h2>
              <p>
                {shipment.car?.title} {shipment.car?.year ? `(${shipment.car.year})` : ""}
              </p>
              <p className="status-pill">{shipment.status}</p>
              <p className="muted">
                {[shipment.originPort, shipment.destinationPort].filter(Boolean).join(" → ")}
                {shipment.vessel ? ` · ${shipment.vessel}` : ""}
                {shipment.estimatedArrival
                  ? ` · ETA ${new Date(shipment.estimatedArrival).toLocaleDateString("en-GB", { dateStyle: "medium" })}`
                  : ""}
              </p>
            </div>
          </div>

          <ol className="stepper">
            {SHIPMENT_STAGES.map((stage, i) => (
              <li
                key={stage}
                className={i < currentIndex ? "done" : i === currentIndex ? "current" : ""}
              >
                <span className="dot" />
                {stage}
              </li>
            ))}
          </ol>

          <h3>History</h3>
          {shipment.updates?.length ? (
            <ul className="timeline">
              {shipment.updates.map((u, i) => (
                <li key={i}>
                  <strong>{u.stage}</strong>
                  <span className="muted">
                    {new Date(u.date).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
                    {u.location ? ` · ${u.location}` : ""}
                  </span>
                  {u.note && <p>{u.note}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">No updates yet. Check back soon.</p>
          )}
        </div>
      )}
    </section>
  );
}
