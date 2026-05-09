export default function Card({ title, children, right }) {
  return (
    <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      {title ? (
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-slate-200">{title}</h2>
          {right ? <div>{right}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

