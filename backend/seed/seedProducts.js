const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const Product = require('../models/Product')
const User = require('../models/User')
const Cart = require('../models/Cart')
dotenv.config()

const products = [
    { name: "Organic Avocado", category: "Fruits", price: 89, originalPrice: 120, discount: 26, weight: "2 pcs", stock: 150, rating: 4.8, numReviews: 234, badge: "Fresh", badgeColor: "green", isFeatured: true, tags: ["organic", "fresh", "healthy"], searchKeywords: ["avocado", "avo", "butter fruit"], image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop" },
    { name: "Fresh Strawberries", category: "Fruits", price: 120, originalPrice: 150, discount: 20, weight: "500g", stock: 80, rating: 4.6, numReviews: 189, badge: "Popular", badgeColor: "amber", isFeatured: true, tags: ["fresh", "berry", "fruit"], searchKeywords: ["strawberry", "berries"], image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop" },
    { name: "Whole Milk", category: "Dairy", price: 65, originalPrice: 65, discount: 0, weight: "1L", stock: 200, rating: 4.9, numReviews: 456, badge: "Fresh", badgeColor: "green", isFeatured: true, tags: ["dairy", "milk", "fresh"], searchKeywords: ["milk", "doodh", "dairy"], image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop" },
    { name: "Sourdough Bread", category: "Bakery", price: 180, originalPrice: 220, discount: 18, weight: "400g", stock: 50, rating: 4.7, numReviews: 312, badge: "Sale", badgeColor: "coral", isFeatured: true, tags: ["bread", "bakery", "artisan"], searchKeywords: ["bread", "sourdough", "loaf"], image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop" },
    { name: "Basmati Rice", category: "Grains", price: 220, originalPrice: 260, discount: 15, weight: "1kg", stock: 300, rating: 4.8, numReviews: 567, badge: "Popular", badgeColor: "amber", tags: ["rice", "grains", "staple"], searchKeywords: ["rice", "basmati", "chawal"], image: "https://images.unsplash.com/photo-1536304993881-ff86e0c9e0d2?w=400&h=400&fit=crop" },
    { name: "Chicken Breast", category: "Meat", price: 280, originalPrice: 320, discount: 13, weight: "500g", stock: 100, rating: 4.5, numReviews: 198, badge: "Fresh", badgeColor: "green", tags: ["chicken", "meat", "protein"], searchKeywords: ["chicken", "murgi", "poultry", "meat"], image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&h=400&fit=crop" },
    { name: "Broccoli", category: "Vegetables", price: 45, originalPrice: 60, discount: 25, weight: "300g", stock: 120, rating: 4.4, numReviews: 143, badge: "Organic", badgeColor: "green", tags: ["vegetable", "organic", "healthy"], searchKeywords: ["broccoli", "vegetable", "green"], image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=400&fit=crop" },
    { name: "Greek Yogurt", category: "Dairy", price: 95, originalPrice: 110, discount: 14, weight: "400g", stock: 90, rating: 4.7, numReviews: 289, badge: "Popular", badgeColor: "amber", tags: ["yogurt", "dairy", "protein"], searchKeywords: ["yogurt", "curd", "dahi"], image: "https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400&h=400&fit=crop" },
    { name: "Premium Almonds", category: "Snacks", price: 340, originalPrice: 400, discount: 15, weight: "250g", stock: 200, rating: 4.9, numReviews: 678, badge: "Sale", badgeColor: "coral", tags: ["nuts", "snacks", "healthy", "dry fruit"], searchKeywords: ["almond", "badam", "nuts"], image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400&h=400&fit=crop" },
    { name: "Fresh Eggs", category: "Dairy", price: 80, originalPrice: 90, discount: 11, weight: "12 pcs", stock: 400, rating: 4.8, numReviews: 634, badge: "Fresh", badgeColor: "green", tags: ["eggs", "protein", "fresh"], searchKeywords: ["egg", "anda", "eggs"], image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&h=400&fit=crop" },
    { name: "Alphonso Mango", category: "Fruits", price: 600, originalPrice: 700, discount: 14, weight: "1kg", stock: 60, rating: 4.9, numReviews: 512, badge: "Popular", badgeColor: "amber", isFeatured: true, tags: ["mango", "fruit", "seasonal"], searchKeywords: ["mango", "aam", "alphonso"], image: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400&h=400&fit=crop" },
    { name: "Baby Spinach", category: "Vegetables", price: 35, originalPrice: 45, discount: 22, weight: "200g", stock: 150, rating: 4.5, numReviews: 167, badge: "Organic", badgeColor: "green", tags: ["spinach", "vegetable", "organic"], searchKeywords: ["spinach", "palak", "greens"], image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop" },
    { name: "Cheddar Cheese", category: "Dairy", price: 195, originalPrice: 230, discount: 15, weight: "200g", stock: 75, rating: 4.8, numReviews: 345, badge: "Popular", badgeColor: "amber", tags: ["cheese", "dairy"], searchKeywords: ["cheese", "cheddar", "paneer"], image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=400&fit=crop" },
    { name: "Cherry Tomatoes", category: "Vegetables", price: 55, originalPrice: 70, discount: 21, weight: "250g", stock: 200, rating: 4.6, numReviews: 221, badge: "Fresh", badgeColor: "green", tags: ["tomato", "vegetable", "fresh"], searchKeywords: ["tomato", "tamatar", "cherry tomato"], image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=400&fit=crop" },
    { name: "Extra Virgin Olive Oil", category: "Oils", price: 380, originalPrice: 450, discount: 16, weight: "500ml", stock: 100, rating: 4.9, numReviews: 423, badge: "Popular", badgeColor: "amber", tags: ["oil", "olive", "cooking"], searchKeywords: ["olive oil", "oil", "cooking oil"], image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop" },
    { name: "Banana", category: "Fruits", price: 40, originalPrice: 50, discount: 20, weight: "6 pcs", stock: 300, rating: 4.5, numReviews: 298, badge: "Fresh", badgeColor: "green", tags: ["banana", "fruit", "fresh"], searchKeywords: ["banana", "kela"], image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop" },
    { name: "Paneer", category: "Dairy", price: 120, originalPrice: 140, discount: 14, weight: "200g", stock: 100, rating: 4.7, numReviews: 445, badge: "Fresh", badgeColor: "green", tags: ["paneer", "dairy", "protein"], searchKeywords: ["paneer", "cottage cheese", "indian cheese"], image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=400&fit=crop" },
    { name: "Rolled Oats", category: "Grains", price: 145, originalPrice: 170, discount: 15, weight: "500g", stock: 180, rating: 4.8, numReviews: 367, badge: "Popular", badgeColor: "amber", tags: ["oats", "grains", "breakfast", "healthy"], searchKeywords: ["oats", "oatmeal", "cereal"], image: "https://images.unsplash.com/photo-1614961233913-a5113a4a34ed?w=400&h=400&fit=crop" },
    { name: "Salted Butter", category: "Dairy", price: 85, originalPrice: 95, discount: 11, weight: "100g", stock: 150, rating: 4.7, numReviews: 389, badge: "Popular", badgeColor: "amber", tags: ["butter", "dairy", "cooking"], searchKeywords: ["butter", "makhan", "ghee"], image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=400&fit=crop" },
    { name: "Orange Juice", category: "Beverages", price: 110, originalPrice: 130, discount: 15, weight: "1L", stock: 120, rating: 4.6, numReviews: 234, badge: "Fresh", badgeColor: "green", tags: ["juice", "beverage", "fresh", "orange"], searchKeywords: ["orange juice", "juice", "santra"], image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop" },
]

const seedAll = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('Connected to MongoDB Atlas')

        await Product.deleteMany({})
        await User.deleteMany({})
        console.log('Cleared existing data')

        await Product.insertMany(products)
        console.log(`✅ Seeded ${products.length} products`)

        await User.create({
            fullName: 'Admin User',
            email: 'admin@freshcart.ai',
            password: 'Admin@123456',
            role: 'admin',
        })
        console.log('✅ Created admin: admin@freshcart.ai')

        await User.create({
            fullName: 'Test User',
            email: 'test@freshcart.ai',
            password: 'Test@123456',
            role: 'user',
        })
        console.log('✅ Created test user: test@freshcart.ai')

        console.log('\n🎉 Database seeded successfully!')
        console.log('Admin: admin@freshcart.ai / Admin@123456')
        console.log('Test:  test@freshcart.ai / Test@123456')
        process.exit(0)
    } catch (error) {
        console.error('Seed error:', error)
        process.exit(1)
    }
}

seedAll()
