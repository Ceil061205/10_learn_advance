<script lang="jsx">
import About from './About.vue';
export default {
  data() {
    return {
      count: 10,
      msg: '我是子组件'
    }
  },
  render() {
    return (
      <div>
        我是子组件
        <h2>哈哈哈</h2>
        <h3>呵呵呵</h3>
        <h2>{this.count}</h2>
        <button onClick={this.add}>+</button>
        <About/>
      </div>
    )
  },
  methods: {
    add() {
      this.count++
    },
    sayHello() {
      console.log('hello')
    }
  }
}
</script>

<style scoped>
</style>