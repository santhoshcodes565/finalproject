const { GoogleGenerativeAI } = require('@google/generative-ai')
const Recipe = require('../models/Recipe')
const Product = require('../models/Product')
const asyncHandler = require('express-async-handler')

const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
)

// ─────────────────────────────────
// POST /api/ai/ingredients
// Main feature: dish name → groceries
// ─────────────────────────────────
exports.getIngredients = asyncHandler(async (req, res) => {
    const { dish, servings = 2 } = req.body

    if (!dish) {
        res.status(400)
        throw new Error('Dish name is required')
    }

    // STEP 1: Search in local recipe database first
    const dishLower = dish.toLowerCase().trim()
    let recipe = await Recipe.findOne({
        $or: [
            { name: { $regex: dishLower, $options: 'i' } },
            {
                nameVariants: {
                    $in: [new RegExp(dishLower, 'i')]
                }
            },
            { tags: { $in: [new RegExp(dishLower, 'i')] } }
        ]
    })

    let ingredients = []
    let source = 'database'

    if (recipe) {
        // Found in database
        ingredients = recipe.ingredients
        recipe.searchCount += 1
        await recipe.save()
        console.log(`Found "${dish}" in recipe database`)
    } else {
        // STEP 2: Not in database — use Gemini AI
        console.log(`"${dish}" not in DB — asking Gemini...`)
        source = 'gemini'

        try {
            const model = genAI.getGenerativeModel({
                model: 'gemini-1.5-flash'
            })

            const prompt = `
You are a grocery shopping assistant.
The user wants to cook: "${dish}" for ${servings} people.

Return ONLY a valid JSON object with this exact structure:
{
  "dishName": "exact dish name",
  "cuisine": "cuisine type",
  "servings": ${servings},
  "ingredients": [
    {
      "name": "ingredient name",
      "quantity": "amount needed",
      "unit": "g/ml/pcs/cups",
      "estimatedPrice": price in Indian Rupees as number,
      "category": "Vegetables/Fruits/Dairy/Meat/Grains/Spices/Pantry/Bakery/Beverages",
      "isOptional": false
    }
  ],
  "totalEstimatedCost": total price as number
}

Rules:
- Give realistic Indian grocery quantities
- Prices in Indian Rupees (₹)
- 6 to 15 ingredients maximum
- Only common grocery store items
- No cooking equipment
- Return ONLY the JSON, no other text
`

            const result = await model.generateContent(prompt)
            const response = await result.response
            let text = response.text()

            // Clean response
            text = text.replace(/```json/g, '')
                .replace(/```/g, '').trim()

            const parsed = JSON.parse(text)
            ingredients = parsed.ingredients

            // Save new recipe to database for future use
            const newRecipe = await Recipe.create({
                name: parsed.dishName || dish,
                nameVariants: [dish, dishLower],
                cuisine: parsed.cuisine || 'International',
                ingredients: ingredients,
                totalEstimatedCost: parsed.totalEstimatedCost || 0,
                servings: servings,
                tags: [dishLower, parsed.cuisine?.toLowerCase()],
                searchCount: 1,
            })
            console.log(`Saved "${dish}" to recipe database`)

        } catch (geminiError) {
            console.error('Gemini error:', geminiError.message)

            // STEP 3: Fallback to basic hardcoded data
            source = 'fallback'
            ingredients = getFallbackIngredients(dishLower)

            if (!ingredients.length) {
                return res.json({
                    success: false,
                    message: `Sorry, we could not find ingredients for "${dish}". Try: Chicken Biryani, Pasta, Dal Tadka, Pancakes`,
                    suggestions: await getPopularDishes()
                })
            }
        }
    }

    // STEP 4: Try to match ingredients with real products
    const enriched = await Promise.all(
        ingredients.map(async (ingredient) => {
            const product = await Product.findOne({
                isActive: true,
                $or: [
                    { name: { $regex: ingredient.name, $options: 'i' } },
                    {
                        searchKeywords: {
                            $in: [new RegExp(
                                ingredient.name.split(' ')[0], 'i'
                            )]
                        }
                    }
                ]
            })

            return {
                id: product?._id ||
                    Math.random().toString(36).substr(2, 9),
                name: ingredient.name,
                qty: ingredient.quantity,
                unit: ingredient.unit || '',
                price: product?.price || ingredient.estimatedPrice || 50,
                category: ingredient.category || 'General',
                image: product?.image || getIngredientImage(ingredient.name),
                isOptional: ingredient.isOptional || false,
                inStock: product ? product.stock > 0 : true,
                productId: product?._id || null,
            }
        })
    )

    const totalPrice = enriched.reduce(
        (sum, i) => sum + i.price, 0
    )

    res.json({
        success: true,
        dish: recipe?.name || dish,
        servings,
        source,
        ingredients: enriched,
        totalPrice: Math.round(totalPrice),
        message: `Found ${enriched.length} ingredients for ${dish}`
    })
})

// ─────────────────────────────────
// POST /api/ai/suggest
// AI suggests dishes based on
// available ingredients
// ─────────────────────────────────
exports.suggestDishes = asyncHandler(async (req, res) => {
    const { ingredients } = req.body

    if (!ingredients?.length) {
        res.status(400)
        throw new Error('Ingredients list is required')
    }

    try {
        const model = genAI.getGenerativeModel({
            model: 'gemini-1.5-flash'
        })

        const prompt = `
Given these ingredients: ${ingredients.join(', ')}

Suggest 5 dishes that can be made.
Return ONLY valid JSON:
{
  "suggestions": [
    {
      "name": "dish name",
      "cuisine": "cuisine type",
      "missingIngredients": ["any missing key ingredients"],
      "difficulty": "Easy/Medium/Hard",
      "time": "total time"
    }
  ]
}
Return ONLY the JSON, no other text.
`
        const result = await model.generateContent(prompt)
        const response = await result.response
        let text = response.text()
            .replace(/```json/g, '').replace(/```/g, '').trim()
        const parsed = JSON.parse(text)

        res.json({ success: true, ...parsed })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'AI suggestion failed',
            error: error.message
        })
    }
})

// ─────────────────────────────────
// GET /api/ai/popular
// Get popular dish searches
// ─────────────────────────────────
exports.getPopularDishes = asyncHandler(async (req, res) => {
    const dishes = await Recipe.find({ isPopular: true })
        .sort({ searchCount: -1 })
        .limit(10)
        .select('name cuisine category searchCount')

    res.json({ success: true, dishes })
})

// ─────────────────────────────────
// GET /api/ai/search?q=biryani
// Search recipes in database
// ─────────────────────────────────
exports.searchRecipes = asyncHandler(async (req, res) => {
    const { q } = req.query
    if (!q) return res.json({ success: true, recipes: [] })

    const recipes = await Recipe.find({
        $or: [
            { name: { $regex: q, $options: 'i' } },
            { tags: { $in: [new RegExp(q, 'i')] } },
            { nameVariants: { $in: [new RegExp(q, 'i')] } }
        ]
    })
        .select('name cuisine category difficulty prepTime')
        .limit(10)

    res.json({ success: true, recipes })
})

// ─────────────────────────────────
// Helper functions
// ─────────────────────────────────

async function getPopularDishes() {
    const dishes = await Recipe.find({ isPopular: true })
        .limit(8).select('name')
    return dishes.map(d => d.name)
}

function getFallbackIngredients(dish) {
    const fallback = {
        "chicken biryani": [
            { name: "Basmati Rice", quantity: "1kg", estimatedPrice: 120, category: "Grains" },
            { name: "Chicken", quantity: "500g", estimatedPrice: 180, category: "Meat" },
            { name: "Onions", quantity: "3 pcs", estimatedPrice: 20, category: "Vegetables" },
            { name: "Tomatoes", quantity: "2 pcs", estimatedPrice: 20, category: "Vegetables" },
            { name: "Yogurt", quantity: "200g", estimatedPrice: 45, category: "Dairy" },
            { name: "Biryani Masala", quantity: "50g", estimatedPrice: 35, category: "Spices" },
            { name: "Ghee", quantity: "100g", estimatedPrice: 85, category: "Dairy" },
        ],
        "pasta carbonara": [
            { name: "Spaghetti", quantity: "400g", estimatedPrice: 80, category: "Grains" },
            { name: "Eggs", quantity: "4 pcs", estimatedPrice: 40, category: "Dairy" },
            { name: "Parmesan", quantity: "100g", estimatedPrice: 180, category: "Dairy" },
            { name: "Olive Oil", quantity: "50ml", estimatedPrice: 60, category: "Pantry" },
        ],
        "dal tadka": [
            { name: "Toor Dal", quantity: "250g", estimatedPrice: 60, category: "Lentils" },
            { name: "Onions", quantity: "2 pcs", estimatedPrice: 20, category: "Vegetables" },
            { name: "Tomatoes", quantity: "2 pcs", estimatedPrice: 20, category: "Vegetables" },
            { name: "Ghee", quantity: "50g", estimatedPrice: 45, category: "Dairy" },
            { name: "Garlic", quantity: "1 bulb", estimatedPrice: 15, category: "Vegetables" },
        ],
    }
    const key = Object.keys(fallback).find(k =>
        k.includes(dish) || dish.includes(k)
    )
    return fallback[key] || []
}

function getIngredientImage(name) {
    const images = {
        rice: "https://images.unsplash.com/photo-1536304993881-ff86e0c9e0d2?w=300&h=300&fit=crop",
        chicken: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=300&h=300&fit=crop",
        onion: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=300&h=300&fit=crop",
        tomato: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&h=300&fit=crop",
        egg: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=300&h=300&fit=crop",
        milk: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop",
        butter: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop",
        cheese: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300&h=300&fit=crop",
        bread: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop",
        pasta: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=300&h=300&fit=crop",
        potato: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=300&fit=crop",
        spinach: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=300&fit=crop",
        garlic: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300&h=300&fit=crop",
        oil: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop",
        flour: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=300&fit=crop",
    }
    const nameLower = name.toLowerCase()
    const key = Object.keys(images).find(k =>
        nameLower.includes(k)
    )
    return images[key] ||
        "https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&h=300&fit=crop"
}
