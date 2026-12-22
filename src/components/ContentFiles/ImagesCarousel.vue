
<script setup>
const photos = [
  "/images/i1.jpg",
  "/images/i2.jpg",
  "/images/i3.jpg",
  "/images/i4.jpg"
]

</script>

<template>
  <div class="text1">
    <p>Top Picks For You</p>
  </div>
  <div class="gallery-container">
  <div class="gallery-grid">
    <div class="gallery-item" style="display: flex !important; flex-direction: row !important; gap: 16px; flex-wrap: wrap;">
      <img
      v-for="(path, index) in photos" 
      :key="index" 
      :src="path" 
      :alt="'Картинка ' + (index + 1)" 
      class="gallery-item"
      style="width: 18%; height: auto; object-fit: cover;"
    />
    </div>

  </div>
</div>
</template>

<style>
body {
    font-family: 'Helvetica Neue', Arial, sans-serif;
    background-color: #fff;
    color: #000;   
}
.text1{
    width: 76%;
    border-bottom: 1px solid #000000;
    margin-left: 12%;
}
 .gallery-container {
  display: flex;  
  width: 76%; 
  margin: 0 auto;
  padding: 60px 0;   
  display: flex;      
  gap: 16px;      
  flex-wrap: wrap;     
  justify-content: center;
}

.gallery-grid {
  display: flex;
  gap: 20px;
  justify-content: center;
}

.gallery-item {
  flex: 1;  
  width: 18%;
  height: 12%;
  object-fit: cover;
}

.gallery-item img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
}

@media (max-width: 768px) {
  .text1 {
    width: 90%;
    margin-left: 5%;
  }

  .text1 p {
    font-size: 18px;
    margin-bottom: 10px;
  }

  .gallery-container {
    width: 90%;
    padding: 30px 0;
  }

  .gallery-grid {
    width: 100%;
    display: flex;
    justify-content: center;
  }

  .gallery-grid > .gallery-item {
    width: 100% !important;
    display: flex !important;
    flex-direction: column !important;
    gap: 16px !important;
  }

  .gallery-grid > .gallery-item img {
    width: 100% !important;
    height: auto !important;
    object-fit: cover;
  }
}

/* Маленькие телефоны */
@media (max-width: 400px) {
  .gallery-container {
    width: 92%;
    padding: 25px 0;
  }

  .text1 {
    width: 92%;
    margin-left: 4%;
  }

  .text1 p {
    font-size: 16px;
  }

  .gallery-grid > .gallery-item {
    gap: 12px !important;
  }
}
</style>