const ProjectCard = ({ name, category, description, icon, iconClassName = '', githubUrl, compact = false }) => (
  <article
    className={`group relative top-10 h-full rounded-2xl border border-white/70 bg-white/90 shadow-xl shadow-slate-900/10 transition duration-300 hover:-translate-y-1 hover:bg-white ${
      compact ? 'p-3 pb-8' : 'p-6 pb-10'
    }`}
  >
    <div className={`flex items-center justify-between gap-3 ${compact ? 'mb-2' : 'mb-5'}`}>
      <div
        className={`flex items-center justify-center bg-slate-900 shadow-md ${
          compact ? 'h-10 w-10 rounded-lg p-2' : 'h-14 w-14 rounded-xl p-3'
        }`}
      >
        <img src={icon} alt="" className={`h-full w-full object-contain ${iconClassName}`} />
      </div>
      <span
        className={`rounded-full bg-sky-100 font-semibold uppercase tracking-wide text-sky-800 ${
          compact ? 'px-2 py-1 text-[10px]' : 'px-3 py-1 text-xs'
        }`}
      >
        {category}
      </span>
    </div>
    <h3 className={`font-bold text-slate-900 ${compact ? 'mb-1 text-base' : 'mb-2 text-xl'}`}>
      {name}
    </h3>
    <p className={compact ? 'text-xs leading-4 text-slate-600' : 'text-sm leading-6 text-slate-600'}>
      {description}
    </p>
    {githubUrl && (
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${name} on GitHub`}
        className={`absolute font-semibold uppercase tracking-wide text-slate-500 transition-colors hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
          compact ? 'bottom-3 right-3 text-[10px]' : 'bottom-4 right-6 text-xs'
        }`}
      >
        View on GitHub
      </a>
    )}
  </article>
)

export default ProjectCard