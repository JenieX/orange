// ==UserScript==
// @name           jx-orange-dev
// @version        0.0.0
// @match          https://jeniex.github.io/example/*
// @run-at         document-start
// @namespace      https://github.com/JenieX/user-js-work
// @author         JenieX
// @supportURL     https://github.com/JenieX/user-js-work/issues
// @homepageURL    https://github.com/JenieX/user-js-work/tree/main/orange
// @icon           https://github.com/JenieX/assets/raw/main/icons/violentmonkey-beta.png
// @license        MIT
// ==/UserScript==

fetch('http://localhost:1017/bundle/orange/')
  .then(async (response) => response.text())
  .then(async (responseText) => {
    const scripts = JSON.parse(responseText);
    // console.log(scripts);

    for (const script of scripts) {
      eval(script);
    }
  });
