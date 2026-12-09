"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function GrabDessert() {
  const surface = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number; rx: number; ry: number } | null>(
    null
  );
  const rotation = useRef({ x: 0, y: 0 });
  const [angles, setAngles] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const end = () => {
      start.current = null;
      setDragging(false);
    };
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    return () => {
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
    };
  }, []);

  function down(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = {
      x: e.clientX,
      y: e.clientY,
      rx: rotation.current.x,
      ry: rotation.current.y,
    };
    setDragging(true);
  }

  function move(e: React.PointerEvent<HTMLDivElement>) {
    const s = start.current;
    if (!s) return;
    const x = Math.max(-17, Math.min(17, s.rx - (e.clientY - s.y) * 0.13));
    const y = Math.max(-25, Math.min(25, s.ry + (e.clientX - s.x) * 0.15));
    rotation.current = { x, y };
    setAngles({ x, y });
  }

  function up(e: React.PointerEvent<HTMLDivElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    start.current = null;
    setDragging(false);
    rotation.current = { x: 0, y: 0 };
    setAngles({ x: 0, y: 0 });
  }

  return (
    <div ref={surface} className="dessert-stage">
      <div className="dessert-halo" />
      <div
        role="img"
        aria-label="Интерактивен десерт Фереро — плъзни, за да го наклониш"
        className={`dessert-grab ${dragging ? "dragging" : ""}`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        <div
          className="dessert-float"
          style={{
            transform: `rotateX(${angles.x}deg) rotateY(${angles.y}deg)`,
            transition: dragging
              ? "none"
              : "transform 700ms cubic-bezier(.16,1,.3,1)",
          }}
        >
          <Image
            src="/images/desserts/ferero.png"
            alt="Фереро в прозрачна чашка с шоколад и лешници"
            fill
            priority
            sizes="(max-width: 760px) 90vw, 680px"
            draggable={false}
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>
      <div className="grab-hint">↔ Хвани и завърти</div>
    </div>
  );
}
