"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function AdminContentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      <div className="container mx-auto px-4 py-10 space-y-8">
        <h1 className="text-3xl font-black text-gray-900">Content Management</h1>
        <div className="grid md:grid-cols-2 gap-6">
          <TrainingVideosPanel />
          <RecipePlansPanel />
          <FranchisePlansPanel />
          <RoiPresetsPanel />
        </div>
      </div>
    </div>
  )
}

function TrainingVideosPanel() {
  const [items, setItems] = useState<any[]>([])
  const [title, setTitle] = useState("")
  const [url, setUrl] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)

  const load = async () => {
    const res = await fetch("/api/admin/training-videos")
    setItems(await res.json())
  }
  useEffect(() => { load() }, [])

  const doUpload = async (): Promise<string | null> => {
    if (!file) return null
    const form = new FormData()
    form.append("file", file)
    setUploading(true)
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: form })
      if (!res.ok) throw new Error("upload failed")
      const data = await res.json()
      return data.url as string
    } finally {
      setUploading(false)
    }
  }

  const resetForm = () => {
    setTitle("")
    setUrl("")
    setFile(null)
    setEditingId(null)
  }

  const addOrUpdate = async () => {
    if (!title && !editingId) return
    let finalUrl = url
    if (!finalUrl && file) {
      const uploaded = await doUpload()
      if (uploaded) finalUrl = uploaded
    }

    if (editingId) {
      await fetch(`/api/admin/training-videos/${editingId}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: title || undefined, url: finalUrl || undefined }) })
    } else {
      if (!finalUrl) return
      await fetch("/api/admin/training-videos", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, url: finalUrl }) })
    }
    resetForm(); load()
  }

  const startEdit = (v: any) => {
    setEditingId(v.id)
    setTitle(v.title || "")
    setUrl(v.url || "")
    setFile(null)
  }

  const doDelete = async (id: number) => {
    if (!confirm("Delete this video?")) return
    await fetch(`/api/admin/training-videos/${id}`, { method: "DELETE" })
    if (editingId === id) resetForm()
    load()
  }

  return (
    <Card>
      <CardHeader><CardTitle>Training Videos</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-2">
          <Label>{editingId ? "Edit Title" : "Title"}</Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          <Label>{editingId ? "Edit Video URL (optional)" : "Video URL (optional)"}</Label>
          <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://... or /uploads/videos/..." />
          <Label>{editingId ? "Replace Video (optional)" : "Or Upload Video"}</Label>
          <Input type="file" accept="video/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          <div className="flex gap-2">
            <Button onClick={addOrUpdate} disabled={uploading}>{uploading ? "Uploading..." : (editingId ? "Save" : "Add")}</Button>
            {editingId && (<Button variant="outline" onClick={resetForm}>Cancel</Button>)}
          </div>
        </div>
        <ul className="space-y-2">
          {items.map((v) => (
            <li key={v.id} className="p-2 bg-white rounded border flex items-center justify-between">
              <div className="min-w-0">
                <div className="font-medium truncate">{v.title}</div>
                <div className="text-xs text-gray-500 truncate">{v.url}</div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Button size="sm" variant="outline" onClick={() => startEdit(v)}>Edit</Button>
                <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700" onClick={() => doDelete(v.id)}>Delete</Button>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function RecipePlansPanel() {
  const [items, setItems] = useState<any[]>([])
  const [title, setTitle] = useState("")
  const [documentUrl, setDocumentUrl] = useState("")

  const load = async () => {
    const res = await fetch("/api/admin/recipe-plans")
    setItems(await res.json())
  }
  useEffect(() => { load() }, [])

  const add = async () => {
    if (!title) return
    await fetch("/api/admin/recipe-plans", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, documentUrl }) })
    setTitle(""); setDocumentUrl(""); load()
  }

  return (
    <Card>
      <CardHeader><CardTitle>Recipe Plans</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-2">
          <Label>Title</Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          <Label>Document URL (PDF/Google Doc)</Label>
          <Input value={documentUrl} onChange={(e) => setDocumentUrl(e.target.value)} />
          <Button onClick={add}>Add</Button>
        </div>
        <ul className="space-y-2">
          {items.map((v) => (
            <li key={v.id} className="p-2 bg-white rounded border">{v.title} {v.documentUrl && (<a className="text-blue-600 ml-2" href={v.documentUrl} target="_blank">doc</a>)}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function FranchisePlansPanel() {
  const [items, setItems] = useState<any[]>([])
  const [name, setName] = useState("")
  const [priceINR, setPrice] = useState<number | "">("")

  const load = async () => {
    const res = await fetch("/api/admin/franchise-plans")
    setItems(await res.json())
  }
  useEffect(() => { load() }, [])

  const add = async () => {
    if (!name) return
    await fetch("/api/admin/franchise-plans", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, priceINR: priceINR ? Number(priceINR) : null }) })
    setName(""); setPrice(""); load()
  }

  return (
    <Card>
      <CardHeader><CardTitle>Franchise Plans</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-2">
          <Label>Name</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
          <Label>Price (₹)</Label>
          <Input value={priceINR} onChange={(e) => setPrice(e.target.value ? Number(e.target.value) : "")} />
          <Button onClick={add}>Add</Button>
        </div>
        <ul className="space-y-2">
          {items.map((v) => (
            <li key={v.id} className="p-2 bg-white rounded border">{v.name} {v.priceINR ? `— ₹${v.priceINR.toLocaleString("en-IN")}` : ""}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

function RoiPresetsPanel() {
  const [items, setItems] = useState<any[]>([])
  const [key, setKey] = useState("")
  const [json, setJson] = useState("{}")

  const load = async () => {
    const res = await fetch("/api/admin/roi-presets")
    setItems(await res.json())
  }
  useEffect(() => { load() }, [])

  const add = async () => {
    try {
      const parsed = JSON.parse(json)
      await fetch("/api/admin/roi-presets", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, value: parsed }) })
      setKey(""); setJson("{}"); load()
    } catch {
      alert("Invalid JSON")
    }
  }

  return (
    <Card>
      <CardHeader><CardTitle>ROI Presets</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-2">
          <Label>Key</Label>
          <Input value={key} onChange={(e) => setKey(e.target.value)} />
          <Label>JSON</Label>
          <Input value={json} onChange={(e) => setJson(e.target.value)} />
          <Button onClick={add}>Add</Button>
        </div>
        <ul className="space-y-2">
          {items.map((v) => (
            <li key={v.id} className="p-2 bg-white rounded border">{v.key}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
