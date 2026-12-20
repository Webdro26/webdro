import type { Metadata } from "next";
import ParticleWave from "@/components/ParticleWave";
import ServiceGrid from "@/components/ServiceGrid";
import HowWeWork from "@/components/HowWeWork";
export const metadata: Metadata = {
  title: "Services | Webdro",
  description:
    "Five connected disciplines to help your business move forward: web design, development, growth, AI integration, and product.",
};

export default function ServicesPage() {
  return (
    <main className="page-shell">
    <section className="page-hero">
  <ParticleWave />

  <div className="container page-hero-inner">
    <div className="page-hero-content">
      <span className="eyebrow">OUR CAPABILITIES / 01</span>

      <h1>
        What we do
        <br />
        <em>and how we do it.</em>
      </h1>

      <p>
        Five connected disciplines. One team to help move your business
        forward.
      </p>
    </div>
  </div>
</section>

      <ServiceGrid />
<HowWeWork />
    </main>
  );
}