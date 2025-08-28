import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  
  try {
    // First, try to get from localStorage (for AI generated posts)
    // Since this is server-side, we'll use a different approach
    const mockPosts = [
      {
        id: "1",
        title: "How to Start a Successful Street Food Franchise",
        excerpt: "Complete guide to starting your street food franchise business with proven strategies and tips",
        content: "Starting a street food franchise can be an exciting and profitable venture. This comprehensive guide will walk you through everything you need to know to get started.\n\n## Understanding the Market\n\nThe street food industry in India is booming, with millions of people choosing street food over traditional restaurants. This presents a huge opportunity for entrepreneurs.\n\n## Key Steps to Success\n\n1. **Market Research**: Understand your target audience and competition\n2. **Location Selection**: Choose high-traffic areas with good visibility\n3. **Menu Planning**: Create a unique menu that stands out\n4. **Quality Control**: Maintain consistent food quality\n5. **Marketing**: Build your brand and attract customers\n\n## Financial Planning\n\nStarting a street food franchise requires careful financial planning. You'll need to consider:\n\n- Initial investment costs\n- Operating expenses\n- Marketing budget\n- Emergency funds\n\n## Legal Requirements\n\nMake sure to obtain all necessary licenses and permits before starting your business. This includes:\n\n- Food safety license\n- Business registration\n- Health department permits\n- Local municipality approvals\n\n## Conclusion\n\nWith proper planning and execution, a street food franchise can be a highly profitable business venture. Focus on quality, consistency, and customer service to build a successful brand.",
        author: "Prashant Kulkarni",
        date: "March 15, 2024",
        status: "published",
        readTime: "8 min read",
        tags: "business, franchise, street food",
        imageUrl: "https://source.unsplash.com/800x600/?street-food",
        slug: "how-to-start-successful-street-food-franchise"
      },
      {
        id: "2", 
        title: "Top 10 Street Food Trends in India 2024",
        excerpt: "Discover the latest trends shaping India's street food industry and what customers are demanding",
        content: "The street food industry in India is evolving rapidly, with new trends emerging every year. Here are the top 10 trends that are shaping the industry in 2024.\n\n## 1. Fusion Street Food\n\nTraditional Indian street food is being combined with international flavors, creating unique fusion dishes that appeal to modern consumers.\n\n## 2. Health-Conscious Options\n\nMore people are looking for healthier street food options, leading to the rise of organic, gluten-free, and low-calorie street food.\n\n## 3. Digital Ordering\n\nTechnology is transforming how people order street food, with mobile apps and online ordering becoming increasingly popular.\n\n## 4. Sustainable Packaging\n\nEnvironmental concerns are driving the adoption of eco-friendly packaging materials in the street food industry.\n\n## 5. Premium Street Food\n\nHigh-quality ingredients and gourmet preparation methods are making street food more premium and expensive.\n\n## 6. Regional Specialties\n\nPeople are increasingly interested in authentic regional street food from different parts of India.\n\n## 7. Late-Night Food Culture\n\nThe late-night food culture is growing, with more street food vendors operating late into the night.\n\n## 8. Social Media Influence\n\nSocial media platforms are playing a crucial role in promoting street food vendors and their unique offerings.\n\n## 9. Food Safety Standards\n\nImproved food safety standards and hygiene practices are becoming more important to consumers.\n\n## 10. Delivery Services\n\nFood delivery platforms are partnering with street food vendors to reach more customers.\n\n## Conclusion\n\nThese trends indicate that the street food industry in India is becoming more sophisticated and customer-focused. Vendors who adapt to these trends will be more likely to succeed in the competitive market.",
        author: "Anita Patel",
        date: "March 10, 2024", 
        status: "published",
        readTime: "6 min read",
        tags: "trends, street food, india",
        imageUrl: "https://source.unsplash.com/800x600/?indian-food",
        slug: "top-10-street-food-trends-india-2024"
      },
      {
        id: "3",
        title: "Franchise vs Independent Restaurant: Which is Better?",
        excerpt: "Detailed comparison of franchise model vs independent restaurant business for entrepreneurs",
        content: "When starting a food business, one of the biggest decisions you'll face is whether to go with a franchise model or start an independent restaurant. Both options have their pros and cons.\n\n## Franchise Model\n\n### Advantages:\n- Established brand recognition\n- Proven business model\n- Training and support\n- Marketing assistance\n- Lower risk of failure\n\n### Disadvantages:\n- High initial investment\n- Ongoing franchise fees\n- Less creative control\n- Strict operational guidelines\n\n## Independent Restaurant\n\n### Advantages:\n- Complete creative control\n- No franchise fees\n- Unique brand identity\n- Flexibility in operations\n- Lower initial investment\n\n### Disadvantages:\n- Higher risk of failure\n- Need to build brand from scratch\n- Limited support system\n- More challenging marketing\n\n## Making the Decision\n\nConsider these factors when choosing:\n\n1. **Budget**: Franchises require more upfront capital\n2. **Experience**: Beginners may benefit from franchise support\n3. **Goals**: Creative entrepreneurs prefer independence\n4. **Market**: Research your local market conditions\n5. **Timeline**: Franchises can start faster\n\n## Conclusion\n\nThe choice between franchise and independent restaurant depends on your personal goals, budget, and experience level. Both can be successful with proper planning and execution.",
        author: "Rajesh Sharma",
        date: "March 5, 2024",
        status: "draft",
        readTime: "10 min read",
        tags: "franchise, restaurant, business",
        imageUrl: "https://source.unsplash.com/800x600/?restaurant",
        slug: "franchise-vs-independent-restaurant-which-better"
      }
    ]

    // Add some common AI generated post patterns
    const aiGeneratedPosts = [
      {
        id: "ai-1",
        title: "Complete Guide to Chole Chawal",
        excerpt: "Learn how to make the perfect chole chawal with authentic Indian spices and techniques",
        content: "Chole Chawal is one of the most popular street food dishes in India. This complete guide will teach you everything you need to know to make the perfect chole chawal at home.\n\n## Ingredients You'll Need\n\n### For Chole (Chickpeas):\n- 2 cups dried chickpeas\n- 2 onions, finely chopped\n- 2 tomatoes, pureed\n- Ginger-garlic paste\n- Spices: garam masala, coriander powder, cumin powder\n- Oil and ghee\n\n### For Rice:\n- 2 cups basmati rice\n- Whole spices: bay leaf, cardamom, cinnamon\n- Salt to taste\n\n## Step-by-Step Instructions\n\n### 1. Preparing the Chickpeas\n\n1. Soak the chickpeas overnight in water\n2. Pressure cook with salt until soft\n3. Drain and set aside\n\n### 2. Making the Gravy\n\n1. Heat oil in a pan\n2. Add chopped onions and sauté until golden\n3. Add ginger-garlic paste and cook for 2 minutes\n4. Add tomato puree and cook until oil separates\n5. Add all the spices and cook for 1 minute\n6. Add the cooked chickpeas and simmer for 10 minutes\n\n### 3. Preparing the Rice\n\n1. Wash and soak basmati rice for 30 minutes\n2. Heat ghee in a pan\n3. Add whole spices and sauté\n4. Add rice and water\n5. Cook until done\n\n## Tips for Perfect Chole Chawal\n\n- Use fresh spices for better flavor\n- Don't skip the overnight soaking of chickpeas\n- Cook on low flame for better taste\n- Serve hot with onion and lemon\n\n## Conclusion\n\nWith this guide, you can make restaurant-quality chole chawal at home. The key is patience and using the right spices in the correct proportions.",
        author: "AI Generated",
        date: new Date().toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        status: "published",
        readTime: "5 min read",
        tags: "chole chawal, indian food, recipe, street food",
        imageUrl: "https://source.unsplash.com/800x600/?chole-chawal",
        slug: "complete-guide-chole-chawal"
      },
      {
        id: "ai-2",
        title: "Complete Guide to Daal Makhni",
        excerpt: "Master the art of making creamy and delicious daal makhni with this comprehensive guide",
        content: "Daal Makhni is a rich and creamy lentil dish that's a favorite in Indian cuisine. This guide will help you make the perfect daal makhni that's restaurant-quality.\n\n## What is Daal Makhni?\n\nDaal Makhni is made from black lentils (urad dal) and kidney beans (rajma) cooked together with cream and butter. It's slow-cooked to achieve a rich, creamy texture.\n\n## Ingredients\n\n### Main Ingredients:\n- 1 cup black lentils (urad dal)\n- 1/4 cup kidney beans (rajma)\n- 2 onions, finely chopped\n- 2 tomatoes, pureed\n- Ginger-garlic paste\n- Cream and butter\n\n### Spices:\n- Garam masala\n- Red chili powder\n- Coriander powder\n- Cumin powder\n- Kasoori methi\n\n## Cooking Method\n\n### Step 1: Soaking\n1. Soak black lentils and kidney beans overnight\n2. Drain and rinse thoroughly\n\n### Step 2: Pressure Cooking\n1. Add soaked lentils to pressure cooker\n2. Add water and salt\n3. Cook for 4-5 whistles\n4. Let it cool naturally\n\n### Step 3: Making the Gravy\n1. Heat butter in a pan\n2. Add chopped onions and sauté\n3. Add ginger-garlic paste\n4. Add tomato puree and cook\n5. Add all spices and cook\n\n### Step 4: Final Cooking\n1. Add cooked lentils to the gravy\n2. Add cream and butter\n3. Simmer for 20-30 minutes\n4. Add kasoori methi at the end\n\n## Tips for Perfect Daal Makhni\n\n- Slow cooking is the key\n- Don't skip the cream and butter\n- Use fresh spices\n- Cook until the lentils are completely soft\n- Add kasoori methi for authentic flavor\n\n## Serving Suggestions\n\nServe hot with:\n- Naan or roti\n- Jeera rice\n- Onion and lemon\n- Pickle and raita\n\n## Conclusion\n\nMaking perfect daal makhni requires patience and the right technique. Follow this guide and you'll have a restaurant-quality dish at home.",
        author: "AI Generated",
        date: new Date().toLocaleDateString('en-US', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        }),
        status: "published",
        readTime: "6 min read",
        tags: "daal makhni, indian food, recipe, lentils",
        imageUrl: "https://source.unsplash.com/800x600/?dal-makhani",
        slug: "complete-guide-daal-makhni"
      }
    ]

    // Combine all posts
    const allPosts = [...mockPosts, ...aiGeneratedPosts]
    
    // Find the post by slug
    const post = allPosts.find((p) => p.slug === slug)
    
    if (!post) {
      return NextResponse.json({ error: "Blog post not found" }, { status: 404 })
    }
    
    return NextResponse.json(post)
  } catch (error) {
    console.error("Error fetching blog post:", error)
    return NextResponse.json({ error: "Failed to fetch blog post" }, { status: 500 })
  }
}
