
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Discover",
    label: "START WITH UNDERSTANDING",
    description:
      "Understand your goals, audience and the problem worth solving."
  },
  {
    number: "02",
    title: "Define",
    label: "FIND THE RIGHT DIRECTION",
    description:
      "Build a clear strategy, scope and shared direction."
  },
  {
    number: "03",
    title: "Design",
    label: "MAKE THE IDEA TANGIBLE",
    description:
      "Shape the experience, interface and details."
  },
  {
    number: "04",
    title: "Develop",
    label: "BRING IT TO LIFE",
    description:
      "Turn the approved direction into a reliable product."
  },
  {
    number: "05",
    title: "Deliver",
    label: "MAKE IT READY FOR WHAT'S NEXT",
    description:
      "Launch, learn and keep making it better."
  }
];

export default function ProcessJourney() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".journey-panel");
      const markers = gsap.utils.toArray<HTMLElement>(".journey-marker");
     const progress = section.querySelector<HTMLElement>(
  ".journey-progress-fill"
);

      if (!panels.length || !progress) return;

      gsap.set(panels, { autoAlpha: 0, y: 45 });
      gsap.set(panels[0], { autoAlpha: 1, y: 0 });
      gsap.set(markers, { scale: 0.8, opacity: 0.35 });
      gsap.set(markers[0], { scale: 1, opacity: 1 });
      gsap.set(progress, { scaleY: 0, transformOrigin: "top" });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=400%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      timeline.to(progress, {
        scaleY: 1,
        duration: 4,
        ease: "none"
      }, 0);

      for (let i = 0; i < panels.length - 1; i++) {
        const position = i + 0.5;

        timeline.to(panels[i], {
          autoAlpha: 0,
          y: -35,
          duration: 0.35,
          ease: "power2.inOut"
        }, position);

        timeline.to(panels[i + 1], {
          autoAlpha: 1,
          y: 0,
          duration: 0.45,
          ease: "power3.out"
        }, position + 0.25);

        timeline.to(markers[i], {
          scale: 0.8,
          opacity: 0.35,
          duration: 0.25
        }, position);

        timeline.to(markers[i + 1], {
          scale: 1,
          opacity: 1,
          duration: 0.3
        }, position + 0.25);
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="process-journey" ref={sectionRef}>
      <div className="container journey-inner">
        <div className="journey-top">
          <span className="eyebrow">
            <Sparkles size={14} /> THE WAY WE WORK
          </span>
          <span className="journey-index">FROM IDEA TO IMPACT / 05 STEPS</span>
        </div>

        <div className="journey-content">
          <div className="journey-intro">
            <span className="journey-kicker">A CLEAR PATH FORWARD</span>
            <h2>
              Good work takes
              <br />
              <em>the right steps.</em>
            </h2>
            <p>
              A thoughtful process keeps every decision moving in the right
              direction, from the first conversation to the final launch.
            </p>
            <span className="journey-scroll">
              SCROLL TO EXPLORE <ArrowDown size={14} />
            </span>
          </div>

          <div className="journey-experience">
            <div className="journey-progress">
              <div className="journey-progress-track">
                <div className="journey-progress-fill" />
              </div>

              <div className="journey-markers">
                {steps.map((step) => (
                  <div className="journey-marker" key={step.number}>
                    <span>{step.number}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="journey-panels">
              {steps.map((step) => (
                <article className="journey-panel" key={step.number}>
                  <span className="journey-panel-number">{step.number}</span>
                  <span className="journey-panel-label">{step.label}</span>
                  <h3>{step.title}<span>.</span></h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="journey-bottom">
          <span>THOUGHTFUL BY DESIGN. BUILT WITH PURPOSE.</span>
          <span>01 — 05</span>
        </div>
      </div>
    </section>
  );
}
