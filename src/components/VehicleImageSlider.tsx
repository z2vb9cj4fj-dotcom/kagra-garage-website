"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { IMAGE_BLUR_DATA_URL, isLocalDevImage } from "@/lib/image-placeholder";

interface VehicleImageSliderProps {
  images: string[];
  alt: string;
  soldOut?: boolean;
  soldLabel?: string;
}

export default function VehicleImageSlider({
  images,
  alt,
  soldOut = false,
  soldLabel = "SOLD OUT",
}: VehicleImageSliderProps) {
  const slides = images.length > 0 ? images : ["/images/placeholder-bike.jpg"];
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef(0);
  const current = slides[index] ?? slides[0];

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (!lightboxOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      } else if (event.key === "ArrowLeft") {
        goPrev();
      } else if (event.key === "ArrowRight") {
        goNext();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, goPrev, goNext]);

  function handleTouchStart(event: React.TouchEvent) {
    touchStartX.current = event.touches[0]?.clientX ?? 0;
  }

  function handleTouchEnd(event: React.TouchEvent) {
    const endX = event.changedTouches[0]?.clientX ?? 0;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) < 50) {
      return;
    }
    if (delta > 0) {
      goPrev();
    } else {
      goNext();
    }
  }

  return (
    <>
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/5 group">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="absolute inset-0 cursor-zoom-in relative"
            aria-label="画像を拡大表示"
          >
            <Image
              src={current}
              alt={alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              placeholder="blur"
              blurDataURL={IMAGE_BLUR_DATA_URL}
              unoptimized={isLocalDevImage(current)}
            />
          </button>
          {soldOut && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none z-10">
              <span className="font-en text-2xl md:text-3xl font-bold text-white tracking-[0.2em] bg-red-600/90 px-4 py-2">
                {soldLabel}
              </span>
            </div>
          )}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#0A0A0A]/70 text-white px-3 py-2 z-10"
                aria-label="前の画像"
              >
                ←
              </button>
              <button
                type="button"
                onClick={goNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#0A0A0A]/70 text-white px-3 py-2 z-10"
                aria-label="次の画像"
              >
                →
              </button>
            </>
          )}
        </div>
        {slides.length > 1 && (
          <div className="grid grid-cols-4 gap-2 mt-3">
            {slides.map((image, i) => (
              <button
                key={`${image}-${i}`}
                type="button"
                onClick={() => setIndex(i)}
                className={`relative aspect-[4/3] overflow-hidden border ${
                  i === index ? "border-[#C9A227]" : "border-white/5"
                }`}
              >
                <Image
                  src={image}
                  alt={`${alt} ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="120px"
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={IMAGE_BLUR_DATA_URL}
                  unoptimized={isLocalDevImage(image)}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={() => setLightboxOpen(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} 全画面表示`}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 z-[101] text-white/70 hover:text-white text-2xl px-3 py-1"
            aria-label="閉じる"
          >
            ✕
          </button>

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goPrev();
                }}
                className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-[101] bg-[#0A0A0A]/80 text-white px-4 py-3 text-xl"
                aria-label="前の画像"
              >
                ←
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goNext();
                }}
                className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-[101] bg-[#0A0A0A]/80 text-white px-4 py-3 text-xl"
                aria-label="次の画像"
              >
                →
              </button>
            </>
          )}

          <div
            className="relative w-full h-full max-w-6xl max-h-[90vh] mx-4"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={current}
              alt={alt}
              fill
              className="object-contain"
              sizes="100vw"
              priority
              placeholder="blur"
              blurDataURL={IMAGE_BLUR_DATA_URL}
              unoptimized={isLocalDevImage(current)}
            />
            {soldOut && (
              <div className="absolute inset-0 flex items-start justify-end p-4 pointer-events-none">
                <span className="font-en text-sm font-bold tracking-wider bg-red-600 text-white px-3 py-1">
                  {soldLabel}
                </span>
              </div>
            )}
          </div>

          {slides.length > 1 && (
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm">
              {index + 1} / {slides.length}
            </p>
          )}
        </div>
      )}
    </>
  );
}
