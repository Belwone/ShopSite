import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

const sizes = ['XS', 'S', 'M', 'L', 'XL']
const baseProducts = [
  { name: 'Slim-Fit Knit Polo Shirt', price: 3500, gender: 'men', category: 'T-Shirts & Polos', image: '/images/p1.jpg' },
  { name: 'Linen Blend Resort Shirt', price: 4200, gender: 'men', category: 'Shirts', image: '/images/p1.jpg' },
  { name: 'Chino Shorts', price: 2900, gender: 'men', category: 'Jeans & Trousers', image: '/images/p2.jpg' },
  { name: 'Cotton Essential Tee', price: 1900, gender: 'men', category: 'T-Shirts & Polos', image: '/images/p2.jpg' },
  { name: 'Relaxed Oxford Shirt', price: 3900, gender: 'men', category: 'Shirts', image: '/images/p1.jpg' },
  { name: 'Heavyweight Crew Sweatshirt', price: 4600, gender: 'men', category: 'Hoodies & Sweatshirts', image: '/images/p3.jpg' },
  { name: 'Straight-Leg Denim', price: 5200, gender: 'men', category: 'Jeans & Trousers', image: '/images/p2.jpg' },
  { name: 'Utility Overshirt', price: 6800, gender: 'men', category: 'Jackets & Coats', image: '/images/p1.jpg' },
  { name: 'Tailored Wool-Blend Blazer', price: 12500, gender: 'men', category: 'Suits', image: '/images/p3.jpg' },
  { name: 'Ribbed Cotton Tank', price: 1600, gender: 'women', category: 'T-Shirts & Polos', image: '/images/p4.jpg' },
  { name: 'Relaxed Linen Shirt', price: 4100, gender: 'women', category: 'Shirts', image: '/images/p4.jpg' },
  { name: 'Soft Touch Hoodie', price: 4900, gender: 'women', category: 'Hoodies & Sweatshirts', image: '/images/p3.jpg' },
  { name: 'Wide-Leg Tailored Trousers', price: 5700, gender: 'women', category: 'Jeans & Trousers', image: '/images/p3.jpg' },
  { name: 'Classic Straight Jeans', price: 5300, gender: 'women', category: 'Jeans & Trousers', image: '/images/p4.jpg' },
  { name: 'Cropped Trench Coat', price: 11900, gender: 'women', category: 'Jackets & Coats', image: '/images/p3.jpg' },
  { name: 'Relaxed Single-Breasted Suit', price: 13900, gender: 'women', category: 'Suits', image: '/images/p4.jpg' },
  { name: 'Everyday Cotton Tee', price: 1800, gender: 'women', category: 'T-Shirts & Polos', image: '/images/p4.jpg' },
  { name: 'Knit Button Cardigan', price: 6200, gender: 'women', category: 'Hoodies & Sweatshirts', image: '/images/p3.jpg' },
  { name: 'Minimal Leather Sneakers', price: 7900, gender: 'shoes', category: 'NewRock', image: '/images/p2.jpg' },
  { name: 'Retro Court Sneakers', price: 6900, gender: 'shoes', category: 'Nike', image: '/images/p1.jpg' },
  { name: 'Runner Mesh Trainers', price: 7400, gender: 'shoes', category: 'Adidas', image: '/images/p2.jpg' },
  { name: 'Chunky Sole Boots', price: 9900, gender: 'shoes', category: 'Bape', image: '/images/p3.jpg' },
  { name: 'Leather Low-Top Sneakers', price: 15900, gender: 'shoes', category: 'MaisonMargela', image: '/images/p4.jpg' },
  { name: 'Statement Leather Trainers', price: 17900, gender: 'shoes', category: 'Alexandr McQueen', image: '/images/p2.jpg' },
  { name: 'Modern Essential Hoodie', price: 5400, gender: 'new', category: 'Zara', image: '/images/p3.jpg' },
  { name: 'City Runner Sneakers', price: 8200, gender: 'new', category: 'Nike', image: '/images/p2.jpg' },
  { name: 'Minimal Logo Tee', price: 2300, gender: 'new', category: 'Adidas', image: '/images/p1.jpg' },
  { name: 'Structured Shoulder Bag', price: 8900, gender: 'new', category: 'MaisonMargela', image: '/images/p4.jpg' }
]
const productsSeed = baseProducts.map((product, index) => ({
  id: index + 1,
  ...product,
  sizes: product.gender === 'shoes' ? ['39', '40', '41', '42', '43', '44'] : sizes,
  description: 'A considered everyday piece made for comfort, versatility and effortless styling. Designed to become a regular in your wardrobe.'
}))

export const useCartStore = defineStore('cart', () => {
  const products = ref(productsSeed)
  let savedItems = []
  try {
    savedItems = typeof localStorage !== 'undefined' ? JSON.parse(localStorage.getItem('clothing-cart') || '[]') : []
    if (!Array.isArray(savedItems)) savedItems = []
  } catch { savedItems = [] }
  const items = ref(savedItems)

  watch(items, newItems => {
    if (typeof localStorage !== 'undefined') localStorage.setItem('clothing-cart', JSON.stringify(newItems))
  }, { deep: true })

  const addToCart = (product, size) => {
    const existingItem = items.value.find(item => item.id === product.id && item.size === size)
    if (existingItem) existingItem.quantity++
    else items.value.push({ id: product.id, name: product.name, price: product.price, size, image: product.image, quantity: 1 })
  }
  const removeFromCart = (id, size) => { items.value = items.value.filter(item => !(item.id === id && item.size === size)) }
  const clearCart = () => { items.value = [] }
  const incrementQuantity = (id, size) => { const item = items.value.find(i => i.id === id && i.size === size); if (item) item.quantity++ }
  const decrementQuantity = (id, size) => { const item = items.value.find(i => i.id === id && i.size === size); if (item) item.quantity > 1 ? item.quantity-- : removeFromCart(id, size) }
  const totalCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const totalPrice = computed(() => items.value.reduce((sum, item) => sum + item.price * item.quantity, 0))

  return { products, items, addToCart, removeFromCart, clearCart, incrementQuantity, decrementQuantity, totalCount, totalPrice }
})
