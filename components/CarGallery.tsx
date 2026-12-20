"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryImage = { full: string; thumb: string };

export default function CarGallery({ images, title }: { images: GalleryImage[]; title: string }) {
  const count = images.length;
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count]
  );

  // Keep the active thumbnail centred in the thumbnail strip.
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [index]);

  if (!count) return <div className="carousel carousel-empty muted">No photos yet.</div>;

  return (
    <div
      className="carousel"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} photos`}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      <div
        className="carousel-viewport"
        onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? index + 1 : index - 1);
        }}
      >
        {/* Moving the track left makes the next photo slide in from the right. */}
        <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {images.map((img, i) => (
            <div
              className="carousel-slide"
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
            >
              <Image
                src={img.full}
                alt={`${title} photo ${i + 1}`}
                fill
                sizes="(max-width: 900px) 100vw, 60vw"
                priority={i === 0}
              />
            </div>
          ))}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              className="carousel-btn prev"
              onClick={() => go(index - 1)}
              aria-label="Previous photo"
            >
              ‹
            </button>
            <button
              type="button"
              className="carousel-btn next"
              onClick={() => go(index + 1)}
              aria-label="Next photo"
            >
              ›
            </button>
            <span className="carousel-count">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="carousel-thumbs" ref={thumbsRef}>
          {images.map((img, i) => (
            <button
              type="button"
              key={i}
              className={`carousel-thumb${i === index ? " active" : ""}`}
              onClick={() => go(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
            >
              <Image src={img.thumb} alt="" fill sizes="96px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
