<!-- <script lang="jsx">
import About from './About.vue';
import { ref } from 'vue';
export default {
  setup() {
    let count = ref(0);
    function add() {
      count.value++;
    }

    return () => (
      <div>
        我是子组件
        <h2>哈哈哈</h2>
        <h3>呵呵呵</h3>
        <h2>{count.value}</h2>
        <button onClick={add}>+</button>
        <About/>
      </div>
    )
  }
}
</script> -->

<template>
  <jsx/>
</template>

<script setup lang="jsx">
import About from './About.vue';
import { ref } from 'vue';
let count = ref(0);
function add() {
  count.value++;
}
const jsx = () => (
  <div>
    我是子组件
    <h2>哈哈哈</h2>
    <h3>呵呵呵</h3>
    <h2>{count.value}</h2>
    <button onClick={add}>+</button>
    <About/>
  </div>
)
</script>

<style scoped lang="scss">
</style>