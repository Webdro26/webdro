
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Layers3,
  Code2,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { projects } from "@/lib/content";
import { safeExternalUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

type CasePoint = {
  title: string;
  description: string;
};

type ProcessStep = {
  title: string;
  description: string;
};

function cleanString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value.trim() || fallback : fallback;
}

function cleanArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter(
      (item): item is string =>
        typeof item === "string" && item.trim().length > 0
    );
  }

  if (typeof value === "string" && value.trim()) {
    try {
      const parsed: unknown = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item): item is string =>
            typeof item === "string" && item.trim().length > 0
        );
      }
    } catch {
      return [];
    }
  }

  return [];
}

function cleanObjects<T extends { title: string; description: string }>(
  value: unknown
): T[] {
  if (!Array.isArray(value)) return [];

  return value.filter(
    (item): item is T =>
      !!item &&
      typeof item === "object" &&
      typeof item.title === "string" &&
      typeof item.description === "string"
  );
}

async function getProject(slug: string) {
  const fallback = projects.find((item) => item.slug === slug);

  try {
    const supabase = await createClient();

    if (!supabase) {
      return fallback
        ? { ...fallback, showComingSoon: false, liveUrl: "" }
        : null;
    }

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();

    if (error) {
      console.error("Project fetch error:", error.message);
    }

    if (!data && !fallback) return null;

    const row = data ?? {};

    const challengePoints = cleanObjects<CasePoint>(
      row.challenge_points
    );

    const processSteps = cleanObjects<ProcessStep>(row.process);

    return {
      showComingSoon: data?.show_coming_soon === true,
      liveUrl:
        safeExternalUrl(
          typeof row.live_url === "string" ? row.live_url : null
        ) ?? "",
      title: cleanString(row.title, fallback?.title ?? ""),
      slug: cleanString(row.slug, fallback?.slug ?? slug),
      category: cleanString(row.category, fallback?.category ?? ""),
      intro: cleanString(row.intro, fallback?.intro ?? ""),
      location: cleanString(row.location, fallback?.location ?? ""),
      delivered: cleanString(row.delivered, fallback?.delivered ?? ""),
      services:
        cleanArray(row.services).length > 0
          ? cleanArray(row.services)
          : fallback?.services ?? [],
      stack:
        cleanArray(row.stack).length > 0
          ? cleanArray(row.stack)
          : fallback?.stack ?? [],
      image: cleanString(
        row.cover_image,
        fallback?.image ?? ""
      ),
    
      challenge: cleanString(
        row.challenge,
        fallback?.challenge ?? ""
      ),
      challengePoints:
        challengePoints.length > 0
          ? challengePoints
          : fallback?.challengePoints ?? [],
      solution: cleanString(
        row.solution,
        fallback?.solution ?? ""
      ),
      impact: cleanString(row.impact, fallback?.impact ?? ""),
      process:
        processSteps.length > 0
          ? processSteps
          : fallback?.process ?? [],
    };
  } catch (error) {
    console.error("Unable to load project:", error);
    return fallback
      ? { ...fallback, showComingSoon: false, liveUrl: "" }
      : null;
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  return {
    title: project
      ? `${project.title} — Selected Work`
      : "Project",
  };
}

export default async function ProjectDetail({ params }: PageProps) {
  const { slug } = await params;

  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex(
    (item) => item.slug === slug
  );

  const nextProject =
    projects.length > 1
      ? projects[(currentIndex + 1 + projects.length) % projects.length]
      : null;

  const coverImage = project.image.trim();




  return (
    <main className="case-study">
      {/* HERO */}
      <section className="case-hero">
        <div className="case-topline">
          <Link href="/work" className="case-back">
            <ArrowLeft size={15} />
            All work
          </Link>

          <span className="case-type">
            <i />
            CASE STUDY · {project.category}
          </span>
        </div>

        <div className="case-hero-copy">
          <span className="case-index">
            PROJECT / {String(Math.max(currentIndex, 0) + 1).padStart(2, "0")}
          </span>

          <h1>
            {project.title}
            <span>.</span>
          </h1>

          <p>{project.intro}</p>

          {project.liveUrl && (
            <a
              className="case-live-link"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="portfolio-live-dot" />
              VISIT LIVE SITE
              <ArrowUpRight size={15} />
            </a>
          )}
        </div>

        <div className="case-glance">
          

{/* COVER IMAGE */}
<div className="case-glance-image case-cover-reveal">
  {project.showComingSoon ? (
    <div
      className="case-image-placeholder"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "grid",
        placeItems: "center",
        background: "#171717",
        color: "#999",
        fontSize: "12px",
        letterSpacing: "0.15em",
        textAlign: "center",
      }}
    >
      PROJECT VISUAL COMING SOON
    </div>
  ) : coverImage ? (
    <Image
      src={coverImage}
      alt={`${project.title} project preview`}
      fill
      priority
      sizes="(max-width: 800px) 100vw, 58vw"
      className="case-cover-image"
    />
  ) : (
    <div
      className="case-image-placeholder"
      style={{
        position: "absolute",
        inset: 0,
        display: "grid",
        placeItems: "center",
        background: "#171717",
        color: "#999",
        fontSize: "12px",
        letterSpacing: "0.15em",
      }}
    >
      PROJECT VISUAL
    </div>
  )}
</div>



          {/* AT A GLANCE */}
          <div className="case-glance-meta">
            <span className="case-section-label">
              AT A GLANCE
            </span>

            <div className="case-meta-row">
              <span>
                <MapPin size={15} />
                CLIENT LOCATION
              </span>
              <strong>{project.location}</strong>
            </div>

            <div className="case-meta-row">
              <span>
                <CalendarDays size={15} />
                DELIVERED
              </span>
              <strong>{project.delivered}</strong>
            </div>

            <div className="case-meta-row">
              <span>
                <Layers3 size={15} />
                SERVICES
              </span>

              <div className="case-pills">
                {project.services.map((item) => (
                  <b key={item}>{item}</b>
                ))}
              </div>
            </div>

            <div className="case-meta-row">
              <span>
                <Code2 size={15} />
                TECH STACK
              </span>

              <div className="case-pills">
                {project.stack.map((item) => (
                  <b key={item}>{item}</b>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHALLENGE */}
      <section className="case-challenge">
        <div className="case-section-heading">
          <span className="case-index">01</span>

          <span className="case-section-label">
            <i />
            CASE STUDY
          </span>

          <h2>
            The
            <br />
            challenge<span>.</span>
          </h2>
        </div>

        <div className="case-section-body">
          <p className="case-statement">
            {project.challenge}
          </p>

          <div className="case-point-list">
            {project.challengePoints.map((point, index) => (
              <article className="case-point" key={point.title}>
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      

      {/* OUTCOME */}
      <section className="case-impact">
        <span className="case-section-label">
          03 / THE OUTCOME
        </span>

        <div className="case-impact-grid">
          <h2>
            Made to
            <br />
            <em>make a difference.</em>
          </h2>

          <p>{project.impact}</p>
        </div>

        <div className="case-impact-bottom">
          <span>THE RESULT</span>
          <strong>{project.title}</strong>
          <span>WEBDRO / SELECTED WORK</span>
        </div>
      </section>

      {/* PROCESS */}
      <section className="case-process">
        <div className="case-process-head">
          <span className="case-section-label">
            04 / HOW IT CAME TOGETHER
          </span>

          <h2>
            From first thought
            <br />
            to <em>final form.</em>
          </h2>
        </div>

        <div className="case-process-list">
          {project.process.map((step, index) => (
            <article key={step.title}>
              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{step.title}</h3>

              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="case-next">
        <span className="case-section-label">
          NEXT PROJECT
        </span>

        {nextProject && (
          <Link href={`/work/${nextProject.slug}`}>
            <span>{nextProject.title}</span>
            <ArrowUpRight size={34} />
          </Link>
        )}

        <Link href="/contact" className="case-contact">
          Have a project in mind?

          <strong>
            Let&apos;s talk
            <ArrowUpRight size={16} />
          </strong>
        </Link>
      </section>
    </main>
  );
}
