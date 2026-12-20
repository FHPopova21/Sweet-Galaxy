"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { aboutContent } from "@/data/about";
import { desserts, type Dessert } from "@/data/desserts";

gsap.registerPlugin(ScrollTrigger);

const collageProductSlugs = [
  "malinovo-bounty",
  "mlyako-s-oriz",
  "yabalkovo-tiramisu",
];

const collageDesserts = collageProductSlugs
  .map((slug) => desserts.find((dessert) => dessert.slug === slug))
  .filter(
    (dessert): dessert is Dessert & { image: string } =>
      Boolean(dessert?.image)
  );

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".brand-about__card", {
        opacity: 0,
        y: 16,
        rotation: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".brand-about__visual",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".brand-about__content", {
        opacity: 0,
        y: 18,
        duration: 0.65,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".brand-about__content",
          start: "top 84%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section className="brand-about" id="about" ref={sectionRef}>
      <div className="container brand-about__inner">
        <div className="brand-about__visual">
          <span
            className="brand-about__orbit brand-about__orbit--one"
            aria-hidden="true"
          />
          <span
            className="brand-about__orbit brand-about__orbit--two"
            aria-hidden="true"
          />
          <span className="brand-about__star brand-about__star--one" aria-hidden="true">
            ✦
          </span>
          <span className="brand-about__star brand-about__star--two" aria-hidden="true">
            ✧
          </span>
          {collageDesserts.map((dessert, index) => (
            <Link
              className={`brand-about__card brand-about__card--${index + 1}`}
              href={`/desserts/${dessert.slug}`}
              key={dessert.slug}
              aria-label={`Разгледай ${dessert.name}`}
            >
              <div className="brand-about__card-image">
                <Image
                  src={dessert.image}
                  alt={dessert.name}
                  fill
                  sizes="(max-width: 900px) 44vw, 260px"
                  style={{ objectFit: "contain" }}
                />
              </div>
              <div className="brand-about__card-copy">
                <span>{dessert.category}</span>
                <strong>{dessert.name}</strong>
              </div>
            </Link>
          ))}
        </div>
        <div className="brand-about__content">
          <span className="eyebrow">{aboutContent.eyebrow}</span>
          <h2>{aboutContent.title}</h2>
          <p>{aboutContent.description}</p>
          <Link className="pill brand-about__link" href="/desserts">
            {aboutContent.ctaLabel} <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
