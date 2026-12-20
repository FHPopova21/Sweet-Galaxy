"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { desserts } from "@/data/desserts";

type CarouselSlideConfig = {
  slug: string;
  eyebrow: string;
  background: string;
};

const SLIDE_CONFIGS: CarouselSlideConfig[] = [
  {
    slug: "ferero",
    eyebrow: "ШОКОЛАДОВА ПЛАНЕТА",
    background: "#E8A1B7",
  },
  {
    slug: "medena-torta",
    eyebrow: "МЕДЕНА ПЛАНЕТА",
    background: "#E6B882",
  },
  {
    slug: "cherveno-kadife",
    eyebrow: "КАДИФЕНА ПЛАНЕТА",
    background: "#F29BA8",
  },
];

const SLIDES = SLIDE_CONFIGS.map((config) => ({
  ...config,
  dessert: desserts.find((d) => d.slug === config.slug)!,
}));

export default function ProductCarousel() {
  const [idx, setIdx] = useState(0);
  const lockedRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const current = SLIDES[idx];

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function change(delta: number) {
    if (lockedRef.current) return;
    lockedRef.current = true;
    setIdx((v) => (v + delta + SLIDES.length) % SLIDES.length);
    timerRef.current = window.setTimeout(() => {
      lockedRef.current = false;
      timerRef.current = null;
    }, 650);
  }

  return (
    <div
      className="showcase"
      style={{ backgroundColor: current.background }}
    >
      <div className="showcase-content" aria-live="polite">
        <div className="showcase-image">
          <span className="showcase-halo" aria-hidden="true" />
          <span className="showcase-stars" aria-hidden="true" />
          {SLIDES.map((slide, slideIdx) => {
            const isActive = slideIdx === idx;
            return (
              <div
                key={slide.slug}
                className={`showcase-slide-img ${isActive ? "is-active" : ""}`}
                aria-hidden={!isActive}
              >
                <Image
                  src={slide.dessert.image!}
                  fill
                  priority={slideIdx === 0}
                  sizes="(max-width: 760px) 85vw, 550px"
                  alt={isActive ? `Десерт ${slide.dessert.name}` : ""}
                  style={{ objectFit: "contain" }}
                />
              </div>
            );
          })}
        </div>
        <div className="showcase-info">
          <div key={idx} className="showcase-info-inner">
            <div className="eyebrow">✦ {current.eyebrow}</div>
            <h3>{current.dessert.name}</h3>
            <p>{current.dessert.description}</p>
            <Link
              href={`/desserts/${current.dessert.slug}`}
              className="pill showcase-link"
            >
              Открий десерта
            </Link>
          </div>
        </div>
      </div>
      <div className="showcase-controls">
        <button
          type="button"
          onClick={() => change(-1)}
          aria-label="Предишен десерт"
          className="circle-button"
        >
          <ArrowLeft size={22} />
        </button>
        <span className="count">
          {String(idx + 1).padStart(2, "0")} /{" "}
          {String(SLIDES.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={() => change(1)}
          aria-label="Следващ десерт"
          className="circle-button filled"
        >
          <ArrowRight size={22} />
        </button>
      </div>
    </div>
  );
}
