import { useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Download,
  Code2,
  UserRound,
} from "lucide-react";

const technologies = [
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PHP",
  "Laravel",
  "C++",
  "Problem Solving",
];

const profileImage = `${import.meta.env.BASE_URL}images/Profile_img.jpg`;
const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate mx-auto max-w-6xl px-6 py-12 sm:py-16 lg:py-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.85fr] lg:gap-14">
        {/* ================= Introduction ================= */}
        <div className="min-w-0">
          {/* Availability Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-2 text-xs font-medium text-muted sm:text-sm">
            <span className="h-2 w-2 shrink-0 rounded-full bg-green-500" />
            Open to full-time & internship roles
          </div>

          {/* Introduction Heading */}
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent sm:text-sm">
            Hello, I'm
          </p>

          <h1
            id="hero-heading"
            className="text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl xl:text-6xl"
          >
            Lucky Damami
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-3 text-2xl font-semibold tracking-tight text-accent sm:text-3xl xl:text-4xl">
            Full Stack Developer
          </p>

          <p className="mt-2 text-sm font-medium text-ink sm:text-base">
            MERN Stack · Aspiring Software Engineer
          </p>

          {/* Description */}
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:leading-8">
            I build responsive web applications and REST APIs using the MERN
            stack. With hands-on internship experience in client projects, I
            also work with PHP and Laravel and practice problem solving using
            C++.
          </p>

          {/* ================= Recruiter Actions ================= */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {/* View Projects */}
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              View Projects
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            {/* View Resume */}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
            >
              <Download size={17} />
              View Resume
            </a>

            {/* Contact */}
            <a
              href="#contact"
              className="inline-flex items-center gap-1 px-1 py-3 text-sm font-semibold text-muted transition hover:text-accent"
            >
              Contact
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* ================= Core Skills ================= */}
          <div className="mt-8 border-t border-border pt-5">
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted">
              <Code2 size={16} className="text-accent" />
              Core Skills
            </p>

            <div className="flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-medium text-ink transition hover:border-accent/40 hover:text-accent"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ================= Portrait and Experience ================= */}
        <div className="relative mx-auto w-full max-w-[400px] lg:mx-0 lg:justify-self-end">
          {/* Background Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-accent/10 blur-3xl"
          />

          {/* Circular Profile Image Wrapper */}
          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
            {/* Decorative Outer Dashed Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-full border border-dashed border-accent/30"
            />

            {/* Top Decorative Dot */}
            <span
              aria-hidden="true"
              className="absolute right-2 top-12 z-10 h-3 w-3 rounded-full bg-accent"
            />

            {/* Bottom Decorative Dot */}
            <span
              aria-hidden="true"
              className="absolute bottom-14 left-0 z-10 h-2.5 w-2.5 rounded-full bg-accent/60"
            />

            {/* White Circular Frame */}
            <div className="relative aspect-square rounded-full border border-border bg-white p-2 shadow-lg">
              {/* Profile Image Container */}
              <div className="relative h-full w-full overflow-hidden rounded-full bg-slate-100">
                {!imageFailed ? (
                  <img
                    src={profileImage}
                    alt="Lucky Damami, Full Stack Developer"
                    width={800}
                    height={800}
                    fetchPriority="high"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full rounded-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-500">
                    <UserRound size={88} strokeWidth={1} aria-hidden="true" />

                    <span className="text-sm font-medium">Lucky Damami</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ================= Floating Experience Card ================= */}
          <div className="relative z-20 mx-auto -mt-8 flex w-[90%] max-w-[330px] items-center gap-3 rounded-2xl border border-border bg-white p-4 shadow-lg sm:p-5">
            {/* Experience Icon */}
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <BriefcaseBusiness size={23} />
            </div>

            {/* Experience Content */}
            <div className="min-w-0">
              <p className="text-sm font-bold text-ink sm:text-base">
                3-Month Internship
              </p>

              <p className="mt-1 text-xs leading-relaxed text-muted">
                Real-world client project experience
              </p>

              <p className="mt-1 text-xs font-medium text-accent">
                MERN · PHP · Laravel
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
