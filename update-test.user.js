// ==UserScript==
// @name         更新機能テスト
// @namespace    lodestone-update-test
// @version      1.1
// @match        https://photos.google.com/*
// @updateURL    https://ff14val-cafelatte.github.io/ios-webapp-test/update-test.user.js
// @downloadURL  https://ff14val-cafelatte.github.io/ios-webapp-test/update-test.user.js
// @grant        none
// @run-at       document-end
// ==/UserScript==
(()=>{const p=document.createElement('div');p.textContent='更新テスト Ver.1.1';Object.assign(p.style,{position:'fixed',left:'12px',top:'35%',background:'#38659a',color:'white',padding:'12px',borderRadius:'8px',zIndex:'2147483647',pointerEvents:'none'});document.body.appendChild(p);})();
