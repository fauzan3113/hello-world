const {chromium}=require('playwright');const {spawn}=require('child_process');
const [,,a,b,out]=process.argv;const FPS=30;
(async()=>{const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await br.newPage({viewport:{width:1080,height:1920}});await p.goto('http://localhost:8765/index2.html');await p.waitForFunction('window.READY===true',{timeout:60000});
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
for(let f=+a;f<+b;f++){await p.evaluate(t=>renderAt(t),f/FPS);const buf=await p.screenshot({type:'jpeg',quality:93});if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(f%300===0)console.log(out,f);}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await br.close();})();
