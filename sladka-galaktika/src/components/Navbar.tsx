"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-wrap">
      <nav className="nav container sticky">
        <Link href="/" className="brand">
          Сладка Галактика ✦
        </Link>
        <button
          className="mobile-toggle"
          aria-label={open ? "Затвори менюто" : "Отвори менюто"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${open ? "open" : ""}`}>
          <Link onClick={() => setOpen(false)} href="/#home">
            Начало
          </Link>
          <Link onClick={() => setOpen(false)} href="/#desserts">
            Десерти
          </Link>
          <Link onClick={() => setOpen(false)} href="/#about">
            За нас
          </Link>
          <Link onClick={() => setOpen(false)} className="pill" href="/#partners">
            Поръчай
          </Link>
        </div>
      </nav>
    </header>
  );
}
