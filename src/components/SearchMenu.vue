<template> 
  
    <header2 class="header2">
<input 
      type="text" 
      placeholder="What are you looking for?" aria-label="Search products"
      class="search-input"
    />
  </header2>

</template>
<style>
body{
      font-family: 'Helvetica Neue', Arial, sans-serif;
      background-color: #fff;
      color: #000;
    }
.header2 {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  color: #000000;
  width: 100%;
  background-color: #ffffff;
  height: 60px;
}
.search-input { 
    width: 240px;
  padding: 6px 10px;
  font-size: 12px;
  border: 1px solid #e3e0dc;
  outline: none;
    transition: border-color .2s ease;
  font-family: inherit;
   margin-left: auto; 
 
  }
.search-input:focus { border-color: #222; }
  @media (max-width: 768px) {
  .header2 {
    width: 100%;
    height: auto;
    min-height: 50px;
    padding: 8px 15px;
    box-sizing: border-box;
  }

  .search-input {
    width: 100%;
    max-width: none;
    box-sizing: border-box;
    padding: 9px 10px;
    font-size: 12px;
    margin-left: 0;
  }
}

@media (max-width: 400px) {
  .header2 {
    padding: 7px 12px;
  }

  .search-input {
    padding: 8px 9px;
    font-size: 11px;
  }
}
</style>
<script>
</script>