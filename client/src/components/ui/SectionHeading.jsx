function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
        {eyebrow}
      </p>

      <h2
        id={id}
        className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
      >
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-7 text-muted">{description}</p>
      )}
    </div>
  );
}

export default SectionHeading;
