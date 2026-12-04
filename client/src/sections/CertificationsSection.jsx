import { Award, ExternalLink, BadgeCheck } from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { certifications } from "../data/certifications.js";

function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-t border-border bg-paper px-6 py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="06 / CERTIFICATIONS"
          title="Learning beyond academics."
          description="Certifications and foundational learning that support my technical journey."
          id="certifications-heading"
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certificate) => (
            <article
              key={certificate.id}
              className="group rounded-2xl border border-border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-accent/10 p-3 text-accent">
                  <Award size={24} />
                </div>

                <BadgeCheck
                  size={21}
                  className="text-muted transition group-hover:text-accent"
                />
              </div>

              <p className="mt-7 text-xs font-semibold uppercase tracking-widest text-accent">
                {certificate.category}
              </p>

              <h3 className="mt-3 text-lg font-bold">{certificate.name}</h3>

              <p className="mt-2 text-sm font-medium text-ink">
                {certificate.provider}
              </p>

              <p className="mt-4 min-h-16 text-sm leading-7 text-muted">
                {certificate.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CertificationsSection;
