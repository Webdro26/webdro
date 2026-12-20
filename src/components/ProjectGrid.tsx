
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import Reveal from "./Reveal";
import ProjectArtwork from "./ProjectArtwork";

type Project = {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  description: string | null;
  summary: string | null;
  cover_image: string | null;

  home_sort_order: number;
};

function getWebsiteUrl(url: string | null): string | null {
  if (!url || !url.trim()) return null;

  const cleanedUrl = /^https?:\/\//i.test(url.trim())
    ? url.trim()
    : `https://${url.trim()}`;

  try {
    const parsedUrl = new URL(cleanedUrl);

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      return null;
    }

    return parsedUrl.href;
  } catch {
    return null;
  }
}

export default function ProjectGrid({
  limit,
  variant: _variant,
}: {
  limit?: number;
  variant?: "editorial";
}) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchProjects() {
      try {
        const supabase = createClient();

        const { data, error } = await supabase
          .from("projects")
          .select(
  "id, title, slug, category, description, summary, cover_image, home_sort_order"
)
          .eq("published", true)
          .eq("featured", true)
          .order("home_sort_order", { ascending: true });
        if (error) throw error;

        if (isMounted) {
          setProjects((data || []) as Project[]);
        }
      } catch (error) {
        console.error("HOMEPAGE PROJECT FETCH ERROR:", error);

        if (isMounted) {
          setProjects([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    void fetchProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  const visibleProjects = projects.slice(
    0,
    limit ?? projects.length
  );

  if (loading) {
    return (
      <div
        className="project-grid--fraxbit"
        aria-busy="true"
        aria-label="Loading selected projects"
      />
    );
  }

  return (
    <div className="project-grid--fraxbit">
      {visibleProjects.map((project, index) => {
        

        return (
          <Reveal
            key={project.id}
            className={`project-reveal--fraxbit project-reveal--item-${(index % 4) + 1}`}
          >
            <div className="project-card--fraxbit">

              <Link
                href={`/work/${project.slug}`}
                className="project-card-main--fraxbit"
              >
                <div
                  className="project-image--fraxbit"
                  onMouseMove={(event) => {
                    const rect =
                      event.currentTarget.getBoundingClientRect();

                    const view =
                      event.currentTarget.querySelector<HTMLElement>(
                        ".project-view--cursor"
                      );

                    if (view) {
                      view.style.left = `${event.clientX - rect.left}px`;
                      view.style.top = `${event.clientY - rect.top}px`;
                      view.classList.add("is-visible");
                    }
                  }}
                  onMouseLeave={(event) => {
                    const view =
                      event.currentTarget.querySelector(
                        ".project-view--cursor"
                      );

                    view?.classList.remove("is-visible");
                  }}
                >
                  <ProjectArtwork
                    src={project.cover_image || ""}
                    title={project.title}
                    index={index}
                  />

                  <span className="project-view--cursor">
                    <ArrowUpRight size={17} />
                    <span>VIEW</span>
                  </span>
                </div>

                <div className="project-info--fraxbit">
                  <span className="project-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{project.title}</h3>

                  <span className="project-category">
                    {project.category || "Other"}
                  </span>

                  <p className="project-subtitle">
                    {project.description ||
                      project.summary ||
                      ""}
                  </p>
                </div>
              </Link>


            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
