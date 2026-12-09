// ==UserScript==
// @name         ロドスト画像サポート自動起動テスト
// @namespace    lodestone-image-support
// @version      0.1
// @description  Googleフォトでの自動起動検証
// @match        https://photos.google.com/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    if (document.getElementById('ld-auto-test')) return;

    const panel = document.createElement('div');
    panel.id = 'ld-auto-test';
    panel.textContent = '自動起動成功！';

    Object.assign(panel.style, {
        position: 'fixed',
        bottom: '80px',
        right: '12px',
        padding: '15px 20px',
        background: '#418b80',
        color: '#ffffff',
        borderRadius: '12px',
        fontSize: '16px',
        fontWeight: 'bold',
        boxShadow: '0 2px 10px #0004',
        zIndex: '2147483647'
    });

    document.body.appendChild(panel);
})();
