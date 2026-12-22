<script setup>
import { ref, onMounted, watch } from 'vue'
import { useCartStore } from '@/stores/cart'

const props = defineProps({
  id: String
})

const cartStore = useCartStore()
const selectedSize = ref('')
const currentProduct = ref(null)
const loading = ref(true)

const loadProduct = () => {
  loading.value = true
  
  console.log("Ищем товар с ID из URL:", props.id, "Тип:", typeof props.id)
  console.log("Доступные товары в Pinia:", cartStore.products)

  const found = cartStore.products.find(p => Number(p.id) === Number(props.id))
  
  if (found) {
    console.log("Товар успешно найден:", found.name)
    currentProduct.value = {
      ...found,
      images: found.image ? [found.image] : ['https://placehold.co']
    }
  } else {
    console.error("Товар не найден в базе данных Pinia!")
    currentProduct.value = null
  }
  
  loading.value = false
}

onMounted(() => {
  loadProduct()
})

watch(() => props.id, () => {
  loadProduct()
})

const handleAddToCart = () => {
  if (!selectedSize.value) {
    alert('ПОЖАЛУЙСТА, ВЫБЕРИТЕ РАЗМЕР')
    return
  }
  cartStore.addToCart(currentProduct.value, selectedSize.value)
  alert(`Товар ${currentProduct.value.name} добавлен в корзину!`)
}
</script>
<template>
  <div class="product-page-wrapper">
    <router-link to="/" class="back-link">← BACK TO CATALOG</router-link>

    <div v-if="loading" class="state-msg">LOADING...</div>

    <div v-else-if="currentProduct" class="product-container">
      
      <div class="image-gallery">
        <img :src="currentProduct.images[0]" :alt="currentProduct.name" class="main-image" />
      </div>

      <div class="product-details">
        <h1 class="product-title">{{ currentProduct.name }}</h1>
        <p class="product-price">{{ currentProduct.price.toLocaleString() }} RUB</p>
        
        <div class="divider"></div>

        <div class="size-section">
          <p class="section-label">SELECT SIZE</p>
          <div class="size-selector">
            <label v-for="size in currentProduct.sizes" :key="size" class="size-option">
              <input 
                type="radio" 
                name="size" 
                :value="size" 
                v-model="selectedSize" 
              />
              <span class="size-box">{{ size }}</span>
            </label>
          </div>
        </div>

        <div class="description-section">
          <p class="section-label">DESCRIPTION</p>
          <p class="description-text">{{ currentProduct.description }}</p>
        </div>

        <button class="add-to-cart-btn" @click="handleAddToCart">
          ADD TO CART
        </button>
      </div>

    </div>

    <div v-else class="state-msg">PRODUCT NOT FOUND</div>
  </div>
</template>

<style scoped>
.product-page-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
  font-family: Arial, Helvetica, sans-serif;
  background-color: #ffffff;
}

.back-link {
  display: inline-block;
  color: #000000;
  text-decoration: none;
  font-size: 12px;
  letter-spacing: 1px;
  margin-bottom: 40px;
  font-weight: bold;
}

.back-link:hover {
  opacity: 0.6;
}

.product-container {
  display: flex;
  gap: 60px;
}

.image-gallery {
  flex: 1.2;
}

.main-image {
  width: 100%;
  height: auto;
  object-fit: cover;
  display: block;
}

.product-details {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-title {
  font-size: 24px;
  font-weight: 500;
  letter-spacing: 1.5px;
  margin: 0 0 15px 0;
  text-transform: uppercase;
}

.product-price {
  font-size: 18px;
  font-weight: bold;
  margin: 0 0 25px 0;
  letter-spacing: 1px;
}

.divider {
  height: 1px;
  background-color: #e5e5e5;
  width: 100%;
  margin-bottom: 30px;
}

.section-label {
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 1px;
  margin-bottom: 12px;
  color: #000000;
}

.size-section {
  margin-bottom: 35px;
}

.size-selector {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.size-option input {
  display: none;
}

.size-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 45px;
  height: 45px;
  padding: 0 10px;
  border: 1px solid #d1d1d1;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
}

.size-option input:checked + .size-box {
  background-color: #000000;
  color: #ffffff;
  border-color: #000000;
}

.size-box:hover:not(input:checked + .size-box) {
  border-color: #000000;
}

/* Описание */
.description-section {
  margin-bottom: 40px;
}

.description-text {
  font-size: 14px;
  line-height: 1.6;
  color: #4a4a4a;
  margin: 0;
}

.add-to-cart-btn {
  background-color: #000000;
  color: #ffffff;
  border: 1px solid #000000;
  padding: 18px 0;
  font-size: 14px;
  font-weight: bold;
  letter-spacing: 2px;
  cursor: pointer;
  width: 100%;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.add-to-cart-btn:hover {
  background-color: #ffffff;
  color: #000000;
}

.state-msg {
  text-align: center;
  font-size: 14px;
  letter-spacing: 2px;
  padding: 100px 0;
}

@media (max-width: 768px) {
  .product-page-wrapper {
    padding: 25px 15px;
  }

  .back-link {
    font-size: 10px;
    margin-bottom: 25px;
  }

  .product-container {
    flex-direction: column;
    gap: 30px;
  }

  .image-gallery {
    width: 100%;
  }

  .main-image {
    width: 100%;
    height: auto;
  }

  .product-details {
    width: 100%;
  }

  .product-title {
    font-size: 18px;
    line-height: 1.3;
    letter-spacing: 1px;
    margin-bottom: 10px;
  }

  .product-price {
    font-size: 15px;
    margin-bottom: 20px;
  }

  .divider {
    margin-bottom: 25px;
  }

  .section-label {
    font-size: 10px;
    margin-bottom: 10px;
  }

  .size-section {
    margin-bottom: 25px;
  }

  .size-selector {
    gap: 8px;
  }

  .size-box {
    min-width: 42px;
    height: 42px;
    padding: 0 8px;
    font-size: 12px;
  }

  .description-section {
    margin-bottom: 30px;
  }

  .description-text {
    font-size: 13px;
    line-height: 1.5;
  }

  .add-to-cart-btn {
    padding: 16px 0;
    font-size: 12px;
    letter-spacing: 1.5px;
  }

  .state-msg {
    padding: 70px 0;
    font-size: 12px;
  }
}

@media (max-width: 400px) {
  .product-page-wrapper {
    padding: 20px 12px;
  }

  .back-link {
    margin-bottom: 20px;
  }

  .product-container {
    gap: 25px;
  }

  .product-title {
    font-size: 16px;
  }

  .product-price {
    font-size: 14px;
  }

  .size-box {
    min-width: 40px;
    height: 40px;
    font-size: 11px;
  }

  .description-text {
    font-size: 12px;
  }

  .add-to-cart-btn {
    padding: 15px 0;
    font-size: 11px;
  }
}
</style>