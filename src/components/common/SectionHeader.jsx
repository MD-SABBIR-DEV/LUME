export default function SectionHeader({ eyebrow, title, accent }) {
  return (
    /* ==================== START: Section Header ==================== */
    <div className="mb-10">
      <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-4xl leading-none md:text-5xl">
        {title} {accent && <em>{accent}</em>}
      </h2>
    </div>
    /* ==================== END: Section Header ==================== */
  );
}
