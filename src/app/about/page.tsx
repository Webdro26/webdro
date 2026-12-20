import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About Webdro",
  description:
    "Meet Webdro — a digital design and technology studio building useful, thoughtful digital experiences.",
};

const principles = [
  {
    number: "01",
    title: "Stay curious.",
    body: "We ask better questions, explore possibilities and keep learning before jumping to solutions.",
  },
  {
    number: "02",
    title: "Make it matter.",
    body: "Good work should do more than look good. It should solve a real problem and move something forward.",
  },
  {
    number: "03",
    title: "Sweat the details.",
    body: "The small decisions shape the experience. We care about the details people notice—and the ones they don't.",
  },
  {
    number: "04",
    title: "Own the outcome.",
    body: "We work collaboratively, communicate clearly and stay invested in what happens after launch.",
  },
];

export default function AboutPage() {
  return (
    <div className="page-shell about-page">
      <section className="about-hero">
        <div className="about-hero-inner container">
          <div className="about-hero-top">
            <span className="eyebrow">ABOUT WEBDRO / 03</span>
            <span className="about-hero-note">INDEPENDENT DIGITAL STUDIO</span>
          </div>

          <h1>
            We make ideas

            <br />
            <span className="about-hero-outline">move </span> forward
            <span className="about-hero-period">.</span>
          </h1>

          <div className="about-hero-bottom">
            <p>
              Webdro brings design, technology and clear thinking together to
              build digital experiences that move businesses forward.
            </p>

            <a href="#about-story" className="about-scroll-link">
              <span>GET TO KNOW US</span>
              <ArrowDown size={16} />
            </a>
          </div>

          <div className="about-hero-mark" aria-hidden="true">
            W<span>.</span>
          </div>
        </div>
      </section>

      <section className="about-story container" id="about-story">
        <Reveal>
          <div className="about-section-label">
            <span className="eyebrow">OUR POINT OF VIEW</span>
            <span>01 — WHY WE EXIST</span>
          </div>
        </Reveal>

        <div className="about-story-grid">
          <Reveal>
            <h2>
              Technology is only
              <br />
              powerful when it
              <br />
              <em>works for people.</em>
            </h2>
          </Reveal>

          <Reveal>
            <div className="about-story-copy">
              <p className="about-story-lead">
                We’re a digital design and technology studio partnering with
                businesses and founders to turn ideas into useful experiences.
              </p>
              <p>
                We believe the best work starts with understanding the people
                behind the problem. That means listening closely, asking
                thoughtful questions and making choices with purpose.
              </p>
              <p>
                From the first sketch to the final build, we bring design,
                development and strategy together—so every part of the experience
                has a reason to be there.
              </p>

              <Link href="/contact" className="about-text-link">
                Let’s work together <ArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="about-dark-section">
        <div className="container about-dark-inner">
          <Reveal>
            <div className="about-section-label">
              <span className="eyebrow">HOW WE THINK</span>
              <span>02 — OUR APPROACH</span>
            </div>
          </Reveal>

          <Reveal>
            <h2>
              Less noise.
              <br />
              <span>More meaning.</span>
            </h2>
          </Reveal>

          <div className="about-dark-bottom">
            <p>
              We don’t believe in adding complexity for the sake of it. We find
              the signal, make a plan and build what actually helps.
            </p>
            <span className="about-dark-symbol" aria-hidden="true">
              ✳
            </span>
          </div>
        </div>
      </section>

      <section className="about-principles container">
        <Reveal>
          <div className="about-section-label">
            <span className="eyebrow">WHAT GUIDES US</span>
            <span>03 — OUR PRINCIPLES</span>
          </div>
        </Reveal>

        <div className="about-principles-heading">
          <Reveal>
            <h2>
              The way we
              <br />
              <em>show up.</em>
            </h2>
          </Reveal>
          <Reveal>
            <p>
              These aren’t just words on a wall. They shape how we collaborate,
              make decisions and bring work into the world.
            </p>
          </Reveal>
        </div>

        <div className="about-principles-list">
          {principles.map((principle) => (
            <Reveal key={principle.number}>
              <article className="about-principle">
                <span className="about-principle-number">
                  {principle.number}
                </span>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
                <span className="about-principle-plus" aria-hidden="true">
                  +
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about-cta">
        <div className="container about-cta-inner">
          <Reveal>
            <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
            <h2>
              Let’s make
              <br />
              <em>it meaningful.</em>
            </h2>
          </Reveal>

          <Reveal>
            <div className="about-cta-bottom">
              <p>
                Have a challenge, an idea or a project that needs a thoughtful
                digital partner? We’d love to hear about it.
              </p>
              <Link href="/contact" className="about-cta-link">
                Tell us about it <ArrowUpRight size={20} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}