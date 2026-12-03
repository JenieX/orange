// import { createApp } from 'vue';
// import App from './App.vue';

// createApp(App).mount(
//   (() => {
//     const element = document.createElement('div');
//     document.documentElement.append(element);

//     return element;
//   })(),
// );

// ------------------------

// import { sleep } from '@jeniex/utils/browser';

async function main(): Promise<void> {
  // if (confirm('Run confirm code?')) {
  //   await sleep(1000);
  //   const name = prompt('Enter name', 'Adam');

  //   if (name !== null) {
  //     await sleep(1000);
  //     alert(name);
  //   }
  // }

  console.log('Hello');
  console.log('JenieX');

  console.warn('Warn message');
  console.error('Error message');
  console.debug('Debug message');
}

main().catch((exception) => {
  alert((exception as Error).message);
});
