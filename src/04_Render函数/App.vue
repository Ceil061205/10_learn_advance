<!-- <script>
import { h, ref } from "vue";
import Home from "./Home.vue";
export default {
  setup() {
    const count = ref(0);


     return () => h("div", { className: 'app' }, [
      h("h2", {}, `当前计数：${count.value}`),
      h("button", { onClick: () => count.value++ }, "点击增加"),
      h("button", { onClick: () => count.value-- }, "点击减少"),
      // 组件Home
      h(Home)
    ]);
  },
  
};
</script> -->

<template>
  <render/>
</template>

<script setup>
  import { h, ref } from "vue";
  import Home from "./Home.vue";

  const count = ref(0);
  const increment = () => count.value++;
  const decrement = () => count.value--;

  const render = () => h("div", { className: 'app' }, [
    h("h2", {}, `当前计数：${count.value}`),
    h("button", { onClick: increment }, "点击增加"),
    h("button", { onClick: decrement }, "点击减少"),
    // 组件Home
    h(Home)
  ]);


</script>

<style scoped>
</style>