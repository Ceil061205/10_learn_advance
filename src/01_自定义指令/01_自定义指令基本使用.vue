<template>
  <div class="app">
    <!-- <input type="text" ref="inputRef"> -->
     <input type="text" v-focus>
  </div>
</template>

<!-- <script>
  export default {
    directives: {
      focus: {
        // 生命周期钩子函数
        mounted(el) {
          console.log(el);
          // 调用原生方法focus聚焦input输入框
          // el.focus();
        }
      }
    },
  };
</script> -->

<script setup>
// 1.定义ref绑定到input，调用focus方法
// import useInput from './01_自定义指令/hooks/useInput';
// const { inputRef } = useInput();

// 2.自定义指令 v开头（局部指令）
// const vFocus = {
//   mounted(el) {
//     console.log(el);
//     // 调用原生方法focus聚焦input输入框
//     el.focus();
//   }
// };

</script>

<style scoped></style>
