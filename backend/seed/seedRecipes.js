const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const Recipe = require('../models/Recipe')
const recipes1000 = require('./recipes1000')
dotenv.config()

const seedRecipes = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('Connected to MongoDB Atlas')

        await Recipe.deleteMany({})
        console.log('Cleared existing recipes')

        const batchSize = 100
        let inserted = 0

        for (let i = 0; i < recipes1000.length; i += batchSize) {
            const batch = recipes1000.slice(i, i + batchSize)
            await Recipe.insertMany(batch, { ordered: false })
            inserted += batch.length
            console.log(`Inserted ${inserted}/${recipes1000.length} recipes...`)
        }

        console.log(`\n✅ Successfully seeded ${inserted} recipes!`)

        const count = await Recipe.countDocuments()
        console.log(`Total recipes in database: ${count}`)

        process.exit(0)
    } catch (error) {
        console.error('Seed error:', error.message)
        process.exit(1)
    }
}

seedRecipes()
