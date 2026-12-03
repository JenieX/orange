// ==UserScript==
// @name           jx-orange
// @version        0.0.1
// @match          https://jeniex.github.io/example/*
// @run-at         document-start
// @namespace      https://github.com/JenieX/user-js-work
// @author         JenieX
// @supportURL     https://github.com/JenieX/user-js-work/issues
// @homepageURL    https://github.com/JenieX/user-js-work/tree/main/orange
// @updateURL      https://github.com/JenieX/user-js-work/raw/refs/heads/main/orange/dist/orange.meta.js
// @downloadURL    https://github.com/JenieX/user-js-work/raw/refs/heads/main/orange/dist/orange.user.js
// @icon           https://github.com/JenieX/assets/raw/main/icons/violentmonkey.png
// @license        MIT
// ==/UserScript==
// \0rolldown/runtime.js
var __esmMin = (fn, res, err) => () => {
	if (err) throw err[0];
	try {
		return fn && (res = fn(fn = 0)), res;
	} catch (e) {
		throw err = [e], e;
	}
};
// ../node_modules/.pnpm/@jeniex+utils@1.4.2/node_modules/@jeniex/utils/browser/index.js
function noop() {}
/**
* A wrapper around `setTimeout`.
*
* @category Promise
*/
async function sleep(milliSeconds) {
	return new Promise((resolve) => {
		setTimeout(resolve, milliSeconds);
	});
}
function customizeConsole(debug = false) {
	const base = window.console;
	const logId = `[${scriptName}]:`;
	return {
		log: base.log.bind(base, logId),
		warn: base.warn.bind(base, logId),
		error: base.error.bind(base, logId),
		debug: debug ? base.log.bind(base, logId) : noop
	};
}
var scriptName;
function init_browser() {
	return (init_browser = __esmMin((() => {
		init_console();
		scriptName = typeof GM === "undefined" ? "" : GM.info.script.name;
	})))();
}
// src/console.ts
var customizedConsole;
function init_console() {
	return (init_console = __esmMin((() => {
		init_browser();
		customizedConsole = customizeConsole(true);
	})))();
}
// src/main.ts
async function main() {
	customizedConsole.log("Hello");
	customizedConsole.log("JenieX");
	await sleep(1e3);
	customizedConsole.log("It works!");
	if (confirm("")) {
		const a = prompt("", "");
		customizedConsole.log(a);
	}
	customizedConsole.warn("warn M");
	customizedConsole.error("Error M");
	customizedConsole.debug("debug M");
}
function init_main() {
	return (init_main = __esmMin((() => {
		init_console();
		init_browser();
		main().catch((exception) => {
			alert(exception.message);
		});
	})))();
}
init_main();
