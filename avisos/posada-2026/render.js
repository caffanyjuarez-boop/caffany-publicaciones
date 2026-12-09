const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const url='file://'+path.resolve('plantilla.html');
const fmts=[
 {n:'post',w:1080,h:1350,u:10.8,top:14,pie:18,e:['21%','30%','60%']},
 {n:'historia',w:1080,h:1920,u:11.6,top:27,pie:20,e:['24%','33%','62%']},
];
for(const f of fmts){const p=await b.newPage({viewport:{width:f.w,height:f.h},deviceScaleFactor:2});
await p.goto(url);await p.addStyleTag({content:`:root{--w:${f.w}px;--h:${f.h}px;--u:${f.u}px;--top:${f.top};--pie:${f.pie};--e1:${f.e[0]};--e2:${f.e[1]};--e3:${f.e[2]}}`});
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
await p.screenshot({path:`caffany-posada-${f.n}.png`});await p.close();}
// carta 8.5x11 in = 816x1056 css px
const p=await b.newPage({viewport:{width:816,height:1056}});await p.goto(url);
await p.addStyleTag({content:`:root{--w:816px;--h:1056px;--u:8.16px;--top:15;--pie:16;--e1:21%;--e2:30%;--e3:60%} @page{size:Letter;margin:0} body{-webkit-print-color-adjust:exact;print-color-adjust:exact}`});
await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
await p.pdf({path:'caffany-posada-carta.pdf',format:'Letter',printBackground:true,margin:{top:0,right:0,bottom:0,left:0}});
await p.screenshot({path:'vista-carta.png'});await b.close();})();
