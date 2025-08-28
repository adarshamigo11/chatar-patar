export const runtime = "nodejs"
export const dynamic = "force-dynamic"

import path from "path"
import fs from "fs"

interface ProviderResult {
  buffer?: Buffer
  contentType?: string
  imageUrl?: string
}

async function generateWithOpenAI(prompt: string): Promise<ProviderResult | null> {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) return null
  try {
    const res = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-image-1",
        prompt,
        size: "1024x1024",
        response_format: "b64_json",
      }),
    })
    if (!res.ok) throw new Error(`openai ${res.status}`)
    const data: any = await res.json()
    const b64 = data?.data?.[0]?.b64_json
    if (!b64) throw new Error("openai-no-b64")
    return { buffer: Buffer.from(b64, "base64"), contentType: "image/png" }
  } catch {
    return null
  }
}

async function generateWithHuggingFace(prompt: string): Promise<ProviderResult | null> {
  const token = process.env.HUGGINGFACE_API_TOKEN
  if (!token) return null
  const model = process.env.HF_IMAGE_MODEL || "stabilityai/stable-diffusion-2"
  try {
    const res = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ inputs: prompt }) as any,
    })
    if (!res.ok) throw new Error(`hf ${res.status}`)
    const arrayBuffer = await res.arrayBuffer()
    return { buffer: Buffer.from(arrayBuffer), contentType: res.headers.get("content-type") || "image/png" }
  } catch {
    return null
  }
}

async function generateWithReplicate(prompt: string): Promise<ProviderResult | null> {
  const token = process.env.REPLICATE_API_TOKEN
  if (!token) return null
  // Minimal generic Stable Diffusion run; many models exist, adjust via env if needed
  const model = process.env.REPLICATE_MODEL || "stability-ai/sdxl"
  try {
    const res = await fetch("https://api.replicate.com/v1/predictions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify({
        version: process.env.REPLICATE_VERSION || undefined,
        input: { prompt },
        model,
      }),
    })
    if (!res.ok) throw new Error(`replicate ${res.status}`)
    const prediction: any = await res.json()
    const getUrl = prediction?.urls?.get
    let outputUrl: string | null = null
    if (getUrl) {
      // poll until completed
      for (let i = 0; i < 20; i++) {
        const pr = await fetch(getUrl, { headers: { Authorization: `Token ${token}` } })
        const pj: any = await pr.json()
        if (pj?.status === "succeeded") {
          const out = pj?.output
          outputUrl = Array.isArray(out) ? out[0] : typeof out === "string" ? out : null
          break
        }
        if (pj?.status === "failed" || pj?.status === "canceled") throw new Error("replicate-failed")
        await new Promise((r) => setTimeout(r, 1500))
      }
    }
    if (!outputUrl) return null
    return { imageUrl: outputUrl }
  } catch {
    return null
  }
}

async function generateWithFallback(prompt: string): Promise<ProviderResult> {
  // Try lexica, then unsplash, then picsum
  try {
    const q = encodeURIComponent(prompt)
    const r = await fetch(`https://lexica.art/api/v1/search?q=${q}`, { cache: "no-store" })
    if (r.ok) {
      const j: any = await r.json()
      const first = j?.images?.[0]
      const url = first?.src || (first?.id ? `https://image.lexica.art/md2/${first.id}` : null)
      if (url) return { imageUrl: url }
    }
  } catch {}
  return { imageUrl: `https://source.unsplash.com/1024x1024/?${encodeURIComponent(prompt)}` }
}

function ensureUploadsDir(): string {
  const uploadsDir = path.join(process.cwd(), "public", "uploads", "images")
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true })
  }
  return uploadsDir
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80)
}

async function saveBufferToUploads(buffer: Buffer, ext = ".png"): Promise<string> {
  const dir = ensureUploadsDir()
  const file = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`
  const full = path.join(dir, file)
  await fs.promises.writeFile(full, buffer)
  return `/uploads/images/${file}`
}

async function saveRemoteToUploads(url: string, fallbackName = "image.jpg"): Promise<string> {
  const dir = ensureUploadsDir()
  const res = await fetch(url)
  if (!res.ok) throw new Error("download-failed")
  const arrayBuffer = await res.arrayBuffer()
  const ct = res.headers.get("content-type") || "image/jpeg"
  const ext = ct.includes("png") ? ".png" : ct.includes("webp") ? ".webp" : ct.includes("gif") ? ".gif" : ".jpg"
  const file = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`
  const full = path.join(dir, file)
  await fs.promises.writeFile(full, Buffer.from(arrayBuffer))
  return `/uploads/images/${file}`
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({} as any))
    const content: string = body?.content || body?.text || ""
    if (!content || typeof content !== "string") {
      return new Response(JSON.stringify({ error: "Missing 'content' string in body" }), { status: 400 })
    }
    const prompt = content

    // Provider chain in priority order (env driven)
    const prefer = (process.env.IMAGE_PROVIDER || "").toLowerCase()
    const order = [prefer].filter(Boolean)
    for (const p of ["openai", "huggingface", "replicate"]) if (!order.includes(p)) order.push(p)
    order.push("fallback")

    let result: ProviderResult | null = null
    for (const provider of order) {
      if (provider === "openai") result = await generateWithOpenAI(prompt)
      else if (provider === "huggingface") result = await generateWithHuggingFace(prompt)
      else if (provider === "replicate") result = await generateWithReplicate(prompt)
      else result = await generateWithFallback(prompt)
      if (result) break
    }

    let imageUrlPath = "/placeholder.jpg"
    try {
      if (result?.buffer) {
        const ext = result.contentType?.includes("png") ? ".png" : result.contentType?.includes("webp") ? ".webp" : ".jpg"
        imageUrlPath = await saveBufferToUploads(result.buffer, ext)
      } else if (result?.imageUrl) {
        // Prefer saving locally; if saving fails, fall back to remote URL
        try {
          imageUrlPath = await saveRemoteToUploads(result.imageUrl, `${slugify(prompt)}.jpg`)
        } catch {
          imageUrlPath = result.imageUrl
        }
      }
    } catch {
      // If buffer save failed and we have a remote URL, return that; else placeholder
      imageUrlPath = result?.imageUrl || "/placeholder.jpg"
    }

    return new Response(
      JSON.stringify({ content, image_url: imageUrlPath }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    )
  } catch (err) {
    return new Response(
      JSON.stringify({ content: "", image_url: "/placeholder.jpg" }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    )
  }
}


