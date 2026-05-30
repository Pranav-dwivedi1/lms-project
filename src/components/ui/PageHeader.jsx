function PageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">{eyebrow}</p>}
        <h1 className="mt-1 text-3xl font-bold text-slate-950 sm:text-4xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-slate-600">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export default PageHeader;
