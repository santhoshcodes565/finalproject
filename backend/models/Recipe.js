const mongoose = require('mongoose')

const ingredientSchema = new mongoose.Schema({
    name: { type: String, required: true },
    quantity: { type: String, required: true },
    unit: { type: String, default: '' },
    estimatedPrice: { type: Number, default: 0 },
    category: { type: String, default: 'General' },
    image: { type: String, default: '' },
    isOptional: { type: Boolean, default: false },
})

const recipeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        index: true,
    },
    nameVariants: [String],
    cuisine: {
        type: String,
        enum: [
            'Indian', 'Italian', 'Chinese', 'Mexican',
            'American', 'Thai', 'Japanese', 'Mediterranean',
            'French', 'Korean', 'Lebanese', 'Greek',
            'Spanish', 'Vietnamese', 'Turkish', 'British',
            'German', 'African', 'International', 'Fusion'
        ],
        default: 'International'
    },
    category: {
        type: String,
        enum: [
            'Breakfast', 'Lunch', 'Dinner', 'Snack',
            'Dessert', 'Appetizer', 'Soup', 'Salad',
            'Beverage', 'Bread', 'Rice', 'Pasta',
            'Curry', 'Street Food', 'Healthy', 'Vegan',
            'Vegetarian', 'Non-Vegetarian', 'Seafood'
        ],
        default: 'Dinner'
    },
    ingredients: [ingredientSchema],
    totalEstimatedCost: { type: Number, default: 0 },
    servings: { type: Number, default: 2 },
    prepTime: { type: String, default: '30 mins' },
    cookTime: { type: String, default: '30 mins' },
    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
        default: 'Medium'
    },
    tags: [String],
    isPopular: { type: Boolean, default: false },
    searchCount: { type: Number, default: 0 },
}, { timestamps: true })

recipeSchema.index({
    name: 'text',
    nameVariants: 'text',
    tags: 'text',
    cuisine: 'text'
})

module.exports = mongoose.model('Recipe', recipeSchema)
