const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema({
    fullName: { type: String, required: true, trim: true },
    email: {
        type: String, required: true,
        unique: true, lowercase: true
    },
    password: {
        type: String, required: true,
        minlength: 6, select: false
    },
    phone: { type: String, default: '' },
    avatar: { type: String, default: '' },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    addresses: [{
        type: { type: String, default: 'Home' },
        fullName: String,
        phone: String,
        addressLine1: String,
        city: String,
        pincode: String,
        isDefault: { type: Boolean, default: false }
    }],
    wishlist: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    }],
    recentSearches: [String],
    isActive: { type: Boolean, default: true },
}, { timestamps: true })

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return
    const salt = await bcrypt.genSalt(12)
    this.password = await bcrypt.hash(this.password, salt)
})

userSchema.methods.comparePassword = async function (pwd) {
    return await bcrypt.compare(pwd, this.password)
}

module.exports = mongoose.model('User', userSchema)
