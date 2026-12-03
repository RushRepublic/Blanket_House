"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const INTERACTIVE = 'a, button, input, select, textarea, [role="button"]';
const LABELLED = "[data-cursor-text]";

// The nib ends at (8, 112), so the visible pen point remains the exact click hotspot.
export default function CursorFx() {
  const quillRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const quill = quillRef.current;
    const label = labelRef.current;
    if (!quill || !label) return;

    document.body.classList.add("has-cursor-fx");
    const setLabelX = gsap.quickTo(label, "x", { duration: 0.22, ease: "power3.out" });
    const setLabelY = gsap.quickTo(label, "y", { duration: 0.22, ease: "power3.out" });
    const setRotation = gsap.quickTo(quill, "rotation", { duration: 0.32, ease: "power3.out" });
    let revealed = false;
    let previousX = 0;

    const onMove = (event: MouseEvent) => {
      if (!revealed) {
        revealed = true;
        previousX = event.clientX;
        gsap.to(quill, { opacity: 1, duration: 0.28 });
      }
      const velocity = Math.max(-8, Math.min(8, (event.clientX - previousX) * 0.22));
      previousX = event.clientX;
      // The quill itself must never trail the native pointer: its measured writing
      // tip is the click hotspot. Only the optional text label is allowed to ease.
      gsap.set(quill, { x: event.clientX, y: event.clientY });
      setLabelX(event.clientX + 20);
      setLabelY(event.clientY + 16);
      setRotation(velocity);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const labelled = target?.closest?.(LABELLED);
      if (labelled) {
        label.textContent = labelled.getAttribute("data-cursor-text") || "";
        gsap.to(label, { opacity: 1, scale: 1, duration: 0.22 });
      }
      if (target?.closest?.(INTERACTIVE)) {
        gsap.to(quill, { scale: 1.08, filter: "drop-shadow(0 0 7px rgba(213,174,103,.65))", duration: 0.25 });
      }
    };

    const onOut = (event: MouseEvent) => {
      const related = event.relatedTarget as Element | null;
      if (!related?.closest?.(LABELLED)) gsap.to(label, { opacity: 0, scale: 0.85, duration: 0.16 });
      if (!related?.closest?.(INTERACTIVE)) {
        gsap.to(quill, { scale: 1, filter: "drop-shadow(0 5px 7px rgba(0,0,0,.45))", duration: 0.25 });
      }
    };

    const onDown = () => gsap.to(quill, { scale: 0.94, duration: 0.1 });
    const onUp = () => gsap.to(quill, { scale: 1.08, duration: 0.18, ease: "back.out(2)" });
    const onLeave = () => gsap.to([quill, label], { opacity: 0, duration: 0.18 });
    const onEnter = () => { revealed = false; };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("has-cursor-fx");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <>
      <div ref={quillRef} className="cursor-quill" style={{ opacity: 0 }} aria-hidden="true" />
      <span ref={labelRef} className="cursor-quill__label" style={{ opacity: 0 }} aria-hidden="true" />
    </>
  );
}
