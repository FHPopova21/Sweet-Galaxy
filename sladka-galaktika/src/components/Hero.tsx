"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import GrabDessert from "./GrabDessert";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".hero-appear", {
        opacity: 0,
        y: 28,
        duration: 0.85,
        stagger: 0.13,
        ease: "power2.out",
      });
    },
    { scope: root }
  );

  return (
    <section id="home" className="hero" ref={root}>
      <div className="glow glow-a" />
      <div className="glow glow-b" />
      <div className="glow glow-c" />
      <div className="container hero-body">
        <div className="hero-copy">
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
        <GrabDessert />
      </div>
    </section>
  );
}
