"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { featured } from "@/data/desserts";

const SLOTS = [-2, -1, 0, 1, 2] as const;

export default function VerticalDessertWheel() {
  const [step, setStep] = useState(0);
  const length = featured.length;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setStep((prev) => prev + 1);
      }
    }, 4500);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  return (
    <div
      className="vertical-wheel"
      aria-label="Колекция десерти Сладка Галактика"
    >
      <div className="wheel-glow" aria-hidden="true" />
      <div className="wheel-items">
        {SLOTS.map((offset) => {
          const virtualIndex = step + offset;
          const dessert = featured[((virtualIndex % length) + length) % length];
          const stateClass =
            offset === 0
              ? "wheel-item--active"
              : offset === -1
                ? "wheel-item--previous"
                : offset === 1
                  ? "wheel-item--next"
                  : offset < 0
                    ? "wheel-item--exit"
                    : "wheel-item--enter";

          return (
            <div
              key={virtualIndex}
              className={`wheel-item ${stateClass}`}
              aria-hidden={offset !== 0}
            >
              <Image
                src={dessert.image!}
                alt={offset === 0 ? `Десерт ${dessert.name}` : ""}
                fill
                priority={offset === 0}
                sizes="(max-width: 760px) 82vw, 440px"
                draggable={false}
                style={{ objectFit: "contain" }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
