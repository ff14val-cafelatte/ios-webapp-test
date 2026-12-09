// ==UserScript==
// @name 更新通知テスト
// @namespace lodestone-notification-test
// @version 1.1
// @match https://photos.google.com/*
// @run-at document-end
// @grant none
// ==/UserScript==
(async()=>{
 const b=document.createElement('div');
 Object.assign(b.style,{position:'fixed',left:'10px',top:'35%',maxWidth:'45%',padding:'12px',background:'#365e91',color:'white',borderRadius:'8px',zIndex:'2147483647',fontSize:'14px'});
 b.textContent='更新通知を確認中…';document.body.appendChild(b);
 const c=new AbortController();const t=setTimeout(()=>c.abort(),8000);
 try {const r=await fetch('https://ff14val-cafelatte.github.io/ios-webapp-test/update-test.user.js',{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:c.signal});if(!r.ok)throw Error('HTTP '+r.status);const s=await r.text();const v=s.match(/^\s*\/\/\s*@version\s+([\d.]+)/m)?.[1];const current='1.1'; const newer=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]||0)-(y[i]||0);if(d)return d>0;}return false;};if(!v)throw Error('version missing');if(newer(v,current)){b.textContent='新しいバージョンがあります！ Ver.'+v;}else{b.remove();}}catch(e){b.textContent='更新情報の取得失敗：'+e.name;}finally{clearTimeout(t);}
})();
