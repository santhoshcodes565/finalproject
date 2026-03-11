const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', required: true
    },
    orderNumber: { type: String, unique: true },
    items: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product'
        },
        name: String,
        image: String,
        price: Number,
        quantity: Number,
    }],
    deliveryAddress: {
        fullName: String, phone: String,
        addressLine1: String, city: String, pincode: String,
    },
    paymentMethod: {
        type: String,
        enum: ['card', 'upi', 'cod'],
        default: 'cod'
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'failed'],
        default: 'pending'
    },
    itemsPrice: Number,
    deliveryPrice: { type: Number, default: 0 },
    discountAmount: { type: Number, default: 0 },
    totalPrice: Number,
    status: {
        type: String,
        enum: [
            'placed', 'confirmed', 'packed',
            'out_for_delivery', 'delivered', 'cancelled'
        ],
        default: 'placed'
    },
    statusHistory: [{
        status: String,
        message: String,
        timestamp: { type: Date, default: Date.now }
    }],
    estimatedDelivery: Date,
    deliveryAgent: {
        name: String, phone: String, rating: Number
    },
    isAIOrder: { type: Boolean, default: false },
    dishName: { type: String, default: '' },
}, { timestamps: true })

orderSchema.pre('save', async function (next) {
    if (!this.orderNumber) {
        const count = await mongoose.model('Order')
            .countDocuments()
        this.orderNumber = `FC-${Date.now()
            .toString().slice(-4)}-${count + 1}`
    }
    next()
})

module.exports = mongoose.model('Order', orderSchema)
