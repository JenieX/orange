import { createApp } from 'vue';
import App from './App.vue';

createApp(App).mount(
  (() => {
    const element = document.createElement('div');
    document.documentElement.append(element);

    return element;
  })(),
);

console.log('Hello world!');
