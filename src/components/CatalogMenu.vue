<script setup>
import CartPage from './CartPage.vue';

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

<template>
    <header class="main-header">
      <div class="header-left">
        <router-link to="/" class="brand-logo">CLOTHING SHOP</router-link>
        
        <nav class="main-nav-links">
      <div class="nav-item">
        <router-link to="/" :class="{ active: gender === 'new' }">NEW</router-link>
        <div class="white-dropdown">
          <ul class="categories-list">
            <li v-for="(item, index) in categoriesNew" :key="'new-' + index" class="category-item">
              <router-link :to="{ name: 'category', params: { gender: 'new', category: item } }">
                {{ item }}
              </router-link>
            </li>
          </ul>
        </div>
      </div>
      <div class="nav-item">
        <router-link to="/" :class="{ active: gender === 'men' }">MEN'S</router-link>
        <div class="white-dropdown">
          <ul class="categories-list">
            <li v-for="(item, index) in categories" :key="'men-' + index" class="category-item">
              <router-link :to="{ name: 'category', params: { gender: 'men', category: item } }">
                {{ item }}
              </router-link>
            </li>
          </ul>
        </div>
      </div>
          <div class="nav-item">
        <router-link to="/" :class="{ active: gender === 'women' }">WOMEN'S</router-link>
        <div class="white-dropdown">
          <ul class="categories-list">
            <li v-for="(item, index) in categories" :key="'women-' + index" class="category-item">
              <router-link :to="{ name: 'category', params: { gender: 'women', category: item } }">
                {{ item }}
              </router-link>
            </li>
          </ul>
        </div>
      </div>
          <div class="nav-item">
        <router-link to="/" :class="{ active: gender === 'shoes' }">SHOES</router-link>
        <div class="white-dropdown">
          <ul class="categories-list">
            <li v-for="(item, index) in categoriesShoes" :key="'shoes-' + index" class="category-item">
              <router-link :to="{ name: 'category', params: { gender: 'shoes', category: item } }">
                {{ item }}
              </router-link>
            </li>
          </ul>
        </div>
      </div>
        </nav>
      </div>


    <!-- Кнопка корзины (будет справа) -->
    <router-link :to="'/cart'" class="cart-link">CART</router-link> 
</header>
</template>

<style>
.header-left {
  display: flex;
  align-items: center;
  gap: 50px;
}
.brand-logo {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 1px;
  text-decoration: none;
  color: #000;
}
.cart-link {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 1px;
  text-decoration: none;
  color: #000;
}


ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #ffffff;
  
  padding: 15px 20%; 
  
  border-bottom: 1px solid #e0e0e0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 40px;
}

.nav-item {
  position: relative;
  display: inline-block;
}

.nav-link {
  font-size: 22px;
  font-weight: 400;
  color: #111111;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  padding-bottom: 20px;
}
.main-header {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 40px 30px 40px;
  background: #ffffff;
  border-bottom: 1px solid #f0eeeb;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 50px;
}
.brand-logo {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 1px;
  text-decoration: none;
  color: #000;
}
.main-nav-links {
  display: flex;
  gap: 30px;
}
.main-nav-links a {
  font-size: 14px;
  font-weight: 550;
  letter-spacing: 0.5px;
  text-decoration: none;
  color: #000;
  padding-bottom: 4px;
}
.main-nav-links a.active {
  border-bottom: 2px solid #000;
}

.white-dropdown {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  padding: 20px;
  z-index: 999;
  white-space: nowrap;
}

.nav-item:hover .white-dropdown, .nav-item:focus-within .white-dropdown {
  display: block;
}

.categories-list {
  display: flex !important;
  flex-direction: row !important;
  gap: 24px;
}

.category-item {
  font-size: 20px;
  color: #555555;
  cursor: pointer;
  font-weight: 300;
  transition: color 0.2s ease;
}

.category-item:hover {
  color: #111111;
  text-decoration: underline;
}
a, .router-link-active, .router-link-exact-active {
  color: inherit;
  text-decoration: none;
}

.nav-link a, 
.nav-menu a {
  text-decoration: none;
  color: #111111;
}
@media (max-width: 768px) {
  .main-header {
    padding: 15px 15px 20px 15px;
    flex-wrap: wrap;
    gap: 20px;
  }

  .header-left {
    width: 100%;
    justify-content: space-between;
    gap: 20px;
  }

  .brand-logo {
    font-size: 15px;
    white-space: nowrap;
  }

  .main-nav-links {
    gap: 15px;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .main-nav-links::-webkit-scrollbar {
    display: none;
  }

  .main-nav-links a {
    font-size: 11px;
    white-space: nowrap;
  }

  .cart-link {
    position: absolute;
    top: 16px;
    right: 15px;
    font-size: 14px;
  }

  /* Выпадающее меню на телефоне */
  .white-dropdown {
    padding: 12px;
    left: 50%;
    transform: translateX(-50%);
    max-width: calc(100vw - 30px);
    overflow-x: auto;
  }

  .categories-list {
    gap: 15px;
  }

  .category-item {
    font-size: 13px;
    white-space: nowrap;
  }
}

@media (max-width: 480px) {
  .main-header {
    padding: 15px 12px 18px 12px;
  }

  .header-left {
    display: block;
  }

  .brand-logo {
    display: block;
    font-size: 14px;
    margin-bottom: 18px;
  }

  .main-nav-links {
    width: 100%;
    gap: 18px;
    padding-right: 60px;
    box-sizing: border-box;
  }

  .main-nav-links a {
    font-size: 10px;
  }

  .cart-link {
    top: 15px;
    right: 12px;
    font-size: 12px;
  }

  .white-dropdown {
    top: calc(100% + 8px);
    padding: 10px;
  }

  .categories-list {
    gap: 12px;
  }

  .category-item {
    font-size: 12px;
  }
}
</style>
