<template>
  <div class="">
    <!-- 两个元素的出入更丝滑mode -->
    <transition name="xyz" mode="in-out">
      <component :is="isShow ? hello : about"></component>
    </transition>
    <button @click="isShow = !isShow">qiehuan1</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import hello from '@/02_内置组件补充/Hello.vue';
import about from '@/05_jsx语法/About.vue';

const isShow = ref(true)

</script>

<style scoped>
h2{
  width: 200px;
  height: 100px;
  background-color: red;
}
.xyz-enter-from, .xyz-leave-to{
  opacity: 0;
}
.xyz-enter-to, .xyz-leave-from{
  opacity: 1;
}
.xyz-enter-active{
  animation: xyzAnimation 1s ease;
  transition: opacity 2s ease;
}
@keyframes xyzAnimation {
  0% {
    transform: translateX(100px);
  }
  50% {
    transform: translateX(50px);
  }
  100% {
    transform: translateX(0px);
  }
}
.xyz-leave-active {
  animation: xyzAnimation 1s ease reverse;
  transition: opacity 2s ease;
}
</style>