import { customizeConsole } from '@jeniex/utils/browser';

const debug = true;

console.log({ debug });

const customizedConsole = customizeConsole(debug);

console.log({ customizedConsole });

export { customizedConsole };
