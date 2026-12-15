import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import Home from '@/pages/Home'
import { Meta } from '@/components/Meta'

// Routes are code-split so the first paint carries only the landing page.
const NotFound = lazy(() => import('@/pages/NotFound'))

/* No shell is decided here, and no landmark either: whether this site has a
   header, a nav or a footer is the first turn's decision, and the page owns its
   own `main` — one wrapped around every route would be a second one. */
export default function App() {
  return (
    <Suspense fallback={<div className="px-gutter py-24 text-sm text-muted-foreground">Loading…</div>}>
      <Routes>
        <Route index element={<><Meta title="Sermon Spark — Share the best moments from your service" description="Turn church livestream recordings into thoughtful vertical shorts, with suggested moments your team can review and shape." /><Home /></>} />
        <Route path="*" element={<><Meta title="Page not found — Sermon Spark" description="That Sermon Spark page could not be found. Return to your service workspace." /><NotFound /></>} />
      </Routes>
    </Suspense>
  )
}
