<template>
    
    <div class="top-meta-nav">
      <router-link to="/giftcards">Gift Cards</router-link>
      <router-link to="/stores">Stores</router-link>
      <router-link to="/login">Sign up / Sign in</router-link>
    </div>

</template>

<style>
body{
      font-family: 'Helvetica Neue', Arial, sans-serif;
      background-color: #fff; 
      color: #000;            
    }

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
@media (max-width: 768px) {
  .top-meta-nav {
    justify-content: center;
    gap: 15px;
    padding: 8px 15px;
    font-size: 10px;
    flex-wrap: wrap;
  }
}

@media (max-width: 480px) {
  .top-meta-nav {
    gap: 10px;
    padding: 7px 10px;
    font-size: 9px;
  }
}
</style>

<script>
</script>