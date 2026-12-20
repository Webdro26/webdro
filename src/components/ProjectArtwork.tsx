
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function ProjectArtwork({
  src,
  title,
  index,
}: {
  src: string;
  title: string;
  index: number;
}) {
  const [imageFailed, setImageFailed] = useState(
    !src || src.includes("YOUR_CLOUD_NAME")
  );

  useEffect(() => {
    setImageFailed(!src || src.includes("YOUR_CLOUD_NAME"));
  }, [src]);

  return (
    <>
      {imageFailed ? (
        <div
          className={`project-artwork project-artwork-${index % 5}`}
          role="img"
          aria-label={`${title} project preview`}
        >
          <div className="artwork-orb" />
          <div className="artwork-window">
            <div className="artwork-topbar">
              <span />
              <span />
              <span />
              <i>webdro.design / preview</i>
              <b>&#8599;</b>
            </div>
            <div className="artwork-screen">
              <aside className="artwork-sidebar">
                <b>
                  {title
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 3)}
                </b>
                <span />
                <span />
                <span />
                <span />
                <span />
              </aside>
              <div className="artwork-content">
                <div className="artwork-nav">
                  <span />
                  <span />
                  <span />
                  <b />
                </div>
                <div className="artwork-title">
                  <small>DESIGNED FOR WHAT&apos;S NEXT</small>
                  <strong>{title}</strong>
                  <i />
                </div>
                <div className="artwork-panels">
                  <div className="artwork-feature">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="artwork-feature artwork-feature-small">
                    <span />
                    <span />
                  </div>
                </div>
                <div className="artwork-bottom">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <Image
          src={src}
          alt={`${title} project preview`}
          fill
          sizes="(max-width: 700px) 100vw, 60vw"
          priority={index === 0}
          onError={() => setImageFailed(true)}
        />
      )}
    </>
  );
}
