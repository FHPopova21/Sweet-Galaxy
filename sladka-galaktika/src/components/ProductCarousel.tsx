"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { featured } from "@/data/desserts";

export default function ProductCarousel() {
  const [idx, setIdx] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const current = featured[idx];

  function change(delta: number) {
    if (transitioning) return;
    setTransitioning(true);
    window.setTimeout(() => {
      setIdx((v) => (v + delta + featured.length) % featured.length);
      setTransitioning(false);
    }, 180);
  }

  return (
    <div className="showcase">
      <div
        className={`showcase-content ${transitioning ? "switching" : ""}`}
        aria-live="polite"
      >
        <div className="showcase-image">
          <span className="showcase-halo" />
          <Image
            src={current.image!}
            fill
            sizes="(max-width: 760px) 85vw, 540px"
            alt={`Десерт ${current.name}`}
            style={{ objectFit: "contain" }}
          />
        </div>
        <div className="showcase-info">
          <div className="eyebrow">
            ✦{" "}
            {current.slug === "ferero"
              ? "ШОКОЛАДОВА ПЛАНЕТА"
              : "НАШАТА СЛАДКА КОЛЕКЦИЯ"}
          </div>
          <h3>{current.name}</h3>
          <p>{current.description}</p>
          <Link
            href={`/desserts/${current.slug}`}
            className="pill showcase-link"
          >
            Открий десерта
          </Link>
        </div>
      </div>
      <div className="showcase-controls">
        <button
          onClick={() => change(-1)}
          aria-label="Предишен десерт"
          className="circle-button"
        >
          <ArrowLeft size={22} />
        </button>
        <span className="count">
          {String(idx + 1).padStart(2, "0")} /{" "}
          {String(featured.length).padStart(2, "0")}
        </span>
        <button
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
