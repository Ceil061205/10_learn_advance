import { createApp } from 'vue'
// import App from './01_自定义指令/App.vue'
// import App from './02_内置组件补充/App.vue'
// import App from './03_安装插件/App.vue'
// import App from './04_Render函数/App.vue'
// import App from './05_jsx语法/App.vue'
import App from './06_过渡动画/App.vue'

import useDirective from './01_自定义指令/directives'


const app = createApp(App)

// 全局自定义指令，自动聚焦
// app.directive('focus', {
//   mounted(el) {
//     el?.focus()
//   },
// })
// 封装自定义指令
// useDirective(app)

// 插件安装
app.use(useDirective).mount('#app')
