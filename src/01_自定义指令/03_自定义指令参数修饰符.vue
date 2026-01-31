<template>
  <div class="app">
    <!-- 参数 修饰符 值 -->
    <!-- <h2 v-why:xyz.abc.cba="message">家家户户</h2> -->

    <h2 v-unit>{{ 1 }}</h2>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('Hello Vue 3')

// 替换内容
const vWhy = {
  mounted(el, binding) {
    console.log('mounted', el, binding);
    el.textContent = binding.value
  }
}
</script>

<style scoped lang="scss">
</style>