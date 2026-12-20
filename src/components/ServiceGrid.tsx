 "use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { ElementType, PointerEvent } from "react";
import { ArrowUpRight, Layers3, Code2, TrendingUp, Orbit, Package } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ServiceLink = { label: string; href: string };
type Discipline = {
  number: string;
  title: string;
  eyebrow: string;
  icon: ElementType;
  services: ServiceLink[];
};

const disciplines: Discipline[] = [
  {
    number: "01",
    title: "Web Design",
    eyebrow: "INTERFACES & UX",
    icon: Layers3,
    services: [
      { label: "Website Design", href: "/services/ui-ux-design" },
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "Landing Pages", href: "/services/ui-ux-design" },
      { label: "Dashboard & SaaS UI", href: "/services/ui-ux-design" },
      { label: "Design Systems", href: "/services/ui-ux-design" },
      { label: "Prototyping", href: "/services/ui-ux-design" },
      { label: "UX Audits", href: "/services/ui-ux-design" },
    ],
  },
  {
    number: "02",
    title: "Development",
    eyebrow: "WEBSITES, SOFTWARE & APPS",
    icon: Code2,
    services: [
      { label: "Custom Websites", href: "/services/web-design-development" },
      { label: "Next.js & React", href: "/services/web-design-development" },
      { label: "E-commerce Development", href: "/services/ecommerce-development" },
      { label: "Web Applications", href: "/services/software-development" },
      { label: "Custom Software", href: "/services/software-development" },
      { label: "SaaS Platforms", href: "/services/software-development" },
      { label: "Mobile Apps", href: "/services/mobile-app-development" },
      { label: "APIs & Integrations", href: "/services/software-development" },
    ],
  },
  {
    number: "03",
    title: "Growth",
    eyebrow: "SEO, AI SEARCH & MARKETING",
    icon: TrendingUp,
    services: [
      { label: "SEO", href: "/services/digital-marketing" },
      { label: "AI Search (AEO & GEO)", href: "/services/digital-marketing" },
      { label: "Google Ads", href: "/services/digital-marketing" },
      { label: "Meta Ads", href: "/services/digital-marketing" },
      { label: "Conversion Optimisation", href: "/services/digital-marketing" },
      { label: "Email Automation", href: "/services/digital-marketing" },
      { label: "Analytics & Tracking", href: "/services/digital-marketing" },
    ],
  },
  {
    number: "04",
    title: "AI Integration",
    eyebrow: "AUTOMATION & INTELLIGENT SYSTEMS",
    icon: Orbit,
    services: [
      { label: "Workflow Automation", href: "/services/workflow-automation" },
      { label: "Custom AI Agents", href: "/services/custom-ai-agents" },
      { label: "AI Assistants & Chatbots", href: "/services/ai-assistants-chatbots" },
      { label: "AI Content Creation", href: "/services/ai-assistants-chatbots" },
      { label: "System Integrations", href: "/services/workflow-automation" },
    ],
  },
  {
    number: "05",
    title: "Product",
    eyebrow: "STRATEGY, DESIGN & BUILD",
    icon: Package,
    services: [
      { label: "Product Strategy", href: "/services/product-strategy" },
      { label: "Product Design", href: "/services/user-experience-design" },
      { label: "Product Development", href: "/services/product-development" },
      { label: "MVP Development", href: "/services/product-development" },
    ],
  },
];

export default function ServiceGrid() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".discipline-row",
        { y: 34, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.11,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".discipline-list",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  const moveGlow = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <section className="whatwedo-section whatwedo-section--wide" ref={root} id="services">
      <div className="whatwedo-container whatwedo-container--wide">
        <div className="whatwedo-topline">
          <span><i /> WEBdro / SERVICES</span>
          <span>OUR DISCIPLINES</span>
        </div>

        <h2 className="whatwedo-headline whatwedo-headline--wide">
          Five disciplines.<br />
          <em>One studio.</em>
        </h2>

        <div className="discipline-list">
          {disciplines.map((discipline, index) => {
            const Icon = discipline.icon;
            return (
              <div
                key={discipline.number}
                className="discipline-row discipline-row--wide"
                onPointerMove={moveGlow}
              >
                <div className="discipline-main discipline-main--wide">
                  <span className="discipline-number">{discipline.number}</span>
                  <div className="discipline-title-wrap">
                    <h3 className="discipline-title">{discipline.title}</h3>
                    <span className="discipline-eyebrow">{discipline.eyebrow}</span>
                  </div>
                </div>

                <div className="discipline-services discipline-services--wide">
                  {discipline.services.map((service) => (
                    <Link href={service.href} key={service.label} className="discipline-service-link">
                      {service.label}
                    </Link>
                  ))}
                </div>

                <div className="discipline-icon discipline-icon--wide" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.35} />
                </div>

                <Link
                  href={discipline.services[0]?.href ?? "/services"}
                  className="discipline-arrow discipline-arrow--wide"
                  aria-label={`Explore ${discipline.title}`}
                >
                  <ArrowUpRight size={21} strokeWidth={1.5} />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="whatwedo-bottomline whatwedo-bottomline--wide">
          <span>THINK CLEAR. BUILD SMART. MOVE FORWARD.</span>
          <span>DESIGN <b>×</b> TECHNOLOGY <b>×</b> GROWTH</span>
        </div>
      </div>
    </section>
  );
}
