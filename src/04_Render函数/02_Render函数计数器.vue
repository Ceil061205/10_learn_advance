<script>
import { h } from "vue";
import Home from "./Home.vue";
export default {
  data() {
    return {
      count: 0,
    };
  },
  render() {
    // 使用render函数渲染一个div元素，显示Hello Render Function!
    return h("div", { className: 'app' }, [
      h("h2", {}, `当前计数：${this.count}`),
      h("button", { onClick: () => this.count++ }, "点击增加"),
      h("button", { onClick: () => this.count-- }, "点击减少"),
      // 组件Home
      h(Home)
    ]);
  },
};
</script>

<style scoped>
</style>