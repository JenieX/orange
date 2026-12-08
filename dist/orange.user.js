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
// ../node_modules/.pnpm/@jeniex+utils@1.4.2/node_modules/@jeniex/utils/browser/index.js
function noop() {}
const scriptName = typeof GM === "undefined" ? "" : GM.info.script.name;
function alert(message) {
	if (message === void 0) {
		window.alert(`[ ${scriptName} ]`);
		return;
	}
	window.alert(`[ ${scriptName} ]\n\n${message}`);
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
// src/console.ts
const debug = true;
const customizedConsole = customizeConsole(debug);
customizedConsole.log({ debug });
customizedConsole.log({ customizedConsole });
// src/main.ts
async function main() {
	customizedConsole.log("Hello");
	customizedConsole.log("JenieX");
	customizedConsole.warn("Warn message");
	customizedConsole.error("Error message");
	customizedConsole.debug("Debug message");
}
main().catch((exception) => {
	alert(exception.message);
});

//# sourceMappingURL=https://raw.githubusercontent.com/JenieX/orange/refs/heads/main/dist/orange.user.js.map