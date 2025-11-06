
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// 引入 Element Plus 样式
import 'element-plus/dist/index.css'
// 引入图标样式
import 'element-plus/theme-chalk/el-icon.css'
const app = createApp(App)

app.use(router)

app.mount('#app')
