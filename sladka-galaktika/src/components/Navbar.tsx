"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { hasBusinessContact } from "@/config/business";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function updateScrolledState() {
      setScrolled(window.scrollY > 8);
    }

    updateScrolledState();
    window.addEventListener("scroll", updateScrolledState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolledState);
  }, []);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className={`nav-wrap${scrolled ? " nav-wrap--scrolled" : ""}`}>
      <nav className="nav container">
        <Link href="/" className="brand">
          <Image
            className="brand-logo"
            src="/images/logo.png"
            alt="Лого на Сладка Галактика"
            width={40}
            height={38}
            priority
          />
          <span>Сладка Галактика ✦</span>
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="mobile-toggle"
          aria-label={open ? "Затвори менюто" : "Отвори менюто"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div
          id="primary-navigation"
          className={`nav-links ${open ? "open" : ""}`}
        >
          <Link onClick={() => setOpen(false)} href="/#home">
            Начало
          </Link>
          <Link onClick={() => setOpen(false)} href="/#desserts">
            Десерти
          </Link>
          <Link onClick={() => setOpen(false)} href="/#about">
            За нас
          </Link>
          {hasBusinessContact && <Link
            onClick={() => setOpen(false)}
            className="pill"
            href="/#contact"
          >
            Свържи се
          </Link>}
        </div>
      </nav>
    </header>
  );
}
