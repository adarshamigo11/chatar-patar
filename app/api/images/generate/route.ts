export async function POST(request: Request) {
  try {
    const { prompt, style, provider } = await request.json().catch(() => ({ prompt: "" }))
    if (!prompt || typeof prompt !== "string") {
      return new Response(JSON.stringify({ error: "Missing prompt" }), { status: 400 })
    }

    const tryLexica = async () => {
      const q = encodeURIComponent(prompt)
      const r = await fetch(`https://lexica.art/api/v1/search?q=${q}`, { cache: 'no-store' })
      if (!r.ok) throw new Error('lexica-failed')
      const j: any = await r.json()
      const first = j?.images?.[0]
      const url = first?.src || (first?.id ? `https://image.lexica.art/md2/${first.id}` : null)
      if (url && typeof url === 'string') return { imageUrl: url, source: 'lexica' }
      throw new Error('lexica-no-image')
    }

    const unsplash = () => ({ imageUrl: `https://source.unsplash.com/800x600/?${encodeURIComponent(prompt)}`, source: 'unsplash' })

    const tryN8n = async () => {
      const webhookUrl = process.env.N8N_IMAGE_WEBHOOK_URL
      if (!webhookUrl) throw new Error('n8n-not-configured')
      const body = { prompt, style }
      const authHeaderName = process.env.N8N_AUTH_HEADER_NAME
      const authHeaderValue = process.env.N8N_AUTH_HEADER_VALUE
      const bearer = process.env.N8N_BEARER_TOKEN
      const headers: Record<string, string> = { "Content-Type": "application/json" }
      if (authHeaderName && authHeaderValue) headers[authHeaderName] = authHeaderValue
      if (bearer) headers["Authorization"] = `Bearer ${bearer}`
      const resp = await fetch(webhookUrl, { method: 'POST', headers, body: JSON.stringify(body) })
      const text = await resp.text()
      let data: any = {}
      try { data = JSON.parse(text) } catch { data = { raw: text } }
      const candidate = data?.image_url || data?.imageUrl || data?.url || data?.data?.[0]?.url || data?.output?.[0] || data?.result?.[0] || data?.raw
      if (!resp.ok || !candidate || typeof candidate !== 'string') throw new Error('n8n-no-image')
      return { imageUrl: candidate, source: 'n8n' }
    }

    try {
      if (provider === 'lexica') return Response.json(await tryLexica())
      if (provider === 'unsplash') return Response.json(unsplash())
      try {
        return Response.json(await tryN8n())
      } catch {
        try {
          return Response.json(await tryLexica())
        } catch {
          return Response.json(unsplash())
        }
      }
    } catch {
      return Response.json(unsplash())
    }
  } catch (error) {
    const unsplash = `https://source.unsplash.com/800x600/?business`
    return new Response(JSON.stringify({ imageUrl: unsplash, source: "error-fallback" }), { status: 200 })
  }
}


