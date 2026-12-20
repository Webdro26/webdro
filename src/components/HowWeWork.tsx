"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We get to know your business, your audience, and the challenge you want to solve.",
    label: "Understand the why",
  },
  {
    number: "02",
    title: "Define",
    description:
      "We turn what we learn into a clear direction, a practical plan, and shared priorities.",
    label: "Find the direction",
  },
  {
    number: "03",
    title: "Create",
    description:
      "We design and build a thoughtful digital solution around your goals and your users.",
    label: "Make it happen",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We launch, learn from real feedback, and refine the experience as your business grows.",
    label: "Keep moving forward",
  },
];

export default function HowWeWork() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>(".how-work-step");

      gsap.fromTo(
        rows,
        {
          y: 55,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".how-work-number",
        {
          scale: 0.7,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 0.65,
          stagger: 0.16,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="how-work-section" ref={sectionRef}>
      <div className="container how-work-container">
        <div className="how-work-heading">
          <div>
            <span className="eyebrow how-work-eyebrow">
              <span className="how-work-dot" />
              HOW WE WORK
            </span>

            <h2>
              Good work starts
              <br />
              with <em>the right process.</em>
            </h2>
          </div>

          <p>
            From the first conversation to the final details, we bring clarity,
            care, and purpose to every stage of the work.
          </p>
        </div>

        <div className="how-work-list">
          {steps.map((step) => (
            <article className="how-work-step" key={step.number}>
              <span className="how-work-number">{step.number}</span>

              <div className="how-work-step-main">
                <span className="how-work-step-label">{step.label}</span>
                <h3>{step.title}</h3>
              </div>

              <p className="how-work-description">{step.description}</p>

              <span className="how-work-step-mark" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>

        <div className="how-work-footer">
          <span>ONE STEP AT A TIME</span>
          <span>BUILT AROUND YOUR GOALS</span>
        </div>
      </div>
    </section>
  );
}