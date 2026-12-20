
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import PortfolioGrid from "@/components/PortfolioGrid";
import ParticleWave from "@/components/ParticleWave";

export const metadata: Metadata = {
  title: "Selected Work — Webdro",
  description:
    "Explore selected digital experiences, websites and products crafted by Webdro.",
};

export default function WorkPage() {
  return (
    <main className="work-page">
      {/* ORIGINAL ANIMATED HERO */}
      <section className="work-page-hero">
        <ParticleWave />

        <div className="work-page-hero-inner">
          <div className="work-page-hero-content">
            <div className="work-page-meta">
              <span>WEBDRO / SELECTED WORK</span>
              <span>DESIGN · DEVELOPMENT · DIGITAL</span>
            </div>

            <h1 className="wd-hero-heading">
              Digital work.
              <br />
              Real <em>impact.</em>
            </h1>

            <div className="work-page-description">
              <p className="wd-hero-copy">
                A collection of ideas brought to life through
                thoughtful design, technology and meaningful
                digital experiences.
              </p>
            </div>

            <a
              href="#portfolio"
              className="work-page-hero-link"
            >
              EXPLORE PROJECTS
              <ArrowDown size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* PROJECT LISTING */}
      <section
        id="portfolio"
        className="portfolio-listing work-page-projects"
      >
        <div className="portfolio-listing-heading">
          <span>01 / OUR PROJECTS</span>
          <span>SELECTED WORK — WEBDRO</span>
        </div>

        <PortfolioGrid />
      </section>

      {/* CONTACT CTA */}
      <section className="work-page-end">
        <span>HAVE A CHALLENGE FOR US?</span>

        <p>
          Let&apos;s make
          <br />
          something <em>matter.</em>
        </p>

        <Link href="/contact">
          LET&apos;S TALK <ArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  );
}
  