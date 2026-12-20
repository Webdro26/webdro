
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const thoughts = [
  {
    number: "01",
    label: "THINK BEYOND THE BRIEF",
    title: <>Understand first.<br /><span>Then imagine more.</span></>,
    description:
      "We look beyond what needs to be built. We understand the people, the problem and the opportunity behind every project."
  },
  {
    number: "02",
    label: "MAKE EVERY DETAIL MATTER",
    title: <>Purpose in every<br /><span>pixel and decision.</span></>,
    description:
      "From the first interaction to the final line of code, we bring clarity, intention and creativity into everything we make."
  },
  {
    number: "03",
    label: "BUILD FOR WHAT'S NEXT",
    title: <>Don&apos;t just keep up.<br /><span>Move things forward.</span></>,
    description:
      "We create thoughtful digital experiences and technology that help businesses adapt, grow and stay ready for what's ahead."
  }
];

export default function HowWeThink() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".think-panel");

      gsap.set(panels, { autoAlpha: 0, y: 55 });
      gsap.set(panels[0], { autoAlpha: 1, y: 0 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=200%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      timeline
  .to(panels[0], {
    autoAlpha: 0,
    y: -35,
    duration: 0.35,
    ease: "power2.inOut"
  })
  .to(panels[1], {
    autoAlpha: 1,
    y: 0,
    duration: 0.45,
    ease: "power3.out"
  })
  .to(panels[1], {
    autoAlpha: 0,
    y: -35,
    duration: 0.35,
    ease: "power2.inOut"
  })
  .to(panels[2], {
    autoAlpha: 1,
    y: 0,
    duration: 0.45,
    ease: "power3.out"
  });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="think-section" ref={sectionRef}>
      <div className="think-stage">
        <div className="think-top">
          <span className="eyebrow">
            <Sparkles size={14} /> HOW WE THINK
          </span>
          <span className="think-index">OUR MINDSET / 2026</span>
        </div>

        <div className="think-panels">
          {thoughts.map((item) => (
            <article className="think-panel" key={item.number}>
              <span className="think-number">{item.number}</span>
              <span className="think-label">{item.label}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="think-bottom">
          <span>THINK CLEAR. BUILD SMART. MOVE FORWARD.</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </div>
    </section>
  );
}
