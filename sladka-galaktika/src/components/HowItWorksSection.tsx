"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ProcessCard, { type ProcessCardProps } from "./ProcessCard";

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STEPS: ProcessCardProps[] = [
  {
    number: "01",
    title: "Избери",
    description: "Разгледай десертите и избери подходящите за твоето заведение.",
    image: "/images/desserts/orehova-torta.png",
    imageAlt: "Орехова торта в прозрачна чашка",
  },
  {
    number: "02",
    title: "Свържи се",
    description: "Обади ни се или ни пиши във Viber.",
    image: "/images/desserts/cheesecake.png",
    imageAlt: "Чийзкейк в прозрачна чашка",
  },
  {
    number: "03",
    title: "Уточняваме",
    description: "Обсъждаме количествата, сроковете и подробностите.",
    image: "/images/desserts/cherveno-kadife.png",
    imageAlt: "Червено кадифе в прозрачна чашка",
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const trigger = {
        trigger: sectionRef.current,
        start: "top 80%",
        once: true,
      };

      gsap.from(".process-reveal-title", {
        opacity: 0,
        y: 18,
        duration: 0.68,
        ease: "power3.out",
        scrollTrigger: trigger,
      });

      gsap.from(".process-reveal-sub", {
        opacity: 0,
        y: 16,
        duration: 0.68,
        delay: 0.1,
        ease: "power3.out",
        scrollTrigger: trigger,
      });

      gsap.from(".process-card-reveal", {
        opacity: 0,
        y: 18,
        duration: 0.68,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: trigger,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="for-business" className="about-section" ref={sectionRef}>
      <div className="container">
        <div className="process-reveal-title">
          <span className="eyebrow">✦ ЗА НАШИТЕ ПАРТНЬОРИ</span>
          <h2>Малко сладост за твоя бизнес</h2>
        </div>
        <p className="about-subtitle process-reveal-sub">
          Разгледай десертите и се свържи с нас, за да обсъдим съвместна работа.
        </p>
        <div className="process-grid">
          {PROCESS_STEPS.map((step) => (
            <ProcessCard key={step.number} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}
