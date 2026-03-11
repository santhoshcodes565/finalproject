import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useCartStore } from '../store'

const dishData: Record<string, any[]> = {
  "chicken biryani": [
    {
      id: 201, name: "Basmati Rice", qty: "1kg",
      price: 120, category: "Grains",
      image: "https://images.unsplash.com/photo-1536304993881-ff86e0c9e0d2?w=300&h=300&fit=crop"
    },
    {
      id: 202, name: "Chicken", qty: "500g",
      price: 180, category: "Meat",
      image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=300&h=300&fit=crop"
    },
    {
      id: 203, name: "Onions", qty: "3 pcs",
      price: 20, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=300&h=300&fit=crop"
    },
    {
      id: 204, name: "Tomatoes", qty: "2 pcs",
      price: 20, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&h=300&fit=crop"
    },
    {
      id: 205, name: "Yogurt", qty: "200g",
      price: 45, category: "Dairy",
      image: "https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=300&h=300&fit=crop"
    },
    {
      id: 206, name: "Ghee", qty: "100g",
      price: 85, category: "Dairy",
      image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop"
    },
    {
      id: 207, name: "Biryani Masala", qty: "50g",
      price: 35, category: "Spices",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=300&fit=crop"
    },
    {
      id: 208, name: "Fresh Mint", qty: "1 bunch",
      price: 15, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=300&h=300&fit=crop"
    },
    {
      id: 209, name: "Saffron", qty: "1 pack",
      price: 60, category: "Spices",
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300&h=300&fit=crop"
    },
  ],
  "pasta carbonara": [
    {
      id: 210, name: "Spaghetti", qty: "400g",
      price: 80, category: "Grains",
      image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=300&h=300&fit=crop"
    },
    {
      id: 211, name: "Eggs", qty: "4 pcs",
      price: 40, category: "Dairy",
      image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=300&h=300&fit=crop"
    },
    {
      id: 212, name: "Parmesan Cheese", qty: "100g",
      price: 180, category: "Dairy",
      image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300&h=300&fit=crop"
    },
    {
      id: 213, name: "Pancetta", qty: "150g",
      price: 220, category: "Meat",
      image: "https://images.unsplash.com/photo-1607116667981-b4f0cd5c1c62?w=300&h=300&fit=crop"
    },
    {
      id: 214, name: "Black Pepper", qty: "20g",
      price: 25, category: "Spices",
      image: "https://images.unsplash.com/photo-1599909533731-39b2e92f5c32?w=300&h=300&fit=crop"
    },
    {
      id: 215, name: "Olive Oil", qty: "100ml",
      price: 95, category: "Pantry",
      image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop"
    },
  ],
  "pancakes": [
    {
      id: 216, name: "All Purpose Flour", qty: "200g",
      price: 40, category: "Grains",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=300&fit=crop"
    },
    {
      id: 217, name: "Eggs", qty: "2 pcs",
      price: 20, category: "Dairy",
      image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=300&h=300&fit=crop"
    },
    {
      id: 218, name: "Milk", qty: "250ml",
      price: 35, category: "Dairy",
      image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop"
    },
    {
      id: 219, name: "Butter", qty: "50g",
      price: 45, category: "Dairy",
      image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop"
    },
    {
      id: 220, name: "Baking Powder", qty: "10g",
      price: 15, category: "Pantry",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=300&fit=crop"
    },
    {
      id: 221, name: "Maple Syrup", qty: "100ml",
      price: 120, category: "Pantry",
      image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop"
    },
  ],
  "dal tadka": [
    {
      id: 222, name: "Toor Dal", qty: "250g",
      price: 60, category: "Lentils",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=300&fit=crop"
    },
    {
      id: 223, name: "Onions", qty: "2 pcs",
      price: 20, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=300&h=300&fit=crop"
    },
    {
      id: 224, name: "Tomatoes", qty: "2 pcs",
      price: 20, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&h=300&fit=crop"
    },
    {
      id: 225, name: "Ghee", qty: "50g",
      price: 45, category: "Dairy",
      image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop"
    },
    {
      id: 226, name: "Cumin Seeds", qty: "10g",
      price: 15, category: "Spices",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=300&fit=crop"
    },
    {
      id: 227, name: "Garlic", qty: "1 bulb",
      price: 15, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300&h=300&fit=crop"
    },
    {
      id: 228, name: "Fresh Coriander", qty: "1 bunch",
      price: 10, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=300&h=300&fit=crop"
    },
  ],
  "avocado toast": [
    {
      id: 229, name: "Sourdough Bread", qty: "4 slices",
      price: 80, category: "Bakery",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop"
    },
    {
      id: 230, name: "Avocado", qty: "2 pcs",
      price: 120, category: "Fruits",
      image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=300&h=300&fit=crop"
    },
    {
      id: 231, name: "Lemon", qty: "1 pc",
      price: 10, category: "Fruits",
      image: "https://images.unsplash.com/photo-1590502593747-42a996133562?w=300&h=300&fit=crop"
    },
    {
      id: 232, name: "Olive Oil", qty: "30ml",
      price: 40, category: "Pantry",
      image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop"
    },
    {
      id: 233, name: "Cherry Tomatoes", qty: "100g",
      price: 30, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&h=300&fit=crop"
    },
    {
      id: 234, name: "Eggs", qty: "2 pcs",
      price: 20, category: "Dairy",
      image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=300&h=300&fit=crop"
    },
  ],
  "butter chicken": [
    {
      id: 235, name: "Chicken", qty: "500g",
      price: 180, category: "Meat",
      image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=300&h=300&fit=crop"
    },
    {
      id: 236, name: "Butter", qty: "100g",
      price: 85, category: "Dairy",
      image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop"
    },
    {
      id: 237, name: "Heavy Cream", qty: "200ml",
      price: 95, category: "Dairy",
      image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop"
    },
    {
      id: 238, name: "Tomato Puree", qty: "200g",
      price: 40, category: "Pantry",
      image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&h=300&fit=crop"
    },
    {
      id: 239, name: "Garam Masala", qty: "30g",
      price: 30, category: "Spices",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=300&fit=crop"
    },
    {
      id: 240, name: "Garlic", qty: "1 bulb",
      price: 15, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300&h=300&fit=crop"
    },
    {
      id: 241, name: "Ginger", qty: "50g",
      price: 15, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1615484478243-c94e896edbae?w=300&h=300&fit=crop"
    },
    {
      id: 242, name: "Yogurt", qty: "150g",
      price: 35, category: "Dairy",
      image: "https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=300&h=300&fit=crop"
    },
  ],
  "masala dosa": [
    {
      id: 243, name: "Rice", qty: "500g",
      price: 60, category: "Grains",
      image: "https://images.unsplash.com/photo-1536304993881-ff86e0c9e0d2?w=300&h=300&fit=crop"
    },
    {
      id: 244, name: "Urad Dal", qty: "200g",
      price: 80, category: "Lentils",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=300&fit=crop"
    },
    {
      id: 245, name: "Potatoes", qty: "3 pcs",
      price: 30, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=300&fit=crop"
    },
    {
      id: 246, name: "Onions", qty: "2 pcs",
      price: 20, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=300&h=300&fit=crop"
    },
    {
      id: 247, name: "Mustard Seeds", qty: "20g",
      price: 15, category: "Spices",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=300&fit=crop"
    },
    {
      id: 248, name: "Curry Leaves", qty: "1 bunch",
      price: 10, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=300&h=300&fit=crop"
    },
    {
      id: 249, name: "Ghee", qty: "50g",
      price: 45, category: "Dairy",
      image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop"
    },
  ],
  "fried rice": [
    {
      id: 250, name: "Cooked Rice", qty: "2 cups",
      price: 40, category: "Grains",
      image: "https://images.unsplash.com/photo-1536304993881-ff86e0c9e0d2?w=300&h=300&fit=crop"
    },
    {
      id: 251, name: "Eggs", qty: "3 pcs",
      price: 30, category: "Dairy",
      image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=300&h=300&fit=crop"
    },
    {
      id: 252, name: "Mixed Vegetables", qty: "200g",
      price: 60, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300&h=300&fit=crop"
    },
    {
      id: 253, name: "Soy Sauce", qty: "50ml",
      price: 45, category: "Pantry",
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=300&fit=crop"
    },
    {
      id: 254, name: "Garlic", qty: "4 cloves",
      price: 10, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300&h=300&fit=crop"
    },
    {
      id: 255, name: "Spring Onions", qty: "1 bunch",
      price: 15, category: "Vegetables",
      image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=300&h=300&fit=crop"
    },
    {
      id: 256, name: "Sesame Oil", qty: "30ml",
      price: 80, category: "Pantry",
      image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop"
    },
  ],
}

export const AIMode = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const addToCart = useCartStore(s => s.addToCart)

  const [query, setQuery] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [dishFound, setDishFound] = useState<string | null>(null)
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())
  const [notFound, setNotFound] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)

  const suggestions = [
    'Chicken Biryani',
    'Pasta Carbonara',
    'Pancakes',
    'Dal Tadka',
    'Avocado Toast',
    'Butter Chicken',
    'Masala Dosa',
    'Fried Rice',
  ]

  const handleSearch = (searchTerm?: string) => {
    const q = (searchTerm || query).toLowerCase().trim()
    if (!q) return

    setNotFound(false)
    setResults([])
    setAddedToCart(false)

    const match = Object.keys(dishData).find(key =>
      key === q ||
      key.includes(q) ||
      q.includes(key) ||
      q.split(' ').some(word =>
        word.length > 2 && key.includes(word)
      )
    )

    if (match) {
      const ingredients = dishData[match]
      setResults(ingredients)
      setDishFound(match)
      // Select ALL items by default
      setSelectedIds(new Set(ingredients.map(i => i.id)))
    } else {
      setNotFound(true)
      setDishFound(null)
    }
  }

  useEffect(() => {
    const dish = searchParams.get('dish')
    if (dish) {
      setQuery(dish)
      // Inline search to avoid stale closure
      const q = dish.toLowerCase().trim()
      if (!q) return
      const match = Object.keys(dishData).find(key =>
        key === q ||
        key.includes(q) ||
        q.includes(key) ||
        q.split(' ').some(word =>
          word.length > 2 && key.includes(word)
        )
      )
      if (match) {
        const ingredients = dishData[match]
        setResults(ingredients)
        setDishFound(match)
        setSelectedIds(new Set(ingredients.map((i: any) => i.id)))
        setNotFound(false)
      } else {
        setNotFound(true)
        setResults([])
        setDishFound(null)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  const toggleItem = (id: number) => {
    const next = new Set(selectedIds)
    if (next.has(id)) {
      next.delete(id)
    } else {
      next.add(id)
    }
    setSelectedIds(next)
  }

  const selectedItems = results.filter(
    r => selectedIds.has(r.id)
  )

  const totalPrice = selectedItems.reduce(
    (sum, item) => sum + item.price, 0
  )

  const handleAddAllToCart = () => {
    selectedItems.forEach(item => {
      addToCart({
        id: item.id.toString(),
        name: item.name,
        price: item.price,
        image: item.image,
        category: item.category,
        weight: item.qty,
        originalPrice: item.price,
        description: `Fresh ${item.name} for your home cooked ${dishFound}`,
        rating: 4.5,
        reviews: 0,
        freshBadge: true,
      })
    })
    setAddedToCart(true)
    setTimeout(() => {
      navigate('/cart')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] pb-32">

      {/* HERO */}
      <div className="text-center pt-16 pb-10 px-8">
        <span className="bg-[#E8A027]/10 text-[#E8A027] 
          text-sm px-4 py-1.5 rounded-full font-medium">
          ✦ AI-Powered Shopping
        </span>
        <h1 className="font-display text-5xl md:text-6xl 
          text-[#1A3C2E] mt-6 leading-tight">
          What do you want to cook?
        </h1>
        <p className="text-[#6B6560] mt-4 text-lg 
          max-w-lg mx-auto">
          Enter any dish name &mdash; I will instantly find all
          the groceries you need and add them to your cart.
        </p>
      </div>

      {/* SEARCH */}
      <div className="max-w-2xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-md p-4">
          <div className="flex gap-3">
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') handleSearch()
              }}
              placeholder="e.g. Chicken Biryani, Dal Tadka, Pasta..."
              className="flex-1 border border-[#E8E4DF] 
                rounded-full px-5 py-3 text-[#1A3C2E]
                focus:outline-none focus:border-[#1A3C2E]
                text-base"
            />
            <button
              onClick={() => handleSearch()}
              className="bg-[#1A3C2E] text-white rounded-full 
                px-7 py-3 font-semibold hover:bg-[#2d6b4f] 
                transition-colors whitespace-nowrap
                active:scale-95">
              Find &rarr;
            </button>
          </div>

          {/* Suggestion chips */}
          <div className="flex flex-wrap gap-2 mt-4">
            {suggestions.map(s => (
              <button
                key={s}
                onClick={() => {
                  setQuery(s)
                  handleSearch(s)
                }}
                className="border border-[#E8E4DF] 
                  rounded-full px-4 py-1.5 text-sm 
                  text-[#6B6560] cursor-pointer
                  hover:bg-[#1A3C2E] hover:text-white 
                  hover:border-[#1A3C2E] transition-all">
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* NOT FOUND STATE */}
      {notFound && (
        <div className="text-center py-16 px-8">
          <div className="text-6xl">&#129300;</div>
          <h3 className="font-display text-2xl 
            text-[#1A3C2E] mt-4">
            Dish not found
          </h3>
          <p className="text-[#6B6560] mt-2">
            Try: Chicken Biryani, Pasta Carbonara,
            Pancakes, Dal Tadka, Butter Chicken,
            Masala Dosa or Fried Rice
          </p>
        </div>
      )}

      {/* RESULTS */}
      {results.length > 0 && (
        <div className="max-w-6xl mx-auto px-6 mt-10">

          {/* Dish header */}
          <div className="bg-white rounded-2xl p-6 
            border-l-4 border-[#E8A027] shadow-sm mb-8
            flex flex-col md:flex-row 
            justify-between items-start md:items-center gap-4">
            <div>
              <h2 className="font-display text-3xl 
                text-[#1A3C2E] capitalize">
                {dishFound}
              </h2>
              <p className="text-[#6B6560] mt-1">
                {results.length} ingredients found &mdash;
                all added to your selection
              </p>
            </div>
            <span className="bg-[#1A3C2E]/10 
              text-[#1A3C2E] rounded-full px-4 py-2 
              text-sm font-medium whitespace-nowrap">
              &#10003; {selectedIds.size} of {results.length} selected
            </span>
          </div>

          {/* Ingredient cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 
            lg:grid-cols-4 gap-5">
            {results.map(item => {
              const isSelected = selectedIds.has(item.id)
              return (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`bg-white rounded-2xl 
                    overflow-hidden cursor-pointer 
                    transition-all duration-200
                    ${isSelected
                      ? 'border-2 border-[#E8A027] shadow-md'
                      : 'border border-[#E8E4DF] opacity-50'
                    }`}>

                  {/* Image */}
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={e => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&h=300&fit=crop"
                      }}
                      className="w-full h-40 object-cover"
                    />
                    {isSelected && (
                      <span className="absolute top-2 right-2 
                        bg-[#1A3C2E] text-white rounded-full 
                        w-7 h-7 flex items-center justify-center 
                        text-sm font-bold shadow-md">
                        &#10003;
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <p className="font-semibold 
                      text-[#1A3C2E] text-sm leading-snug">
                      {item.name}
                    </p>
                    <p className="text-[#E8A027] text-xs 
                      font-medium mt-1">
                      {item.qty}
                    </p>
                    <p className="font-bold text-[#1A3C2E] 
                      text-xl mt-2">
                      &#8377;{item.price}
                    </p>
                    <p className="text-xs text-[#6B6560] mt-1">
                      {isSelected
                        ? '&#10003; Selected &mdash; tap to remove'
                        : 'Tap to add back'}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* STICKY BOTTOM BAR */}
      {results.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 
          bg-white border-t border-[#E8E4DF]
          shadow-[0_-4px_20px_rgba(0,0,0,0.08)]
          px-6 py-4">
          <div className="max-w-6xl mx-auto flex 
            items-center justify-between gap-4">

            <div>
              <p className="font-semibold text-[#1A3C2E]">
                &#128722; {selectedIds.size} items selected
              </p>
              <p className="text-xs text-[#6B6560] mt-0.5">
                Tap any item to deselect
              </p>
            </div>

            <p className="font-display text-2xl 
              text-[#1A3C2E] font-bold hidden md:block">
              &#8377;{totalPrice} total
            </p>

            <button
              onClick={handleAddAllToCart}
              disabled={selectedIds.size === 0}
              className={`rounded-full px-8 py-3 
                font-semibold text-white transition-all
                active:scale-95 whitespace-nowrap
                ${addedToCart
                  ? 'bg-green-600'
                  : selectedIds.size === 0
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-[#1A3C2E] hover:bg-[#2d6b4f]'
                }`}>
              {addedToCart
                ? '&#10003; Added! Going to cart...'
                : `Add ${selectedIds.size} items to Cart \u2192`}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
