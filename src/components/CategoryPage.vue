<template>
  <div class="standalone-category-page">
    
    <div class="top-meta-nav">
      <router-link to="/giftcards">Gift Cards</router-link>
      <router-link to="/stores">Stores</router-link>
      <router-link to="/login">Sign up / Sign in</router-link>
    </div>



    <CatalogMenu>
  </CatalogMenu>
   <search-menu>
    </search-menu>

    <main class="catalog-container">
      
      <div class="category-header-section">
        <nav class="breadcrumbs">
          <router-link to="/">Home</router-link> / 
          <span>{{ gender === 'men' ? "Men's" : "Women's" }}</span> / 
          <span class="current">{{ categoryTitleTranslated }}</span>
        </nav>
        
        <h1 class="page-title">
          {{ gender === 'men' ? "MEN'S" : "WOMEN'S" }} {{ categoryTitleTranslated.toUpperCase() }}
        </h1>
        <div class="thin-divider"></div>
      </div>

      <div v-if="filteredProducts.length > 0" class="products-grid">
        
        <div 
          v-for="product in filteredProducts" 
          :key="product.id" 
          class="minimal-product-card"
        >
        <router-link 
        :to="{ name: 'product', params: { id: product.id } }" 
        class="product-link"
  >
          <div class="image-container">
            <img :src="product.image || 'https://placehold.co'" :alt="product.name" />
          </div>
          
          <div class="product-details">
            <h3 class="product-name">{{ product.name }}</h3>
            <p class="product-price">{{ product.price }} $</p>
          </div>
          </router-link>
        
        </div>

      </div>

      <div v-else class="empty-state">
        <p>No products found in this category.</p>
        <router-link to="/" class="btn-explore">EXPLORE ALL</router-link>
      </div>
    </main>

  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import CatalogMenu from './CatalogMenu.vue'
import SearchMenu from './SearchMenu.vue'

const route = useRoute()
const cartStore = useCartStore()

const gender = computed(() => route.params.gender || '')
const category = computed(() => route.params.category || '')

const categoryTitleTranslated = computed(() => {
  if (!category.value) return ''
  
  return category.value
})

const filteredProducts = computed(() => {
  return cartStore.products.filter(product => {
    return (
      product.gender?.toLowerCase() === gender.value.toLowerCase() &&
      product.category?.toLowerCase() === category.value.toLowerCase()
    )
  })
})
const categories = [
  'T-Shirts & Polos',
  'Shirts',
  'Hoodies & Sweatshirts',
  'Jeans & Trousers',
  'Jackets & Coats',
  'Suits'
]
const categoriesShoes = [
  'Bape',
  'NewRock',
  'MaisonMargela',
  'Alexandr McQueen',
]
const categoriesNew = [
  'MaisonMargela',
  'Zara',
  'Nike',
  'Adidas',
]
</script>

<style scoped>


.top-meta-nav {
  display: flex;
  justify-content: flex-end;
  gap: 20px;
  padding: 10px 40px;
  font-size: 11px;
  color: #666;
}
.top-meta-nav a {
  color: #555;
  text-decoration: none;
}
.top-meta-nav a:hover {
  color: #000;
}

.main-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 40px 30px 40px;
  background: #ffffff;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 50px;
}
.brand-logo {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 1px;
  text-decoration: none;
  color: #000;
}
.main-nav-links {
  display: flex;
  gap: 30px;
}
.main-nav-links a {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-decoration: none;
  color: #000;
  padding-bottom: 4px;
}
.main-nav-links a.active {
  border-bottom: 2px solid #000;
}

.search-container input {
  width: 240px;
  padding: 6px 10px;
  font-size: 12px;
  border: 1px solid #cccccc;
  outline: none;
  font-family: inherit;
}
.search-container input::placeholder {
  color: #aaa;
}

.catalog-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
}
.category-header-section {
  margin-top: 20px;
  margin-bottom: 40px;
}
.breadcrumbs {
  font-size: 11px;
  color: #777;
  margin-bottom: 40px;
}
.breadcrumbs a {
  color: #000;
  text-decoration: none;
}
.breadcrumbs .current {
  color: #777;
}

.page-title {
  text-align: center;
  font-size: 26px;
  font-weight: 500;
  letter-spacing: 2px;
  margin: 0 0 25px 0;
}
.thin-divider {
  width: 100%;
  height: 1px;
  background-color: #dddddd;
  margin-top: 30px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.minimal-product-card {
  display: flex;
  flex-direction: column;
}
.image-container {
  width: 100%;
  aspect-ratio: 3 / 4;
  background-color: #f5f5f5;
  overflow: hidden;
}
.image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.3s ease;
}
.image-container img:hover {
  opacity: 0.9;
}
.product-details {
  padding: 15px 0;
}
.product-name {
  font-size: 13px;
  font-weight: 400;
  margin: 0 0 5px 0;
  color: #222;
}
.product-price {
  font-size: 13px;
  font-weight: 600;
  margin: 0;
  color: #000;
}

.empty-state {
  text-align: center;
  padding: 100px 0;
}
.empty-state p {
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
}
.btn-explore {
  display: inline-block;
  border: 1px solid #000;
  background: none;
  color: #000;
  padding: 10px 30px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1px;
  text-decoration: none;
  transition: background 0.2s;
}
.btn-explore:hover {
  background: #000;
  color: #fff;
}
.product-link {
  text-decoration: none;
  color: inherit;
}

@media (max-width: 768px) {
  .top-meta-nav {
    justify-content: center;
    gap: 12px;
    padding: 8px 15px;
    font-size: 9px;
    flex-wrap: wrap;
  }

  .main-header {
    padding: 12px 15px 20px;
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .header-left {
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .brand-logo {
    font-size: 15px;
  }

  .main-nav-links {
    width: 100%;
    gap: 18px;
    overflow-x: auto;
    white-space: nowrap;
    padding-bottom: 5px;
    scrollbar-width: none;
  }

  .main-nav-links::-webkit-scrollbar {
    display: none;
  }

  .main-nav-links a {
    font-size: 10px;
  }

  .search-container {
    width: 100%;
  }

  .search-container input {
    width: 100%;
    box-sizing: border-box;
    padding: 9px 10px;
  }

  .catalog-container {
    padding: 0 15px;
  }

  .category-header-section {
    margin-top: 15px;
    margin-bottom: 25px;
  }

  .breadcrumbs {
    font-size: 10px;
    margin-bottom: 25px;
  }

  .page-title {
    font-size: 19px;
    letter-spacing: 1.5px;
    line-height: 1.3;
    margin-bottom: 20px;
  }

  .thin-divider {
    margin-top: 20px;
  }

  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .product-details {
    padding: 10px 0 15px;
  }

  .product-name {
    font-size: 11px;
    line-height: 1.4;
  }

  .product-price {
    font-size: 11px;
  }

  .empty-state {
    padding: 70px 0;
  }

  .empty-state p {
    font-size: 12px;
  }

  .btn-explore {
    padding: 10px 25px;
    font-size: 10px;
  }
}

@media (max-width: 480px) {
  .top-meta-nav {
    gap: 8px;
    font-size: 8px;
  }

  .main-header {
    padding: 10px 12px 15px;
  }

  .brand-logo {
    font-size: 14px;
  }

  .main-nav-links {
    gap: 15px;
  }

  .main-nav-links a {
    font-size: 9px;
  }

  .catalog-container {
    padding: 0 12px;
  }

  .breadcrumbs {
    font-size: 9px;
    margin-bottom: 20px;
  }

  .page-title {
    font-size: 17px;
    letter-spacing: 1px;
  }

  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }

  .product-details {
    padding: 8px 0 12px;
  }

  .product-name {
    font-size: 10px;
  }

  .product-price {
    font-size: 10px;
  }
}
</style>