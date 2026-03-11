const Cart = require('../models/Cart')
const Product = require('../models/Product')
const asyncHandler = require('express-async-handler')

exports.getCart = asyncHandler(async (req, res) => {
    let cart = await Cart.findOne({ user: req.user._id })
    if (!cart) {
        cart = await Cart.create({ user: req.user._id, items: [] })
    }
    res.json({ success: true, cart })
})

exports.addToCart = asyncHandler(async (req, res) => {
    const { productId, quantity = 1,
        name, image, price, weight } = req.body

    let cart = await Cart.findOne({ user: req.user._id })
    if (!cart) {
        cart = await Cart.create({ user: req.user._id, items: [] })
    }

    const existing = cart.items.find(
        i => i.product?.toString() === productId
    )

    if (existing) {
        existing.quantity += quantity
    } else {
        cart.items.push({
            product: productId, name, image,
            price, weight, quantity
        })
    }

    await cart.save()
    res.json({ success: true, cart })
})

exports.updateCartItem = asyncHandler(async (req, res) => {
    const { productId, quantity } = req.body
    const cart = await Cart.findOne({ user: req.user._id })

    if (quantity <= 0) {
        cart.items = cart.items.filter(
            i => i.product?.toString() !== productId
        )
    } else {
        const item = cart.items.find(
            i => i.product?.toString() === productId
        )
        if (item) item.quantity = quantity
    }

    await cart.save()
    res.json({ success: true, cart })
})

exports.removeFromCart = asyncHandler(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id })
    cart.items = cart.items.filter(
        i => i.product?.toString() !== req.params.productId
    )
    await cart.save()
    res.json({ success: true, cart })
})

exports.clearCart = asyncHandler(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id })
    cart.items = []
    await cart.save()
    res.json({ success: true, message: 'Cart cleared' })
})

exports.applyPromo = asyncHandler(async (req, res) => {
    const codes = {
        'FRESH10': 10, 'SAVE20': 20,
        'WELCOME': 15, 'NEWUSER': 25
    }
    const discount = codes[req.body.code?.toUpperCase()]
    if (!discount) {
        res.status(400)
        throw new Error('Invalid promo code')
    }
    const cart = await Cart.findOne({ user: req.user._id })
    cart.promoCode = req.body.code.toUpperCase()
    cart.discount = discount
    await cart.save()
    res.json({
        success: true, discount,
        message: `${discount}% discount applied!`
    })
})
