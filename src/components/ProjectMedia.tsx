"use client";

import { ArrowUpRight } from "lucide-react";
import type { PointerEvent } from "react";
import ProjectArtwork from "./ProjectArtwork";

export default function ProjectMedia({ src, title, index }: { src: string; title: string; index: number }) {
  function positionView(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--view-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--view-y", `${event.clientY - bounds.top}px`);
  }

  return <div className="project-image--fraxbit" onPointerEnter={positionView} onPointerMove={positionView}>
    <ProjectArtwork src={src} title={title} index={index}/>
    <span className="project-view--cursor"><span>VIEW</span><ArrowUpRight size={16}/></span>
  </div>;
}
