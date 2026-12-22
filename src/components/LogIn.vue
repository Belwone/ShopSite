<script setup>
import { ref } from 'vue'
import CatalogMenu from './CatalogMenu.vue'
import SearchMenu from './SearchMenu.vue'
const mode = ref('login')
const email = ref('')
const password = ref('')
const name = ref('')
const message = ref('')
function submitForm(){
  if(!email.value.trim() || !password.value){ message.value='Please enter your email and password.'; return }
  message.value = mode.value === 'login' ? 'Demo sign in complete. Connect an authentication service to enable real accounts.' : 'Your details are ready. Connect an authentication service to create your account.'
}
</script>

<template>
  <div class="page-shell"><div class="top-meta-nav"><router-link to="/giftcards">Gift Cards</router-link><router-link to="/stores">Stores</router-link><router-link to="/login">Sign up / Sign in</router-link></div><CatalogMenu/><SearchMenu/>
    <main class="auth-page"><section class="auth-card"><p class="eyebrow">WELCOME TO CLOTHING SHOP</p><h1>{{ mode==='login'?'GOOD TO SEE YOU.':'JOIN OUR WORLD.' }}</h1><p class="auth-intro">{{ mode==='login'?'Sign in to access your account, orders and saved pieces.':'Create an account for a more personal shopping experience.' }}</p>
      <div class="auth-tabs"><button :class="{selected:mode==='login'}" @click="mode='login';message=''">SIGN IN</button><button :class="{selected:mode==='register'}" @click="mode='register';message=''">CREATE ACCOUNT</button></div>
      <form @submit.prevent="submitForm"><label v-if="mode==='register'">YOUR NAME<input v-model="name" autocomplete="name" placeholder="Full name" required /></label><label>EMAIL ADDRESS<input v-model="email" type="email" autocomplete="email" placeholder="name@example.com" required /></label><label>PASSWORD<input v-model="password" type="password" :autocomplete="mode==='login'?'current-password':'new-password'" placeholder="At least 8 characters" minlength="8" required /></label><button class="submit-button" type="submit">{{ mode==='login'?'SIGN IN':'CREATE ACCOUNT' }}</button><p v-if="message" class="form-message" role="status">{{ message }}</p></form>
      <p class="fine-print">By continuing, you agree to our Terms &amp; Privacy Policy. This is a front-end demo; account authentication is not connected.</p>
    </section><aside class="auth-aside"><span>LESS, BUT BETTER.</span><p>Pieces to wear<br/>on repeat.</p><small>THE EVERYDAY EDIT — 2026</small></aside></main>
  </div>
</template>

<style scoped>
.auth-page{max-width:1120px;min-height:650px;margin:0 auto;padding:55px 30px 75px;display:grid;grid-template-columns:1fr .85fr;align-items:stretch;gap:55px}.auth-card{max-width:470px;width:100%;margin:auto}.eyebrow{font-size:10px;letter-spacing:2px;color:#898178;font-weight:700}.auth-card h1{font-size:30px;font-weight:500;letter-spacing:2px;margin:12px 0}.auth-intro{font-size:13px;color:#777;line-height:1.7}.auth-tabs{display:flex;border-bottom:1px solid #e5e2dd;margin:32px 0 25px}.auth-tabs button{background:none;border:0;padding:14px 18px 13px 0;margin-right:24px;font-size:10px;letter-spacing:1px;color:#999;cursor:pointer}.auth-tabs button.selected{color:#111;border-bottom:2px solid #111}.auth-card form{display:flex;flex-direction:column;gap:18px}.auth-card label{display:flex;flex-direction:column;gap:9px;font-size:10px;letter-spacing:1px}.auth-card input{height:46px;padding:0 13px;border:1px solid #dcd9d4;font:13px Arial;outline:none}.auth-card input:focus{border-color:#222}.submit-button{height:49px;background:#171715;color:white;border:1px solid #171715;font-size:11px;letter-spacing:1.5px;cursor:pointer;margin-top:5px}.submit-button:hover{background:#fff;color:#171715}.form-message{font-size:12px;color:#526b55;line-height:1.5}.fine-print{font-size:10px;line-height:1.6;color:#999;margin-top:23px}.auth-aside{background:linear-gradient(145deg,#b6b0a5,#77766e);color:white;min-height:470px;padding:38px;display:flex;flex-direction:column;justify-content:flex-end;position:relative;overflow:hidden}.auth-aside:before,.auth-aside:after{content:'';position:absolute;border:1px solid #ffffff55;width:370px;height:370px;border-radius:50%;top:-90px;right:-110px}.auth-aside:after{width:270px;height:270px;top:-40px;right:-60px}.auth-aside span,.auth-aside small{font-size:9px;letter-spacing:2px}.auth-aside p{font-size:clamp(32px,4vw,50px);line-height:1.08;font-weight:300;margin:15px 0 25px}@media(max-width:760px){.auth-page{grid-template-columns:1fr;padding:38px 20px 55px;gap:28px}.auth-card{max-width:520px}.auth-aside{min-height:230px;padding:25px}.auth-aside:before{width:260px;height:260px}.auth-aside:after{width:180px;height:180px}.auth-aside p{font-size:34px}}
</style>
