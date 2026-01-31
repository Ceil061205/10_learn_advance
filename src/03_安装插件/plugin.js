// app.use(xxxx) 这种写法是插件的安装方式本质上是指向install方法
// 传入的是一个对象，对象中包含install方法
app.use({
  install(app) {
    console.log('插件安装成功')
    // app.directive()
    // app.component()
  },
  // 插件的卸载
  uninstall(app) {
    console.log('插件卸载成功')
  },
})
// 传入的是函数
app.use(function (app) {
  console.log('插件安装成功')
})