import { useState, type FormEvent } from 'react'
import { Brand } from '@/components/Brand'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const moments = [
  { time: '12:48', title: 'A message worth sharing', detail: 'A clear teaching moment, ready to review', bars: 'h-10' },
  { time: '28:16', title: 'A moment of encouragement', detail: 'A strong, personal passage from the sermon', bars: 'h-14' },
  { time: '41:03', title: 'The closing invitation', detail: 'A natural ending with a memorable takeaway', bars: 'h-8' },
]

function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[660px]">
      <div className="rounded-[1.5rem] border border-border bg-card p-4 shadow-raised sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div><p className="font-label text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Sunday service · YouTube source</p><h2 className="mt-1 font-display text-2xl">Review your sermon</h2></div>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-2 text-xs font-semibold text-secondary-foreground"><span className="size-2 rounded-full bg-accent" />Example workspace</span>
        </div>
        <div className="py-5">
          <div className="flex items-center justify-between text-xs text-muted-foreground"><span>Recording timeline</span><span>58:24</span></div>
          <div role="img" aria-label="Illustrative sermon timeline with three suggested moments" className="relative mt-4 flex h-20 items-center justify-between gap-1 overflow-hidden rounded-xl bg-secondary px-3">
            {Array.from({ length: 34 }, (_, index) => <span key={index} className={`w-1 flex-1 rounded-full ${[5, 6, 7, 15, 16, 17, 26, 27].includes(index) ? 'bg-accent' : 'bg-primary/35'}`} style={{ height: `${18 + ((index * 29) % 55)}%` }} />)}
            <span className="absolute left-[49%] top-0 h-full w-px bg-primary" aria-hidden="true" />
          </div>
          <div className="mt-3 flex justify-between text-[11px] text-muted-foreground"><span>00:00</span><span>Suggested moments · illustrative</span><span>58:24</span></div>
        </div>
        <div className="space-y-2">{moments.map((moment) => <div key={moment.time} className="flex items-center gap-3 rounded-xl border border-border bg-background p-3 sm:gap-4 sm:p-4">
          <div className="grid h-12 w-10 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground" aria-hidden="true"><span className={`w-4 rounded-full bg-accent ${moment.bars}`} /></div>
          <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-x-2 gap-y-0.5"><span className="font-label text-xs font-bold text-primary">{moment.time}</span><h3 className="text-sm font-semibold">{moment.title}</h3></div><p className="mt-0.5 text-xs text-muted-foreground">{moment.detail}</p></div>
          <span className="hidden rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground sm:inline-flex">Review pick</span>
        </div>)}</div>
        <div className="mt-4 grid gap-3 rounded-xl bg-secondary p-4 sm:grid-cols-2">
          <div><p className="font-label text-xs font-bold uppercase tracking-wider text-secondary-foreground">Social post draft</p><p className="mt-1 text-sm">A thought from Sunday’s message, ready for your team to shape.</p></div>
          <div><p className="font-label text-xs font-bold uppercase tracking-wider text-secondary-foreground">Caption & description</p><p className="mt-1 text-sm">Start with sermon context; edit the wording before sharing.</p></div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [url, setUrl] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(false)
    try {
      const parsed = new URL(url.trim())
      if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('invalid')
      setSubmitted(true)
      setMessage('The link format looks valid. This preview cannot connect a YouTube account, import a recording, generate drafts or publish content.')
    } catch {
      setMessage('Enter a valid service video link, including https://.')
    }
  }

  return <div className="min-h-dvh overflow-hidden">
    <header className="sticky top-0 z-20 border-b border-border/70 bg-background/90 backdrop-blur-xl"><div className="mx-auto flex min-h-[72px] max-w-content items-center justify-between px-gutter"><Brand /><nav aria-label="Main navigation" className="flex items-center gap-2 sm:gap-6"><a href="#workflow" className="hidden min-h-11 items-center rounded-lg px-3 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring sm:inline-flex">How it works</a><a href="#formats" className="hidden min-h-11 items-center rounded-lg px-3 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring sm:inline-flex">Content studio</a><a className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-5" href="#connect"><span className="sm:hidden">Let’s go</span><span className="hidden sm:inline">Explore the workflow</span><span className="ml-2" aria-hidden="true">↗</span></a></nav></div></header>
    <main>
      <section className="relative isolate overflow-hidden bg-background px-gutter pb-20 pt-10 sm:pb-24 sm:pt-14 lg:pb-28">
        <div className="pointer-events-none absolute -right-28 top-0 -z-10 size-[28rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--accent)_18%,transparent),transparent_68%)]" aria-hidden="true" />
        <div className="mx-auto grid max-w-content items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          <div className="max-w-xl"><p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-label text-xs font-semibold text-secondary-foreground"><span className="size-2 rounded-full bg-accent" /> Your Sunday, ready to share</p>
            <h1 className="max-w-[15ch] text-[length:var(--hero-mobile)] sm:max-w-[17ch] sm:text-[length:var(--hero-size)]">Good moments deserve a second life.</h1>
            <p className="mt-5 max-w-[43ch] text-base text-muted-foreground sm:text-lg">Turn church livestreams into short clips, swipeable sermon takeaways and captions your team can make their own.</p>
            <form id="connect" onSubmit={handleSubmit} className="mt-8 rounded-2xl border border-border bg-card p-4 shadow-raised sm:p-5">
              <Label htmlFor="service-url" className="text-sm font-semibold">YouTube service recording link</Label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row"><Input id="service-url" type="url" value={url} onChange={(event) => { setUrl(event.target.value); setMessage(''); setSubmitted(false) }} placeholder="https://youtube.com/watch?v=…" aria-describedby="url-help url-status" className="min-h-12 flex-1 bg-background" /><Button type="submit" className="min-h-12 shrink-0 rounded-full px-6">{submitted ? 'Link checked' : 'Check link'} <span className="ml-2" aria-hidden="true">→</span></Button></div>
              <p id="url-help" className="mt-2 text-xs text-muted-foreground">This is a link-format check only—not a YouTube sign-in or connection.</p><p id="url-status" aria-live="polite" className={`mt-2 text-sm ${message.startsWith('Enter') ? 'text-destructive' : 'text-secondary-foreground'}`}>{message}</p>
            </form>
            <p className="mt-4 text-xs text-muted-foreground">YouTube account access, video processing, AI drafts and publishing are not connected in this preview.</p>
          </div>
          <div className="relative">
            <ProductPreview />
          </div>
        </div>
      </section>

      <section id="workflow" className="bg-secondary px-gutter py-section"><div className="mx-auto grid max-w-content gap-10 md:grid-cols-[0.7fr_1.3fr] md:items-start"><div><p className="font-label text-xs font-bold uppercase tracking-[0.15em] text-secondary-foreground">A clear, human-led workflow</p><h2 className="mt-3 max-w-[10ch] text-4xl sm:text-5xl">Pick the moments. Make them yours.</h2></div>
        <ol className="grid gap-4 sm:grid-cols-3">
          <li className="rounded-2xl bg-background p-5"><span className="mb-5 grid size-12 place-items-center rounded-xl bg-secondary text-secondary-foreground" aria-hidden="true"><span className="h-5 w-8 rounded border-2 border-current" /></span><h3 className="text-lg font-semibold">Connect a service</h3><p className="mt-1 text-sm text-muted-foreground">Start with the YouTube livestream your community already knows.</p></li>
          <li className="rounded-2xl bg-background p-5"><span className="mb-5 grid size-12 place-items-center rounded-xl bg-secondary text-secondary-foreground" aria-hidden="true"><span className="flex h-6 items-center gap-1"><i className="h-3 w-1 rounded-full bg-current" /><i className="h-6 w-1 rounded-full bg-accent" /><i className="h-4 w-1 rounded-full bg-current" /></span></span><h3 className="text-lg font-semibold">Choose the moments</h3><p className="mt-1 text-sm text-muted-foreground">Choose the moments that feel meaningful to your people.</p></li>
          <li className="rounded-2xl bg-background p-5"><span className="mb-5 grid size-12 place-items-center rounded-xl bg-secondary text-secondary-foreground" aria-hidden="true"><span className="grid size-7 place-items-center rounded-full border-2 border-current text-xs">✎</span></span><h3 className="text-lg font-semibold">Prepare every post</h3><p className="mt-1 text-sm text-muted-foreground">Turn your picks into editable shorts, carousels and captions.</p></li>
        </ol>
      </div></section>

      <section id="formats" className="bg-primary px-gutter py-section text-primary-foreground"><div className="mx-auto grid max-w-content gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-center"><div><h2 className="max-w-[11ch] text-4xl sm:text-5xl">One message. So many ways to share.</h2><p className="mt-5 max-w-[38ch] text-primary-foreground">Make a short people can watch, a takeaway they can swipe, or a caption they can carry into the week.</p><a href="#connect" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Check a recording link <span className="ml-2" aria-hidden="true">↗</span></a></div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <article className="rounded-2xl bg-primary-foreground/10 p-4"><div className="flex aspect-[9/12] max-h-64 flex-col justify-between rounded-xl bg-secondary p-4 text-foreground"><span className="font-label text-xs font-bold text-secondary-foreground">SERMON SHORT</span><div><p className="font-display text-2xl">A word to carry with you.</p><span className="mt-3 block h-1 w-12 rounded-full bg-accent" /></div><span className="text-xs text-muted-foreground">Vertical video concept</span></div><p className="mt-3 text-sm font-semibold">A selected moment</p></article>
          <article className="rounded-2xl bg-background p-4 text-foreground sm:-translate-y-4"><div className="flex aspect-[9/12] max-h-64 flex-col justify-between rounded-xl bg-card p-4"><span className="font-label text-xs font-bold text-secondary-foreground">CAROUSEL · 01 / 03</span><div><p className="font-display text-2xl">There is hope for the next step.</p><span className="mt-3 block h-1 w-12 rounded-full bg-accent" /></div><span className="text-xs text-muted-foreground">Sermon takeaway concept</span></div><p className="mt-3 text-sm font-semibold">Swipeable sermon posts</p></article>
          <article className="rounded-2xl bg-primary-foreground/10 p-4"><div className="flex aspect-[9/12] max-h-64 flex-col justify-between rounded-xl bg-primary-foreground/10 p-4"><span className="font-label text-xs font-bold text-primary-foreground/75">CAPTION DRAFT</span><div><p className="font-display text-xl">Carry this thought into the week.</p><p className="mt-2 text-xs text-primary-foreground/75">A short description gives the post context.</p></div><span className="text-xs text-primary-foreground/75">Edit before sharing</span></div><p className="mt-3 text-sm font-semibold">Captions & descriptions</p></article>
        </div>
      </div></section>
      <section className="bg-background px-gutter py-section"><div className="mx-auto flex max-w-content flex-col gap-6 rounded-3xl bg-muted p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10"><div><h2 className="text-3xl sm:text-4xl">Free to use as a website?</h2><p className="mt-3 max-w-[60ch] text-sm text-muted-foreground">Sermon Spark has no paid plan in this preview. You can explore the page for free; the recording link check runs in your browser only. No account connection, video processing, AI generation or publishing is active, and future hosting or custom-domain costs are not promised.</p></div><a href="#connect" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:-translate-y-0.5">Try the link check <span className="ml-2" aria-hidden="true">→</span></a></div></section>
    </main>
    <footer className="bg-background px-gutter py-8"><div className="mx-auto flex max-w-content flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><Brand /><p className="max-w-[55ch] text-xs text-muted-foreground">No YouTube sign-in, video import, AI generation or social publishing is active here. The examples show the intended product, not processed sermon content.</p></div></footer>
  </div>
}
