const Product = require('../models/Product')
const asyncHandler = require('express-async-handler')

exports.getProducts = asyncHandler(async (req, res) => {
    const {
        category, search, sort,
        minPrice, maxPrice, page = 1, limit = 20
    } = req.query

    const query = { isActive: true }
    if (category && category !== 'All') {
        query.category = category
    }
    if (search) {
        query.$or = [
            { name: { $regex: search, $options: 'i' } },
            { tags: { $in: [new RegExp(search, 'i')] } },
            {
                searchKeywords: {
                    $in: [new RegExp(search, 'i')]
                }
            }
        ]
    }
    if (minPrice || maxPrice) {
        query.price = {}
        if (minPrice) query.price.$gte = Number(minPrice)
        if (maxPrice) query.price.$lte = Number(maxPrice)
    }

    const sortMap = {
        'price-asc': { price: 1 },
        'price-desc': { price: -1 },
        'rating': { rating: -1 },
        'newest': { createdAt: -1 },
    }
    const sortBy = sortMap[sort] || { isFeatured: -1 }
    const skip = (Number(page) - 1) * Number(limit)

    const [products, total] = await Promise.all([
        Product.find(query).sort(sortBy)
            .skip(skip).limit(Number(limit)),
        Product.countDocuments(query)
    ])

    res.json({
        success: true, products, total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit))
    })
})

exports.getProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id)
    if (!product) {
        res.status(404)
        throw new Error('Product not found')
    }
    res.json({ success: true, product })
})

exports.searchProducts = asyncHandler(async (req, res) => {
    const { q } = req.query
    if (!q) return res.json({ success: true, products: [] })
    const products = await Product.find({
        isActive: true,
        $or: [
            { name: { $regex: q, $options: 'i' } },
            { tags: { $in: [new RegExp(q, 'i')] } },
            {
                searchKeywords: {
                    $in: [new RegExp(q, 'i')]
                }
            }
        ]
    }).limit(10)
    res.json({ success: true, products })
})

exports.createProduct = asyncHandler(async (req, res) => {
    const product = await Product.create(req.body)
    res.status(201).json({ success: true, product })
})

exports.updateProduct = asyncHandler(async (req, res) => {
    const product = await Product.findByIdAndUpdate(
        req.params.id, req.body, { new: true }
    )
    res.json({ success: true, product })
})

exports.deleteProduct = asyncHandler(async (req, res) => {
    await Product.findByIdAndUpdate(
        req.params.id, { isActive: false }
    )
    res.json({ success: true, message: 'Product removed' })
})
