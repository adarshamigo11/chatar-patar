import { ROICalculator } from "@/components/roi-calculator"

export default function ROICalculatorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf]">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-6">
            <span className="gradient-text">ROI Calculator</span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-medium">
            Plan your investment with realistic assumptions for your city. Calculate monthly revenue, profit, and payback period.
          </p>
        </div>
        <ROICalculator />
      </div>
    </div>
  )
}


