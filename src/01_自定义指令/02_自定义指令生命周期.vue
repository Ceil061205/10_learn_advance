<template>
  <div class="app">
    <h2 v-if="isShow"  v-why>{{ counter }}</h2>
    <button @click="counter++">+</button>
    <button @click="isShow = false">toggle</button>

    <!-- title是参数 msg是值 -->
    <!-- <Counter type="text" v-model:title="msg"> -->
  </div>
</template>

<script setup>
import { ref } from 'vue'

const counter = ref(0)
const isShow = ref(true)

const vWhy = {
  created() {
    console.log('created');
  },
  beforeMount() {
    console.log('beforeMount');
  },
  mounted() {
    console.log('mounted');
  },
  // 子元素更新
  beforeUpdate() {
    console.log('beforeUpdate');
  },
  updated() {
    console.log('updated');
  },
  beforeUnmount() {
    console.log('beforeUnmount');
  },
  unmounted() {
    console.log('unmounted');
  },
}
</script>

<style scoped lang="scss">
</style>