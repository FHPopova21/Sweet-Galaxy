"use client";

import { useState } from "react";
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
  const [transitioning, setTransitioning] = useState(false);
  const current = SLIDES[idx];

  function change(delta: number) {
    if (transitioning) return;
    setTransitioning(true);
    window.setTimeout(() => {
      setIdx((v) => (v + delta + SLIDES.length) % SLIDES.length);
      setTransitioning(false);
    }, 200);
  }

  return (
    <div
      className="showcase"
      style={{ backgroundColor: current.background }}
    >
      <div
        className={`showcase-content ${transitioning ? "switching" : ""}`}
        aria-live="polite"
      >
        <div className="showcase-image">
          <span className="showcase-halo" aria-hidden="true" />
          <Image
            src={current.dessert.image!}
            fill
            sizes="(max-width: 760px) 85vw, 550px"
            alt={`Десерт ${current.dessert.name}`}
            style={{ objectFit: "contain" }}
          />
        </div>
        <div className="showcase-info">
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
