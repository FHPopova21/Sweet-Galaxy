"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { featured } from "@/data/desserts";

const SLOTS = [-2, -1, 0, 1, 2] as const;

function FourPointStar({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 1.5L14.6 9.4L22.5 12L14.6 14.6L12 22.5L9.4 14.6L1.5 12L9.4 9.4L12 1.5Z" />
    </svg>
  );
}

export default function VerticalDessertWheel() {
  const [step, setStep] = useState(0);
  const length = featured.length;
  const activeIndex = ((step % length) + length) % length;
  const activeDessert = featured[activeIndex];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setStep((prev) => prev + 1);
      }
    }, 5000);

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
      <svg
        className="wheel-orbit"
        viewBox="0 0 600 670"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <path
          d="M 442 62 C 208 212, 208 458, 442 608"
          stroke="#5A2B30"
          strokeOpacity="0.3"
          strokeWidth="1.5"
          strokeDasharray="6 9"
          strokeLinecap="round"
        />
      </svg>
      <FourPointStar className="wheel-star wheel-star--a" />
      <FourPointStar className="wheel-star wheel-star--b" />
      <FourPointStar className="wheel-star wheel-star--c" />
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
      <div className="wheel-active-label" aria-live="polite" aria-atomic="true">
        <span key={activeIndex} className="wheel-active-label-inner">
          <strong>✦ {activeDessert.name}</strong>
          <span>
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(length).padStart(2, "0")}
          </span>
        </span>
      </div>
    </div>
  );
}
