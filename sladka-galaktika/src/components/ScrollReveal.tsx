"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
};

export default function ScrollReveal({
  children,
  className,
}: ScrollRevealProps) {
  const revealRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(revealRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.68,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: revealRef.current,
          start: "top 86%",
          once: true,
        },
      });
    },
    { scope: revealRef }
  );

  return (
    <div className={className} ref={revealRef}>
      {children}
    </div>
  );
}
