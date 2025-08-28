"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, XCircle, Loader2, Sparkles } from "lucide-react"

export default function TestAIPage() {
  const [prompt, setPrompt] = useState("How to start a pani puri business")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const testAIGeneration = async () => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      console.log("Testing AI generation with prompt:", prompt)
      
      const response = await fetch('/api/ai/generate-content', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: prompt,
          type: 'blog',
          length: 'medium',
          tone: 'professional'
        })
      })

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      setResult(data)
      console.log("AI generation successful:", data)
    } catch (err: any) {
      console.error("AI generation error:", err)
      setError(err.message || 'Failed to generate content')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf] p-8">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl flex items-center">
              <Sparkles className="h-6 w-6 mr-2" />
              AI Content Generation Test
            </CardTitle>
            <p className="text-gray-600">Test your ChatGPT API key with AI content generation</p>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Test Input */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Test Prompt</label>
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Enter a prompt to test AI generation..."
                  rows={3}
                />
              </div>
              
              <Button 
                onClick={testAIGeneration}
                disabled={loading || !prompt.trim()}
                className="w-full"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Testing AI Generation...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5 mr-2" />
                    Test AI Content Generation
                  </>
                )}
              </Button>
            </div>

            {/* Results */}
            {result && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center mb-4">
                  <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
                  <h3 className="text-lg font-semibold text-green-800">Success!</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-green-800">Generated with:</h4>
                    <p className="text-green-700">{result.provider}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-green-800">Title:</h4>
                    <p className="text-green-700">{result.title}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-green-800">Excerpt:</h4>
                    <p className="text-green-700">{result.excerpt}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-green-800">Tags:</h4>
                    <p className="text-green-700">{result.tags?.join(", ")}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-green-800">Read Time:</h4>
                    <p className="text-green-700">{result.readTime}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-green-800">Content Preview:</h4>
                    <div className="bg-white p-3 rounded border max-h-40 overflow-y-auto">
                      <pre className="text-sm text-green-700 whitespace-pre-wrap">
                        {result.content?.substring(0, 500)}...
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Error Display */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
                <div className="flex items-center mb-2">
                  <XCircle className="h-5 w-5 mr-2" />
                  <h3 className="font-semibold">Error</h3>
                </div>
                <p className="text-sm">{error}</p>
              </div>
            )}

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold mb-2 text-blue-800">How to Test:</h3>
              <ol className="list-decimal list-inside space-y-1 text-sm text-blue-700">
                <li>Make sure your OpenAI API key is in <code className="bg-blue-100 px-1 rounded">.env.local</code></li>
                <li>Enter a prompt like "How to start a pani puri business"</li>
                <li>Click "Test AI Content Generation"</li>
                <li>Check the results below</li>
                <li>If successful, your API key is working!</li>
              </ol>
            </div>

            {/* Next Steps */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="font-semibold mb-2 text-yellow-800">Next Steps:</h3>
              <ol className="list-decimal list-inside space-y-1 text-sm text-yellow-700">
                <li>Go to <code className="bg-yellow-100 px-1 rounded">/admin/dashboard</code></li>
                <li>Click "AI Generate"</li>
                <li>Use the improved AI content generator</li>
                <li>Create high-quality blog posts!</li>
              </ol>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  )
}
