<script>
import { h } from "vue";
export default {
  render() {
    // 使用render函数渲染一个div元素，显示Hello Render Function!
    return h("div", { className: 'app' }, [
      h("p", {}, "Hello Render Function!"),
      h("p", {}, "Hello Render Function!"),
    ]);
  },
};
</script>

<style scoped>
</style>