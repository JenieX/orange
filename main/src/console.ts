import { customizeConsole } from '@jeniex/utils/browser';

const debug = true;

const customizedConsole = customizeConsole(debug);

console.log({ debug });
console.log({ customizedConsole });

export { customizedConsole };
