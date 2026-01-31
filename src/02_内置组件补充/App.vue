<template>
  <div class="app">
    <suspense>
      <template #default>
        <Async />
      </template>
      <!-- 还未下载出来时显示下 -->
      <template #fallback>
        <div>loading...</div>
      </template>
    </suspense>
  </div>
</template>

<script setup>
import { defineAsyncComponent } from 'vue';
// 异步组件
const Async = defineAsyncComponent(() => import('./Async.vue'))

</script>
