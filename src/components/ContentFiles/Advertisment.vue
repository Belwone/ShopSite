<script>

</script>
<template>
<div class="advertisement-shell"> 
<div class="hero-container">
    <h1 class="hero-title">Connection that moves you</h1>
    
    <div class="button-group">
      <router-link  class="btn" :to="{ name: 'category', params: { gender: 'new', category: 'Zara' } }">Explore</router-link>
      <router-link  class="btn" :to="{ name: 'category', params: { gender: 'new', category: 'Bape' } }">Shop</router-link>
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
    .hero-container {
      display: flex;
      flex-direction: column;    
      justify-content: center;   
      align-items: center;       
      text-align: center;        
      padding: 100px 20px;      
      background-color: #fff;    
    }

    .hero-title {
      color: #000;               
      font-size: 2.5rem;         
      font-weight: 700;          
      letter-spacing: 4px;       
      text-transform: uppercase; 
      margin-bottom: 30px;       
      max-width: 600px;          
    }


    .button-group {
      display: flex;
      gap: 20px;                 
    }

    .btn {
      display: inline-block;
      text-decoration: none;
      color: #000;               
      border: 2px solid #000;    
      padding: 12px 30px;        
      font-size: 0.9rem;
      font-weight: 600;
      letter-spacing: 2px;
      text-transform: uppercase;
      transition: all 0.3s ease; 
    }

    .btn:hover {
      background-color: #000;
      color: #fff;               
    }

    .next-content {
      padding: 60px 20px;
      text-align: center;
      background-color: #f9f9f9; 
    }
@media (max-width: 768px) {
  
  .hero-container {
    min-height: 100vh;
    padding: 60px 20px;
    box-sizing: border-box;
    scale: 0.75;
  }

  .hero-title {
    font-size: 1.8rem;
    line-height: 1.3;
    letter-spacing: 2px;
    margin-bottom: 25px;
    max-width: 100%;
  }

  .button-group {
    width: 100%;
    flex-direction: column;
    gap: 12px;
    align-items: center;
  }

  .btn {
    width: 100%;
    max-width: 280px;
    box-sizing: border-box;
    padding: 14px 20px;
    font-size: 0.8rem;
    letter-spacing: 1.5px;
    text-align: center;
  }
}


@media (max-width: 400px) {
  .hero-container {
    padding: 40px 15px;
  }

  .hero-title {
    font-size: 1.5rem;
    letter-spacing: 1.5px;
  }

  .btn {
    max-width: 100%;
    padding: 13px 15px;
  }
}
</style>