
"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, X, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const showreelVideo = "YOUR_CLOUDINARY_SECURE_URL";
const showreelPoster = "YOUR_CLOUDINARY_IMAGE_SECURE_URL";

export default function Showreel() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // Scroll reveal animation
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const heading = section.querySelector(".showreel-heading");
      const frame = section.querySelector(".showreel-frame");
      const footer = section.querySelector(".showreel-footer");

      // Heading reveal
      gsap.fromTo(
        heading,
        {
          y: 45,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
            once: true,
          },
        }
      );

      // Video frame: zoom out to full size while scrolling
      gsap.fromTo(
        frame,
        {
          clipPath: "inset(12% 14% 12% 14% round 55px)",
          scale: 0.72,
          autoAlpha: 0.65,
        },
        {
          clipPath: "inset(0% 0% 0% 0% round 38px)",
          scale: 1,
          autoAlpha: 1,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top 90%",
            end: "top 25%",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        }
      );

      // Footer reveal
      gsap.fromTo(
        footer,
        {
          y: 20,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footer,
            start: "top 95%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Video modal controls
  useEffect(() => {
    if (!playing) return;

    const video = videoRef.current;

    if (video) {
      video.play().catch(() => {
        // Playback can still be started using native controls.
      });
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeVideo();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [playing]);

  const closeVideo = () => {
    videoRef.current?.pause();
    setPlaying(false);
  };

  return (
    <>
      <section className="showreel-section" ref={sectionRef}>
        <div className="container showreel-container">

          {/* SECTION HEADING */}
          <div className="showreel-heading">
            <div>
              <span className="eyebrow">
                WEBDRO / A CLOSER LOOK
              </span>

              <h2>
                More than just
                <br />
                <em>what we build.</em>
              </h2>
            </div>

            <p>
              A glimpse into who we are, what drives us and
              how we turn ideas into meaningful digital experiences.
            </p>
          </div>

          {/* SHOWREEL VIDEO FRAME */}
          <button
            type="button"
            className="showreel-frame"
            onClick={() => setPlaying(true)}
            aria-label="Play the Webdro showreel"
          >
            <div className="showreel-poster">
              <div className="showreel-poster-content">
                <span>INDEPENDENT DIGITAL STUDIO</span>

                <strong>
                  WEBDRO<span>.</span>
                </strong>

                <small>
                  THINK CLEAR. BUILD SMART. MOVE FORWARD.
                </small>
              </div>
            </div>

            <div className="showreel-overlay" />

            <span className="showreel-play">
              <Play size={21} fill="currentColor" />
            </span>

            <span className="showreel-frame-label">
              THE WEBDRO FILM / 001
            </span>

            <span className="showreel-frame-title">
              Get to know us.
              <ArrowUpRight size={25} />
            </span>
          </button>

          {/* SECTION FOOTER */}
          <div className="showreel-footer">
            <span>
              DESIGN. TECHNOLOGY. DIGITAL EXPERIENCES.
            </span>

            <span>
              ONE STORY. OUR WORLD. ↓
            </span>
          </div>
        </div>
      </section>

      {/* VIDEO PLAYER MODAL */}
      {playing && (
        <div
          className="showreel-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Webdro showreel"
          onClick={closeVideo}
        >
          <button
            type="button"
            className="showreel-close"
            onClick={closeVideo}
            aria-label="Close video"
          >
            <span>CLOSE</span>
            <X size={19} />
          </button>

          <div
            className="showreel-player"
            onClick={(event) => event.stopPropagation()}
          >
            <video
              ref={videoRef}
              src={showreelVideo}
              poster={showreelPoster}
              controls
              autoPlay
              playsInline
              preload="metadata"
            />

            <div className="showreel-player-caption">
              <span>WEBDRO / OUR STORY</span>

              <strong>
                More than just what we build.
              </strong>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
