const User = require('../models/User')
const Cart = require('../models/Cart')
const asyncHandler = require('express-async-handler')
const { sendTokenResponse } = require('../utils/generateToken')

exports.register = asyncHandler(async (req, res) => {
    const { fullName, email, password, phone } = req.body
    if (!fullName || !email || !password) {
        res.status(400)
        throw new Error('Please fill all required fields')
    }
    const exists = await User.findOne({ email })
    if (exists) {
        res.status(400)
        throw new Error('Email already registered')
    }
    const user = await User.create({
        fullName, email, password, phone
    })
    await Cart.create({ user: user._id, items: [] })
    sendTokenResponse(user, 201, res)
})

exports.login = asyncHandler(async (req, res) => {
    const { email, password } = req.body
    if (!email || !password) {
        res.status(400)
        throw new Error('Email and password required')
    }
    const user = await User.findOne({ email })
        .select('+password')
    if (!user || !(await user.comparePassword(password))) {
        res.status(401)
        throw new Error('Invalid email or password')
    }
    sendTokenResponse(user, 200, res)
})

exports.logout = asyncHandler(async (req, res) => {
    res.json({ success: true, message: 'Logged out' })
})

exports.getMe = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id)
        .populate('wishlist', 'name price image')
    res.json({ success: true, user })
})
