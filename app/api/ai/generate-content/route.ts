import { NextRequest, NextResponse } from 'next/server'

interface AIGenerationRequest {
  prompt: string
  type: 'blog' | 'article' | 'social' | 'email'
  length: 'short' | 'medium' | 'long'
  tone: 'professional' | 'casual' | 'friendly' | 'formal'
}

interface AIGenerationResponse {
  content: string
  title: string
  excerpt: string
  tags: string[]
  readTime: string
  provider: string
}

// OpenAI GPT-4 Content Generation
async function generateWithOpenAI(request: AIGenerationRequest): Promise<AIGenerationResponse | null> {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) {
    console.log("OpenAI API key not found")
    return null
  }

  try {
    const systemPrompt = `You are an expert content writer specializing in street food business, franchise opportunities, and Indian cuisine. 
    
Generate high-quality, engaging content that is:
- SEO optimized
- Well-structured with headings
- Includes practical tips and actionable advice
- Uses emojis and formatting for better readability
- Targets Indian audience interested in food business

Content type: ${request.type}
Length: ${request.length}
Tone: ${request.tone}

Return the response in this JSON format:
{
  "title": "SEO optimized title",
  "excerpt": "Brief description (2-3 sentences)",
  "content": "Full formatted content with markdown",
  "tags": ["tag1", "tag2", "tag3"],
  "readTime": "X min read"
}`

    const userPrompt = `Write a comprehensive ${request.type} about: ${request.prompt}
    
Requirements:
- Make it ${request.length} length
- Use ${request.tone} tone
- Focus on practical business advice
- Include Indian context and examples
- Add relevant statistics and data
- Structure with clear headings and subheadings`

    console.log("Calling OpenAI API...")
    
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: request.length === 'long' ? 2000 : request.length === 'medium' ? 1000 : 500,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('OpenAI API error:', response.status, errorText)
      return null
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content

    if (!content) {
      console.error('No content received from OpenAI')
      return null
    }

    console.log("OpenAI response received successfully")

    // Try to parse JSON response
    try {
      const parsed = JSON.parse(content)
      return {
        ...parsed,
        provider: 'OpenAI GPT-4'
      }
    } catch {
      // If not JSON, format the content
      return {
        title: `Complete Guide: ${request.prompt}`,
        excerpt: `Comprehensive guide about ${request.prompt} with practical insights and actionable advice.`,
        content: content,
        tags: ['business', 'guide', 'entrepreneurship'],
        readTime: request.length === 'long' ? '12 min read' : request.length === 'medium' ? '8 min read' : '5 min read',
        provider: 'OpenAI GPT-4'
      }
    }
  } catch (error) {
    console.error('OpenAI generation error:', error)
    return null
  }
}

// Anthropic Claude Content Generation
async function generateWithClaude(request: AIGenerationRequest): Promise<AIGenerationResponse | null> {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    console.log("Claude API key not found")
    return null
  }

  try {
    const prompt = `You are an expert content writer specializing in street food business and Indian cuisine.

Write a comprehensive ${request.type} about: ${request.prompt}

Requirements:
- Length: ${request.length}
- Tone: ${request.tone}
- Focus on practical business advice
- Include Indian context
- Use markdown formatting
- Add emojis for better readability

Return in this format:
Title: [SEO optimized title]
Excerpt: [Brief description]
Tags: [tag1, tag2, tag3]
ReadTime: [X min read]

Content:
[Full formatted content]`

    console.log("Calling Claude API...")

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-sonnet-20240229',
        max_tokens: request.length === 'long' ? 2000 : request.length === 'medium' ? 1000 : 500,
        messages: [{ role: 'user', content: prompt }]
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Claude API error:', response.status, errorText)
      return null
    }

    const data = await response.json()
    const content = data.content?.[0]?.text

    if (!content) {
      console.error('No content received from Claude')
      return null
    }

    console.log("Claude response received successfully")

    // Parse the response
    const lines = content.split('\n')
    const title = lines.find((line: string) => line.startsWith('Title:'))?.replace('Title:', '').trim() || `Guide: ${request.prompt}`
    const excerpt = lines.find((line: string) => line.startsWith('Excerpt:'))?.replace('Excerpt:', '').trim() || `Comprehensive guide about ${request.prompt}`
    const tagsLine = lines.find((line: string) => line.startsWith('Tags:'))?.replace('Tags:', '').trim() || 'business, guide, entrepreneurship'
    const readTime = lines.find((line: string) => line.startsWith('ReadTime:'))?.replace('ReadTime:', '').trim() || '8 min read'
    
    const contentStart = lines.findIndex((line: string) => line === 'Content:')
    const actualContent = contentStart >= 0 ? lines.slice(contentStart + 1).join('\n') : content

    return {
      title,
      excerpt,
      content: actualContent,
      tags: tagsLine.split(',').map((tag: string) => tag.trim()),
      readTime,
      provider: 'Anthropic Claude'
    }
  } catch (error) {
    console.error('Claude generation error:', error)
    return null
  }
}

// Fallback template-based generation
function generateWithTemplates(request: AIGenerationRequest): AIGenerationResponse {
  console.log("Using template fallback")
  
  const templates = {
    'pani puri': {
      title: "The Ultimate Guide to Pani Puri: India's Beloved Street Food",
      excerpt: "Discover the secrets of starting a successful pani puri business. From traditional recipes to modern business strategies, learn everything you need to know about this profitable street food venture.",
      content: `# The Ultimate Guide to Pani Puri: India's Beloved Street Food

## 🎯 Introduction

**Pani Puri**, also known as **Gol Gappa**, is one of India's most beloved street food items. This crispy, hollow puri filled with spicy water, tamarind chutney, and various fillings has captured the hearts of millions across the country.

## 💰 Why Pani Puri is Perfect for Business

### 🎉 Universal Appeal
- ✅ **Loved by all ages** - From kids to seniors
- ✅ **Vegetarian-friendly** - Appeals to diverse diets
- ✅ **Affordable pricing** - Accessible to all income levels
- ✅ **Quick preparation** - High turnover potential

### 💸 High Profit Margins
- 📈 **Low ingredient costs** - High markup potential
- 📈 **High customer demand** - Consistent sales
- 📈 **Multiple price points** - Premium and budget options

## 🏗️ Starting Your Pani Puri Business

### 💰 Initial Investment Requirements

| Category | Amount Range |
|----------|--------------|
| **Equipment** | ₹50,000 - ₹1,00,000 |
| **Ingredients** | ₹10,000 - ₹20,000 |
| **Licenses** | ₹5,000 - ₹15,000 |
| **Marketing** | ₹10,000 - ₹25,000 |
| **Total** | **₹75,000 - ₹1,60,000** |

## 📍 Location Selection Strategy

### 🏢 Prime Locations
- **Shopping malls** - High foot traffic
- **Office complexes** - Corporate lunch crowd
- **Educational institutions** - Student market
- **Transportation hubs** - Commuter traffic

## 🎯 Success Factors

### 🔑 Key Success Factors
- **Quality consistency** - Same taste every time
- **Customer service** - Excellent experience
- **Location selection** - Strategic positioning
- **Operational efficiency** - Cost optimization

## 🏆 Conclusion

Pani Puri business offers excellent opportunities for entrepreneurs. With proper planning and execution, you can build a successful and profitable business in this growing industry.`,
      tags: ['pani puri', 'street food', 'indian cuisine', 'franchise', 'business'],
      readTime: '10 min read'
    },
    'franchise': {
      title: "How to Start a Successful Street Food Franchise Business",
      excerpt: "Complete guide to launching your street food franchise empire. Learn investment strategies, location selection, and proven business models for maximum profitability.",
      content: `# How to Start a Successful Street Food Franchise Business

## 🚀 Introduction

Starting a street food franchise business in India is one of the most promising entrepreneurial ventures today. With the growing demand for quality street food and the success of established brands, there's never been a better time to enter this industry.

## 💡 Why Street Food Franchising?

### 📈 Market Potential
- **Growing demand**: Street food market valued at ₹1.5+ lakh crores
- **Urbanization**: Increasing urban population driving demand
- **Lifestyle changes**: People prefer quick, affordable meals
- **Tourism**: Street food is a major tourist attraction

### 🎯 Franchise Benefits
- **Proven business model** - Tested and successful
- **Brand recognition** - Instant customer trust
- **Training and support** - Complete business guidance
- **Marketing assistance** - Professional promotion

## 💰 Investment Requirements

### 🏦 Initial Investment Breakdown

| Component | Investment Range |
|-----------|------------------|
| **Franchise fee** | ₹2 - 5 lakhs |
| **Equipment** | ₹3 - 8 lakhs |
| **Working capital** | ₹2 - 4 lakhs |
| **Total** | **₹7 - 17 lakhs** |

## 📍 Location Strategy

### 🏢 Prime Location Types
- **Shopping malls** - High foot traffic, premium customers
- **Office complexes** - Corporate lunch crowd
- **Educational institutions** - Student market
- **Transportation hubs** - Commuter traffic

## 🎯 Success Factors

### 🔑 Key Success Factors
- **Quality consistency** - Same taste every time
- **Customer service** - Excellent experience
- **Location selection** - Strategic positioning
- **Operational efficiency** - Cost optimization

## 🏆 Conclusion

Street food franchising offers excellent opportunities for entrepreneurs. With proper planning, execution, and management, you can build a successful and profitable business in this growing industry.`,
      tags: ['franchise', 'business', 'street food', 'entrepreneurship', 'investment'],
      readTime: '12 min read'
    }
  }

  const promptLower = request.prompt.toLowerCase()
  let template = templates.franchise // default

  if (promptLower.includes('pani puri') || promptLower.includes('gol gappa')) {
    template = templates['pani puri']
  } else if (promptLower.includes('franchise') || promptLower.includes('business')) {
    template = templates.franchise
  }

  return {
    ...template,
    provider: 'Template System'
  }
}

export async function POST(req: NextRequest) {
  try {
    console.log("AI Content Generation API called")
    
    const body: AIGenerationRequest = await req.json()
    
    if (!body.prompt || !body.type) {
      return NextResponse.json(
        { error: 'Missing required fields: prompt, type' },
        { status: 400 }
      )
    }

    console.log("Generating content for:", body.prompt)

    // Try AI providers in order of preference
    let result: AIGenerationResponse | null = null

    // 1. Try OpenAI first
    console.log("Trying OpenAI...")
    result = await generateWithOpenAI(body)
    
    // 2. Try Claude if OpenAI fails
    if (!result) {
      console.log("OpenAI failed, trying Claude...")
      result = await generateWithClaude(body)
    }
    
    // 3. Fallback to templates
    if (!result) {
      console.log("AI providers failed, using templates...")
      result = generateWithTemplates(body)
    }

    if (!result) {
      return NextResponse.json(
        { error: 'Failed to generate content' },
        { status: 500 }
      )
    }

    console.log("Content generated successfully with provider:", result.provider)
    return NextResponse.json(result)
  } catch (error) {
    console.error('Content generation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
