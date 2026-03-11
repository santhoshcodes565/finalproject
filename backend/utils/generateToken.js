const jwt = require('jsonwebtoken')

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE
    })
}

const sendTokenResponse = (user, statusCode, res) => {
    const token = generateToken(user._id)
    res.status(statusCode).json({
        success: true,
        token,
        user: {
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
            phone: user.phone,
        }
    })
}

module.exports = { generateToken, sendTokenResponse }
