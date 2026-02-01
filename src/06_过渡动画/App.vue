<template>
  <div class="container">
    <!-- transition-group：给列表元素增删加过渡，必须指定key（已绑定num） -->
    <transition-group tag="div" class="num-list" name="num-item">
      <template v-for="num in nums" :key="num">
        <span class="num-item">{{ num }}</span>
      </template>
    </transition-group>
    <button @click="add" class="btn">+数字</button>
    <button @click="remove" class="btn">-数字</button>
    <button @click="shuffleNums" class="btn">随机排序</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { shuffle } from 'underscore';

const nums = ref([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

const add = () => {
  // 避免插入重复值（可选，防止key重复导致Vue警告）
  const newNum = nums.value.length + 1;
  nums.value.splice(randomIndex(), 0, newNum);
};

const remove = () => {
  // 修正：直接调用randomIndex()获取随机删除索引，数组为空时不执行删除
  if (nums.value.length === 0) return;
  nums.value.splice(randomIndex(), 1);
};

const randomIndex = () => {
  return Math.floor(Math.random() * nums.value.length);
};

const shuffleNums = () => {
  nums.value = shuffle(nums.value);
};


</script>

<style scoped>
.container {
  margin: 20px;
}

.num-list {
  margin-bottom: 20px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.num-item {
  padding: 8px 16px;
  background-color: #42b983;
  color: white;
  border-radius: 4px;
  cursor: default;
}

.btn {
  margin-right: 10px;
  padding: 8px 16px;
  cursor: pointer;
  border: none;
  background-color: #2c3e50;
  color: white;
  border-radius: 4px;
}

.btn:hover {
  background-color: #34495e;
}

/* 核心：定义transition-group的过渡样式（name="num-item" 对应前缀） */
/* 进入/离开的起始状态 */
.num-item-enter-from,
.num-item-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

/* 进入/离开的结束状态 */
.num-item-enter-to,
.num-item-leave-from {
  opacity: 1;
  transform: translateY(0);
}

/* 进入/离开的过渡过程 */
.num-item-enter-active,
.num-item-leave-active {
  transition: all 0.3s ease;
}
.num-item-leave-active {
  position: absolute;
}

/* 列表重排时的过渡（可选，让其他元素位移更丝滑） */
.num-item-move {
  transition: all 0.3s ease;
}
</style>