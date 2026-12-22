<script setup>
import { computed, ref } from 'vue'
import CatalogMenu from './CatalogMenu.vue'
import SearchMenu from './SearchMenu.vue'
const amounts=[2500,5000,7500,10000]
const amount=ref(5000)
const recipient=ref('')
const sender=ref('')
const email=ref('')
const note=ref('')
const preview=computed(()=>amount.value.toLocaleString('en-US'))
const added=ref(false)
</script>

<template>
  <div class="page-shell"><div class="top-meta-nav"><router-link to="/giftcards">Gift Cards</router-link><router-link to="/stores">Stores</router-link><router-link to="/login">Sign up / Sign in</router-link></div><CatalogMenu/><SearchMenu/>
    <main class="gift-page"><header class="gift-heading"><p class="eyebrow">A THOUGHTFUL LITTLE SOMETHING</p><h1>THE GIFT OF CHOICE.</h1><p>For the ones who know what they love. Let them choose something that feels just right.</p></header>
      <section class="gift-layout"><div class="gift-visual"><div class="gift-card-art"><div class="gift-brand">CLOTHING<br/>SHOP<span>®</span></div><div class="gift-bottom"><span>GIFT CARD</span><strong>₽ {{ preview }}</strong></div></div><p>AN EASY GIFT. A PERFECT FIT.</p></div>
        <form class="gift-form" @submit.prevent="added=true"><h2>MAKE IT PERSONAL</h2><label>CHOOSE AN AMOUNT</label><div class="amount-options"><button v-for="value in amounts" :key="value" type="button" :class="{active:amount===value}" @click="amount=value">₽ {{ value.toLocaleString('en-US') }}</button></div><label>RECIPIENT'S NAME<input v-model="recipient" placeholder="Who is it for?" required/></label><label>YOUR NAME<input v-model="sender" placeholder="Your name" required/></label><label>RECIPIENT'S EMAIL<input v-model="email" type="email" placeholder="name@example.com" required/></label><label>ADD A NOTE <span class="optional">(OPTIONAL)</span><textarea v-model="note" rows="3" maxlength="160" placeholder="A little message from you..."></textarea></label><button class="buy-button" type="submit">CONTINUE — ₽ {{ preview }}</button><p v-if="added" class="success" role="status">Gift card details saved in this demo. Checkout and email delivery are not connected yet.</p><small>Digital gift cards are a demo feature. No payment will be taken.</small></form>
      </section>
    </main>
  </div>
</template>

<style scoped>
.gift-page{max-width:1180px;margin:0 auto;padding:52px 30px 80px}.gift-heading{text-align:center;max-width:650px;margin:0 auto 48px}.eyebrow{font-size:10px;letter-spacing:2px;color:#8a8279;font-weight:700}.gift-heading h1{font-size:clamp(32px,5vw,54px);font-weight:500;letter-spacing:2px;margin:12px 0}.gift-heading>p:last-child{font-size:13px;line-height:1.7;color:#777}.gift-layout{display:grid;grid-template-columns:1.1fr .9fr;gap:75px;align-items:center}.gift-visual>p{text-align:center;font-size:9px;letter-spacing:2px;color:#89837b;margin-top:20px}.gift-card-art{aspect-ratio:1.55/1;max-width:580px;width:100%;margin:auto;padding:35px;display:flex;flex-direction:column;justify-content:space-between;color:#f8f6f0;background:radial-gradient(circle at 80% 10%,#77786e 0,#343833 45%,#20231f 100%);box-shadow:0 25px 55px #0002;position:relative;overflow:hidden}.gift-card-art:after{content:'';position:absolute;width:340px;height:340px;border:1px solid #ffffff35;border-radius:50%;right:-95px;top:-130px;box-shadow:0 0 0 28px #ffffff08,0 0 0 58px #ffffff08}.gift-brand{font-size:20px;letter-spacing:3px;line-height:1.25;z-index:1}.gift-brand span{font-size:8px;vertical-align:top}.gift-bottom{display:flex;justify-content:space-between;align-items:end;z-index:1}.gift-bottom span{font-size:10px;letter-spacing:2px}.gift-bottom strong{font-size:clamp(20px,3vw,30px);font-weight:400}.gift-form{max-width:440px;width:100%}.gift-form h2{font-size:17px;font-weight:500;letter-spacing:1.5px;margin:0 0 25px}.gift-form>label{display:block;font-size:9px;letter-spacing:1px;margin:19px 0 9px}.amount-options{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.amount-options button{background:#fff;border:1px solid #dedbd5;padding:13px 8px;font-size:12px;cursor:pointer}.amount-options button.active{border-color:#171715;background:#f3f1ed}.gift-form input,.gift-form textarea{display:block;width:100%;margin-top:8px;border:1px solid #dedbd5;padding:13px;font:13px Arial;resize:vertical;outline:none}.gift-form input:focus,.gift-form textarea:focus{border-color:#222}.optional{color:#aaa}.buy-button{width:100%;height:49px;background:#171715;color:#fff;border:1px solid #171715;margin-top:22px;letter-spacing:1.2px;font-size:10px;cursor:pointer}.buy-button:hover{background:#fff;color:#171715}.gift-form small{display:block;text-align:center;color:#999;font-size:10px;margin-top:13px;line-height:1.5}.success{font-size:11px;color:#526b55;line-height:1.5}@media(max-width:760px){.gift-page{padding:35px 18px 55px}.gift-heading{margin-bottom:32px}.gift-layout{grid-template-columns:1fr;gap:35px}.gift-visual{max-width:550px;margin:auto;width:100%}.gift-card-art{padding:24px}.gift-form{max-width:550px;margin:auto}}
</style>
