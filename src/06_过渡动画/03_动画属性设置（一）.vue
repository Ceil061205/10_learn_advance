<template>
  <div class="">
    <!-- type以transition为标注 一般不设置 让他自己判断 -->
     <!-- duration ms为单位 -->
    <transition name="xyz" type="transition" duration="200">
      <h2 v-if="isShow">11那我吾问无为谓我问问觉得绝地反击否定句接电话大城市达克赛德hi就开挖机德吉你说的技能大赛解放东路法姬娜代发采集机打家劫舍哪吒重生接地啊杰西卡LZ江西几点能到教学设计萨迦县手机湿哒哒年级出发后奶茶店锦绣年华豆腐脑手打不出席很尬带娃111111111111111111</h2>
    </transition>
    <button @click="isShow = !isShow">qiehuan1</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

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