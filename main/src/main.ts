// import { createApp } from 'vue';
// import App from './App.vue';

// createApp(App).mount(
//   (() => {
//     const element = document.createElement('div');
//     document.documentElement.append(element);

//     return element;
//   })(),
// );

// console.log('Hello world!');

// import { sleep } from '@jeniex/utils/browser';

async function main(): Promise<void> {
  console.log('Hello');
  console.log('JenieX');

  // await sleep(1000);
  // console.log('It works!');

  // if (confirm('')) {
  //   const a = prompt('', '');
  //   console.log(a);
  // }

  console.warn('warn M');
  console.error('Error M');

  console.debug('debug M');
}

main().catch((exception) => {
  alert((exception as Error).message);
});
