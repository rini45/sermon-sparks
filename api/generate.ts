// Vercel serverless function: POST /api/generate
// Body: { "transcript": "full sermon text..." }
// Needs the ANTHROPIC_API_KEY environment variable set in Vercel.

const MAX_CHARS = 60000

const SYSTEM = `You help church teams turn a sermon transcript into shareable content.
Be faithful to what the speaker actually said. Do not invent quotes, scripture references or facts.
Reply with ONLY valid JSON in exactly this shape, with no extra text:
{
  "title": "short title for the message",
  "takeaways": ["3 to 5 short takeaways"],
  "quotes": ["up to 3 short quotes copied exactly from the transcript"],
  "socialPosts": ["3 short social media post drafts"],
  "caption": "one caption for a short video clip",
  "description": "2 to 3 sentence description for a video or podcast listing"
}`

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

export async function POST(request: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return json({ error: 'Server is missing ANTHROPIC_API_KEY.' }, 500)
  }

  let transcript = ''
  try {
    const body = await request.json()
    transcript = typeof body.transcript === 'string' ? body.transcript.trim() : ''
  } catch {
    return json({ error: 'Send JSON like { "transcript": "..." }.' }, 400)
  }

  if (transcript.length < 200) {
    return json({ error: 'Please paste a longer transcript (at least a few paragraphs).' }, 400)
  }
  if (transcript.length > MAX_CHARS) {
    return json({ error: `Transcript is too long. Keep it under ${MAX_CHARS} characters.` }, 400)
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-5-5',
      max_tokens: 1500,
      system: SYSTEM,
      messages: [{ role: 'user', content: `Sermon transcript:\n\n${transcript}` }],
    }),
  })

  if (!response.ok) {
    return json({ error: 'The AI service returned an error. Try again.' }, 502)
  }

  const data = await response.json()
  const text: string = (data.content ?? [])
    .filter((block: { type: string }) => block.type === 'text')
    .map((block: { text: string }) => block.text)
    .join('')
    .replace(/```json|```/g, '')
    .trim()

  try {
    return json(JSON.parse(text))
  } catch {
    return json({ error: 'Could not read the AI response. Try again.' }, 502)
  }
}
