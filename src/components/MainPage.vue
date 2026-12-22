<script setup>
import SearchMenu from './SearchMenu.vue'
import CatalogMenu from './CatalogMenu.vue'
import MainMenu from './MainMenu.vue'
import Content from './Content.vue';
</script>

<template>
  <MainMenu>
  </MainMenu>

  <CatalogMenu>
  </CatalogMenu>

    <SearchMenu>
  </SearchMenu>

 
   <Content>
   </Content>
  
</template>
<style scoped>
.content {
  padding: 20px;

}
</style>