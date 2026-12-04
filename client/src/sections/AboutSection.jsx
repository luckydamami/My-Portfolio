import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import SectionHeading from "../components/ui/SectionHeading.jsx";

const journey = [
  {
    id: "01",
    label: "2022 · Education",
    title: "Bachelor of Science",
    description: "Physics, Chemistry & Mathematics",
    subtitle: "Shri Pragya College, Bijainagar",
  },
  {
    id: "02",
    label: "First Step Into Tech",
    title: "Programming Foundation",
    description: "Sugyanam Institute of Education, Ajmer",
    subtitle: "Certified programming course",
  },
  {
    id: "03",
    label: "Self-Directed Learning",
    title: "Upskilling & Personal Projects",
    description: "MERN Stack · C++ · Problem Solving",
    subtitle: "Learning through practical development",
  },
  {
    id: "04",
    label: "Jul – Sep 2026",
    title: "Full Stack Development Intern",
    description: "Concentics Private Limited",
    subtitle: "Real-world client projects",
  },
];

function AboutSection() {
  const timelineRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Timeline scroll animation
  useEffect(() => {
    const element = timelineRef.current;

    if (!element) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border bg-white px-6 py-24 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="ABOUT ME"
            title="A little about my journey."
            description="My background, development experience and what drives me as a developer."
            id="about-heading"
          />
          <div className="mt-14 space-y-6">
            <p className="text-lg leading-8 text-ink">
              I'm an entry-level Full Stack Developer with a foundation in
              JavaScript and the MERN Stack. I enjoy building responsive user
              interfaces and connecting them with reliable backend APIs.
            </p>

            <p className="leading-7 text-muted">
              I completed a three-month MERN Stack Development internship at
              Concentics Private Limited. During this experience, I worked
              alongside developers on client projects and gained exposure to PHP
              and Laravel-based development workflows.
            </p>

            <p className="leading-7 text-muted">
              I'm continuously strengthening my frontend and backend development
              skills through hands-on learning and practical development. My
              goal is to contribute to a software development team, learn from
              real-world engineering practices and grow as a Software Developer.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 border-b border-accent pb-1 text-sm font-semibold text-accent transition hover:gap-3"
            >
              Let's connect
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* ================= Right Side: Development Journey ================= */}
        <div ref={timelineRef} className="min-w-0">
          {/* Timeline Heading */}
          <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            My Development Journey
          </h3>

          {/* Timeline Container */}
          <div className="relative">
            {/* Vertical Timeline Line */}
            <div
              aria-hidden="true"
              className={`absolute bottom-0 left-[15px] top-7 w-[2px] origin-top bg-accent/30 transition-transform duration-1000 ease-out motion-reduce:transform-none motion-reduce:transition-none ${
                isVisible ? "scale-y-100" : "scale-y-0"
              }`}
            />

            {/* Timeline Cards */}
            <ol className="relative space-y-3 pb-4">
              {journey.map((item, index) => (
                <li
                  key={item.id}
                  style={{
                    transitionDelay: isVisible ? `${index * 150}ms` : "0ms",
                  }}
                  className={`relative pl-12 transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  }`}
                >
                  {/* Timeline Number */}
                  <div className="absolute left-0 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-accent/25 bg-white text-[11px] font-semibold text-accent">
                    <span className="absolute inset-0 rounded-full bg-accent/5" />
                    <span className="relative">{item.id}</span>
                  </div>

                  {/* Journey Card */}
                  <article className="group rounded-2xl border border-border bg-paper px-5 py-4 transition-all duration-300 hover:border-accent/40 hover:bg-white hover:shadow-md motion-safe:hover:-translate-y-1">
                    {/* Journey Label */}
                    <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-accent">
                      {item.label}
                    </p>

                    {/* Journey Title */}
                    <h4 className="text-base font-bold leading-snug text-ink transition-colors duration-300 group-hover:text-accent">
                      {item.title}
                    </h4>

                    {/* Description */}
                    <p className="mt-1 text-xs leading-5 text-muted sm:text-sm">
                      {item.description}
                    </p>

                    {/* Subtitle */}
                    <p className="mt-1 text-xs leading-5 text-muted">
                      {item.subtitle}
                    </p>
                  </article>
                </li>
              ))}
            </ol>
          </div>

          {/* Current Learning Status */}
          <div
            className={`mt-3 flex items-center gap-3 transition-all duration-700 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0"
            }`}
            style={{
              transitionDelay: isVisible ? "600ms" : "0ms",
            }}
          >
            {/* Animated Green Dot */}
            <span className="relative ml-[11px] flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>

            <p className="text-sm font-medium text-muted">
              Continuing to learn, build and grow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
