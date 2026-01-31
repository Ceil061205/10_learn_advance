<template>
  <div class="app">
    <!-- <h2 v-ftime>{{ timeStamp }}</h2> -->
     <h2 v-ftime="'YYYY/MM/DD'">{{ timeStamp }}</h2>
     <h2 v-ftime>{{ 2222222222222 }}</h2>
  </div>
</template>

<script setup>
const timeStamp = 1111111111;
</script>

<style scoped>
</style>