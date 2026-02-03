import naive from 'naive-ui';

import { createApp } from 'vue';
import { createPinia } from 'pinia';

import './assets/index.css';
import App from './App.vue';

const pinia = createPinia();
const app = createApp(App);

app.use(naive);
app.use(pinia);

app.mount('#app');
