export default function Panel({ title, eyebrow, action, children, className = '' }) {
  return (
    <section className={`rounded-xl border border-line bg-base-900/40 backdrop-blur-sm p-4 md:p-5 ${className}`}>
      {(title || action) && (
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            {eyebrow && (
              <p className="text-[11px] uppercase tracking-widest text-signal-info/80 font-semibold mb-0.5">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-sm font-semibold text-ink-100">{title}</h2>
            )}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
