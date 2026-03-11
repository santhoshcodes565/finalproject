// Recipe template data organized by cuisine
// This file contains the dish definitions; recipes1000.js uses this to generate full recipe objects

const cuisines = {
    Indian: {
        dishes: [
            // Biryani & Rice (30)
            {
                name: "Chicken Biryani", v: ["biryani", "chicken dum biryani"], cat: "Rice", diff: "Hard", prep: "30 mins", cook: "60 mins", srv: 4, pop: true, tags: ["biryani", "rice", "chicken", "non-veg"], ing: [
                    { name: "Basmati Rice", quantity: "500g", unit: "g", estimatedPrice: 110, category: "Grains" },
                    { name: "Chicken", quantity: "500g", unit: "g", estimatedPrice: 180, category: "Meat" },
                    { name: "Onions", quantity: "3 pcs", unit: "pcs", estimatedPrice: 20, category: "Vegetables" },
                    { name: "Yogurt", quantity: "200g", unit: "g", estimatedPrice: 40, category: "Dairy" },
                    { name: "Biryani Masala", quantity: "30g", unit: "g", estimatedPrice: 35, category: "Spices" },
                    { name: "Ghee", quantity: "50g", unit: "g", estimatedPrice: 55, category: "Dairy" },
                    { name: "Mint Leaves", quantity: "1 bunch", unit: "bunch", estimatedPrice: 10, category: "Vegetables" },
                    { name: "Saffron", quantity: "1g", unit: "g", estimatedPrice: 30, category: "Spices" },
                ], cost: 480
            },
            {
                name: "Mutton Biryani", v: ["gosht biryani", "lamb biryani"], cat: "Rice", diff: "Hard", prep: "40 mins", cook: "90 mins", srv: 4, pop: true, tags: ["biryani", "mutton", "rice"], ing: [
                    { name: "Basmati Rice", quantity: "500g", unit: "g", estimatedPrice: 110, category: "Grains" },
                    { name: "Mutton", quantity: "500g", unit: "g", estimatedPrice: 350, category: "Meat" },
                    { name: "Onions", quantity: "4 pcs", unit: "pcs", estimatedPrice: 25, category: "Vegetables" },
                    { name: "Yogurt", quantity: "200g", unit: "g", estimatedPrice: 40, category: "Dairy" },
                    { name: "Biryani Masala", quantity: "30g", unit: "g", estimatedPrice: 35, category: "Spices" },
                    { name: "Ghee", quantity: "80g", unit: "g", estimatedPrice: 85, category: "Dairy" },
                    { name: "Saffron", quantity: "1g", unit: "g", estimatedPrice: 30, category: "Spices" },
                ], cost: 675
            },
            {
                name: "Veg Biryani", v: ["vegetable biryani"], cat: "Rice", diff: "Medium", prep: "20 mins", cook: "40 mins", srv: 4, pop: true, tags: ["biryani", "veg", "rice"], ing: [
                    { name: "Basmati Rice", quantity: "500g", unit: "g", estimatedPrice: 110, category: "Grains" },
                    { name: "Mixed Vegetables", quantity: "400g", unit: "g", estimatedPrice: 60, category: "Vegetables" },
                    { name: "Onions", quantity: "3 pcs", unit: "pcs", estimatedPrice: 20, category: "Vegetables" },
                    { name: "Biryani Masala", quantity: "30g", unit: "g", estimatedPrice: 35, category: "Spices" },
                    { name: "Ghee", quantity: "40g", unit: "g", estimatedPrice: 45, category: "Dairy" },
                    { name: "Mint Leaves", quantity: "1 bunch", unit: "bunch", estimatedPrice: 10, category: "Vegetables" },
                ], cost: 280
            },
            {
                name: "Hyderabadi Biryani", v: ["hyderabadi dum biryani"], cat: "Rice", diff: "Hard", prep: "40 mins", cook: "60 mins", srv: 4, pop: true, tags: ["biryani", "hyderabadi", "rice"], ing: [
                    { name: "Basmati Rice", quantity: "500g", unit: "g", estimatedPrice: 110, category: "Grains" },
                    { name: "Chicken", quantity: "600g", unit: "g", estimatedPrice: 220, category: "Meat" },
                    { name: "Onions", quantity: "5 pcs", unit: "pcs", estimatedPrice: 30, category: "Vegetables" },
                    { name: "Green Chillies", quantity: "6 pcs", unit: "pcs", estimatedPrice: 10, category: "Vegetables" },
                    { name: "Yogurt", quantity: "250g", unit: "g", estimatedPrice: 45, category: "Dairy" },
                    { name: "Saffron", quantity: "2g", unit: "g", estimatedPrice: 50, category: "Spices" },
                    { name: "Ghee", quantity: "80g", unit: "g", estimatedPrice: 85, category: "Dairy" },
                ], cost: 550
            },
            {
                name: "Lucknowi Biryani", v: ["awadhi biryani"], cat: "Rice", diff: "Hard", prep: "35 mins", cook: "70 mins", srv: 4, pop: false, tags: ["biryani", "lucknowi", "rice"], ing: [
                    { name: "Basmati Rice", quantity: "500g", unit: "g", estimatedPrice: 110, category: "Grains" },
                    { name: "Chicken", quantity: "500g", unit: "g", estimatedPrice: 180, category: "Meat" },
                    { name: "Onions", quantity: "3 pcs", unit: "pcs", estimatedPrice: 20, category: "Vegetables" },
                    { name: "Cream", quantity: "100ml", unit: "ml", estimatedPrice: 40, category: "Dairy" },
                    { name: "Kewra Water", quantity: "10ml", unit: "ml", estimatedPrice: 15, category: "Spices" },
                    { name: "Ghee", quantity: "60g", unit: "g", estimatedPrice: 65, category: "Dairy" },
                ], cost: 430
            },
            {
                name: "Egg Biryani", v: ["anda biryani"], cat: "Rice", diff: "Medium", prep: "20 mins", cook: "40 mins", srv: 3, pop: false, tags: ["biryani", "egg", "rice"], ing: [
                    { name: "Basmati Rice", quantity: "400g", unit: "g", estimatedPrice: 90, category: "Grains" },
                    { name: "Eggs", quantity: "6 pcs", unit: "pcs", estimatedPrice: 42, category: "Dairy" },
                    { name: "Onions", quantity: "3 pcs", unit: "pcs", estimatedPrice: 20, category: "Vegetables" },
                    { name: "Biryani Masala", quantity: "25g", unit: "g", estimatedPrice: 30, category: "Spices" },
                    { name: "Oil", quantity: "50ml", unit: "ml", estimatedPrice: 15, category: "Oils" },
                ], cost: 197
            },
        ]
    }
}

module.exports = cuisines
