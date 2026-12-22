<script setup>
import { computed, ref } from 'vue'
import CatalogMenu from './CatalogMenu.vue'
import SearchMenu from './SearchMenu.vue'

const query = ref('')
const stores = [
  { city: 'Moscow', name: 'CLOTHING SHOP — Tverskaya', address: 'Tverskaya St. 12, Moscow', hours: 'Daily, 10:00–22:00', phone: '+7 (495) 000-12-12', note: 'Flagship store · Personal styling' },
  { city: 'Saint Petersburg', name: 'CLOTHING SHOP — Nevsky', address: 'Nevsky Prospekt 88, Saint Petersburg', hours: 'Daily, 10:00–21:00', phone: '+7 (812) 000-88-88', note: 'New season collection' },
  { city: 'Kazan', name: 'CLOTHING SHOP — Center', address: 'Baumana St. 51, Kazan', hours: 'Daily, 10:00–21:00', phone: '+7 (843) 000-51-51', note: 'Click & collect available' },
  { city: 'Yekaterinburg', name: 'CLOTHING SHOP — Gallery', address: 'Lenina Ave. 25, Yekaterinburg', hours: 'Daily, 10:00–22:00', phone: '+7 (343) 000-25-25', note: 'Menswear & womenswear' }
]
const filteredStores = computed(() => stores.filter(store => `${store.city} ${store.name} ${store.address}`.toLowerCase().includes(query.value.toLowerCase())))
</script>

<template>
  <div class="page-shell">
    <div class="top-meta-nav"><router-link to="/giftcards">Gift Cards</router-link><router-link to="/stores">Stores</router-link><router-link to="/login">Sign up / Sign in</router-link></div>
    <CatalogMenu /><SearchMenu />
    <main class="stores-page">
      <p class="eyebrow">COME SAY HELLO</p><h1>OUR STORES</h1>
      <p class="intro">Discover the CLOTHING SHOP experience in person. Find your nearest store, explore the collection and get a little styling inspiration.</p>
      <label class="store-search"><span>Find a store</span><input v-model="query" type="search" placeholder="Search by city or address" /></label>
      <section class="store-grid">
        <article v-for="(store, index) in filteredStores" :key="store.name" class="store-card">
          <div class="store-art" :class="`art-${index % 4}`"><span>CS</span><small>YOUR CITY. YOUR STYLE.</small></div>
          <div class="store-info"><p class="eyebrow">{{ store.city }}</p><h2>{{ store.name }}</h2><p>{{ store.address }}</p><p>{{ store.hours }}</p><p>{{ store.phone }}</p><div class="store-note">{{ store.note }}</div></div>
        </article>
        <div v-if="!filteredStores.length" class="no-results">No stores found. Try another city.</div>
      </section>
      <div class="store-footer"><span>NEED A HAND?</span><p>Our team will be happy to help you find the right store.</p><a href="mailto:hello@clothingshop.example">CONTACT US</a></div>
    </main>
  </div>
</template>

<style scoped>
.stores-page{max-width:1280px;margin:0 auto;padding:54px 32px 80px}.eyebrow{font-size:10px;letter-spacing:2px;color:#8a8279;font-weight:700}.stores-page h1{font-size:clamp(34px,5vw,58px);letter-spacing:3px;font-weight:500;margin:10px 0}.intro{max-width:620px;color:#6d6a66;line-height:1.7;font-size:14px}.store-search{display:flex;flex-direction:column;gap:9px;max-width:420px;margin:38px 0 24px;font-size:11px;letter-spacing:1px;text-transform:uppercase}.store-search input{border:1px solid #d8d5d0;padding:14px 15px;font:inherit;letter-spacing:0;text-transform:none;outline:none}.store-search input:focus{border-color:#222}.store-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}.store-card{border:1px solid #e8e5e0;background:#fff}.store-art{height:170px;background:#d9d4ca;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;position:relative;overflow:hidden}.store-art:before,.store-art:after{content:'';position:absolute;width:190px;height:190px;border:1px solid #ffffff55;border-radius:50%}.store-art:after{width:135px;height:135px}.store-art span{font-size:45px;letter-spacing:8px;font-weight:300;z-index:1}.store-art small{font-size:8px;letter-spacing:3px;z-index:1}.art-1{background:#a9aaa2}.art-2{background:#b8a99a}.art-3{background:#7c827d}.store-info{padding:22px 24px}.store-info h2{font-size:18px;font-weight:500;margin:7px 0 16px}.store-info>p:not(.eyebrow){font-size:12px;color:#666;margin:8px 0}.store-note{border-top:1px solid #eee;margin-top:18px;padding-top:14px;font-size:11px;color:#777}.no-results{padding:40px;color:#777}.store-footer{margin-top:60px;padding:28px;background:#f4f2ee;text-align:center}.store-footer span{font-size:10px;letter-spacing:2px}.store-footer p{font-size:13px;color:#666}.store-footer a{display:inline-block;margin-top:8px;color:#111;font-size:10px;letter-spacing:1.5px;border-bottom:1px solid;padding-bottom:4px}@media(max-width:650px){.stores-page{padding:35px 18px 55px}.store-grid{grid-template-columns:1fr}.store-art{height:145px}.store-info{padding:19px}}
</style>
