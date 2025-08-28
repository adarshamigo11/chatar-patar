"use client"

import { useEffect, useMemo, useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { IndianRupee, TrendingUp, Wallet, Timer, Users, Store, Building2, Info } from "lucide-react"

// Company details used for PDF header
const COMPANY_NAME = "Chatar Patar"
const COMPANY_PHONE = "+91 90093 24243"
const COMPANY_WEBSITE = "https://chatarpatar.in"
const COMPANY_ADDR_LINES = [
  "Chatar Patar Foods Pvt. Ltd.",
  "Corporate Office: Indore, MP, India",
  `Phone: ${COMPANY_PHONE}`,
  `Web: ${COMPANY_WEBSITE}`,
]

type OutletModel = "kiosk" | "medium" | "mega"

type CalculatorInputs = {
  outletModel: OutletModel
  monthlyRent: number
  footfallPerDay: number
  conversionRatePct: number
  avgTicketValue: number
  daysOpenPerMonth: number
  cogsPct: number
  staffingCost: number
  utilitiesCost: number
  otherOpex: number
  capexInvestment: number
}

type RoiCalculatorProps = {
  mode?: "page" | "modal"
}

const MODEL_PRESETS: Record<OutletModel, Partial<CalculatorInputs>> = {
  kiosk: {
    monthlyRent: 25000,
    footfallPerDay: 180,
    conversionRatePct: 22,
    avgTicketValue: 120,
    daysOpenPerMonth: 28,
    cogsPct: 45,
    staffingCost: 35000,
    utilitiesCost: 8000,
    otherOpex: 7000,
    capexInvestment: 700000,
  },
  medium: {
    monthlyRent: 45000,
    footfallPerDay: 260,
    conversionRatePct: 25,
    avgTicketValue: 140,
    daysOpenPerMonth: 28,
    cogsPct: 44,
    staffingCost: 65000,
    utilitiesCost: 12000,
    otherOpex: 10000,
    capexInvestment: 1200000,
  },
  mega: {
    monthlyRent: 90000,
    footfallPerDay: 380,
    conversionRatePct: 28,
    avgTicketValue: 160,
    daysOpenPerMonth: 29,
    cogsPct: 43,
    staffingCost: 110000,
    utilitiesCost: 20000,
    otherOpex: 15000,
    capexInvestment: 2200000,
  },
}

type DescPoint = { title: string; text: string }

const GLOSSARY: DescPoint[] = [
  { title: "Footfall (Per Day)", text: "Total number of people visiting your outlet each day. This is the base demand." },
  { title: "Conversion Rate (%)", text: "Share of visitors who place an order. 25% means 25 out of 100 visitors buy." },
  { title: "Average Ticket (₹)", text: "Average bill value per order (e.g., ₹120). Upselling can increase this." },
  { title: "Days Open / Month", text: "Number of operating days in a month (excluding off-days)." },
  { title: "COGS (%)", text: "Cost of Goods Sold – ingredients/raw materials as a percentage of revenue." },
  { title: "Staffing Cost", text: "Total monthly salaries and benefits for staff." },
  { title: "Utilities", text: "Monthly cost for power, water, internet and similar utilities." },
  { title: "Other Opex", text: "Other operating expenses like marketing, packaging, maintenance and cleaning." },
  { title: "CAPEX Investment", text: "Initial setup/infrastructure investment – interiors, equipment, licenses." },
  { title: "Orders / Day", text: "Projected daily orders = Footfall × Conversion Rate." },
  { title: "Revenue / Month", text: "Monthly sales = Orders/Day × Average Ticket × Days Open." },
  { title: "Gross Profit", text: "Revenue − COGS. Margin after ingredient costs." },
  { title: "Opex / Month", text: "Total operating expenses (Rent + Staffing + Utilities + Other Opex)." },
  { title: "Net Profit / Month", text: "Gross Profit − Opex. Profit after all operating costs." },
  { title: "Payback (Months)", text: "Months required to recover CAPEX from net profit." },
]

function currencyINR(value: number): string {
  try {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
      value
    )
  } catch {
    return `₹${Math.round(value).toLocaleString("en-IN")}`
  }
}

function formatPercent(value: number): string {
  return `${Math.round(value)}%`
}

export function ROICalculator({ mode = "page" }: RoiCalculatorProps) {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    outletModel: "kiosk",
    monthlyRent: MODEL_PRESETS.kiosk.monthlyRent!,
    footfallPerDay: MODEL_PRESETS.kiosk.footfallPerDay!,
    conversionRatePct: MODEL_PRESETS.kiosk.conversionRatePct!,
    avgTicketValue: MODEL_PRESETS.kiosk.avgTicketValue!,
    daysOpenPerMonth: MODEL_PRESETS.kiosk.daysOpenPerMonth!,
    cogsPct: MODEL_PRESETS.kiosk.cogsPct!,
    staffingCost: MODEL_PRESETS.kiosk.staffingCost!,
    utilitiesCost: MODEL_PRESETS.kiosk.utilitiesCost!,
    otherOpex: MODEL_PRESETS.kiosk.otherOpex!,
    capexInvestment: MODEL_PRESETS.kiosk.capexInvestment!,
  })

  // When model changes, softly apply presets while keeping user adjustments
  useEffect(() => {
    const preset = MODEL_PRESETS[inputs.outletModel]
    setInputs((prev) => ({ ...prev, ...preset, outletModel: inputs.outletModel }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputs.outletModel])

  const results = useMemo(() => {
    const conversionRate = Math.max(0, Math.min(100, inputs.conversionRatePct)) / 100
    const cogsRate = Math.max(0, Math.min(100, inputs.cogsPct)) / 100

    const ordersPerDay = inputs.footfallPerDay * conversionRate
    const dailyRevenue = ordersPerDay * inputs.avgTicketValue
    const monthlyRevenue = dailyRevenue * inputs.daysOpenPerMonth

    const cogs = monthlyRevenue * cogsRate
    const grossProfit = monthlyRevenue - cogs
    const operatingExpenses = inputs.monthlyRent + inputs.staffingCost + inputs.utilitiesCost + inputs.otherOpex
    const netProfit = grossProfit - operatingExpenses

    const paybackMonths = netProfit > 0 ? inputs.capexInvestment / netProfit : Infinity

    return {
      ordersPerDay,
      monthlyRevenue,
      grossProfit,
      operatingExpenses,
      netProfit,
      paybackMonths,
    }
  }, [inputs])

  const feasibility = useMemo(() => {
    const months = results.paybackMonths
    if (!Number.isFinite(months)) return { label: "Review Model", color: "bg-red-600" }
    if (months <= 16) return { label: "High Feasibility", color: "bg-green-600" }
    if (months <= 26) return { label: "Moderate Feasibility", color: "bg-[#FFED00] text-black" }
    return { label: "Low Feasibility", color: "bg-red-600" }
  }, [results.paybackMonths])

  function handleNumberChange(key: keyof CalculatorInputs) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      const parsed = Number(e.target.value.replace(/[^\d.\-]/g, ""))
      setInputs((prev) => ({ ...prev, [key]: Number.isFinite(parsed) ? parsed : 0 }))
    }
  }

  const outerClass = mode === "modal" ? "px-6 py-5" : "container mx-auto max-w-6xl px-4 py-8"

  return (
    <div className={outerClass}>
      {mode === "page" && (
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#8f0d0d]">ROI Calculator</h1>
        </div>
      )}

      {/* Model selector */}
      <div className="bg-[#fffef5] border border-[#8f0d0d] rounded-2xl p-2 md:p-3 mb-6 flex items-center justify-center gap-2">
        {(["kiosk", "medium", "mega"] as OutletModel[]).map((m) => {
          const active = inputs.outletModel === m
          return (
            <button
              key={m}
              onClick={() => setInputs((prev) => ({ ...prev, outletModel: m }))}
              className={`px-3 md:px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                active
                  ? "bg-[#8f0d0d] text-white shadow-lg shadow-[#8f0d0d]/20"
                  : "bg-white text-[#8f0d0d] border border-[#8f0d0d] hover:bg-[#fff9bf]"
              }`}
            >
              {m === "kiosk" ? <Store className="h-4 w-4" /> : <Building2 className="h-4 w-4" />}
              {m === "kiosk" ? "Kiosk" : m === "medium" ? "Medium" : "Mega"}
            </button>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-xl">Inputs</CardTitle>
            <CardDescription>Adjust values to match your city and outlet plan.</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Demand & pricing */}
            <div className="space-y-1 mb-3">
              <div className="flex items-center gap-2 text-[#8f0d0d] font-semibold">
                <Users className="h-4 w-4" /> Demand & Pricing
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label>Footfall Per Day: {Math.round(inputs.footfallPerDay)}</Label>
                <Slider
                  min={50}
                  max={1000}
                  value={[inputs.footfallPerDay]}
                  onValueChange={([v]) => setInputs((prev) => ({ ...prev, footfallPerDay: v }))}
                />
                <Input type="text" value={inputs.footfallPerDay} onChange={handleNumberChange("footfallPerDay")} />
              </div>

              <div className="space-y-2">
                <Label>Conversion Rate: {formatPercent(inputs.conversionRatePct)}</Label>
                <Slider
                  min={5}
                  max={60}
                  value={[inputs.conversionRatePct]}
                  onValueChange={([v]) => setInputs((prev) => ({ ...prev, conversionRatePct: v }))}
                />
                <Input type="text" value={inputs.conversionRatePct} onChange={handleNumberChange("conversionRatePct")} />
              </div>

              <div className="space-y-2">
                <Label>Average Ticket (₹): {currencyINR(inputs.avgTicketValue)}</Label>
                <Slider
                  min={60}
                  max={300}
                  value={[inputs.avgTicketValue]}
                  onValueChange={([v]) => setInputs((prev) => ({ ...prev, avgTicketValue: v }))}
                />
                <Input type="text" value={inputs.avgTicketValue} onChange={handleNumberChange("avgTicketValue")} />
              </div>

              <div className="space-y-2">
                <Label>Days Open / Month: {inputs.daysOpenPerMonth}</Label>
                <Slider
                  min={20}
                  max={31}
                  value={[inputs.daysOpenPerMonth]}
                  onValueChange={([v]) => setInputs((prev) => ({ ...prev, daysOpenPerMonth: v }))}
                />
                <Input type="text" value={inputs.daysOpenPerMonth} onChange={handleNumberChange("daysOpenPerMonth")} />
              </div>
            </div>

            {/* Costs */}
            <div className="space-y-1 my-4">
              <div className="flex items-center gap-2 text-[#8f0d0d] font-semibold">
                <Wallet className="h-4 w-4" /> Costs
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label>Monthly Rent (₹)</Label>
                <Input type="text" value={inputs.monthlyRent} onChange={handleNumberChange("monthlyRent")} />
              </div>
              <div className="space-y-2">
                <Label>COGS: {formatPercent(inputs.cogsPct)}</Label>
                <Slider
                  min={30}
                  max={70}
                  value={[inputs.cogsPct]}
                  onValueChange={([v]) => setInputs((prev) => ({ ...prev, cogsPct: v }))}
                />
                <Input type="text" value={inputs.cogsPct} onChange={handleNumberChange("cogsPct")} />
              </div>
              <div className="space-y-2">
                <Label>Staffing / Month (₹)</Label>
                <Input type="text" value={inputs.staffingCost} onChange={handleNumberChange("staffingCost")} />
              </div>
              <div className="space-y-2">
                <Label>Utilities / Month (₹)</Label>
                <Input type="text" value={inputs.utilitiesCost} onChange={handleNumberChange("utilitiesCost")} />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>Other Opex / Month (₹)</Label>
                <Input type="text" value={inputs.otherOpex} onChange={handleNumberChange("otherOpex")} />
              </div>
            </div>

            {/* Investment */}
            <div className="space-y-1 my-4">
              <div className="flex items-center gap-2 text-[#8f0d0d] font-semibold">
                <Timer className="h-4 w-4" /> Investment
              </div>
            </div>
            <div className="space-y-2">
              <Label>CAPEX Investment (₹)</Label>
              <Input type="text" value={inputs.capexInvestment} onChange={handleNumberChange("capexInvestment")} />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                variant="secondary"
                onClick={() => setInputs({
                  outletModel: "kiosk",
                  monthlyRent: MODEL_PRESETS.kiosk.monthlyRent!,
                  footfallPerDay: MODEL_PRESETS.kiosk.footfallPerDay!,
                  conversionRatePct: MODEL_PRESETS.kiosk.conversionRatePct!,
                  avgTicketValue: MODEL_PRESETS.kiosk.avgTicketValue!,
                  daysOpenPerMonth: MODEL_PRESETS.kiosk.daysOpenPerMonth!,
                  cogsPct: MODEL_PRESETS.kiosk.cogsPct!,
                  staffingCost: MODEL_PRESETS.kiosk.staffingCost!,
                  utilitiesCost: MODEL_PRESETS.kiosk.utilitiesCost!,
                  otherOpex: MODEL_PRESETS.kiosk.otherOpex!,
                  capexInvestment: MODEL_PRESETS.kiosk.capexInvestment!,
                })}
              >
                Reset Kiosk Preset
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  const url = new URL(window.location.href)
                  Object.entries(inputs).forEach(([k, v]) => url.searchParams.set(k, String(v)))
                  navigator.clipboard.writeText(url.toString())
                }}
              >
                Copy Shareable Link
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6 lg:sticky lg:top-20 h-fit">
          <Card
            id="roi-summary"
            className={mode === "modal" ? "bg-white text-gray-900 border border-gray-200" : "bg-gradient-to-br from-[#FFED00] to-[#8f0d0d] text-white shadow-xl"}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" /> Summary
                </CardTitle>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${feasibility.color}`}>
                  {feasibility.label}
                </span>
              </div>
              <CardDescription className={mode === "modal" ? "text-gray-500" : "text-white/80"}>Estimated based on your inputs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <BigStat
                  theme={mode === "modal" ? "light" : "dark"}
                  icon={<IndianRupee className="h-4 w-4" />}
                  label="Net Profit / Month"
                  value={currencyINR(results.netProfit)}
                  positive={results.netProfit > 0}
                />
                <BigStat theme={mode === "modal" ? "light" : "dark"} icon={<Timer className="h-4 w-4" />} label="Payback" value={
                  Number.isFinite(results.paybackMonths) ? `${results.paybackMonths.toFixed(1)} mo` : `N/A`
                } />
                <MiniStat theme={mode === "modal" ? "light" : "dark"} label="Orders / Day" value={`${Math.round(results.ordersPerDay).toLocaleString("en-IN")}`} />
                <MiniStat theme={mode === "modal" ? "light" : "dark"} label="Revenue / Month" value={currencyINR(results.monthlyRevenue)} />
                <MiniStat theme={mode === "modal" ? "light" : "dark"} label="Gross Profit" value={currencyINR(results.grossProfit)} />
                <MiniStat theme={mode === "modal" ? "light" : "dark"} label="Opex / Month" value={currencyINR(results.operatingExpenses)} />
              </div>

              <div className="mt-4">
                <div className={mode === "modal" ? "flex items-center justify-between text-xs text-gray-500 mb-1" : "flex items-center justify-between text-xs text-white/80 mb-1"}>
                  <span>Faster</span>
                  <span>Slower</span>
                </div>
                <div className={mode === "modal" ? "h-2 rounded-full bg-gray-200 overflow-hidden" : "h-2 rounded-full bg-white/15 overflow-hidden"}>
                  {(() => {
                    const maxMonths = 36
                    const months = Number.isFinite(results.paybackMonths) ? results.paybackMonths : maxMonths
                    const percent = Math.max(0, Math.min(100, ((maxMonths - months) / maxMonths) * 100))
                    return (
                      <div
                        className="h-full bg-gradient-to-r from-green-400 via-yellow-300 to-red-400"
                        style={{ width: `${percent}%` }}
                      />
                    )
                  })()}
                </div>
                <div className={mode === "modal" ? "mt-1 text-xs text-gray-600" : "mt-1 text-xs text-white/90"}>
                  {Number.isFinite(results.paybackMonths) ? `${results.paybackMonths.toFixed(1)} months to payback` : "Needs review to achieve payback"}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action buttons under Summary */}
      <div className="mt-4 grid sm:grid-cols-2 gap-2">
        <Button
          className="bg-[#8f0d0d] text-white hover:bg-[#6c0a0a]"
          onClick={() => {
            const message = `Hi! I'm evaluating Chatar Patar. My model is ${String(inputs.outletModel).toUpperCase()} with expected net profit ${currencyINR(
              results.netProfit
            )}/month. Can we discuss?`
            const w = window.open(`https://wa.me/919009324243?text=${encodeURIComponent(message)}`, "_blank")
            w?.focus()
          }}
        >
          Share on WhatsApp
        </Button>
        <Button
          className="bg-transparent border border-[#8f0d0d] text-[#8f0d0d] hover:bg-[#fff9bf]"
          onClick={async () => {
            try {
              const mod = await import("jspdf")
              const JsPdfCtor = (mod as any).jsPDF || (mod as any).default || (mod as any)
              try {
                const h2cMod = await import("html2canvas")
                const html2canvas = (h2cMod as any).default || (h2cMod as any)
                const target = document.getElementById("roi-summary") as HTMLElement | null
                if (!target) throw new Error("Target not found")
                await new Promise((r) => setTimeout(r, 50))
                const canvas = await html2canvas(target, {
                  scale: 2,
                  backgroundColor: null,
                  useCORS: true,
                  allowTaint: true,
                })
                const imgData = canvas.toDataURL("image/png")
                const pdf = new JsPdfCtor({ orientation: "p", unit: "px", format: "a4" })
                const pageWidth = pdf.internal.pageSize.getWidth()
                const imgHeight = (canvas.height * pageWidth) / canvas.width
                pdf.addImage(imgData, "PNG", 0, 0, pageWidth, imgHeight)
                pdf.save("chatar-patar-roi.pdf")
              } catch (canvasErr) {
                await generateSimpleRoiPdf(JsPdfCtor, results, inputs)
              }
            } catch (err) {
              alert("Unable to generate PDF. Please try again.")
            }
          }}
        >
          Download PDF
        </Button>
      </div>

      {/* Glossary & Assumptions (always at bottom) */}
      <div className="mt-6 rounded-xl border border-[#8f0d0d]/20 bg-white p-4">
        <div className="flex items-center gap-2 mb-2">
          <Info className="h-4 w-4 text-[#8f0d0d]" />
          <p className="font-semibold">Glossary & Assumptions</p>
        </div>
        <div className="grid md:grid-cols-2 gap-3 text-sm text-gray-700">
          {GLOSSARY.map((p) => (
            <div key={p.title}>
              <p className="font-medium">{p.title}</p>
              <p className="text-gray-600">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ROICalculator

function BigStat({
  icon,
  label,
  value,
  positive,
  theme = "dark",
}: {
  icon?: React.ReactNode
  label: string
  value: string
  positive?: boolean
  theme?: "light" | "dark"
}) {
  const base = theme === "dark"
    ? `rounded-2xl p-4 border border-white/20 ${positive ? "bg-white/15" : "bg-black/15"}`
    : `rounded-2xl p-4 border border-gray-200 bg-white`
  const labelCls = theme === "dark" ? "text-white/80" : "text-gray-600"
  const valueCls = theme === "dark" ? "text-white" : "text-gray-900"
  return (
    <div className={base}>
      <div className={`${labelCls} text-sm flex items-center gap-2`}>{icon}{label}</div>
      <div className={`mt-1 text-2xl font-extrabold ${valueCls}`}>{value}</div>
    </div>
  )
}

function MiniStat({ label, value, theme = "dark" }: { label: string; value: string; theme?: "light" | "dark" }) {
  const base = theme === "dark" ? "rounded-xl p-3 bg-white/10 border border-white/20" : "rounded-xl p-3 bg-white border border-gray-200"
  const labelCls = theme === "dark" ? "text-white/80" : "text-gray-600"
  const valueCls = theme === "dark" ? "text-white" : "text-gray-900"
  return (
    <div className={base}>
      <div className={`${labelCls} text-xs`}>{label}</div>
      <div className={`${valueCls} font-semibold`}>{value}</div>
    </div>
  )
}

async function fetchImageDataUrl(src: string): Promise<string | null> {
  try {
    const res = await fetch(src)
    if (!res.ok) return null
    const blob = await res.blob()
    return await new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = () => resolve(null)
      reader.readAsDataURL(blob)
    })
  } catch {
    return null
  }
}

async function findBrandLogo(): Promise<string | null> {
  const candidates = [
    "/Chatar%20Patar%20Logo%20Web@3x.png",
    "/Chatar%20Patar%20Logo%20Web@2x.png",
    "/Chatar%20Patar%20Logo.png",
    "/chatar-patar-logo.png",
  ]
  for (const path of candidates) {
    const data = await fetchImageDataUrl(path)
    if (data) return data
  }
  return null
}

async function generateSimpleRoiPdf(JsPdfCtor: any, results: any, inputs: any) {
  const pdf = new JsPdfCtor({ orientation: "p", unit: "px", format: "a4" })
  const pageW = pdf.internal.pageSize.getWidth()
  const pageH = pdf.internal.pageSize.getHeight()
  const marginX = 36
  const topY = 28
  const bottomMargin = 40
  let y = topY

  // Brand colors
  const brandYellow = { r: 255, g: 237, b: 0 }
  const brandMaroon = { r: 143, g: 13, b: 13 }
  const textMuted = 90

  const ensureSpace = (needed: number) => {
    if (y + needed > pageH - bottomMargin) {
      pdf.addPage()
      y = topY
    }
  }

  const drawPair = (x: number, label: string, value: string) => {
    pdf.setFontSize(10)
    pdf.setTextColor(textMuted)
    pdf.text(label, x, y)
    pdf.setFontSize(12)
    pdf.setTextColor(0)
    pdf.text(value, x, y + 14)
    y += 28
  }

  // Header (maroon bar)
  pdf.setFillColor(brandMaroon.r, brandMaroon.g, brandMaroon.b)
  pdf.rect(0, 0, pageW, 76, "F")

  // Logo (best available from site assets)
  try {
    const logoData = await findBrandLogo()
    if (logoData) {
      pdf.addImage(logoData, "PNG", marginX, 14, 52, 52)
    }
  } catch {}

  // Title & contact in white
  pdf.setTextColor(255)
  pdf.setFontSize(22)
  pdf.text(`${COMPANY_NAME} — Franchise ROI Report`, marginX + 62, 32)

  pdf.setFontSize(12)
  pdf.setTextColor(255)
  const contactLines = [
    `Phone: ${COMPANY_PHONE}`,
    `Web: ${COMPANY_WEBSITE}`,
  ]
  let cY = 28
  contactLines.forEach((line) => {
    const tw = pdf.getTextWidth(line)
    pdf.text(line, pageW - marginX - tw, cY)
    cY += 18
  })

  // Accent divider
  pdf.setDrawColor(brandYellow.r, brandYellow.g, brandYellow.b)
  pdf.setLineWidth(3)
  pdf.line(marginX, 76, pageW - marginX, 76)

  y = 98

  // Meta
  pdf.setTextColor(0)
  pdf.setFontSize(11)
  pdf.text(`Generated: ${new Date().toLocaleString()}`, marginX, y)
  y += 18

  // Input Assumptions (light fill)
  ensureSpace(190)
  pdf.setDrawColor(230)
  pdf.setFillColor(250)
  pdf.rect(marginX - 6, y - 22, pageW - marginX * 2 + 12, 190, "FD")

  pdf.setTextColor(brandMaroon.r, brandMaroon.g, brandMaroon.b)
  pdf.setFontSize(14)
  pdf.text("Input Assumptions", marginX, y)
  y += 12

  const leftX = marginX
  const rightX = Math.floor(pageW / 2)

  const inputsLeft: Array<[string, string]> = [
    ["Outlet Model", String(inputs.outletModel).toUpperCase()],
    ["Footfall / Day", `${Math.round(inputs.footfallPerDay)}`],
    ["Conversion Rate", `${Math.round(inputs.conversionRatePct)}%`],
    ["Average Ticket", `${currencyINR(inputs.avgTicketValue)}`],
  ]
  const inputsRight: Array<[string, string]> = [
    ["Days Open / Month", `${inputs.daysOpenPerMonth}`],
    ["Monthly Rent", `${currencyINR(inputs.monthlyRent)}`],
    ["COGS", `${Math.round(inputs.cogsPct)}%`],
    ["Staffing", `${currencyINR(inputs.staffingCost)}`],
  ]

  const startY = y
  inputsLeft.forEach(([l, v]) => { ensureSpace(28); drawPair(leftX, l, v) })
  let ySaved = y
  y = startY
  inputsRight.forEach(([l, v]) => {
    ensureSpace(28)
    pdf.setFontSize(10); pdf.setTextColor(textMuted); pdf.text(l, rightX, y)
    pdf.setFontSize(12); pdf.setTextColor(0); pdf.text(v, rightX, y + 14)
    y += 28
  })
  y = Math.max(y, ySaved)

  // CAPEX
  ensureSpace(28)
  pdf.setFontSize(10); pdf.setTextColor(textMuted); pdf.text("CAPEX Investment", marginX, y)
  pdf.setFontSize(12); pdf.setTextColor(0); pdf.text(`${currencyINR(inputs.capexInvestment)}`, marginX, y + 14)
  y += 30

  // Key Metrics (light fill)
  ensureSpace(180)
  pdf.setDrawColor(230); pdf.setFillColor(250)
  pdf.rect(marginX - 6, y - 22, pageW - marginX * 2 + 12, 180, "FD")

  pdf.setTextColor(brandMaroon.r, brandMaroon.g, brandMaroon.b)
  pdf.setFontSize(14)
  pdf.text("Key Metrics", marginX, y)
  y += 12

  const metricsLeft: Array<[string, string]> = [
    ["Net Profit / Month", `${currencyINR(results.netProfit)}`],
    ["Payback", Number.isFinite(results.paybackMonths) ? `${results.paybackMonths.toFixed(1)} months` : "N/A"],
    ["Orders / Day", `${Math.round(results.ordersPerDay)}`],
  ]
  const metricsRight: Array<[string, string]> = [
    ["Revenue / Month", `${currencyINR(results.monthlyRevenue)}`],
    ["Gross Profit", `${currencyINR(results.grossProfit)}`],
    ["Opex / Month", `${currencyINR(results.operatingExpenses)}`],
  ]

  const mStartY = y
  metricsLeft.forEach(([l, v]) => { ensureSpace(28); drawPair(leftX, l, v) })
  ySaved = y
  y = mStartY
  metricsRight.forEach(([l, v]) => {
    ensureSpace(28)
    pdf.setFontSize(10); pdf.setTextColor(textMuted); pdf.text(l, rightX, y)
    pdf.setFontSize(12); pdf.setTextColor(0); pdf.text(v, rightX, y + 14)
    y += 28
  })
  y = Math.max(y, ySaved)

  // Glossary
  ensureSpace(130)
  pdf.setTextColor(brandMaroon.r, brandMaroon.g, brandMaroon.b)
  pdf.setFontSize(14)
  pdf.text("Glossary", marginX, y)
  y += 12

  pdf.setFontSize(11); pdf.setTextColor(40)
  const points = [
    "Footfall: Daily visitors to your outlet.",
    "% Conversion: Share of visitors that place an order.",
    "Average Ticket: Average bill value per order.",
    "COGS: Ingredient costs as % of revenue.",
    "Opex: Operating expenses (rent, staff, utilities, others).",
    "Payback: Months to recover CAPEX from net profit.",
  ]
  const bullet = points.map((p) => `• ${p}`).join("\n")
  const wrapped = pdf.splitTextToSize(bullet, pageW - marginX * 2)
  wrapped.forEach((line: string) => { ensureSpace(14); pdf.text(line, marginX, y); y += 14 })

  // Footer
  ensureSpace(40)
  pdf.setDrawColor(230)
  pdf.line(marginX, pageH - 40, pageW - marginX, pageH - 40)
  pdf.setFontSize(10); pdf.setTextColor(120)
  pdf.text(`${COMPANY_NAME}  •  ${COMPANY_PHONE}  •  ${COMPANY_WEBSITE}  •  © ${new Date().getFullYear()}`, marginX, pageH - 22)

  pdf.save("chatar-patar-roi.pdf")
}


