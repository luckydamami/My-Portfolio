import { useEffect, useRef, useState } from "react";
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Check,
  Server,
  LayoutTemplate,
  Code2,
  GraduationCap,
} from "lucide-react";
import {
  SiReact,
  SiJavascript,
  SiPhp,
  SiLaravel,
  SiBootstrap,
} from "react-icons/si";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { experiences } from "../data/experience.js";

/* Contribution icons: experience.js me `icon: "server" | "layout" | "code"` do */
const contributionIcons = {
  server: Server,
  layout: LayoutTemplate,
  code: Code2,
};

/* Technology icons: key exactly technologies array ke naam se match honi chahiye */
const techIcons = {
  "MERN Stack": SiReact,
  JavaScript: SiJavascript,
  PHP: SiPhp,
  Laravel: SiLaravel,
  Bootstrap: SiBootstrap,
};

/* Logo shine animation (sirf ek baar render hota hai) */
const shineStyles = `
@keyframes exp-logo-shine {
  0%   { transform: translateX(-180%) skewX(-20deg); }
  55%  { transform: translateX(380%) skewX(-20deg); }
  100% { transform: translateX(380%) skewX(-20deg); }
}
.exp-logo-shine {
  animation: exp-logo-shine 4.5s ease-in-out infinite;
}
.group:hover .exp-logo-shine {
  animation-duration: 1.6s;
}
@media (prefers-reduced-motion: reduce) {
  .exp-logo-shine { animation: none; opacity: 0; }
}
`;

function CompanyLogo({ experience, isConcentics }) {
  const [logoError, setLogoError] = useState(false);
  const showLogo = isConcentics && !logoError;

  return (
    <div className="relative inline-block">
      {/* soft blue glow behind the logo */}
      <span
        aria-hidden="true"
        className="absolute -inset-2 rounded-3xl bg-accent/10 blur-xl"
      />
      <div className="relative flex h-24 w-52 items-center justify-center overflow-hidden rounded-2xl border border-border bg-white p-3.5 shadow-sm ring-4 ring-white">
        {showLogo ? (
          <img
            src={`${import.meta.env.BASE_URL}images/concentics-logo.png`}
            alt={`${experience.company} logo`}
            className="relative z-0 h-full w-full object-contain"
            onError={() => setLogoError(true)}
          />
        ) : (
          <BriefcaseBusiness
            size={34}
            className="relative z-0 text-accent"
            aria-hidden="true"
          />
        )}

        {/* shine sweep */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          <span className="exp-logo-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/90 to-transparent" />
        </span>
      </div>
    </div>
  );
}

function ExperienceCard({ experience }) {
  const ref = useRef(null);
  const isConcentics = /concentics/i.test(experience.company);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (typeof element.animate === "function") {
          element.animate(
            [
              { opacity: 0, transform: "translateY(18px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 650, easing: "cubic-bezier(.22,1,.36,1)" },
          );
        }
        observer.disconnect();
      },
      { threshold: 0.08 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className="group grid overflow-hidden rounded-2xl border border-border bg-white lg:grid-cols-[340px_minmax(0,1fr)]"
    >
      {/* Left: company details (paper panel) */}
      <aside className="relative min-w-0 border-b border-border bg-paper p-7 sm:p-9 lg:border-b-0 lg:border-r">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-accent lg:inset-y-0 lg:left-0 lg:right-auto lg:h-auto lg:w-1"
        />

        <CompanyLogo experience={experience} isConcentics={isConcentics} />

        <h3 className="mt-8 text-lg font-semibold leading-snug text-ink">
          {experience.company}
        </h3>
        <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
          <GraduationCap size={14} aria-hidden="true" />
          {experience.type}
        </span>

        <dl className="mt-8 space-y-4 border-t border-border pt-6 text-sm">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-accent">
              <CalendarDays size={16} aria-hidden="true" />
            </span>
            <div>
              <dt className="text-xs text-muted">Duration</dt>
              <dd className="mt-0.5 font-medium text-ink">
                {experience.duration}
              </dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-white text-accent">
              <MapPin size={16} aria-hidden="true" />
            </span>
            <div>
              <dt className="text-xs text-muted">Location</dt>
              <dd className="mt-0.5 font-medium text-ink">
                {experience.location}
              </dd>
            </div>
          </div>
        </dl>
      </aside>

      {/* Right: role, work done, tech */}
      <div className="min-w-0 p-7 sm:p-9 lg:p-12">
        <h3 className="text-2xl font-bold leading-tight tracking-tight text-ink md:text-3xl">
          {experience.role}
        </h3>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted md:text-base">
          {experience.description}
        </p>

        <h4 className="mt-10 text-sm font-semibold text-ink">
          What I worked on
        </h4>
        <ul className="mt-5 space-y-3">
          {experience.contributions.map((item, index) => {
            // string aur object (`{ icon, text }`) dono format support karta hai
            const text = typeof item === "string" ? item : item.text;
            const Icon =
              (typeof item === "object" && contributionIcons[item.icon]) ||
              Check;
            return (
              <li
                key={index}
                className="flex items-start gap-4 rounded-xl border border-border bg-paper px-5 py-4"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-white"
                >
                  <Icon size={16} />
                </span>
                <span className="text-sm leading-7 text-ink/80">{text}</span>
              </li>
            );
          })}
        </ul>

        <h4 className="mt-10 text-sm font-semibold text-ink">
          Technologies & exposure
        </h4>
        <ul className="mt-4 flex flex-wrap gap-2">
          {experience.technologies.map((technology) => {
            const TechIcon = techIcons[technology] ?? Code2;
            return (
              <li
                key={technology}
                className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3.5 py-1.5 text-xs font-medium text-accent"
              >
                <TechIcon size={14} aria-hidden="true" />
                {technology}
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border bg-white px-6 py-24 md:py-28"
    >
      <style>{shineStyles}</style>
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="04 / EXPERIENCE"
          title="My professional journey."
          description="My internship experience and practical exposure to software development."
          id="experience-heading"
        />
        <div className="mt-12 space-y-8 md:mt-16">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.id} experience={experience} />
          ))}
        </div>
      </div>
    </section>
  );
}
