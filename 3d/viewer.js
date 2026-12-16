/* 3D-скелет: BodyParts3D © DBCLS (CC BY 4.0), спрощено. three.js (MIT). */
import * as T from './three-lite.js';
const ORD={first:1,second:2,third:3,fourth:4,fifth:5,sixth:6,seventh:7,eighth:8,ninth:9,tenth:10,eleventh:11,twelfth:12};
const R=[
 [/^Frontal bone/,'Лобова кістка','Os frontale','frontale'],[/parietal bone/,'Тім\'яна кістка','Os parietale','parietale'],[/^Occipital bone/,'Потилична кістка','Os occipitale','occipitale'],
 [/^Sphenoid/,'Клиноподібна кістка','Os sphenoidale','sphenoidale'],[/^Ethmoid/,'Решітчаста кістка','Os ethmoidale','ethmoidale'],[/temporal bone/,'Скронева кістка','Os temporale','temporale'],
 [/maxilla/,'Верхня щелепа','Maxilla','maxilla'],[/^Mandible/,'Нижня щелепа','Mandibula','mandibula'],[/nasal bone/,'Носова кістка','Os nasale','nasale'],[/palatine bone/,'Піднебінна кістка','Os palatinum','palatinum'],
 [/zygomatic bone/,'Вилична кістка','Os zygomaticum','zygomaticum'],[/lacrimal bone/,'Слізна кістка','Os lacrimale','lacrimale'],[/inferior nasal concha/,'Нижня носова раковина','Concha nasalis inferior','concha'],[/^Vomer/,'Леміш','Vomer','vomer'],
 [/^Hyoid/,'Під\'язикова кістка','Os hyoideum','hyoideum'],[/^Atlas/,'Атлант (C1)','Atlas','C1'],[/^Axis/,'Осьовий хребець (C2)','Axis','C2'],
 [/(\w+) cervical vertebra/,m=>'Шийний хребець C'+ORD[m[1].toLowerCase()],'Vertebra cervicalis',m=>ORD[m[1].toLowerCase()]===7?'C7':'cerv'],
 [/(\w+) thoracic vertebra/,m=>'Грудний хребець Th'+ORD[m[1].toLowerCase()],'Vertebra thoracica',m=>{const n=ORD[m[1].toLowerCase()];return n===1?'Th1':n>=10?'Th'+n:'thor'}],
 [/(\w+) lumbar vertebra/,m=>'Поперековий хребець L'+ORD[m[1].toLowerCase()],'Vertebra lumbalis','lumb'],[/^Sacrum/,'Крижова кістка з куприком','Os sacrum et os coccygis','sacrum'],
 [/^Manubrium/,'Руків\'я груднини','Manubrium sterni','manubrium'],[/^Body of sternum/,'Тіло груднини','Corpus sterni','corpusSterni'],[/^Xiphoid/,'Мечоподібний відросток','Processus xiphoideus','xiphoideus'],
 [/(\w+) (\w+) rib$/,m=>{const n=ORD[m[2]];return n+'-е ребро'},'Costa',m=>{const n=ORD[m[2]];return n===1?'costa1':n>=11?'costaFl':n<=7?'costaVera':'costaSpuria'}],
 [/clavicle/,'Ключиця','Clavicula','clavicula'],[/scapula/,'Лопатка','Scapula','scapula'],[/humerus/,'Плечова кістка','Humerus','humerus'],[/radius/,'Променева кістка','Radius','radius'],[/ulna/,'Ліктьова кістка','Ulna','ulna'],
 [/scaphoid/,'Човноподібна кістка (зап\'ясток)','Os scaphoideum','scaphoideum'],[/lunate/,'Півмісяцева кістка','Os lunatum','lunatum'],[/triquetral/,'Тригранна кістка','Os triquetrum','triquetrum'],[/pisiform/,'Горохоподібна кістка','Os pisiforme','pisiforme'],
 [/trapezium/,'Кістка-трапеція','Os trapezium','trapezium'],[/trapezoid/,'Трапецієподібна кістка','Os trapezoideum','trapezoideum'],[/capitate/,'Головчаста кістка','Os capitatum','capitatum'],[/hamate/,'Гачкувата кістка','Os hamatum','hamatum'],
 [/(\w+) metacarpal/,m=>(ORD[m[1]]||'')+'-а п\'ясткова кістка','Os metacarpi','metacarpi'],[/phalanx of .*(finger|thumb)/,'Фаланга пальця кисті','Phalanx digiti manus','phalangesManus'],
 [/hip bone/,'Тазова кістка','Os coxae','coxa'],[/femur/,'Стегнова кістка','Femur','femur'],[/patella/,'Наколінок','Patella','patella'],[/tibia$/,'Великогомілкова кістка','Tibia','tibia'],[/fibula$/,'Малогомілкова кістка','Fibula','fibula'],
 [/talus/,'Таранна кістка','Talus','talus'],[/calcaneus/,'П\'яткова кістка','Calcaneus','calcaneus'],[/Navicular bone/,'Човноподібна кістка (стопа)','Os naviculare','naviculare'],[/cuboid/,'Кубоподібна кістка','Os cuboideum','cuboideum'],
 [/(medial|intermediate|lateral) cuneiform/,m=>({medial:'Медіальна',intermediate:'Проміжна',lateral:'Латеральна'})[m[1]]+' клиноподібна кістка','Os cuneiforme','cuneiforme'],
 [/(\w+) metatarsal/,m=>(ORD[m[1]]||'')+'-а плеснова кістка','Os metatarsi','metatarsi'],[/phalanx of .*toe/,'Фаланга пальця стопи','Phalanx digiti pedis','phalangesPedis'],[/Sesamoid/,'Сесамоподібна кістка','Os sesamoideum','sesamoid'],
 [/tooth|incisor|canine|molar/i,'Зуб','Dens','teeth']];
export function label(en){for(const [re,ua,la,g] of R){const m=en.match(re);if(m){const f=x=>typeof x==='function'?x(m):x;let u=f(ua);const side=/^Left|of left/.test(en)?' (ліва)':/^Right|of right/.test(en)?' (права)':'';return {ua:u,side,lat:la,g:f(g)}}}return {ua:en,side:'',lat:'',g:'other'}}

let DATA=null;
async function load(base){if(DATA)return DATA;const [j,b]=await Promise.all([fetch(base+'bones.json').then(r=>r.json()),import('./bones-data.js').then(m=>{const s=atob(m.default),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()})]);
 const parts=j.parts.map(([id,en,vo,vc,io,ic])=>{const q=new Int16Array(b,vo,vc*3),p=new Float32Array(vc*3);for(let i=0;i<vc;i++){p[i*3]=(q[i*3]+32767)*j.scale[0]+j.min[0];p[i*3+1]=(q[i*3+1]+32767)*j.scale[1]+j.min[1];p[i*3+2]=(q[i*3+2]+32767)*j.scale[2]+j.min[2]}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setIndex(new T.BufferAttribute(new Uint16Array(b,io,ic).slice(),1));g.computeVertexNormals();g.computeBoundingBox();return {id,en,lab:label(en),geo:g}});
 DATA=parts;return parts}

const COL={bone:0xE3D8C4,dim:0x6E675C,sel:0xC9707F,ok:0x4FC27E,bad:0xE0605A,hint:0xE2A94B,ghost:0xB9CAD4,hot:0xF0619E};
export async function mount(el,opt={}){
 const base=opt.base||'3d/';const parts=await load(base);
 const W=()=>el.clientWidth,H=()=>el.clientHeight;
 const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:!!opt.still});ren.setPixelRatio(Math.min(2,devicePixelRatio));ren.setSize(W(),H());ren.outputColorSpace=T.SRGBColorSpace;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;el.appendChild(ren.domElement);
 const sc=new T.Scene();const cam=new T.PerspectiveCamera(35,W()/H(),0.01,20);
 const pm=new T.PMREMGenerator(ren);sc.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;sc.environmentIntensity=.55;pm.dispose();
 sc.add(new T.HemisphereLight(0xf4efe6,0x22303a,.9));const dl=new T.DirectionalLight(0xfff4e6,2.1);dl.position.set(1.2,2,2.4);sc.add(dl);const rim=new T.DirectionalLight(0xbfe3ff,1.6);rim.position.set(-1.5,1.2,-2.5);sc.add(rim);const dl2=new T.DirectionalLight(0xffffff,.5);dl2.position.set(-2,-.5,1.5);sc.add(dl2);
 const GH=new T.ShaderMaterial({uniforms:{uC:{value:new T.Color(opt.ghostC||0xCFE2EC)},uA:{value:opt.ghostA||.13}},transparent:true,depthWrite:false,toneMapped:false,
  vertexShader:'varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform vec3 uC;uniform float uA;varying vec3 vN;varying vec3 vV;void main(){float f=1.0-abs(dot(normalize(vN),normalize(vV)));float a=uA*0.55+pow(f,2.2)*uA*2.6;gl_FragColor=vec4(uC*(0.55+0.7*f),min(a,0.85));}'});
 const grp=new T.Group();sc.add(grp);const meshes=[];
 const only=opt.only?new Set(opt.only):null;
 for(const p of parts){if(only&&!only.has(p.lab.g))continue;const mat=new T.MeshPhysicalMaterial({color:COL.bone,roughness:.52,metalness:0,clearcoat:.12,clearcoatRoughness:.55,sheen:.25,sheenRoughness:.8,sheenColor:new T.Color(0xfff1dc)});const m=new T.Mesh(p.geo,mat);m.userData=p;m.userData.mat=mat;grp.add(m);meshes.push(m)}
 const ctl=new T.OrbitControls(cam,ren.domElement);ctl.enableDamping=true;ctl.dampingFactor=.08;ctl.minDistance=.08;ctl.maxDistance=4;
 let anim=null;function frame(groups,dir,k,smooth,minE){const box=new T.Box3();let any=false;for(const m of meshes){if(!groups||(typeof groups==='function'?groups(m.userData):groups.has(m.userData.lab.g))){box.expandByObject(m);any=true}}if(!any)for(const m of meshes)box.expandByObject(m);
  const c=box.getCenter(new T.Vector3()),s=box.getSize(new T.Vector3());if(minE)s.max(new T.Vector3(minE,minE,minE));const d=Math.max(s.y,s.x*H()/W(),s.z)*1.0/Math.tan(cam.fov*Math.PI/360)*(k||.78)+.05;
  const v=dir||new T.Vector3(0,0,1);const np=c.clone().add(v.clone().normalize().multiplyScalar(d));cam.near=d/100;cam.updateProjectionMatrix();
  if(smooth){anim={p0:cam.position.clone(),t0:ctl.target.clone(),p1:np,t1:c,s:performance.now()}}else{anim=null;cam.position.copy(np);ctl.target.copy(c);ctl.update()}}
 frame(opt.focus?new Set(opt.focus):null,opt.dir?new T.Vector3(...opt.dir):null);
 const rc=new T.Raycaster();let down=null;
 ren.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
 ren.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;const r=ren.domElement.getBoundingClientRect();
  rc.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),cam);const hit=rc.intersectObjects(meshes,false)[0];if(hit&&opt.onPick)opt.onPick(hit.object.userData,api)});
 const ro=new ResizeObserver(()=>{ren.setSize(W(),H());cam.aspect=W()/H();cam.updateProjectionMatrix()});ro.observe(el);
 if(opt.hero){ctl.enableZoom=false;ctl.enablePan=false;ctl.minPolarAngle=ctl.maxPolarAngle=Math.PI/2*.92;ren.domElement.style.touchAction='pan-y'}
 if(opt.spin){ctl.autoRotate=true;ctl.autoRotateSpeed=opt.spin}ctl.addEventListener('start',()=>{ctl.autoRotate=false});
 let alive=true;(function loop(){if(!alive)return;if(anim){let q=Math.min(1,(performance.now()-anim.s)/700);q=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;cam.position.lerpVectors(anim.p0,anim.p1,q);ctl.target.lerpVectors(anim.t0,anim.t1,q);if(q>=1)anim=null}ctl.update();ren.render(sc,cam);requestAnimationFrame(loop)})();
 const api={
  paint(fn){api._fn=fn;const gc=getComputedStyle(document.documentElement).getPropertyValue('--glow').trim()||'#F0619E';const hot=new T.Color(gc),em=hot.clone().multiplyScalar(.22);for(const m of meshes){const c=fn(m.userData);m.visible=c!=='hide';if(c==='ghost'){m.material=GH;m.renderOrder=1;continue}const mt=m.userData.mat;m.material=mt;m.renderOrder=0;if(c==='hot'){mt.color.copy(hot);mt.emissive.copy(em)}else{mt.color.setHex(COL[c]||COL.bone);mt.emissive.setHex(c==='ok'?0x0d3a1f:0)}}},
  project(fn){const box=new T.Box3();for(const m of meshes)if(fn(m.userData))box.expandByObject(m);const v=box.getCenter(new T.Vector3()).project(cam);return [(v.x+1)/2*W(),(1-v.y)/2*H()]},
  render(){ren.render(sc,cam)},
  repaint(){if(api._fn)api.paint(api._fn)},
  reset(){api.paint(()=> 'bone')},
  frame:(g,dir,k,sm,mn)=>frame(typeof g==='function'?g:g?new Set(g):null,dir?new T.Vector3(...dir):null,k,sm,mn),
  spin(v){ctl.autoRotate=!!v;if(v)ctl.autoRotateSpeed=v},
  groups(){const s=new Map();for(const m of meshes){const l=m.userData.lab;if(!s.has(l.g))s.set(l.g,l)}return s},
  destroy(){alive=false;ro.disconnect();ctl.dispose();ren.dispose();meshes.forEach(m=>m.userData.mat.dispose());GH.dispose();sc.environment&&sc.environment.dispose();el.innerHTML=''}};
 return api}
