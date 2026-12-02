const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const tl=JSON.parse(fs.readFileSync('timeline.json'));const keys=process.argv.slice(2);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('console',m=>console.log('C:',m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8765/index.html');await p.waitForFunction('window.READY===true',{timeout:60000});
fs.mkdirSync('prev',{recursive:true});
for(const s of tl.scenes){if(keys.length&&!keys.includes(s.key))continue;
 const ts=s.lines.map(l=>l.end-0.1);
 for(let i=0;i<ts.length;i++){const t0=Date.now();await p.evaluate(t=>renderAt(t),ts[i]);await p.screenshot({path:`prev/${s.key}_${i}.jpg`,type:'jpeg',quality:80});if(i==0)console.log(s.key,'ms',Date.now()-t0)}}
await b.close()})();
