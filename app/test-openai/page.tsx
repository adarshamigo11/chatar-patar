"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, XCircle, Loader2 } from "lucide-react"

export default function TestOpenAIPage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const testApiKey = async () => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch('/api/test-openai', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      })

      const data = await response.json()

      if (data.success) {
        setResult(data)
      } else {
        setError(data.message || 'API test failed')
      }
    } catch (err) {
      setError('Failed to test API key. Check your internet connection.')
    } finally {
      setLoading(false)
    }
  }

  const checkApiKeyStatus = async () => {
    try {
      const response = await fetch('/api/test-openai')
      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError('Failed to check API key status')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fffef5] to-[#fff9bf] p-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">OpenAI API Key Test</CardTitle>
            <p className="text-gray-600">Test if your ChatGPT API key is working correctly</p>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* API Key Status */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">API Key Status</h3>
              <Button onClick={checkApiKeyStatus} variant="outline" size="sm">
                Check API Key Status
              </Button>
            </div>

            {/* Test API Key */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Test API Key</h3>
              <p className="text-sm text-gray-600 mb-4">
                This will send a test request to OpenAI to verify your API key works.
              </p>
              <Button 
                onClick={testApiKey} 
                disabled={loading}
                className="w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Testing API Key...
                  </>
                ) : (
                  'Test OpenAI API Key'
                )}
              </Button>
            </div>

            {/* Results */}
            {result && (
              <div className={`p-4 rounded-lg ${
                result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
              }`}>
                <div className="flex items-center mb-2">
                  {result.success ? (
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600 mr-2" />
                  )}
                  <h3 className="font-semibold">
                    {result.success ? 'Success!' : 'Error'}
                  </h3>
                </div>
                
                <p className="text-sm mb-2">{result.message}</p>
                
                {result.response && (
                  <div className="bg-white p-3 rounded border">
                    <p className="text-sm font-medium">AI Response:</p>
                    <p className="text-sm">{result.response}</p>
                  </div>
                )}
                
                {result.usage && (
                  <div className="mt-2 text-xs text-gray-500">
                    <p>Tokens used: {result.usage.total_tokens}</p>
                    <p>Model: {result.model}</p>
                  </div>
                )}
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
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Setup Instructions</h3>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Add your OpenAI API key to <code className="bg-yellow-100 px-1 rounded">.env.local</code></li>
                <li>Format: <code className="bg-yellow-100 px-1 rounded">OPENAI_API_KEY=sk-your-key-here</code></li>
                <li>Restart your development server</li>
                <li>Click "Test OpenAI API Key" above</li>
              </ol>
            </div>

            {/* Next Steps */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Next Steps</h3>
              <p className="text-sm mb-2">Once your API key is working:</p>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Go to <code className="bg-green-100 px-1 rounded">/admin/dashboard</code></li>
                <li>Click "AI Generate"</li>
                <li>Enter a prompt like "How to start a pani puri business"</li>
                <li>Enjoy AI-generated content!</li>
              </ol>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  )
}
