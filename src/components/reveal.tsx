"use client";
import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  as?: "section" | "div";
  className?: string;
  id?: string;
  children: ReactNode;
};

export function Reveal({ as = "div", className = "", id, children }: RevealProps) {
  const element = useRef<HTMLElement | null>(null);
  const setElement = (node: HTMLElement | null) => {
    element.current = node;
  };

  useEffect(() => {
    const node = element.current;
    if (!node) return;
    document.documentElement.classList.add("motion-ready");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      node.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add("is-visible");
        observer.disconnect();
      }
    }, { threshold: 0.14, rootMargin: "0px 0px -7% 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const Tag = as;
  return <Tag ref={setElement} id={id} className={`reveal-section ${className}`} data-reveal>{children}</Tag>;
}
