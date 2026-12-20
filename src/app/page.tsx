import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ServiceGrid from "@/components/ServiceGrid";
import ProjectGrid from "@/components/ProjectGrid";
import ProcessJourney from "@/components/ProcessJourney";
import HowWeThink from "@/components/HowWeThink";
import Showreel from "@/components/Showreel";
import FinalCTA from "@/components/FinalCTA";
export default function HomePage() {
  return <>
    <Hero/>
    
<section className="about-intro" id="intro">
  <div className="container about-intro-inner">
    <div className="about-intro-top">
      <span className="eyebrow">01 / A LITTLE ABOUT US</span>
      <span className="about-intro-top-note">
        INDEPENDENT DIGITAL STUDIO
      </span>
    </div>

    <div className="about-intro-main">
      <div className="about-intro-heading">
        <span className="about-intro-small">WHO WE ARE</span>
        <h2>
          We make digital
          <br />
          <em>mean something.</em>
        </h2>
      </div>

      <div className="about-intro-copy">
        <span className="about-intro-line" />
        <p className="about-intro-lead">
          Good ideas deserve more than just execution.
          They deserve a team that sees what they could become.
        </p>
        <p>
          Webdro is an independent digital design and technology
          studio. We bring strategy, creativity and engineering
          together to build meaningful digital experiences,
          products and solutions for ambitious businesses.
        </p>

        <Link href="/about" className="about-intro-link">
          More about Webdro
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </div>

    <div className="about-intro-bottom">
      <span>THINK CLEAR. BUILD SMART. MOVE FORWARD.</span>
      <span>DESIGN <i>×</i> TECHNOLOGY <i>×</i> PURPOSE</span>
    </div>
  </div>
</section>

    <ServiceGrid/>
    <section className="section work-section">
      <div className="container">
        <SectionHeading label="SELECTED WORK" title={<>Made with purpose.<br/><em>Built to make a mark.</em></>} text="A selection of digital experiences and platforms we've had the opportunity to shape."/>
        <ProjectGrid limit={4} variant="editorial"/>
        <div className="section-cta"><Link href="/work" className="button button-outline">View all projects <ArrowUpRight size={17}/></Link></div>
      </div>
    </section>

    <HowWeThink />
    <ProcessJourney />
    <Showreel />
    <FinalCTA />
  </>;
}
