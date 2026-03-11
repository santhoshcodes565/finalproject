const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])
const dotenv = require('dotenv')
dotenv.config()
const mongoose = require('mongoose')

console.log('Connecting to MongoDB Atlas...')
mongoose.connect(process.env.MONGODB_URI)
    .then(c => {
        console.log('✅ Connected:', c.connection.host)
        process.exit(0)
    })
    .catch(e => {
        console.error('❌ Error:', e.message)
        process.exit(1)
    })
