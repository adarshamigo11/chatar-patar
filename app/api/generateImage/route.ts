export const runtime = "nodejs"
export const dynamic = "force-dynamic"

import fs from "fs"
import path from "path"

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 60)
}

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
}

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json()
    if (!prompt || typeof prompt !== "string") {
      return new Response(JSON.stringify({ error: "Missing 'prompt' string" }), { status: 400 })
    }

    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      // Use Unsplash topic image when OPENAI_API_KEY is not set
      return new Response(
        JSON.stringify({ image: `https://source.unsplash.com/1024x1024/?${encodeURIComponent(prompt)}` }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    }

    const res = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-image-1",
        prompt,
        size: "1024x1024",
        response_format: "b64_json",
      }),
    })

    if (!res.ok) {
      const err = await res.text().catch(() => "")
      throw new Error(`OpenAI failed: ${res.status} ${err}`)
    }

    const data: any = await res.json()
    const b64 = data?.data?.[0]?.b64_json
    if (!b64) throw new Error("No image returned")

    const buffer = Buffer.from(b64, "base64")
    try {
      const dir = path.join(process.cwd(), "public", "generated")
      ensureDir(dir)
  
      const filename = `${Date.now()}-${slugify(prompt)}.png`
      const filePath = path.join(dir, filename)
      await fs.promises.writeFile(filePath, buffer)
  
      const host = request.headers.get("host") || "localhost:3000"
      const proto = request.headers.get("x-forwarded-proto") || "http"
      const imageUrl = `${proto}://${host}/generated/${filename}`
  
      return new Response(JSON.stringify({ image: imageUrl }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    } catch {
      // Read-only filesystem fallback: return data URL
      const dataUrl = `data:image/png;base64,${b64}`
      return new Response(JSON.stringify({ image: dataUrl }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    }
  } catch (e) {
    // Fallback to Unsplash topic image on any error
    return new Response(
      JSON.stringify({ image: `https://source.unsplash.com/1024x1024/?${encodeURIComponent("business")}` }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    )
  }
}


