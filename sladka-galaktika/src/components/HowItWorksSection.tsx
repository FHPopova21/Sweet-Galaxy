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
    description:
      "Разгледай нашите десерти и избери предложенията, които най-добре пасват на твоя стил и вкус на твоите клиенти.",
    image: "/images/desserts/orehova-torta.png",
    imageAlt: "Орехова торта в прозрачна чашка",
  },
  {
    number: "02",
    title: "Заяви",
    description:
      "Посочи желаните десерти, необходимите количества и датата, за която са ти нужни.",
    image: "/images/desserts/cheesecake.png",
    imageAlt: "Чийзкейк в прозрачна чашка",
  },
  {
    number: "03",
    title: "Потвърди",
    description:
      "Ще се свържем с теб, за да потвърдим поръчката и да уточним подробностите.",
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
        y: 32,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: trigger,
      });

      gsap.from(".process-reveal-sub", {
        opacity: 0,
        y: 28,
        duration: 0.7,
        delay: 0.12,
        ease: "power3.out",
        scrollTrigger: trigger,
      });

      gsap.from(".process-card-reveal", {
        opacity: 0,
        y: 40,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: trigger,
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="container">
        <div className="process-reveal-title">
          <span className="eyebrow">✦ ЗА НАШИТЕ ПАРТНЬОРИ</span>
          <h2>Малко сладост за твоя бизнес</h2>
        </div>
        <p className="about-subtitle process-reveal-sub">
          Приготвяме десерти по предварителна заявка за кафенета и заведения.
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
