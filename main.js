import { createApp } from 'vue'
import App from './App.vue'
import FormComponent from './Components/FormComponent.vue'

const app = createApp(App)
app.component('FormComponent', FormComponent) 
app.mount('#app')
