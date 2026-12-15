# Sermon Spark — design brief

## Product and audience
A small-team workspace concept for turning church YouTube livestream recordings into shareable vertical shorts, sermon carousels, captions and descriptions. The intended journey connects a church account, reviews suggested moments, then prepares editable social content. This preview does not include authentication, YouTube access, AI processing or publishing.

## Art direction
A youth-friendly creator workspace with crisp black ink, playful periwinkle accents, airy white surfaces and rounded, approachable forms. The first screen centres the product interface itself: a service timeline, marked peaks, and reviewable moment rows. The product view is the visual explanation of what this tool does; no reference image is used.

## Palette and type
All values live in `src/theme.css`. The page uses near-black ink, soft white and lilac surfaces, and periwinkle as a deliberate action highlight. Space Grotesk gives headings a bold, contemporary creator-tool energy; DM Sans keeps controls and body copy clear. The imported faces and their tokens stay paired in `src/fonts.css` and `src/theme.css`.

## Shell and routes
The home route has a compact top bar with the mark and a single jump-to-action link, plus a concise footer with an honest processing-status note. The 404 page has the mark and a clear return action. No additional routes are introduced.

## Brand mark
The Sermon Spark monogram combines a simple cross-like timeline motif and a play cue in a periwinkle rounded square beside the wordmark. The favicon uses the same motif in simplified form. Icons are drawn in the mark only; no icon library is needed elsewhere. Font pairing: Space Grotesk headings and DM Sans body/labels; icon stroke weight is 2 where SVG strokes are used.

## Interaction and truth
The service-link field validates a URL locally only. Authentication, YouTube account connection, video ingestion, AI moment detection, content generation and social publishing are not connected in this website preview, so the UI says so instead of pretending to process a recording. Product examples are illustrative interface content, not results from a real service. No pricing or future domain/hosting cost is promised.

## Voice
Friendly, clear and focused on helping a small church media team share meaningful parts of a service. No invented customer claims, metrics or testimonials.
