"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import VerticalDessertWheel from "./VerticalDessertWheel";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".hero-appear", {
        opacity: 0,
        y: 22,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
      });
    },
    { scope: root }
  );

  return (
    <section className="hero hero-vertical" ref={root}>
      <div className="glow glow-a" />
      <div className="glow glow-b" />
      <div className="glow glow-c" />
      <div className="container hero-body hero-body--wheel">
        <div className="hero-copy hero-copy--wheel">
          <span className="eyebrow hero-appear">✦ Приготвени с любов</span>
          <h1 className="hero-appear">
            Десерти от
            <br />
            друга
            <br />
            галактика.
          </h1>
          <p className="hero-appear">
            Малки сладки моменти, които оставят голямо впечатление.
          </p>
          <Link className="pill hero-appear" href="#desserts">
            Разгледай десертите
          </Link>
        </div>
        <VerticalDessertWheel />
      </div>
    </section>
  );
}
