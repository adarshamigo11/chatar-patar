# 🤖 AI Content Generation Setup Guide

## 🎯 **Current AI Setup**

### **Text Content Generation:**
- ✅ **Template System** - Pre-written content templates
- ✅ **OpenAI GPT-4** - Advanced AI text generation
- ✅ **Anthropic Claude** - Alternative AI text generation
- ✅ **Fallback System** - Always works, even without API keys

### **Image Generation:**
- ✅ **OpenAI DALL-E** - High-quality AI images
- ✅ **Replicate** - Stable Diffusion models
- ✅ **Hugging Face** - Free AI models
- ✅ **Unsplash** - Fallback stock images

## 🚀 **How to Setup AI APIs**

### **Step 1: Choose Your AI Provider**

#### **Option A: OpenAI (Recommended)**
```bash
# Get API key from: https://platform.openai.com/
OPENAI_API_KEY=sk-your-openai-api-key-here
```
**Cost:** ~$0.03 per 1K tokens
**Quality:** Excellent
**Setup:** Easy

#### **Option B: Anthropic Claude**
```bash
# Get API key from: https://console.anthropic.com/
ANTHROPIC_API_KEY=sk-ant-your-claude-api-key-here
```
**Cost:** ~$0.015 per 1K tokens
**Quality:** Excellent
**Setup:** Easy

#### **Option C: Free Options**
```bash
# Hugging Face (Free)
HUGGINGFACE_API_KEY=your-huggingface-key-here

# No API key needed - uses templates
# IMAGE_PROVIDER=fallback
```

### **Step 2: Update .env.local**

Add these lines to your `.env.local` file:

```bash
# AI Content Generation
OPENAI_API_KEY=your_openai_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# AI Image Generation
REPLICATE_API_TOKEN=your_replicate_token_here
HUGGINGFACE_API_KEY=your_huggingface_key_here
IMAGE_PROVIDER=openai
```

### **Step 3: Test AI Generation**

1. **Go to admin dashboard:** `http://localhost:3000/admin/dashboard`
2. **Click "AI Generate"**
3. **Enter a prompt:** "How to start a pani puri business"
4. **Click "Generate Content"**
5. **Check which AI provider was used**

## 🎯 **AI Providers Comparison**

### **Text Generation:**

| Provider | Cost | Quality | Speed | Setup |
|----------|------|---------|-------|-------|
| **OpenAI GPT-4** | $0.03/1K | ⭐⭐⭐⭐⭐ | Fast | Easy |
| **Anthropic Claude** | $0.015/1K | ⭐⭐⭐⭐⭐ | Fast | Easy |
| **Template System** | Free | ⭐⭐⭐ | Instant | Built-in |

### **Image Generation:**

| Provider | Cost | Quality | Speed | Setup |
|----------|------|---------|-------|-------|
| **OpenAI DALL-E** | $0.04/image | ⭐⭐⭐⭐⭐ | Fast | Easy |
| **Replicate** | $0.05/image | ⭐⭐⭐⭐ | Medium | Medium |
| **Hugging Face** | Free | ⭐⭐⭐ | Slow | Easy |
| **Unsplash** | Free | ⭐⭐⭐ | Instant | Built-in |

## 🔧 **How AI Generation Works**

### **Text Content Flow:**
1. **User enters prompt** → "How to start a pani puri business"
2. **System tries OpenAI** → If API key available
3. **Falls back to Claude** → If OpenAI fails
4. **Uses templates** → If no AI APIs available
5. **Returns formatted content** → Title, excerpt, content, tags

### **Image Generation Flow:**
1. **User requests image** → Based on content
2. **System tries preferred provider** → Based on IMAGE_PROVIDER
3. **Falls back to alternatives** → If preferred fails
4. **Uses Unsplash** → If all AI providers fail
5. **Returns image URL** → Local or remote

## 📝 **Content Types Supported**

### **Blog Posts:**
- ✅ Business guides
- ✅ Franchise information
- ✅ Street food guides
- ✅ Investment advice
- ✅ Marketing strategies

### **Content Lengths:**
- **Short:** 500 words (5 min read)
- **Medium:** 1000 words (8 min read)
- **Long:** 2000 words (12 min read)

### **Content Tones:**
- **Professional:** Business-focused
- **Casual:** Friendly and approachable
- **Friendly:** Warm and welcoming
- **Formal:** Academic style

## 🎨 **Image Generation Features**

### **Supported Prompts:**
- ✅ Food photography
- ✅ Business scenes
- ✅ Indian street food
- ✅ Restaurant interiors
- ✅ Marketing materials

### **Image Sizes:**
- **1024x1024** - Square format
- **High quality** - Suitable for web
- **Multiple formats** - PNG, JPG, WebP

## 💰 **Cost Estimation**

### **Monthly Usage Example:**
- **10 blog posts** = ~$1-3 (OpenAI)
- **10 images** = ~$0.40 (DALL-E)
- **Total:** ~$1.40-3.40/month

### **Free Alternative:**
- **Unlimited posts** = $0 (Templates)
- **Unlimited images** = $0 (Unsplash)
- **Total:** $0/month

## 🚨 **Troubleshooting**

### **Issue: "Failed to generate content"**
**Solution:**
1. Check API key in `.env.local`
2. Verify API key is valid
3. Check internet connection
4. Try fallback template system

### **Issue: "No images generated"**
**Solution:**
1. Check IMAGE_PROVIDER setting
2. Verify image API keys
3. Try different provider
4. Check fallback to Unsplash

### **Issue: "API rate limit exceeded"**
**Solution:**
1. Wait a few minutes
2. Upgrade API plan
3. Use different provider
4. Switch to template system

## 🎯 **Best Practices**

### **For Content Generation:**
1. **Be specific** in prompts
2. **Use relevant keywords**
3. **Choose appropriate length**
4. **Select suitable tone**

### **For Image Generation:**
1. **Describe the scene clearly**
2. **Include style preferences**
3. **Mention Indian context**
4. **Specify food items**

### **Cost Optimization:**
1. **Start with templates** (free)
2. **Use AI for important content**
3. **Batch generate content**
4. **Monitor API usage**

## 📊 **Usage Monitoring**

### **Check API Usage:**
- **OpenAI:** https://platform.openai.com/usage
- **Anthropic:** https://console.anthropic.com/
- **Replicate:** https://replicate.com/account

### **Track Costs:**
- Set up billing alerts
- Monitor monthly usage
- Use free tiers when possible
- Optimize prompt length

## 🎉 **Getting Started**

### **Quick Start (Free):**
1. No API keys needed
2. Use template system
3. Generate content instantly
4. Use Unsplash images

### **Advanced Setup:**
1. Get OpenAI API key
2. Add to `.env.local`
3. Restart development server
4. Test AI generation

### **Production Setup:**
1. Get all API keys
2. Set up billing
3. Configure rate limits
4. Monitor usage

## 📞 **Need Help?**

If you're having issues with AI generation:

1. **Check API keys** are correct
2. **Verify .env.local** has all keys
3. **Restart server** after adding keys
4. **Test with simple prompts**
5. **Check browser console** for errors

## 🎯 **Success Metrics**

### **Content Quality:**
- ✅ SEO optimized titles
- ✅ Engaging excerpts
- ✅ Well-structured content
- ✅ Relevant tags
- ✅ Accurate read times

### **Image Quality:**
- ✅ High resolution
- ✅ Relevant to content
- ✅ Professional appearance
- ✅ Fast loading
- ✅ Proper formatting

---

**Remember:** AI is a tool to enhance your content creation, not replace human creativity. Use it to generate ideas and structure, then add your personal touch! 🚀
