import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Braces,
  CheckCircle2,
  Code2,
  Database,
  Layers3,
  Server,
  Sparkles,
  Wrench,
  ShieldCheck,
} from "lucide-react";
import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiGit,
  SiGithub,
  SiPostman,
  SiNpm,
  SiPhp,
  SiLaravel,
  SiLivewire,
  SiTypescript,
  SiNextdotjs,
  SiPostgresql,
  SiDocker,
} from "react-icons/si";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { FaCss3Alt } from "react-icons/fa";

// [Name, Icon, brand color]. Keep only skills you can demonstrate.
const tech = {
  mongo: ["MongoDB", SiMongodb, "#16A34A"],
  express: ["Express.js", SiExpress, "#475569"],
  react: ["React.js", SiReact, "#0891B2"],
  node: ["Node.js", SiNodedotjs, "#43853D"],
};

const groups = [
  {
    title: "Frontend Development",
    icon: Code2,
    color: "#0891B2",
    description:
      "Responsive interfaces, reusable components and API-driven experiences.",
    skills: [
      ["HTML5", SiHtml5, "#E34F26"],
      ["CSS3", FaCss3Alt, "#1572B6"],
      ["JavaScript", SiJavascript, "#A16207"],
      tech.react,
      ["Tailwind CSS", SiTailwindcss, "#0891B2"],
      ["Bootstrap", SiBootstrap, "#7952B3"],
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    color: "#16A34A",
    description: "Server-side logic, authentication and structured REST APIs.",
    skills: [
      tech.node,
      tech.express,
      ["REST APIs", Braces, "#16A34A"],
      ["JWT Auth", ShieldCheck, "#7C3AED"],
      ["MVC", Layers3, "#475569"],
    ],
  },
  {
    title: "Database Management",
    icon: Database,
    color: "#2563EB",
    description:
      "Data modeling, CRUD operations and relational database basics.",
    skills: [
      tech.mongo,
      ["Mongoose", SiMongoose, "#880000"],
      ["MySQL", SiMysql, "#00758F"],
    ],
  },
  {
    title: "Developer Tools",
    icon: Wrench,
    color: "#EA580C",
    description:
      "Version control, API testing and everyday development workflows.",
    skills: [
      ["Git", SiGit, "#F05032"],
      ["GitHub", SiGithub, "#24292F"],
      ["VS Code", Code2, "#007ACC"],
      ["Postman", SiPostman, "#FF6C37"],
      ["npm", SiNpm, "#CB3837"],
    ],
  },
  {
    title: "Industry Exposure",
    icon: Layers3,
    color: "#7C3AED",
    description:
      "Additional technologies used while contributing to live client projects.",
    skills: [
      ["PHP", SiPhp, "#777BB4"],
      ["Laravel", SiLaravel, "#FF2D20"],
      ["Livewire", SiLivewire, "#D63384"],
    ],
  },
];

// Learning roadmap, not a claim of professional proficiency.
const learning = [
  ["TypeScript", SiTypescript, "#3178C6"],
  ["Next.js", SiNextdotjs, "#475569"],
  ["PostgreSQL", SiPostgresql, "#336791"],
  ["Docker", SiDocker, "#2496ED"],
  ["AI Integration", Sparkles, "#7C3AED"],
];

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-out ${
        visible
          ? "opacity-100 translate-y-0"
          : "motion-safe:opacity-0 motion-safe:translate-y-5"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function SkillBadge({ skill }) {
  const [name, Icon, color] = skill;
  return (
    <li className="inline-flex items-center gap-2 rounded-lg border border-border bg-paper px-3 py-2 text-xs font-medium text-ink motion-safe:transition-all motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 hover:border-accent/40 hover:bg-white sm:text-sm">
      <Icon aria-hidden="true" className="h-4 w-4 shrink-0" style={{ color }} />
      {name}
    </li>
  );
}

function SkillCard({ group }) {
  const Icon = group.icon;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white p-5 sm:p-6 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-slate-900/5">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 opacity-0 motion-safe:transition-all motion-safe:duration-500 group-hover:scale-x-100 group-hover:opacity-100"
        style={{ backgroundColor: group.color }}
      />
      <div className="mb-5 flex items-center justify-between">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110"
          style={{ color: group.color, backgroundColor: `${group.color}12` }}
        >
          <Icon size={23} aria-hidden="true" />
        </div>
        <ArrowUpRight
          size={19}
          aria-hidden="true"
          className="text-muted opacity-40 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
        />
      </div>
      <h3 className="text-lg font-bold tracking-tight text-ink">
        {group.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted">{group.description}</p>
      <ul
        className="mt-auto flex flex-wrap gap-2 pt-6"
        aria-label={`${group.title} technologies`}
      >
        {group.skills.map((skill) => (
          <SkillBadge key={skill[0]} skill={skill} />
        ))}
      </ul>
    </article>
  );
}

function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative isolate overflow-hidden border-t border-border bg-paper px-5 py-20 sm:px-6 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 -z-10 h-80 w-80 rounded-full bg-accent/5 blur-3xl"
      />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="TECHNICAL SKILLS"
            title="My developer toolkit."
            description="The technologies I use to build full-stack applications, solve problems and keep learning."
            id="skills-heading"
          />
        </Reveal>

        {/* Primary stack */}
        <Reveal className="mt-10 sm:mt-12">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-white p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-accent">
                  <CheckCircle2 size={15} aria-hidden="true" /> PRIMARY STACK
                </div>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-ink">
                  MERN Stack
                </h3>
              </div>
              <p className="max-w-sm text-sm leading-6 text-muted">
                Four core technologies for building end-to-end web applications.
              </p>
            </div>
            <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
              {Object.values(tech).map(([name, Icon, color], index) => (
                <li
                  key={name}
                  className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-paper px-2 py-5 text-center motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 hover:border-accent/40 hover:bg-white"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-9 w-9 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110"
                    style={{ color }}
                  />
                  <div>
                    <span className="block text-sm font-semibold text-ink">
                      {name}
                    </span>
                    <span className="mt-1 block text-xs text-muted">
                      {
                        ["Database", "API Framework", "Frontend", "Runtime"][
                          index
                        ]
                      }
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Core capabilities */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => (
            <Reveal
              key={group.title}
              delay={(index % 3) * 90}
              className="h-full"
            >
              <SkillCard group={group} />
            </Reveal>
          ))}
          <Reveal delay={180} className="h-full">
            <article className="flex h-full flex-col rounded-2xl border border-dashed border-accent/40 bg-accent/5 p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-accent">
                  <BookOpen size={23} aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-accent">
                  LEARNING ROADMAP
                </span>
              </div>
              <h3 className="text-lg font-bold tracking-tight text-ink">
                Currently Exploring
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Technologies I am exploring to expand my full-stack
                capabilities.
              </p>
              <ul
                className="mt-auto flex flex-wrap gap-2 pt-6"
                aria-label="Technologies being explored"
              >
                {learning.map((skill) => (
                  <SkillBadge key={skill[0]} skill={skill} />
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
