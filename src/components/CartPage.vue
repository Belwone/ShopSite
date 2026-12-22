<script setup>
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
</script>

<template>
  <div class="cart-page-wrapper">
    <router-link to="/" class="back-link">← BACK TO CATALOG</router-link>
    
    <h1 class="page-title">YOUR CART</h1>

    <!-- Если корзина пуста -->
    <div v-if="cartStore.items.length === 0" class="empty-cart">
      <p>YOUR CART IS CURRENTLY EMPTY.</p>
      <router-link to="/" class="shop-now-btn">SHOP NOW</router-link>
    </div>

    <!-- Если в корзине есть товары -->
    <div v-else class="cart-container">
      <div class="cart-items-list">
        <div v-for="item in cartStore.items" :key="item.id + item.size" class="cart-item">
          <img :src="item.image" :alt="item.name" class="item-img" />
          <div class="item-details">
            <h3 class="item-name">{{ item.name }}</h3>
            <p class="item-meta">SIZE: {{ item.size }}</p>
            
            <!-- ИЗМЕНЕНО: Блок управления количеством товара -->
            <div class="quantity-selector">
              <span class="item-meta">QTY:</span>
              <div class="qty-controls">
                <button class="qty-btn" @click="cartStore.decrementQuantity(item.id, item.size)">-</button>
                <span class="qty-value">{{ item.quantity }}</span>
                <button class="qty-btn" @click="cartStore.incrementQuantity(item.id, item.size)">+</button>
              </div>
            </div>

            <button class="remove-btn" @click="cartStore.removeFromCart(item.id, item.size)">REMOVE</button>
          </div>
          <div class="item-price">
            {{ (item.price * item.quantity).toLocaleString() }} RUB
          </div>
        </div>
      </div>

      <div class="cart-summary">
        <p class="summary-label">ORDER SUMMARY</p>
        <div class="summary-row">
          <span>SUBTOTAL</span>
          <span class="total-price">{{ cartStore.totalPrice.toLocaleString() }} RUB</span>
        </div>
        <div class="divider"></div>
        <button class="checkout-btn">PROCEED TO CHECKOUT</button>
        
        <!-- ДОБАВЛЕНО: Кнопка полной очистки корзины в стиле минимализма -->
        <button class="clear-cart-btn" @click="cartStore.clearCart">CLEAR CART</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-page-wrapper { 
  max-width: 1200px; 
  margin: 0 auto; 
  padding: 40px 20px; 
  font-family: Arial, sans-serif; 
}

.back-link { 
  display: inline-block; 
  color: #000;
  text-decoration: none; 
  font-size: 12px; 
  font-weight: bold; 
  margin-bottom: 40px; 
}

.page-title { 
  font-size: 24px; 
  font-weight: 500; 
  letter-spacing: 1.5px; 
  margin-bottom: 40px; 
  text-transform: uppercase; 
}

.cart-container { display: flex; 
  gap: 50px; 
}

.cart-items-list { 
  flex: 1.5; 
}

.cart-item {
  display: flex; 
  gap: 20px; 
  padding: 25px 0;
  border-bottom: 1px solid #e5e5e5; 
}

.item-img { 
  width: 100px; 
  height: 130px; 
  object-fit: cover; 
}

.item-details { 
  flex: 1; 
  display: flex; 
  flex-direction: column; 
}

.item-name {
  font-size: 14px; 
  font-weight: bold; 
  margin: 0 0 10px 0; 
  text-transform: uppercase; 
}

.item-meta { 
  font-size: 12px; 
  color: #555; 
  margin: 0 0 5px 0; 
}

.quantity-selector { 
  display: flex; 
  align-items: center; 
  gap: 10px; 
  margin-bottom: 10px;
 }

.qty-controls { 
  display: flex; 
  align-items: center; 
  border: 1px solid #e5e5e5; 
  background: #fff; 
}

.qty-btn { 
  background: none; 
  border: none; 
  padding: 5px 12px; 
  font-size: 14px; 
  cursor: pointer; 
  color: #000; 
}

.qty-btn:hover { 
  background-color: #f5f5f5; 
}

.qty-value { 
  font-size: 12px; 
  font-weight: bold; 
  min-width: 20px; 
  text-align: center; 
}

.remove-btn { 
  background: none; 
  border: none; 
  color: #888; 
  font-size: 11px; 
  text-decoration: underline; 
  cursor: pointer; 
  text-align: left; 
  margin-top: auto; 
  width: fit-content; 
}

.item-price { 
  font-size: 14px; 
  font-weight: bold; 
}

.cart-summary { 
  flex: 1; 
  background-color: #fafafa; 
  padding: 30px; 
  height: fit-content; 
  border: 1px solid #eaeaea; 
}

.summary-label { 
  font-size: 12px; 
  font-weight: bold; 
  margin-bottom: 25px; 
}

.summary-row { 
  display: flex; 
  justify-content: space-between; 
  font-size: 14px; 
  margin-bottom: 20px; 
}

.total-price { 
  font-weight: bold; 
}

.divider { 
  height: 1px; 
  background-color: #e5e5e5; 
  margin-bottom: 25px; 
}

.checkout-btn { 
  background-color: #000; 
  color: #fff; 
  border: 1px solid #000; 
  padding: 15px 0; 
  font-size: 12px; 
  font-weight: bold; 
  letter-spacing: 2px; 
  cursor: pointer; 
  width: 100%; 
  margin-bottom: 15px; 
}


.clear-cart-btn { 
  background: none; 
  border: 1px solid #ccc; 
  color: #555; 
  padding: 12px 0; 
  font-size: 11px; 
  font-weight: bold; 
  letter-spacing: 1.5px; 
  cursor: pointer; 
  width: 100%; 
  text-transform: uppercase; 
  transition: all 0.2s; 
}

.clear-cart-btn:hover { 
  background-color: #f5f5f5; 
  border-color: #000; 
  color: #000; 
}

.empty-cart { 
  text-align: center; 
  padding: 60px 0; 
  font-size: 14px; 
  color: #555; 
}

.shop-now-btn { 
  display: inline-block; 
  margin-top: 20px; 
  background-color: #000; 
  color: #fff; 
  padding: 15px 40px; 
  text-decoration: none; 
  font-size: 12px; 
  font-weight: bold; 
}

@media (max-width: 768px) {
  .cart-page-wrapper {
    padding: 25px 15px;
  }

  .back-link {
    margin-bottom: 25px;
    font-size: 11px;
  }

  .page-title {
    font-size: 20px;
    margin-bottom: 25px;
  }

  .cart-container {
    flex-direction: column;
    gap: 30px;
  }

  .cart-item {
    position: relative;
    gap: 15px;
    padding: 20px 0;
  }

  .item-img {
    width: 85px;
    height: 110px;
    flex-shrink: 0;
  }

  .item-details {
    min-width: 0;
  }

  .item-name {
    font-size: 12px;
    margin-bottom: 8px;
  }

  .item-meta {
    font-size: 11px;
  }

  .quantity-selector {
    gap: 8px;
    margin-bottom: 8px;
  }

  .qty-controls {
    height: 28px;
  }

  .qty-btn {
    padding: 4px 9px;
  }

  .qty-value {
    font-size: 11px;
  }

  .remove-btn {
    font-size: 10px;
  }

  .item-price {
    position: absolute;
    right: 0;
    top: 20px;
    font-size: 12px;
  }

  .cart-summary {
    width: 100%;
    box-sizing: border-box;
    padding: 20px;
  }

  .summary-label {
    margin-bottom: 20px;
  }

  .summary-row {
    font-size: 12px;
  }

  .checkout-btn {
    padding: 14px 0;
    font-size: 11px;
  }

  .clear-cart-btn {
    padding: 11px 0;
    font-size: 10px;
  }

  .empty-cart {
    padding: 40px 0;
    font-size: 12px;
  }

  .shop-now-btn {
    padding: 13px 30px;
    font-size: 11px;
  }
}

@media (max-width: 400px) {
  .cart-page-wrapper {
    padding: 20px 12px;
  }

  .item-img {
    width: 75px;
    height: 100px;
  }

  .item-name {
    font-size: 11px;
  }

  .item-price {
    font-size: 11px;
  }

  .cart-summary {
    padding: 18px 15px;
  }
}
</style>