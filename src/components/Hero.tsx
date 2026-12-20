"use client";

import Link from "next/link";
import { ArrowUpRight, MoveUpRight, ArrowDown } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ParticleWave from "@/components/ParticleWave";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".wd-hero-kicker, .wd-hero-heading, .wd-hero-copy, .wd-hero-actions, .wd-hero-bottom", {
        y: 28,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.12,
        clearProps: "transform"
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="wd-hero" ref={root}>
      <div className="wd-hero-noise" aria-hidden="true" />
      <ParticleWave />

      <div className="wd-hero-content container">
        <div className="wd-hero-kicker">
          <span className="wd-hero-live-dot" />
             DIGITAL DESIGN &amp; TECHNOLOGY STUDIO
        </div>

        <h1 className="wd-hero-heading">
          Design<span>.</span> Build<span>.</span> Grow<span className="wd-hero-accent">.</span>
        </h1>

        <p className="wd-hero-copy">
          We create thoughtful digital experiences, powerful software and brands
          that help ambitious businesses move forward.
        </p>

        <div className="wd-hero-actions">
          <Link href="/contact" className="wd-hero-button wd-hero-button-primary">
            Start a project <span><ArrowUpRight size={19} /></span>
          </Link>
          <Link href="/work" className="wd-hero-button wd-hero-button-secondary">
            Explore our work <span><MoveUpRight size={18} /></span>
          </Link>
        </div>

        <div className="wd-hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <i><ArrowDown size={14} /></i>
        </div>
      </div>

      <div className="wd-hero-bottom container">
        <div className="wd-hero-note">
          <span>BUILT WITH INTENT</span>
          <strong>Digital experiences<br />made to move you forward.</strong>
        </div>
        <div className="wd-hero-bottom-center">WEB DESIGN · DEVELOPMENT · AUTOMATION</div>
        <div className="wd-hero-location">
          <span>BASED IN INDIA</span>
          <strong>Working with ambitious<br />businesses everywhere.</strong>
        </div>
      </div>
    </section>
  );
}
