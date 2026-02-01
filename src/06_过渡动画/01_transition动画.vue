<template>
  <div class="">
    <!-- 可以加上name v-就变成 name- -->
    <transition>
      <h2 v-if="isShow">111</h2>
    </transition>
    <button @click="isShow = !isShow">qiehuan1</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isShow = ref(true)

</script>

<style scoped>
.v-enter-from, .v-leave-to {
  opacity: 0;
}
.v-enter-to, .v-leave-from {
  opacity: 1;
}
.v-enter-active, .v-leave-active {
  transition: all 0.5s ease;
}
</style>