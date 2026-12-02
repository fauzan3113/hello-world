// ================= NEW SCENES (v2) =================
const fmtc=v=>String(v).replace('.',',');
function chevron(color,w=1.4,h=.7){const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(w,0);s.lineTo(w+h*.5,h/2);s.lineTo(w,h);s.lineTo(0,h);s.lineTo(h*.5,h/2);s.closePath();
 const g=new THREE.ExtrudeGeometry(s,{depth:.25,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:2});g.translate(-(w+h*.5)/2,-h/2,-.125);const m=mesh(g,std(color,{r:.35}));m.userData.base=m.scale.clone();return m}
function cloud(dark){const g=new THREE.Group();const m=std(dark?0x6b7280:0xf4f6f8,{r:.9});[[0,0,0,.45],[.45,.05,0,.35],[-.45,.02,0,.38],[.2,.25,0,.35],[-.2,.22,0,.33]].forEach(([x,y,z,r])=>{const s=mesh(new THREE.SphereGeometry(r,20,14),m,false);s.position.set(x,y,z);g.add(s)});g.userData.base=g.scale.clone();return g}
function rain(n,w,h){const g=new THREE.Group();const mat=new THREE.MeshBasicMaterial({color:0x7fb7ff});const drops=[];for(let i=0;i<n;i++){const d=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.18,4),mat);d.userData={x:(rnd()-.5)*w,z:(rnd()-.5)*.6,ph:rnd()};g.add(d);drops.push(d)}
 g.userData.update=t=>drops.forEach(d=>{const f=(t*1.6+d.userData.ph)%1;d.position.set(d.userData.x,-f*h,d.userData.z)});return g}
function rebar(){const g=new THREE.Group();const m=std(0x8a5a3c,{m:.6,r:.4});for(let i=0;i<12;i++){const c=mesh(new THREE.CylinderGeometry(.045,.045,2.2,8),m);c.rotation.z=Math.PI/2;c.position.set(0,.06+Math.floor(i/4)*.1,(i%4-1.5)*.11);g.add(c)}return g}
function plywood(n=8){const g=new THREE.Group();for(let i=0;i<n;i++){const b=mesh(new THREE.BoxGeometry(1.2,.05,.8),std(i%2?0xd9a066:0xc98e55,{r:.8}));b.position.y=.025+i*.055;b.rotation.y=(rnd()-.5)*.08;g.add(b)}return g}
function silo(){const g=new THREE.Group();const c=mesh(new THREE.CylinderGeometry(.45,.45,1.6,24),std(0xd0d4da,{m:.5,r:.3}));c.position.y=1.6;const k=mesh(new THREE.ConeGeometry(.45,.6,24),std(0xd0d4da,{m:.5,r:.3}));k.rotation.x=Math.PI;k.position.y=.5;
 [-.35,.35].forEach(x=>[-.35,.35].forEach(z=>{const l=mesh(new THREE.CylinderGeometry(.04,.04,.9,8),std(0x555a66));l.position.set(x,.45,z);g.add(l)}));g.add(c,k);return g}
function counter(w=700,h=220){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));s.renderOrder=999;let last='';
 s.userData.draw=(txt,sub,col='#ffe14d')=>{const k=txt+'|'+sub;if(k===last)return;last=k;const x=c.getContext('2d');x.clearRect(0,0,w,h);rr(x,8,8,w-16,h-16,40);x.fillStyle='#14141c';x.fill();x.textAlign='center';
  x.fillStyle=col;x.font=`900 ${h*.46}px Poppins`;x.fillText(txt,w/2,h*.55);x.fillStyle='#fff';x.font=`700 ${h*.16}px Poppins`;x.fillText(sub,w/2,h*.83);t.needsUpdate=true};return s}
function bar3(color,w=.5,d=.5){const m=mesh(new THREE.BoxGeometry(w,1,d),std(color,{r:.4,e:color,ei:.08}));return m}
function setH(m,h,y0=0){h=Math.max(.001,h);m.scale.y=h;m.position.y=y0+h/2;m.visible=h>.002}

// ---------- MAP (peta stasiun) ----------
const ST_POS=[V(-1.5,0,3.2),V(1.5,0,.8),V(-1.5,0,-1.6),V(1.5,0,-4.0),V(-.8,0,-6.6)];
const ST_N=['STATISTIK','PLS-SEM','INVENTORI','OPTIMASI','AHP–TOPSIS'],ST_C=[C.blue,C.purple,C.orange,C.green,C.red];
function buildMap(g){const pts=[V(0,0,5.6),...ST_POS,V(0,0,-8.6)];const curve=new THREE.CatmullRomCurve3(pts);
 const road=mesh(new THREE.TubeGeometry(curve,200,.28,8),std(0x3a3f4a,{r:.9}),false);road.scale.y=.08;road.position.y=.02;g.add(road);
 const dash=[];for(let i=0;i<60;i++){const p=curve.getPointAt(i/60),tg=curve.getTangentAt(i/60);const d=new THREE.Mesh(new THREE.BoxGeometry(.06,.01,.18),new THREE.MeshBasicMaterial({color:0xffe14d}));d.position.copy(p).add(V(0,.05,0));d.rotation.y=Math.atan2(tg.x,tg.z);g.add(d);dash.push(d)}
 const us=ST_POS.map(p=>{let best=0,bd=1e9;for(let i=0;i<=400;i++){const q=curve.getPointAt(i/400);const dd=q.distanceTo(p);if(dd<bd){bd=dd;best=i/400}}return best});
 const st=ST_POS.map((p,i)=>{const gr=new THREE.Group();gr.position.copy(p);const base=mesh(new THREE.CylinderGeometry(.75,.85,.3,32),std(0xe9e4da));base.position.y=.15;
  const top=mesh(new THREE.CylinderGeometry(.68,.68,.08,32),std(ST_C[i],{e:ST_C[i],ei:.15}));top.position.y=.34;const pole=mesh(new THREE.CylinderGeometry(.05,.05,1.4,8),std(0x555a66));pole.position.set(0,1.0,0);
  gr.add(base,top,pole);const lb=label([`${i+1}`,ST_N[i]],{size:46,bg:'#'+ST_C[i].toString(16).padStart(6,'0'),scale:.62});lb.position.set(0,2.0,0);gr.add(lb);
  const ck=label('✓',{size:110,weight:900,color:'#2fa84f',stroke:14,pad:4,scale:.75});ck.position.set(.75,2.5,0);gr.add(ck);gr.userData={lb,ck,top};gr.userData.base=gr.scale.clone();g.add(gr);return gr});
 const tr=truck();tr.scale.setScalar(.38);g.add(tr);
 function place(u){const p=curve.getPointAt(clamp(u,0,1)),tg=curve.getTangentAt(clamp(u,0,1));tr.position.copy(p);tr.rotation.y=Math.atan2(tg.x,tg.z)-Math.PI/2;}
 return {curve,us,st,tr,place,dash}}
function mapCam(lt,focus){const f=focus??V(0,0,-1.6);return {pos:V(f.x*.5+Math.sin(lt*.2)*.8,9.5,f.z+8.5),look:V(f.x*.5,0,f.z-1.2)}}
mk('map',g=>{const M=buildMap(g);return (lt,L)=>{M.st.forEach((s,i)=>{pop(s,seg(lt,L[i],.5));s.userData.ck.visible=false;s.userData.lb.visible=s.visible;s.userData.lb.scale.copy(s.userData.lb.userData.base)});
 const u=lt<L[5]?0:eio(clamp((lt-L[5])/(L.end-L[5]-.3)))*1;M.place(u);M.tr.userData.drum.rotation.y=lt*4;
 M.dash.forEach((d,i)=>{d.material.color.setHex(i/60<u?0x2fa84f:0xffe14d)});
 const k=lt<L[5]?Math.min(4,Math.max(0,L.findIndex((x,i)=>i<5&&lt<(L[i+1]??1e9)))):2;return mapCam(lt,V(0,0,lerp(-1.6,-1.6,0)))}});
function linkScene(K){return g=>{const M=buildMap(g);return (lt,L)=>{M.st.forEach((s,i)=>{s.visible=true;s.scale.copy(s.userData.base);s.userData.lb.visible=true;s.userData.lb.scale.copy(s.userData.lb.userData.base);
  pop(s.userData.ck,i<K?seg(lt,i===K-1?L[0]+.3:0,.5):0);s.userData.top.material.emissiveIntensity=i===K?(lt>L[2]?.5+.3*Math.sin(lt*6):.15):.15});
 const u=lerp(M.us[K-1],M.us[K],eio(seg(lt,L[2]-.3,Math.max(.8,L.end-L[2]))));M.place(u);M.tr.userData.drum.rotation.y=lt*4;
 M.dash.forEach((d,i)=>d.material.color.setHex(i/60<u?0x2fa84f:0xffe14d));
 const f=ST_POS[K-1].clone().lerp(ST_POS[K],eio(seg(lt,L[1],L.end-L[1])));return {pos:V(f.x*.4+Math.sin(lt*.3)*.5,7.2,f.z+7),look:V(f.x*.4,0,f.z-1)}}}}
mk('link1',linkScene(1));mk('link2',linkScene(2));mk('link3',linkScene(3));mk('link4',linkScene(4));

// ---------- INTRO ----------
mk('intro',g=>{const b=building(7);b.position.set(0,0,-2.5);g.add(b);const tr=truck();tr.scale.setScalar(.6);tr.position.set(0,0,2);g.add(tr);
 const t1=label(['SATU PROYEK','LIMA PERTANYAAN'],{size:80,weight:900,color:'#ffe14d',stroke:18,pad:10,scale:.75});t1.position.set(0,7.0,0);g.add(t1);
 const nm=label(['ARUNIKA','PT Cakrawala Konstruksi Utama'],{size:46,bg:'#0b2e4f',scale:.7});nm.position.set(0,7.6,-2.5);g.add(nm);
 const vol=label('91 ± 26 m³ / hari',{size:60,bg:'#c0262d',scale:.8});vol.position.set(0,5.9,1);g.add(vol);
 const chips=['pasokan beton','alat & tukang','cuaca','stok material','crane','bekisting'].map((t,i)=>{const l=label(t,{size:42,bg:'#ffffff',color:'#14141c',scale:.6});g.add(l);return l});
 const fl=label(['keputusan = feeling?','✗ parsial · rawan salah'],{size:46,bg:'#14141c',colors:['#ffe14d','#ff8080'],scale:.75});fl.position.set(0,5.9,1);g.add(fl);
 const cv=[[C.blue,'DIAGNOSIS','Bab II–III'],[C.blue,'KEPUTUSAN','Bab IV–VI'],[C.red,'INTEGRASI','Bab VII']].map(([c,a,s],i)=>{const m=chevron(c,1.0,.6);m.position.set(-1.6+i*1.6,6.0,1);g.add(m);const l=label([a,s],{size:38,color:'#fff',stroke:8,pad:4,scale:.5});l.position.set(-1.6+i*1.6,6.0,1.3);g.add(l);m.userData.l=l;return m});
 return (lt,L)=>{b.userData.floors.forEach((f,i)=>{const p=eout(seg(lt,i*.12,.5));f.visible=p>0;f.position.y=i+(1-p)*2});pop(t1,seg(lt,.1,.5)*(1-seg(lt,L[1],.3)));pop(nm,seg(lt,L[1],.5));
  tr.position.x=lerp(-6,6,(lt%9)/9);tr.userData.drum.rotation.y=lt*4;pop(vol,seg(lt,L[2],.5)*(1-seg(lt,L[3],.3)));
  chips.forEach((c,i)=>{const a=lt*.4+i*Math.PI/3;c.position.set(Math.cos(a)*2.3,3.2+Math.sin(a*2)*.3,Math.sin(a)*1.2-1.5);pop(c,seg(lt,L[3]+i*.15,.4)*(1-seg(lt,L[4],.3)))});
  pop(fl,seg(lt,L[4],.5)*(1-seg(lt,L[5],.3)));cv.forEach((m,i)=>{const p=seg(lt,L[5]+i*.5,.5);pop(m,p);pop(m.userData.l,p)});
  return {pos:V(Math.sin(lt*.15)*2,4.6,12),look:V(0,4,0)}}});

// ---------- DESC ----------
mk('desc',g=>{const vars=[['Truk',C.blue,.04],['Beton',C.red,.35],['Tunggu',C.orange,.4],['Kesiapan',C.green,.03],['Hujan',C.teal,0]];
 const P=vars.map((v,i)=>{const m=mesh(new THREE.CylinderGeometry(.32,.32,1,28),std(v[1],{e:v[1],ei:.1}));m.position.x=-2.2+i*1.1;g.add(m);const l=label(v[0],{size:40,bg:'#ffffff',color:'#14141c',scale:.5});l.position.set(-2.2+i*1.1,-.4,.5);g.add(l);m.userData.l=l;return m});
 const cl=cloud(true);cl.position.set(2.2,5.4,0);g.add(cl);const rn=rain(40,1.1,2.4);rn.position.set(2.2,5.1,0);g.add(rn);
 const s1=label('STABIL',{size:50,bg:'#2fa84f',scale:.6}),s2=label('VARIASI BESAR',{size:50,bg:'#f28c28',scale:.6}),s3=label(['maks 78 mm','median 4 mm'],{size:44,bg:'#1fa3a3',scale:.6});g.add(s1,s2,s3);
 const hd=label(['60 HARI','5 VARIABEL'],{size:60,weight:900,color:'#fff',stroke:12,pad:6,scale:.7});hd.position.set(0,5.4,0);g.add(hd);
 return (lt,L)=>{pop(hd,seg(lt,0,.5)*(1-seg(lt,L[1],.3)));P.forEach((m,i)=>{const p=eout(seg(lt,.2+i*.15,.6));const v=vars[i];let h=2.2;
   if(i===4){h=1.0+(lt>L[3]?2.6*Math.max(0,Math.sin(lt*2.2))**8:0)}else if(lt>L[2]&&(i===1||i===2)){h=2.2*(1+v[2]*Math.sin(lt*4+i))}else if(lt>L[1]&&(i===0||i===3)){h=2.2*(1+v[2]*Math.sin(lt*2+i))}
   setH(m,h*p,0);pop(m.userData.l,seg(lt,.3+i*.15,.4));m.material.emissiveIntensity=((lt>L[1]&&lt<L[2]&&(i===0||i===3))||(lt>L[2]&&lt<L[3]&&(i===1||i===2))||(lt>L[3]&&i===4))?.5:.1});
  s1.position.set(-.55,4.0,.5);pop(s1,seg(lt,L[1]+.2,.4)*(1-seg(lt,L[2],.3)));s2.position.set(-.55,4.6,.5);pop(s2,seg(lt,L[2]+.2,.4)*(1-seg(lt,L[3],.3)));
  s3.position.set(.9,4.4,.5);pop(s3,seg(lt,L[3]+.3,.4));pop(cl,seg(lt,L[3],.5));rn.visible=lt>L[3]+.3;rn.userData.update(lt);
  return {pos:V(Math.sin(lt*.25)*1.2,3.6,9.5),look:V(0,2.6,0)}}});

// ---------- CORR ----------
mk('corr',g=>{const B0=V(0,2.6,0);const beton=ball(C.red,.6);beton.position.copy(B0);g.add(beton);const bl=label('BETON',{size:44,weight:900,color:'#fff',stroke:8,pad:4,scale:.55});bl.position.copy(B0);g.add(bl);
 const nodes=[['TRUK',C.blue,V(-1.9,4.6,0),.618,true],['HUJAN',C.teal,V(1.9,4.6,0),-.366,true],['TUNGGU',C.orange,V(-1.9,.8,0),-.201,false],['KESIAPAN',C.green,V(1.9,.8,0),.25,false]];
 const N=nodes.map(([n,c,p,r,sig],i)=>{const b=ball(c,.42);b.position.copy(p);g.add(b);const l=label(n,{size:36,weight:900,color:'#fff',stroke:7,pad:3,scale:.45});l.position.copy(p);g.add(l);
  const a=arrow(sig?(r>0?C.green:C.red):0xb8bec8,.04);g.add(a);const rl=label((sig?'':'')+'r '+fmtc(r.toFixed(3).replace('0.','0.'))+(sig?' ✓':' · p>0,05'),{size:40,bg:sig?(r>0?'#2fa84f':'#c0262d'):'#6b7280',scale:.5});rl.position.copy(p.clone().lerp(B0,.5)).add(V(0,.35,.3));g.add(rl);return {b,l,a,rl,r,sig,p}});
 const cubes=[];for(let i=0;i<60;i++){const c=cube(i<34?C.green:0x9aa3ad,.22);c.userData.base=c.scale.clone();g.add(c);cubes.push(c)}
 const k1=label(['34 hari','PRODUKTIF'],{size:46,bg:'#2fa84f',scale:.6}),k2=label(['26 hari','RENDAH'],{size:46,bg:'#6b7280',scale:.6}),kh=label('K-Means · k = 2 · SSE 224,73',{size:44,bg:'#0b2e4f',scale:.6});g.add(k1,k2,kh);
 const ch=label(['truk ↑  tunggu ↓','hujan ↓  beton ↑'],{size:44,bg:'#ffffff',color:'#14141c',scale:.6});g.add(ch);
 return (lt,L)=>{const net=lt<L[3]-.2;const lines=[0,1,2,2];
  pop(beton,net?seg(lt,0,.5):0);bl.visible=beton.visible;bl.scale.copy(bl.userData.base);
  N.forEach((n,i)=>{const t0=L[lines[i]]+(i===3?.3:0);const p=net?seg(lt,t0,.5):0;pop(n.b,p);n.l.visible=n.b.visible;n.l.scale.copy(n.l.userData.base);
   setArrow(n.a,n.p,B0,net?eout(seg(lt,t0+.2,.6)):0,n.sig?.03+Math.abs(n.r)*.12:.025,.45,.62);pop(n.rl,net?seg(lt,t0+.5,.4):0)});
  cubes.forEach((c,i)=>{const p=seg(lt,L[3]-.2+i*.01,.6);c.visible=p>0;if(!c.visible)return;const left=i<34;const j=left?i:i-34;const tx=(left?-1.4:1.4)+((j%6)-2.5)*.26,ty=.13+Math.floor(j/6)*.26;
   const sx=((i*37)%60/60-.5)*5,sy=4+((i*13)%10)/5;const k=eout(p);c.position.set(lerp(sx,tx,k),lerp(sy,ty,k),0);c.rotation.y=(1-k)*3;c.scale.setScalar(1)});
  k1.position.set(-1.4,2.6,.3);k2.position.set(1.4,2.2,.3);kh.position.set(0,4.2,.3);pop(k1,seg(lt,L[4],.4));pop(k2,seg(lt,L[4]+.2,.4));pop(kh,seg(lt,L[3]+.3,.4));
  ch.position.set(0,3.4,.6);pop(ch,seg(lt,L[5]+.2,.4));
  return {pos:V(Math.sin(lt*.2)*1.2,3.4,net?9.5:8.5),look:V(0,net?2.7:2.0,0)}}});

// ---------- SPC ----------
mk('spc',g=>{const CH=[{n:'R-chart · Waktu tunggu',v:[28,18,73,30,33,29,47,25,38,22,30,45],ucl:72.33,cl:34.2,lcl:0,o:2,lo:-5,hi:85,lab:'SG 3 · R 73 > UCL 72,33'},
  {n:'X̄-chart · Kesiapan operasi',v:[95.6,94.6,94.2,93.8,91.8,94,85.4,93,94.6,94.8,94,94.8],ucl:98.9,cl:93.3,lcl:87.77,o:6,lo:83,hi:100,lab:'SG 7 · X̄ 85,40 < LCL 87,77'},
  {n:'R-chart · Curah hujan',v:[13,23,26,22,12,34,23,11,13,78,26,14],ucl:53.93,cl:25.5,lcl:0,o:9,lo:-5,hi:85,lab:'SG 10 · R 78 > UCL 53,93'}];
 const W=4.4,X=i=>-W/2+i*(W/11),Y=(v,c)=>.6+(v-c.lo)/(c.hi-c.lo)*3.4;
 const panel=new THREE.Mesh(new THREE.BoxGeometry(W+.6,3.8,.06),std(0xffffff,{r:.8}));panel.position.set(0,2.45,-.15);panel.receiveShadow=true;g.add(panel);
 const lim=[C.red,0x2e6fdb,C.red].map(c=>{const m=new THREE.Mesh(new THREE.BoxGeometry(W+.3,.03,.03),new THREE.MeshBasicMaterial({color:c}));g.add(m);return m});
 const limL=['UCL','CL','LCL'].map((t,i)=>{const l=label(t,{size:34,bg:i===1?'#2e6fdb':'#c0262d',scale:.4});g.add(l);return l});
 const pts=[...Array(12)].map(()=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.08,16,12),std(0x0b2e4f));g.add(s);return s});
 const segs=[...Array(11)].map(()=>{const a=arrow(0x0b2e4f,.018);a.userData.hd.visible=false;g.add(a);return a});
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.28,.035,10,40),new THREE.MeshBasicMaterial({color:C.red}));g.add(ring);
 const tl=CH.map(c=>{const l=label(c.n,{size:44,bg:'#0b2e4f',scale:.6});l.position.set(0,4.75,0);g.add(l);return l});
 const ol=CH.map(c=>{const l=label(c.lab,{size:42,bg:'#c0262d',scale:.55});g.add(l);return l});
 const days=[];for(let i=0;i<60;i++){const c=cube(i<50?C.blue:C.orange,.16);c.userData.base=c.scale.clone();g.add(c);days.push(c)}
 const sg=label(['12 subgrup × 5 hari','baseline 1–10 · monitoring 11–12'],{size:42,bg:'#0b2e4f',scale:.6});sg.position.set(0,4.6,0);g.add(sg);
 const r3=label(['3 dari 4 penyimpangan','di R-chart'],{size:44,bg:'#f28c28',scale:.6});r3.position.set(0,5.4,0);g.add(r3);
 return (lt,L)=>{const intro=lt<L[1]-.2;
  days.forEach((c,i)=>{const p=seg(lt,i*.02,.4);const sgi=Math.floor(i/5),k=i%5;const grp=eio(seg(lt,L[0]+1.5,1));c.visible=intro&&p>0;
   c.position.set(lerp(-2.4+(i%15)*.34,X(sgi),grp),lerp(1+Math.floor(i/15)*.4,.2+k*.18,grp),lerp(0,0,grp));c.scale.setScalar(Math.max(.01,back(p)))});
  pop(sg,intro?seg(lt,L[0]+.5,.4):0);
  const ci=lt<L[2]?0:lt<L[3]?1:2;const c=CH[ci];const show=!intro;panel.visible=show;
  const tr=eout(seg(lt,[L[1],L[2],L[3]][ci],.6));
  [c.ucl,c.cl,c.lcl].forEach((v,i)=>{lim[i].visible=show;lim[i].position.set(0,Y(v,c),0);limL[i].visible=show;limL[i].scale.copy(limL[i].userData.base);limL[i].position.set(W/2+.45,Y(v,c),0)});
  const mon=lt>L[5];pts.forEach((s,i)=>{s.visible=show;const y=lerp(Y(c.cl,c),Y(c.v[i],c),tr);s.position.set(X(i),y,0);s.material.color.setHex(i===c.o?C.red:(i>=10?(mon?C.orange:0x0b2e4f):0x0b2e4f));s.scale.setScalar(i===c.o?1.6:1)});
  segs.forEach((a,i)=>{if(!show){a.visible=false;return}setArrow(a,pts[i].position,pts[i+1].position,1,.018);a.userData.hd.visible=false});
  ring.visible=show&&tr>.9;ring.position.copy(pts[c.o].position);ring.scale.setScalar(1+.15*Math.sin(lt*6));
  tl.forEach((l,i)=>pop(l,show&&i===ci?seg(lt,[L[1],L[2],L[3]][i],.4):0));ol.forEach((l,i)=>{l.position.copy(pts[c.o].position).add(V(i===2?-1.0:0,.7,.3));pop(l,show&&i===ci?seg(lt,[L[1],L[2],L[3]][i]+.8,.4):0)});
  pop(r3,seg(lt,L[4],.4)*(1-seg(lt,L[5],.3)));
  return {pos:V(Math.sin(lt*.2)*.8,3.2,8.6),look:V(0,2.5,0)}}});

// ---------- REG ----------
mk('reg',g=>{const eq=label('Ŷ = b₀ + b₁X₁ + b₂X₂ + b₃X₃ + b₄X₄',{size:46,bg:'#0b2e4f',scale:.62});eq.position.set(0,5.9,0);g.add(eq);
 const base=mesh(new THREE.BoxGeometry(4.8,.25,1.2),std(0xb9b4ab));base.position.y=1.6;g.add(base);
 const it=[['+1 truk','+14,53 m³',14.53,C.green],['+1% siap','+1,91 m³',1.91,C.green],['+1 mnt tunggu','−0,46 m³',-0.46,C.red],['+1 mm hujan','−0,65 m³',-0.65,C.red]];
 const A=it.map(([a,b,v,c],i)=>{const ar=arrow(c,.13);g.add(ar);const l=label([a,b],{size:38,bg:'#'+c.toString(16).padStart(6,'0'),scale:.5});g.add(l);ar.userData.l=l;ar.userData.v=v;ar.userData.x=-1.8+i*1.2;return ar});
 const r2=label(['R² 63,96%','semua p < 0,05'],{size:54,bg:'#14141c',colors:['#ffe14d','#7bd389'],scale:.7});r2.position.set(0,5.2,.4);g.add(r2);
 const strong=label('terkuat: truk (β 0,613)',{size:42,bg:'#2fa84f',scale:.55});strong.position.set(-1.8,5.6,.3);g.add(strong);
 return (lt,L)=>{pop(eq,seg(lt,0,.5)*(1-seg(lt,L[4],.3)));pop(base,seg(lt,.3,.5));
  const t0=[L[1],L[2],L[3],L[3]+.4];A.forEach((a,i)=>{const v=a.userData.v,h=.35+Math.abs(v)*.2;const p=eout(seg(lt,t0[i],.7));const y0=1.75,from=V(a.userData.x,v>0?y0:y0+.0,0),to=V(a.userData.x,v>0?y0+h:y0-h-.2,0);
   if(v<0){from.y=y0+h+.2;to.y=y0+.12}setArrow(a,from,to,p,.12);a.userData.l.position.set(a.userData.x,v>0?y0+h+.55:y0+h+.75,.3);pop(a.userData.l,seg(lt,t0[i]+.3,.4))});
  pop(r2,seg(lt,L[4],.5));pop(strong,seg(lt,L[4]+.6,.4));
  return {pos:V(Math.sin(lt*.22)*1.5,3.6,9.2),look:V(0,3.0,0)}}});

// ---------- MANOVA ----------
mk('manova',g=>{const G=[['A · tanpa hujan',97.28,25,0],['B · ringan',91.36,28,1],['C · deras',70.71,7,2]];
 const P=G.map(([n,v,c,k],i)=>{const m=mesh(new THREE.BoxGeometry(.9,1,.9),std(k===2?C.red:C.blue,{r:.4}));m.position.x=-1.6+i*1.6;g.add(m);
  const l=label([n,'n = '+c],{size:38,bg:'#ffffff',color:'#14141c',scale:.5});l.position.set(-1.6+i*1.6,-.35,.6);g.add(l);const vl=label(fmtc(v)+' m³',{size:44,weight:900,color:'#fff',stroke:9,pad:4,scale:.55});g.add(vl);m.userData={l,vl,v};return m});
 const c1=cloud(false);c1.position.set(0,4.9,0);c1.scale.setScalar(.7);c1.userData.base=c1.scale.clone();const r1=rain(10,.8,1.6);r1.position.set(0,4.6,0);
 const c2=cloud(true);c2.position.set(1.6,4.9,0);const r2=rain(45,1.1,2.0);r2.position.set(1.6,4.6,0);g.add(c1,r1,c2,r2);
 const h0=label(['H₀: kinerja 3 kelompok sama','4 variabel diuji sekaligus'],{size:42,bg:'#0b2e4f',scale:.6});h0.position.set(0,6.2,0);g.add(h0);
 const res=label(['Wilks p 0,0194','H₀ DITOLAK → BEDA'],{size:48,bg:'#c0262d',scale:.65});res.position.set(0,6.2,0);g.add(res);
 const dn=label(['beton −27,31%','tunggu +11,61%'],{size:44,bg:'#14141c',colors:['#ff8080','#ffd23f'],scale:.6});dn.position.set(.3,3.3,.6);g.add(dn);
 const ks=label('kesiapan 96% !',{size:46,bg:'#f28c28',scale:.6});ks.position.set(1.6,3.6,.6);g.add(ks);const hh=hardhat();hh.position.set(1.6,2.9,.6);hh.userData.base=hh.scale.clone();g.add(hh);
 return (lt,L)=>{P.forEach((m,i)=>{const p=eout(seg(lt,.2+i*.3,.7));const h=m.userData.v/35*p;setH(m,h);pop(m.userData.l,seg(lt,.4+i*.3,.4));m.userData.vl.position.set(m.position.x,h+.35,.3);pop(m.userData.vl,seg(lt,.8+i*.3,.4))});
  pop(c1,seg(lt,.8,.5));pop(c2,seg(lt,1.1,.5));r1.visible=lt>1;r2.visible=lt>1.3;r1.userData.update(lt);r2.userData.update(lt);
  pop(h0,seg(lt,L[1],.4)*(1-seg(lt,L[2],.3)));pop(res,seg(lt,L[2]+.3,.4));pop(dn,seg(lt,L[3]+.3,.4)*(1-seg(lt,L[4],.3)));pop(ks,seg(lt,L[4]+.2,.4));pop(hh,seg(lt,L[4],.4));hh.rotation.y=lt;
  P[2].material.emissive.setHex(lt>L[3]?C.red:0);P[2].material.emissiveIntensity=lt>L[3]?.3+.2*Math.sin(lt*5):0;
  return {pos:V(Math.sin(lt*.2)*1.2,3.8,9.2),look:V(0,2.9,0)}}});

// ---------- FORECAST ----------
mk('fc',g=>{const M=[['Naive',36.31],['MA(3)',28.19],['MA(5)',27.51],['MA(7)',25.54],['SES',26.66],['Trend',25.77]];
 const B=M.map(([n,v],i)=>{const m=bar3(n==='MA(7)'?C.orange:C.blue,.5,.5);m.position.x=-2.1+i*.84;g.add(m);const l=label([n,fmtc(v)+'%'],{size:36,bg:'#ffffff',color:'#14141c',scale:.42});g.add(l);m.userData={l,v};return m});
 const crown=label('♛ JUARA',{size:50,bg:'#f28c28',scale:.6});g.add(crown);const mh=label('MAPE (makin pendek makin bagus)',{size:40,bg:'#0b2e4f',scale:.55});mh.position.set(0,5.6,0);g.add(mh);
 const last=[73,80,109,85,123,123,157];const LB=last.map((v,i)=>{const m=bar3(C.blue,.36,.36);m.position.x=-2.3+i*.45;g.add(m);return m});
 const FB=[...Array(5)].map((_,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.36,1,.36),new THREE.MeshStandardMaterial({color:C.green,transparent:true,opacity:.55}));m.position.x=1.0+i*.45;g.add(m);return m});
 const fl=label(['F₆₁ = (73+80+109+85+123+123+157)/7','= 107,14 m³/hari'],{size:40,bg:'#14141c',colors:['#fff','#ffe14d'],scale:.55});fl.position.set(0,5.7,0);g.add(fl);
 const dl=label(['hari 54–60','aktual'],{size:34,bg:'#2e6fdb',scale:.42}),fl2=label(['hari 61–65','ramalan'],{size:34,bg:'#2fa84f',scale:.42});dl.position.set(-.95,-.35,.5);fl2.position.set(1.9,-.35,.5);g.add(dl,fl2);
 const ts=label(['Tracking signal 7,46','ramalan cenderung terlalu rendah → update!'],{size:40,bg:'#c0262d',scale:.55});ts.position.set(0,4.85,.3);g.add(ts);
 return (lt,L)=>{const race=lt<L[2]-.3;pop(mh,race?seg(lt,0,.4):0);
  B.forEach((m,i)=>{const p=race?eout(seg(lt,.3+i*.15,.7)):0;setH(m,m.userData.v/9*p);m.userData.l.position.set(m.position.x,m.userData.v/9*p+.45,.3);pop(m.userData.l,race?seg(lt,.6+i*.15,.4):0);
   m.material.emissiveIntensity=(i===3&&lt>L[1])?.4+.2*Math.sin(lt*6):.08});
  crown.position.set(B[3].position.x,25.54/9+1.1,.3);pop(crown,race?seg(lt,L[1]+.3,.4):0);
  LB.forEach((m,i)=>{const p=race?0:eout(seg(lt,L[2]-.3+i*.08,.5));setH(m,last[i]/40*p)});FB.forEach((m,i)=>{const p=race?0:eout(seg(lt,L[2]+.6+i*.1,.5));setH(m,107.14/40*p)});
  pop(fl,race?0:seg(lt,L[2]+.2,.4)*(1-seg(lt,L[3],.3)));pop(dl,race?0:seg(lt,L[2],.4));pop(fl2,race?0:seg(lt,L[2]+.8,.4));pop(ts,seg(lt,L[3]+.2,.4));
  return {pos:V(Math.sin(lt*.2)*1.2,3.5,9.2),look:V(0,2.7,0)}}});

// ---------- EOQ ----------
mk('eoq',g=>{const tr=truck();tr.scale.setScalar(.45);tr.position.set(-1.9,0,0);const rb=rebar();rb.scale.setScalar(.6);rb.position.set(0,0,0);const pw=plywood(10);pw.position.set(1.9,0,0);g.add(tr,rb,pw);
 [tr,rb,pw].forEach(o=>o.userData.base=o.scale.clone());
 const ml=[['ReadyMix','m³'],['Rebar HRB400','ton'],['Plywood','lembar']].map((n,i)=>{const l=label(n,{size:38,bg:'#ffffff',color:'#14141c',scale:.5});l.position.set(-1.9+i*1.9,-.35,.6);g.add(l);return l});
 // seesaw
 const ss=new THREE.Group();ss.position.set(0,2.4,0);g.add(ss);const piv=mesh(new THREE.ConeGeometry(.3,.5,4),std(0x555a66));piv.position.y=-.25;ss.add(piv);
 const beam=new THREE.Group();ss.add(beam);const bm=mesh(new THREE.BoxGeometry(3.6,.08,.4),std(0x8c96a3,{m:.4}));beam.add(bm);
 const bx1=cube(C.orange,.55);bx1.position.set(-1.5,.32,0);const bx2=cube(C.blue,.55);bx2.position.set(1.5,.32,0);beam.add(bx1,bx2);
 const l1=label('biaya PESAN',{size:40,bg:'#f28c28',scale:.5});l1.position.set(-1.5,1.0,.3);const l2=label('biaya SIMPAN',{size:40,bg:'#2e6fdb',scale:.5});l2.position.set(1.5,1.0,.3);beam.add(l1,l2);
 const fe=label(['EOQ = √(2·D·Co / Ch)','pesan = simpan'],{size:46,bg:'#14141c',colors:['#ffe14d','#fff'],scale:.62});fe.position.set(0,4.8,0);g.add(fe);
 // sawtooth
 const sw=new THREE.Group();sw.position.set(0,1.0,0);g.add(sw);const pts=[];let x=-2.2;for(let k=0;k<4;k++){pts.push(V(x,2.2,0));x+=1.1;pts.push(V(x,0,0))}
 const segA=[];for(let i=0;i<pts.length-1;i++){const a=arrow(C.navy,.03);a.userData.hd.visible=false;sw.add(a);segA.push(a)}
 const rop=new THREE.Mesh(new THREE.BoxGeometry(4.6,.03,.03),new THREE.MeshBasicMaterial({color:C.orange}));rop.position.y=.8;sw.add(rop);const rl=label('ROP = d × LT',{size:40,bg:'#f28c28',scale:.5});rl.position.set(2.7,.8,0);sw.add(rl);
 const so=label(['SS = 0','telat dikit → STOCKOUT!'],{size:44,bg:'#c0262d',scale:.6});so.position.set(0,4.4,.3);g.add(so);
 return (lt,L)=>{const mats=lt<L[1]-.2;[tr,rb,pw].forEach((o,i)=>pop(o,mats?seg(lt,.2+i*.3,.5):0));ml.forEach((l,i)=>pop(l,mats?seg(lt,.4+i*.3,.4):0));tr.userData.drum.rotation.y=lt*4;
  const sv=lt>=L[1]-.2&&lt<L[2]-.2;ss.visible=sv;ss.scale.setScalar(sv?back(seg(lt,L[1]-.2,.6)):.01);beam.rotation.z=sv?Math.sin(lt*3)*.25*Math.exp(-(lt-L[1])*.8):0;pop(l1,sv?1:0);pop(l2,sv?1:0);pop(fe,sv?seg(lt,L[1]+.3,.4):0);
  const st=lt>=L[2]-.2;sw.visible=st;segA.forEach((a,i)=>setArrow(a,pts[i],pts[i+1],st?clamp((lt-L[2]-i*.25)/.25):0,.03));segA.forEach(a=>a.userData.hd.visible=false);pop(rl,st?seg(lt,L[2]+1,.4):0);rop.visible=st&&lt>L[2]+.8;
  pop(so,seg(lt,L[3]+.2,.4));
  return {pos:V(Math.sin(lt*.2)*1.2,3.4,9),look:V(0,2.4,0)}}});

// ---------- MONTE CARLO ----------
mk('mc',g=>{const dice=[...Array(6)].map((_,i)=>{const d=cube(0xffffff,.45);d.position.set(-1.8+i*.72,4.8,0);d.userData.base=d.scale.clone();g.add(d);return d});
 const NB=26,hb=[];for(let i=0;i<NB;i++){const b=bar3(C.blue,.16,.3);b.position.set(-2.1+i*.17,0,0);g.add(b);hb.push(b)}
 const hv=[...Array(NB)].map((_,i)=>.25+Math.exp(-Math.pow((i-9)/4,2))+.8*Math.exp(-Math.pow((i-17)/3.5,2)));
 const cnt=counter();cnt.scale.set(2.8,.88,1);cnt.position.set(0,5.9,0);g.add(cnt);
 const p95=new THREE.Mesh(new THREE.BoxGeometry(.04,3.2,.4),new THREE.MeshBasicMaterial({color:C.red}));p95.position.set(-2.1+21*.17,1.6,0);g.add(p95);const pl=label('P95',{size:44,bg:'#c0262d',scale:.5});pl.position.set(-2.1+21*.17,3.5,.2);g.add(pl);
 const inp=label(['demand: triangular 80–100–120%','lead time: LT−1, LT, LT+1 (1/3)'],{size:40,bg:'#0b2e4f',scale:.55});inp.position.set(0,4.0,.3);g.add(inp);
 const fm=label(['SSα = Pα(DLT) − mean DLT','ROPα = mean DLT + SSα'],{size:42,bg:'#14141c',colors:['#ffe14d','#fff'],scale:.58});fm.position.set(0,4.1,.3);g.add(fm);
 const res=label(['SS Rebar 4,89 t · ROP 20,90 t','SS Plywood 7,67 lbr · ROP 24,65'],{size:42,bg:'#2fa84f',scale:.58});res.position.set(0,4.1,.3);g.add(res);
 return (lt,L)=>{dice.forEach((d,i)=>{pop(d,seg(lt,.1+i*.1,.4)*(1-seg(lt,L[2],.4)));d.rotation.set(lt*3+i,lt*2.3+i,0);d.position.y=4.8+Math.abs(Math.sin(lt*4+i))*.3});
  const prog=clamp((lt-.3)/(L[2]-.3));cnt.userData.draw(Math.round(eio(prog)*10000).toLocaleString('id-ID')+'×','iterasi per material');cnt.visible=lt>.2;
  hb.forEach((b,i)=>{setH(b,hv[i]*2.2*clamp(prog*1.2));b.material.color.setHex(lt>L[2]&&i>=21?C.red:C.blue)});
  p95.visible=lt>L[2];p95.scale.y=eout(seg(lt,L[2],.5))+.01;pop(pl,seg(lt,L[2]+.3,.4));
  pop(inp,seg(lt,L[1],.4)*(1-seg(lt,L[2],.3)));pop(fm,seg(lt,L[2]+.4,.4)*(1-seg(lt,L[3],.3)));pop(res,seg(lt,L[3]+.3,.4));
  return {pos:V(Math.sin(lt*.2)*1.2,3.4,9),look:V(0,2.6,0)}}});

// ---------- CSL ----------
mk('csl',g=>{const coin=mesh(new THREE.CylinderGeometry(.6,.6,.08,40),std(0xf2c14e,{m:.8,r:.25}));coin.position.set(0,4.4,0);coin.userData.base=coin.scale.clone();g.add(coin);
 const rk=bar3(C.red,.8,.8);rk.position.x=-1.2;const cs=bar3(C.blue,.8,.8);cs.position.x=1.2;g.add(rk,cs);
 const rl=label('',{size:10});const rkl=counter(600,200);rkl.scale.set(1.9,.63,1);g.add(rkl);const csl=counter(600,200);csl.scale.set(1.9,.63,1);g.add(csl);
 const n1=label('RISIKO stockout',{size:40,bg:'#ffffff',color:'#c0262d',scale:.5});n1.position.set(-1.2,-.35,.6);const n2=label('BIAYA (TRC)',{size:40,bg:'#ffffff',color:'#2e6fdb',scale:.5});n2.position.set(1.2,-.35,.6);g.add(n1,n2);
 const tag=label('+5,10% = +Rp1,49 juta/tahun',{size:44,bg:'#2fa84f',scale:.6});tag.position.set(0,5.4,.3);g.add(tag);
 const sl=silo();sl.position.set(-1.6,0,-1.2);sl.userData.base=sl.scale.clone();g.add(sl);const tr=truck();tr.scale.setScalar(.5);g.add(tr);
 const jl=label(['READYMIX = JUST-IN-TIME','reservasi batching plant · jadwal armada · pemasok alternatif'],{size:38,bg:'#0b2e4f',colors:['#ffe14d','#fff'],scale:.55});jl.position.set(0,4.4,0);g.add(jl);
 return (lt,L)=>{const jit=lt>L[3]-.2;pop(coin,jit?0:seg(lt,0,.4)*(1-seg(lt,L[1],.3)));coin.rotation.x=lt*8;
  const k=eio(seg(lt,L[1],1.2));const risk=lerp(50.32,5,k),cost=lerp(29.139,30.626,eio(seg(lt,L[2],1)));
  const sh=!jit;rk.visible=cs.visible=n1.visible=n2.visible=sh;if(sh){setH(rk,risk/14*eout(seg(lt,.2,.6)));setH(cs,cost/9*eout(seg(lt,.4,.6)));pop(n1,1);pop(n2,1)}
  rkl.visible=csl.visible=sh;rkl.position.set(-1.2,rk.scale.y+.55,.3);csl.position.set(1.2,cs.scale.y+.55,.3);rkl.userData.draw(fmtc(risk.toFixed(2))+'%',k>.99?'CSL 95%':'deterministik',k>.5?'#7bd389':'#ff8080');
  csl.userData.draw('Rp'+fmtc(cost.toFixed(3)),'juta/tahun','#9fd0ff');pop(tag,sh?seg(lt,L[2]+.8,.4):0);
  pop(sl,jit?seg(lt,L[3]-.2,.5):0);tr.visible=jit;tr.position.set(lerp(5,0.6,eout(seg(lt,L[3],2))),0,.6);tr.userData.drum.rotation.y=lt*4;pop(jl,jit?seg(lt,L[3]+.3,.4):0);
  return {pos:V(Math.sin(lt*.2)*1.2,3.5,9.2),look:V(0,2.6,0)}}});

// ---------- LP1 ----------
function slabM(){return mesh(new THREE.BoxGeometry(1.2,.12,.9),std(0xc9c3b8))}function balokM(){return mesh(new THREE.BoxGeometry(1.4,.28,.22),std(0xb9b4ab))}function kolomM(){return mesh(new THREE.BoxGeometry(.28,1.4,.28),std(0xa9a49b))}
mk('lp1',g=>{const E=[[slabM(),'Slab','Rp2,0 jt'],[balokM(),'Balok','Rp2,6 jt'],[kolomM(),'Kolom','Rp3,0 jt']];
 E.forEach(([m,n,p],i)=>{m.position.set(-1.8+i*1.8,4.4,0);m.userData.base=m.scale.clone();g.add(m);const l=label([n,p],{size:42,bg:'#0b2e4f',colors:['#fff','#ffe14d'],scale:.55});l.position.set(-1.8+i*1.8,5.5,0);g.add(l);m.userData.l=l});
 const R=[['Tukang','2.000 jam',C.blue],['Crane','600 jam',C.orange],['Bekisting','240 set',C.green]].map(([n,v,c],i)=>{const t=mesh(new THREE.CylinderGeometry(.42,.42,1.8,28),std(c,{e:c,ei:.1}));t.position.set(-1.8+i*1.8,.9,0);t.userData.base=t.scale.clone();g.add(t);
  const l=label([n,v],{size:40,bg:'#ffffff',color:'#14141c',scale:.5});l.position.set(-1.8+i*1.8,2.25,.4);g.add(l);t.userData.l=l;return t});
 const sy=label(['balok ≥ 60% kolom','semua elemen ≥ 1 unit'],{size:42,bg:'#7b4bd6',scale:.58});sy.position.set(0,3.2,.6);g.add(sy);
 const h1=balokM(),h2=balokM();h1.scale.x=.5;h2.scale.x=.5;g.add(h1,h2);const x=label('✗ ½ BALOK',{size:60,weight:900,color:'#ff4d4d',stroke:12,pad:4,scale:.7});x.position.set(0,3.4,1);g.add(x);
 const ip=label('LP → IP (bilangan bulat)',{size:46,bg:'#14141c',color:'#ffe14d',scale:.6});ip.position.set(0,6.3,0);g.add(ip);
 return (lt,L)=>{E.forEach(([m],i)=>{pop(m,seg(lt,.2+i*.3,.5));m.rotation.y=Math.sin(lt*.8+i)*.4;pop(m.userData.l,seg(lt,.4+i*.3,.4))});
  R.forEach((t,i)=>{pop(t,seg(lt,L[1]+i*.3,.5));pop(t.userData.l,seg(lt,L[1]+.2+i*.3,.4))});pop(sy,seg(lt,L[2]+.2,.4)*(1-seg(lt,L[3],.3)));
  const hs=lt>L[3];h1.visible=h2.visible=hs;const s=eout(seg(lt,L[3]+.3,.6));h1.position.set(-.35-s*.4,3.4,.8);h2.position.set(.35+s*.4,3.4-s*.3,.8);h2.rotation.z=-s*.5;pop(x,seg(lt,L[3]+.8,.4));pop(ip,seg(lt,L[3]+.2,.4));
  return {pos:V(Math.sin(lt*.2)*1.2,3.8,9.4),look:V(0,3.0,0)}}});

// ---------- LP2 ----------
mk('lp2',g=>{const nums=[['1','slab',slabM()],['233','balok',balokM()],['5','kolom',kolomM()]].map(([n,s,m],i)=>{const t=text3d(n,.55,i===1?C.orange:C.navy,.2);t.position.set(-1.8+i*1.8,5.0,0);g.add(t);m.position.set(-1.8+i*1.8,4.0,0);m.scale.setScalar(.6);m.userData.base=m.scale.clone();g.add(m);
  const l=label(s,{size:40,bg:'#ffffff',color:'#14141c',scale:.5});l.position.set(-1.8+i*1.8,3.45,.4);g.add(l);return {t,m,l}});
 const z=label(['Z = Rp622,8 juta','per periode'],{size:56,bg:'#14141c',colors:['#ffe14d','#fff'],scale:.7});z.position.set(0,2.4,.5);g.add(z);
 const G=[['Tukang','1.920/2.000',.96,C.blue],['Crane','480/600',.80,C.orange],['Bekisting','240/240',1.0,C.red]].map(([n,v,f,c],i)=>{const bg=mesh(new THREE.BoxGeometry(3.6,.32,.3),std(0xe2ddd3));bg.position.set(.3,2.4-i*.75,0);g.add(bg);
  const fl=mesh(new THREE.BoxGeometry(1,.34,.34),std(c,{e:c,ei:.2}));g.add(fl);const l=label(n+'  '+v,{size:38,bg:'#ffffff',color:'#14141c',scale:.48});l.position.set(-2.0,2.4-i*.75,.4);g.add(l);
  const pc=label(Math.round(f*100)+'%',{size:44,weight:900,color:'#fff',stroke:9,pad:4,scale:.5});g.add(pc);return {bg,fl,l,pc,f,y:2.4-i*.75}});
 const bn=label('BOTTLENECK!',{size:64,weight:900,color:'#ffe14d',stroke:14,pad:6,scale:.75});bn.position.set(.6,.25,.5);g.add(bn);
 const pw=plywood(10);pw.position.set(-1.6,0,1.2);pw.userData.base=pw.scale.clone();g.add(pw);const ar=arrow(C.red,.07);g.add(ar);const pl=label(['plywood bekisting','WAJIB diutamakan'],{size:40,bg:'#c0262d',scale:.52});pl.position.set(-1.6,1.15,1.4);g.add(pl);
 return (lt,L)=>{const top=lt<L[2]-.2;nums.forEach((o,i)=>{const p=top?seg(lt,.2+i*.35,.5):0;pop(o.t,p);o.t.rotation.y=Math.sin(lt+i)*.3;pop(o.m,p);pop(o.l,p)});pop(z,top?seg(lt,L[1],.5):0);
  G.forEach((o,i)=>{const sh=!top;o.bg.visible=sh;const t0=i<2?L[2]+i*.4:L[3];const p=sh?eout(seg(lt,t0,1)):0;const w=3.6*o.f*p;o.fl.scale.x=Math.max(.01,w);o.fl.position.set(.3-1.8+w/2,o.y,0);o.fl.visible=p>0;
   pop(o.l,sh?seg(lt,L[2]-.2+i*.2,.4):0);o.pc.position.set(.3-1.8+w+.3,o.y+.35,.3);pop(o.pc,sh?seg(lt,t0+.8,.3):0);if(i===2)o.fl.material.emissiveIntensity=lt>L[3]?.4+.4*Math.sin(lt*8):.2});
  pop(bn,seg(lt,L[3]+.9,.4)*(1-seg(lt,L[4],.3)));pop(pw,seg(lt,L[4],.5));setArrow(ar,V(1.5,.9,.3),V(-1.0,.5,1.2),eout(seg(lt,L[4]+.2,.6)),.06);pop(pl,seg(lt,L[4]+.5,.4));
  return {pos:V(Math.sin(lt*.2)*1.2,3.3,9.3),look:V(0,2.6,0)}}});

// ---------- AHP ----------
mk('ahp',g=>{const K=[['Quality',.3918,C.orange],['Environment',.2915,C.green],['Cost',.1937,C.blue],['Time',.1230,C.teal]];
 const P=K.map(([n,w,c],i)=>{const m=bar3(c,.75,.75);m.position.x=-2.1+i*1.4;g.add(m);const l=label(n,{size:38,bg:'#ffffff',color:'#14141c',scale:.48});l.position.set(-2.1+i*1.4,-.35,.6);g.add(l);
  const v=label(fmtc((w*100).toFixed(2))+'%',{size:46,weight:900,color:'#fff',stroke:9,pad:4,scale:.55});g.add(v);m.userData={l,v,w};return m});
 const grid=new THREE.Group();g.add(grid);for(let r=0;r<4;r++)for(let c=0;c<4;c++){const v=[[1,2,.5,.5],[.5,1,1/3,.5],[2,3,1,1.5],[2,2,2/3,1]][r][c];const b=mesh(new THREE.BoxGeometry(.6,.6,.12+v*.25),std(r===2?C.orange:0x8c96a3,{r:.5}));b.position.set(-1+c*.68,5.4-r*.68,0);b.userData.base=b.scale.clone();grid.add(b)}
 const gl=label('matriks berpasangan 4×4',{size:40,bg:'#0b2e4f',scale:.55});gl.position.set(0,6.4,0);g.add(gl);
 const br=label(['Quality + Environment','= 68,33% bobot'],{size:46,bg:'#14141c',colors:['#fff','#ffe14d'],scale:.6});br.position.set(-1.4,4.6,.3);g.add(br);
 return (lt,L)=>{const gr=lt<L[1]-.2;grid.children.forEach((b,i)=>pop(b,gr?seg(lt,.2+i*.06,.4):0));pop(gl,gr?seg(lt,.2,.4):0);
  P.forEach((m,i)=>{const t0=i===0?L[1]:L[2]+(i-1)*.4;const p=gr?0:eout(seg(lt,t0,.8));const h=m.userData.w*9*p;setH(m,h);pop(m.userData.l,gr?0:seg(lt,L[1]-.2+i*.1,.4));m.userData.v.position.set(m.position.x,h+.35,.3);pop(m.userData.v,gr?0:seg(lt,t0+.5,.4));
   m.material.emissiveIntensity=lt>L[3]&&i<2?.4+.2*Math.sin(lt*5):.08});pop(br,seg(lt,L[3]+.3,.4));
  return {pos:V(Math.sin(lt*.2)*1.2,3.6,9.2),look:V(0,2.9,0)}}});

// ---------- TOPSIS ----------
mk('topsis',g=>{const V4=[['A',.6635,1,C.orange],['C',.5734,2,C.blue],['B',.4266,3,0x8c96a3],['D',.4011,4,0x8c96a3]];const px=[0,-1.4,1.4,2.6],ph=[1.4,1.0,.7,.45];
 const P=V4.map(([n,c,r,col],i)=>{const pod=mesh(new THREE.BoxGeometry(1.2,1,1),std(0xe9e4da));pod.position.x=px[i];g.add(pod);const bx=cube(col,.6);g.add(bx);
  const l=label(['Vendor '+n,fmtc(c.toFixed(4))],{size:40,bg:i===0?'#f28c28':'#ffffff',color:i===0?'#fff':'#14141c',scale:.5});g.add(l);const rk=label('#'+r,{size:50,weight:900,color:'#14141c',pad:4,scale:.5});g.add(rk);return {pod,bx,l,rk,i}});
 const crown=label('♛',{size:120,weight:900,color:'#ffd23f',stroke:12,pad:4,scale:.7});g.add(crown);
 const fm=label(['Cᵢ = S⁻ / (S⁺ + S⁻)','jarak ke terburuk ÷ total jarak'],{size:42,bg:'#14141c',colors:['#ffe14d','#fff'],scale:.58});fm.position.set(0,5.4,0);g.add(fm);
 const sl=mesh(new THREE.BoxGeometry(3.6,.1,.2),std(0x555a66));sl.position.set(0,5.0,0);g.add(sl);const kn=mesh(new THREE.SphereGeometry(.16,16,12),std(C.orange,{e:C.orange,ei:.4}));g.add(kn);
 const sll=label('bobot digeser → A tetap #1',{size:40,bg:'#2fa84f',scale:.55});sll.position.set(0,5.6,0);g.add(sll);
 const rec=label(['A = UTAMA','C = ALTERNATIF'],{size:52,bg:'#c0262d',scale:.68});rec.position.set(0,5.3,0);g.add(rec);
 return (lt,L)=>{P.forEach(o=>{const p=eout(seg(lt,L[1]+(3-o.i)*.35,.6));setH(o.pod,ph[o.i]*p);o.pod.visible=p>0;o.bx.position.set(px[o.i],ph[o.i]*p+.32,0);o.bx.visible=p>0;o.bx.rotation.y=lt*.6+o.i;
  o.l.position.set(px[o.i],ph[o.i]*p+1.05,.3);pop(o.l,seg(lt,L[1]+(3-o.i)*.35+.4,.4));o.rk.position.set(px[o.i],ph[o.i]*p*.5,.62);pop(o.rk,p>0?1:0)});
  crown.position.set(0,ph[0]+1.75+Math.sin(lt*3)*.05,.2);pop(crown,seg(lt,L[1]+1.9,.4));pop(fm,seg(lt,L[0]+.3,.4)*(1-seg(lt,L[2],.3)));
  const sv=lt>L[2]&&lt<L[3];sl.visible=kn.visible=sv;kn.position.set(Math.sin((lt-L[2])*2)*1.6,5.0,0);pop(sll,sv?seg(lt,L[2]+.3,.4):0);pop(rec,seg(lt,L[3]+.2,.4));
  return {pos:V(Math.sin(lt*.2)*1.2,3.4,9),look:V(.4,2.4,0)}}});

// ---------- INTEG ----------
mk('integ',g=>{const rows=[['1  Kesiapan & koordinasi','Regresi + SEM','#2e6fdb'],['2  Bekisting · cadangan tukang','Optimasi LP/IP','#2fa84f'],['3  CSL 95% rebar & plywood','Inventori + LP','#f28c28'],['4  ReadyMix Just-in-Time','Peramalan + MANOVA','#1fa3a3'],['5  Vendor A utama · C alternatif','AHP–TOPSIS','#c0262d']];
 const cards=rows.map(([a,b,c],i)=>{const m=card([[a,64,'#14141c',900],['← '+b,50,c,800]],{h:220,border:c,side:parseInt(c.slice(1),16)});m.position.set(0,6.0-i*1.12,0);g.add(m);return m});
 const hd=label('5 REKOMENDASI TERINTEGRASI',{size:50,bg:'#14141c',color:'#ffe14d',scale:.62});hd.position.set(0,6.4,0);g.add(hd);
 return (lt,L)=>{pop(hd,seg(lt,0,.4)*(1-seg(lt,L[1]-.2,.3)));cards.forEach((c,i)=>{const p=seg(lt,L[i+1],.7);c.visible=p>0;c.rotation.x=(1-eout(p))*Math.PI*.6;c.scale.setScalar(Math.max(.01,eout(p)));
   c.position.z=(lt>L[i+1]&&lt<(L[i+2]??1e9))?.25:0});
  return {pos:V(Math.sin(lt*.2)*.8,3.9,8.6),look:V(0,3.7,0)}}});

// ---------- OUTRO (v2) ----------
mk('outro',g=>{const M=buildMap(g);const t=label(['5 PERTANYAAN','1 BENANG MERAH'],{size:80,weight:900,color:'#ffe14d',stroke:18,pad:10,scale:.7});t.position.set(0,4.2,-1.5);g.add(t);
 const d=label(['DATA → KEPUTUSAN','bukan feeling lagi!'],{size:60,bg:'#c0262d',scale:.7});d.position.set(0,4.2,-1.5);g.add(d);
 const ty=label(['TERIMA KASIH','SI-5101 Analisis Rekayasa Teknik Sipil'],{size:56,bg:'#0b2e4f',colors:['#ffe14d','#fff'],scale:.7});ty.position.set(0,4.2,-1.5);g.add(ty);
 const conf=[];for(let i=0;i<120;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.14,.08),new THREE.MeshBasicMaterial({color:[C.red,C.yellow,C.green,C.blue,C.orange][i%5],side:THREE.DoubleSide}));m.userData={x:(rnd()-.5)*7,z:(rnd()-.5)*8-1,v:.8+rnd()*1.2,ph:rnd()*6,d:rnd()};g.add(m);conf.push(m)}
 return (lt,L)=>{M.st.forEach((s,i)=>{s.visible=true;s.scale.copy(s.userData.base);s.userData.lb.visible=true;s.userData.lb.scale.copy(s.userData.lb.userData.base);pop(s.userData.ck,seg(lt,.2+i*.2,.4))});
  M.place(1);M.dash.forEach(dd=>dd.material.color.setHex(0x2fa84f));pop(t,seg(lt,L[0],.5)*(1-seg(lt,L[1],.3)));pop(d,seg(lt,L[1],.5)*(1-seg(lt,L[3],.3)));pop(ty,seg(lt,L[3],.5));
  conf.forEach(m=>{const u=m.userData,tt=lt-L[1]-u.d;m.visible=tt>0;if(tt>0){m.position.set(u.x+Math.sin(tt*2+u.ph)*.3,6-((tt*u.v)%6),u.z);m.rotation.set(tt*3+u.ph,tt*2,0)}});
  return {pos:V(Math.sin(lt*.2)*1.2,10,7.5),look:V(0,0,-2)}}});

// ---------- BOARD (papan tabel generik) ----------
mk('board',(g,sc)=>{const hdr=(sc.header||'').split(' | ');const rows=sc.lines.map(l=>(l.row||'').split(' | '));const ncol=Math.max(hdr.length,...rows.map(r=>r.length));
 const CW=1600,RH=96,HH=100,pad=36,H=HH+RH*rows.length+pad*2;const cv=document.createElement('canvas');cv.width=CW;cv.height=H;const x=cv.getContext('2d');
 const fontR='700 40px Poppins, "DejaVu Sans"',fontH='800 38px Poppins, "DejaVu Sans"';x.font=fontR;
 const wsz=[...Array(ncol)].map((_,c)=>Math.max(80,...[hdr,...rows].map(r=>r[c]?x.measureText(r[c]).width+40:0)));const tot=wsz.reduce((a,b)=>a+b,0);const sc_=Math.min(1,(CW-pad*2)/tot);
 const colX=[];let acc=pad;wsz.forEach(w=>{colX.push(acc);acc+=w*((CW-pad*2)/tot)});
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;let last=-2;
 function draw(n,hl){const k=n*100+hl;if(k===last)return;last=k;x.clearRect(0,0,CW,H);rr(x,0,0,CW,H,40);x.fillStyle='#fffdf7';x.fill();x.lineWidth=10;x.strokeStyle='#9b1c1c';x.stroke();
  rr(x,pad,pad,CW-pad*2,HH-10,20);x.fillStyle='#0b2e4f';x.fill();x.textBaseline='middle';
  const fit=(t,w,f,max)=>{let s=max;x.font=f.replace('40px',s+'px').replace('38px',s+'px');while(x.measureText(t).width>w-30&&s>22){s-=2;x.font=f.replace('40px',s+'px').replace('38px',s+'px')}};
  hdr.forEach((t,c)=>{x.fillStyle='#fff';const w=(c<ncol-1?colX[c+1]:CW-pad)-colX[c];fit(t,w,fontH,38);x.fillText(t,colX[c]+16,pad+(HH-10)/2)});
  for(let i=0;i<n;i++){const y=pad+HH+i*RH;if(i===hl){rr(x,pad,y+4,CW-pad*2,RH-8,16);x.fillStyle='#ffe14d';x.fill()}else if(i%2){x.fillStyle='#f1ede4';x.fillRect(pad,y+4,CW-pad*2,RH-8)}
   rows[i].forEach((t,c)=>{const w=(c<ncol-1?colX[c+1]:CW-pad)-colX[c];x.fillStyle=c===0?'#9b1c1c':'#14141c';fit(t,w,fontR,40);x.fillText(t,colX[c]+16,y+RH/2)})}
  tex.needsUpdate=true}
 const BW=4.6,BH=BW*H/CW;const side=std(0x9b1c1c);const board=new THREE.Mesh(new THREE.BoxGeometry(BW,BH,.1),[side,side,side,side,new THREE.MeshStandardMaterial({map:tex,roughness:.7}),side]);board.castShadow=true;board.position.set(0,3.6,0);g.add(board);
 const legs=[-1.8,1.8].map(xx=>{const l=mesh(new THREE.CylinderGeometry(.05,.05,3.6-BH/2,8),std(0x555a66));l.position.set(xx,(3.6-BH/2)/2,-.1);g.add(l);return l});
 const title=label(sc.title,{size:46,bg:'#9b1c1c',scale:.58});title.position.set(0,3.6+BH/2+.45,.1);g.add(title);
 return (lt,L)=>{let n=0;L.forEach((t,i)=>{if(i<rows.length&&lt>=t-.15)n=i+1});const hl=n-1;draw(n,hl);
  const p=eout(seg(lt,0,.6));board.rotation.y=(1-p)*1.2+Math.sin(lt*.4)*.06;board.scale.setScalar(Math.max(.01,p));pop(title,seg(lt,.3,.4));
  return {pos:V(Math.sin(lt*.25)*.6,3.9,9.0),look:V(0,3.6,0)}}});
