const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, index: true },
    description: { type: String, default: '' },
    category: {
        type: String,
        required: true,
        enum: [
            'Vegetables', 'Fruits', 'Dairy', 'Meat', 'Bakery',
            'Beverages', 'Snacks', 'Grains', 'Pantry', 'Spices',
            'Lentils', 'Flours', 'Oils', 'Seafood', 'Frozen',
            'International', 'Organic', 'Personal Care'
        ]
    },
    price: { type: Number, required: true },
    originalPrice: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    weight: { type: String, required: true },
    stock: { type: Number, default: 100 },
    image: { type: String, required: true },
    badge: { type: String, default: '' },
    badgeColor: { type: String, default: 'green' },
    rating: { type: Number, default: 4.5 },
    numReviews: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    tags: [String],
    searchKeywords: [String],
}, { timestamps: true })

productSchema.index({
    name: 'text',
    tags: 'text',
    searchKeywords: 'text'
})

module.exports = mongoose.model('Product', productSchema)
