import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Ideas, experiments and perspectives from Webdro are coming into focus.",
};

const topics = ["Design", "Technology", "Digital growth", "Product thinking"];

export default function BlogPage() {
  return (
    <div className="page-shell insights-page">
      <section className="insights-hero container">
        <div className="insights-copy">
          <span className="eyebrow">
            INSIGHTS <span className="insights-index">/ 06</span>
          </span>

          <h1>
            Ideas worth
            <br />
            <em>thinking about.</em>
          </h1>

          <p>
            Notes, perspectives and things we’re learning while building
            thoughtful digital experiences.
          </p>

          <div className="insights-status">
            <span className="status-dot" />
            <span>Our first stories are in the works</span>
          </div>
        </div>

        <div className="insights-visual" aria-label="Ideas are taking shape">
          <div className="visual-orbit visual-orbit-one" />
          <div className="visual-orbit visual-orbit-two" />
          <div className="visual-orbit visual-orbit-three" />

          <div className="visual-core">
            <Sparkles size={27} strokeWidth={1.4} />
          </div>

          <span className="visual-word visual-word-one">IDEAS</span>
          <span className="visual-word visual-word-two">IN MOTION</span>
          <span className="visual-word visual-word-three">COMING SOON</span>

          <span className="visual-spark visual-spark-one">✳</span>
          <span className="visual-spark visual-spark-two">✳</span>
          <span className="visual-spark visual-spark-three">✳</span>
        </div>
      </section>

      <section className="insights-coming container">
        <div className="coming-topline">
          <span className="eyebrow">CURRENTLY IN THE WORKSHOP</span>
          <span className="coming-number">01 — 04</span>
        </div>

        <div className="coming-content">
          <div>
            <h2>
              Good things
              <br />
              <em>take thought.</em>
            </h2>
            <p>
              We’re shaping useful stories from the questions we ask, the
              products we build, and the ideas we can’t stop exploring.
              No filler—just things worth your time.
            </p>
          </div>

          <div className="topic-list">
            {topics.map((topic, index) => (
              <div className="topic-row" key={topic}>
                <span className="topic-number">0{index + 1}</span>
                <span>{topic}</span>
                <span className="topic-mark">↗</span>
              </div>
            ))}
          </div>
        </div>

        <div className="coming-progress" aria-label="Stories are being prepared">
          <span />
        </div>
        <div className="coming-footer">
          <span>THE FIRST EDITION IS TAKING SHAPE</span>
          <span>STAY CURIOUS</span>
        </div>
      </section>

      <section className="insights-cta container">
        <div>
          <span className="eyebrow">UNTIL THEN</span>
          <h2>
            Have something
            <br />
            <em>on your mind?</em>
          </h2>
        </div>

        <Link href="/contact" className="insights-contact-link">
          Let’s talk
          <span>
            <ArrowUpRight size={19} />
          </span>
        </Link>
      </section>
    </div>
  );
}