const Order = require('../models/Order')
const Cart = require('../models/Cart')
const asyncHandler = require('express-async-handler')

exports.createOrder = asyncHandler(async (req, res) => {
    const { items, deliveryAddress, paymentMethod,
        deliverySlot, isAIOrder, dishName } = req.body

    if (!items?.length) {
        res.status(400)
        throw new Error('No items in order')
    }

    const itemsPrice = items.reduce(
        (sum, i) => sum + i.price * i.quantity, 0
    )
    const deliveryPrice = itemsPrice > 500 ? 0 : 40
    const totalPrice = itemsPrice + deliveryPrice

    const order = await Order.create({
        user: req.user._id,
        items, deliveryAddress, paymentMethod,
        itemsPrice, deliveryPrice, totalPrice,
        isAIOrder: isAIOrder || false,
        dishName: dishName || '',
        statusHistory: [{
            status: 'placed',
            message: 'Order placed successfully'
        }],
        estimatedDelivery: new Date(
            Date.now() + 30 * 60 * 1000
        ),
        deliveryAgent: {
            name: 'Rahul Sharma',
            phone: '+91 98765 43210',
            rating: 4.9
        }
    })

    await Cart.findOneAndUpdate(
        { user: req.user._id },
        { items: [], promoCode: '', discount: 0 }
    )

    res.status(201).json({ success: true, order })
})

exports.getMyOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({ user: req.user._id })
        .sort({ createdAt: -1 })
    res.json({ success: true, orders })
})

exports.getOrder = asyncHandler(async (req, res) => {
    const order = await Order.findOne({
        $or: [
            { _id: req.params.id },
            { orderNumber: req.params.id }
        ],
        user: req.user._id
    })
    if (!order) {
        res.status(404)
        throw new Error('Order not found')
    }
    res.json({ success: true, order })
})

exports.cancelOrder = asyncHandler(async (req, res) => {
    const order = await Order.findOne({
        _id: req.params.id, user: req.user._id
    })
    if (!order) {
        res.status(404)
        throw new Error('Order not found')
    }
    if (['delivered', 'cancelled'].includes(order.status)) {
        res.status(400)
        throw new Error('Cannot cancel this order')
    }
    order.status = 'cancelled'
    order.statusHistory.push({
        status: 'cancelled',
        message: 'Cancelled by user'
    })
    await order.save()
    res.json({ success: true, order })
})
