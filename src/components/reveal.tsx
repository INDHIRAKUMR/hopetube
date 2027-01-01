"use client";
import { useEffect, type ReactNode } from "react";

type RevealProps = {
  as?: "section" | "div";
  className?: string;
  children: ReactNode;
};

export function Reveal({ as = "div", className = "", children }: RevealProps) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return () => root.classList.remove("motion-ready");
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -7% 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      root.classList.remove("motion-ready");
    };
  }, []);
  const Tag = as;
  return <Tag className={`reveal-section ${className}`} data-reveal>{children}</Tag>;
}
