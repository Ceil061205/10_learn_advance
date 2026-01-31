<template>
  <div class="app">
    <div class="hello">
      <p class="content">
       <teleport to="body">
        <!-- 把hello组件挂载到body上 -->
         <Hello/>
       </teleport>
       <!-- 多个会合并 -->
       <Teleport to="#abc">
         <Hello/>
       </Teleport>
       <Teleport to="#abc">
         <h2>abc</h2>
       </Teleport>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Hello from './Hello.vue';
</script>
