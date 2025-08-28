import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY
    
    if (!apiKey) {
      return NextResponse.json({
        success: false,
        error: 'OpenAI API key not found in environment variables',
        message: 'Please add OPENAI_API_KEY to your .env.local file'
      }, { status: 400 })
    }

    // Test the API key with a simple request
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: 'Hello! Please respond with "API key is working correctly" if you can see this message.'
          }
        ],
        max_tokens: 50,
        temperature: 0.7,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      return NextResponse.json({
        success: false,
        error: `OpenAI API error: ${response.status}`,
        details: errorData,
        message: 'Your API key might be invalid or you might have exceeded your quota'
      }, { status: response.status })
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content

    return NextResponse.json({
      success: true,
      message: 'OpenAI API key is working correctly!',
      response: content,
      model: data.model,
      usage: data.usage
    })

  } catch (error) {
    console.error('OpenAI test error:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to test OpenAI API',
      message: 'Check your internet connection and API key'
    }, { status: 500 })
  }
}

export async function GET() {
  const apiKey = process.env.OPENAI_API_KEY
  
  return NextResponse.json({
    hasApiKey: !!apiKey,
    keyPreview: apiKey ? `${apiKey.substring(0, 10)}...` : 'Not set',
    message: apiKey ? 'API key is configured' : 'API key not found in .env.local'
  })
}
