import React from "react";

function ProjectSection() {
  return (
    <div>
      {/* Projects Section */}
      <section
        id="projects"
        className="border-t border-border bg-paper px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            MY WORK
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            Projects are in progress.
          </h2>

          <p className="mt-4 max-w-xl leading-7 text-muted">
            I'm currently developing practical full-stack applications.
            Completed projects will be showcased here.
          </p>
        </div>
      </section>
    </div>
  );
}

export default ProjectSection;
