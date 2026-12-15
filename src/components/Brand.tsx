export function Brand({ light = false }: { light?: boolean }) {
  return (
    <a href="/" aria-label="Sermon Spark home" className={`inline-flex min-h-11 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${light ? 'text-primary-foreground' : 'text-foreground'}`}>
      <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="size-6" fill="none">
          <path d="M12 3v18M7 8h10M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="m15 15 5 3-5 3v-6Z" fill="currentColor" />
        </svg>
      </span>
      <span className="font-display text-xl font-bold tracking-[-0.045em]">Sermon Spark</span>
    </a>
  )
}
