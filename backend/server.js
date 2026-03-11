const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const { errorHandler, notFound } =
    require('./middleware/errorMiddleware')

dotenv.config()
connectDB()

const app = express()

app.use(helmet())
app.use(cors({
    origin: process.env.CLIENT_URL ||
        'http://localhost:3000',
    credentials: true
}))
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev'))

app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/products', require('./routes/productRoutes'))
app.use('/api/cart', require('./routes/cartRoutes'))
app.use('/api/orders', require('./routes/orderRoutes'))
app.use('/api/ai', require('./routes/aiRoutes'))

app.get('/api/health', (req, res) => {
    res.json({
        status: '✅ Running',
        message: 'FreshCart AI Backend',
        timestamp: new Date().toISOString(),
        gemini: process.env.GEMINI_API_KEY
            ? '✅ Connected' : '❌ Missing API Key'
    })
})

app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`\n🚀 Server running on port ${PORT}`)
    console.log(`📡 API: http://localhost:${PORT}/api`)
    console.log(`🤖 Gemini AI: ${process.env.GEMINI_API_KEY
            ? 'Connected ✅' : 'Add API key ❌'
        }`)
})
