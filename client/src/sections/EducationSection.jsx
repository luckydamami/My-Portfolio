import { GraduationCap, CalendarDays, MapPin } from "lucide-react";

import SectionHeading from "../components/ui/SectionHeading.jsx";
import { education } from "../data/education.js";

function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-border bg-white px-6 py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="05 / EDUCATION"
          title="My academic background."
          description="My educational qualifications and academic journey."
          id="education-heading"
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {education.map((item) => (
            <article
              key={item.id}
              className={`rounded-2xl border p-6 transition hover:-translate-y-1 hover:border-accent/40 ${
                item.level === "Graduation"
                  ? "border-accent/30 bg-paper"
                  : "border-border bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-accent/10 p-3 text-accent">
                  <GraduationCap size={23} />
                </div>

                {item.level === "Graduation" && (
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                    Graduation
                  </span>
                )}
              </div>

              <h3 className="mt-7 text-lg font-bold leading-7">
                {item.qualification}
              </h3>

              <p className="mt-3 text-sm font-medium text-accent">
                {item.institution}
              </p>

              <p className="mt-3 text-sm leading-6 text-muted">
                {item.description}
              </p>

              <div className="mt-7 space-y-3 border-t border-border pt-5">
                <p className="flex items-center gap-2 text-xs text-muted">
                  <CalendarDays size={15} />
                  {item.year}
                </p>

                <p className="flex items-center gap-2 text-xs text-muted">
                  <MapPin size={15} />
                  {item.location}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EducationSection;
