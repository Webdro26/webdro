
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { safeExternalUrl } from "@/lib/utils";
import ProjectArtwork from "./ProjectArtwork";

type Project = {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  description: string | null;
  summary: string | null;
  cover_image: string | null;
  live_url: string | null;
 portfolio_sort_order: number;
  show_coming_soon: boolean;
};

export default function PortfolioGrid() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchProjects() {
      try {
        const supabase = createClient();

        const { data, error } = await supabase
          .from("projects")
          .select(
  "id, title, slug, category, description, summary, cover_image, live_url, portfolio_sort_order, show_coming_soon"
)
          .eq("published", true)
         .order("portfolio_sort_order", { ascending: true });

        if (error) throw error;

        if (isMounted) {
          setProjects((data || []) as Project[]);
        }
      } catch (err) {
        console.error("PORTFOLIO FETCH ERROR:", err);

        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load projects."
          );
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

  const categories = useMemo(() => {
    const counts = projects.reduce<Record<string, number>>(
      (result, project) => {
        const category = project.category || "Other";
        result[category] = (result[category] || 0) + 1;
        return result;
      },
      {}
    );

    return [
      { name: "All Projects", count: projects.length },
      ...Object.entries(counts).map(([name, count]) => ({
        name,
        count,
      })),
    ];
  }, [projects]);

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) =>
            (project.category || "Other") === activeCategory
        );

  if (loading) {
    return (
      <div className="portfolio-browser">
        Loading projects...
      </div>
    );
  }

  if (error) {
    return (
      <div className="portfolio-browser">
        Unable to load projects: {error}
      </div>
    );
  }

  return (
    <div className="portfolio-browser">
      <div
        className="portfolio-category-bar"
        aria-label="Filter projects"
      >
        {categories.map((category) => (
          <button
            key={category.name}
            type="button"
            className={`portfolio-category ${
              activeCategory === category.name ? "is-active" : ""
            }`}
            onClick={() => setActiveCategory(category.name)}
            aria-pressed={activeCategory === category.name}
          >
            <span>{category.name}</span>
            <span className="portfolio-category-count">
              {category.count}
            </span>
          </button>
        ))}
      </div>

      <div className="portfolio-results">
        {filteredProjects.map((project, index) => {
          const liveUrl = safeExternalUrl(project.live_url);

          return (
          <div className="portfolio-result-card" key={project.id}>
            <Link
              href={`/work/${project.slug}`}
              className="portfolio-result-main"
            >
              <div
                className="portfolio-result-image"
                onMouseMove={(event) => {
                  const cursor = event.currentTarget.querySelector(
                    ".project-view--cursor"
                  ) as HTMLElement | null;

                  if (!cursor) return;

                  const rect =
                    event.currentTarget.getBoundingClientRect();

                  cursor.style.left = `${
                    event.clientX - rect.left
                  }px`;

                  cursor.style.top = `${
                    event.clientY - rect.top
                  }px`;

                  cursor.classList.add("is-visible");
                }}
                onMouseLeave={(event) => {
                  const cursor = event.currentTarget.querySelector(
                    ".project-view--cursor"
                  );

                  cursor?.classList.remove("is-visible");
                }}
              >
                <ProjectArtwork
                  src={project.cover_image || ""}
                  title={project.title}
                  index={index}
                />

                <span
                  className="portfolio-result-open"
                  aria-hidden="true"
                >
                  <ArrowUpRight size={22} />
                </span>

                <span
                  className="project-view--cursor"
                  aria-hidden="true"
                >
                  <ArrowUpRight size={17} />
                  <span>VIEW</span>
                </span>
              </div>

              <div className="portfolio-result-info">
                <div>
                  <h2>{project.title}</h2>
                  <p>
                    {project.description ||
                      project.summary ||
                      ""}
                  </p>
                </div>

                <span className="portfolio-result-category">
                  {project.category || "Other"}
                </span>
              </div>
            </Link>

            {project.show_coming_soon ? (
              <div className="portfolio-live-action">
                <span className="portfolio-live-button">
                  <span className="portfolio-live-dot" />
                  <span>COMING SOON</span>
                </span>
              </div>
            ) : liveUrl ? (
              <div className="portfolio-live-action">
                <a
                  className="portfolio-live-button"
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="portfolio-live-dot" />
                  <span>VISIT LIVE SITE</span>
                </a>
              </div>
            ) : null}
          </div>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <p className="portfolio-empty">
          No published projects found in this category.
        </p>
      )}
    </div>
  );
}
