"use client";
import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveals() {
  const pathname = usePathname();

 useLayoutEffect(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const scope = document.body;

  const candidates = scope.querySelectorAll<HTMLElement>(
    "main h1, main h2, main h3, main p, main blockquote, main figure, main img, main .eyebrow, main .button, main .value-card, main .industry-card, main .timeline-row, main .case-point, main .case-meta-row, footer h2, footer h3, footer p, footer a"
  );

  const targets = Array.from(candidates).filter((element) =>
    !element.closest(
      ".site-header, header, nav, .hero, .process-grid, .project-grid, .project-grid--fraxbit, .whatwedo-section .discipline-list"
    )
  );

  const context = gsap.context(() => {
    targets.forEach((element) => {
      const isVisual = element.matches(
        "img, figure, .case-meta-row, .case-point, .value-card, .industry-card, .timeline-row, a"
      );

      gsap.fromTo(
        element,
        {
          y: isVisual ? 34 : 24,
          autoAlpha: 0,
          ...(element.matches("img, figure")
            ? { clipPath: "inset(0 0 12% 0 round 12px)" }
            : {}),
        },
        {
          y: 0,
          autoAlpha: 1,
          ...(element.matches("img, figure")
            ? { clipPath: "inset(0 0 0% 0 round 12px)" }
            : {}),
          duration: isVisual ? 0.95 : 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 91%",
            once: true,
          },
        }
      );
    });
  }, scope);

  const refreshFrame = requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });

  return () => {
    cancelAnimationFrame(refreshFrame);
    context.revert();
  };
}, [pathname]);

  return null;
}
