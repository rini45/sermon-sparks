import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Brand } from '@/components/Brand'

export default function NotFound() {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr] bg-background">
      <header className="border-b border-border px-gutter py-4"><div className="mx-auto max-w-content"><Brand /></div></header>
      <main className="grid place-items-center px-gutter py-20 text-center">
        <div>
          <p className="font-label text-xs font-bold uppercase tracking-[0.16em] text-secondary-foreground">404 · Lost in the edit</p>
          <h1 className="mt-4 text-4xl sm:text-5xl">This page isn't in the timeline.</h1>
          <p className="mx-auto mt-4 max-w-prose text-muted-foreground">Head back to your workspace and pick up where your next short begins.</p>
          <Button asChild className="mt-8 min-h-12 rounded-full px-6"><Link to="/">Return to Sermon Spark</Link></Button>
        </div>
      </main>
    </div>
  )
}
