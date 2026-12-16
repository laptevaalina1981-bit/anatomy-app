/* Social: accounts, nickname + avatar, friends, two leaderboards, cross-device progress (Supabase).
   Keys below are public (publishable/anon key); data access is protected by row level security (supabase/schema.sql). */
(()=>{
const SB_URL='https://uuridkabygnkgyhyiwcl.supabase.co';
const SB_KEY='sb_publishable_r4lNkZCHkvk90-GMxosaOg_Cmcc_6LD';
const MAILDOM='@students.anatomy.app';

const A=window.APP;if(!A)return;
const {V,t,icon,backBar,bb,esc,toast}=A;
const on=!!(SB_URL&&SB_KEY&&window.supabase);
const sb=on?supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'anat.sb'}}):null;
const T0=Date.now();let regging=false,me=null,prof=null,friends=new Set(),cache={},pushT=null,ready=false;

/* ---------- styles ---------- */
const css=`.av{flex:none;border-radius:50%;object-fit:cover;display:inline-flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-weight:700;color:#fff;background:linear-gradient(135deg,var(--glow),color-mix(in srgb,var(--glow) 40%,#10161B));box-shadow:0 0 0 2px color-mix(in srgb,var(--glow) 55%,transparent)}
.lb{display:flex;flex-direction:column;gap:8px}
.lbr{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:10px 14px;border-radius:18px;background:var(--card);border:1px solid var(--line)}
.lbr.me{border-color:var(--glow);box-shadow:0 0 18px -6px var(--glow)}
.lbr .rk{width:28px;font-family:'JetBrains Mono',monospace;font-weight:500;opacity:.75;text-align:center}
.lbr .rk.t1{color:#E9C64A;opacity:1}.lbr .rk.t2{color:#C9CED6;opacity:1}.lbr .rk.t3{color:#C08A52;opacity:1}
.lbr .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800}
.lbr .vl{font-family:'JetBrains Mono',monospace;font-size:14px;white-space:nowrap}
.soch{display:flex;align-items:center;gap:16px}
.soch h2{margin:0}
.socf{display:flex;flex-direction:column;gap:10px}
.socf label{font-size:13px;font-weight:700;opacity:.75;margin:4px 0 -4px 14px}
.socerr{color:var(--bad);font-weight:700;font-size:14px;margin:0 6px}
.avpick{position:relative;cursor:pointer;display:inline-block}
.avpick input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}
.avpick .ed{position:absolute;right:-2px;bottom:-2px;background:var(--ink);color:var(--bg);border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center}
.seg.sm button{min-height:36px;font-size:14px}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- helpers ---------- */
const fmt=s=>{s=s||0;const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?`${h} год ${m} хв`:`${m} хв`};
const av=(p,sz=44)=>p&&p.avatar?`<img class="av" src="${esc(p.avatar)}" width="${sz}" height="${sz}" style="width:${sz}px;height:${sz}px" alt="">`:`<span class="av" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.45)}px">${esc(((p&&p.nick)||'?')[0].toUpperCase())}</span>`;
const rerender=n=>{if(A.view.n===n)A.render()};
const loading='<div class="card mute" style="text-align:center">Завантаження…</div>';
const off=()=>backBar('Рейтинг і друзі')+`<div class="card"><h3>Скоро</h3><p class="mute">Рейтинг і друзі запрацюють, щойно сервер буде підключено.</p></div>`;

/* ---------- my stats ---------- */
function myStats(){const S=A.S;let tot=0;Object.values(S.days||{}).forEach(d=>tot+=d.sec||0);
 const d7=[];let wk=0;for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const r=S.days[A.dkey(d)];const s=r?r.sec:0;wk+=s;d7.push(Math.round(s/60))}
 const prog={};let done=0;(window.TOPICS||[]).forEach(T=>{const p=A.progress(T);prog[T.id]=p;if(p>=80)done++});
 return {xp:S.xp|0,total_sec:tot|0,week_sec:wk|0,streak:A.streak(),topics_done:done,stats:{d7,d7end:A.dkey(),prog,lv:A.level().name,lvn:A.level().i+1},updated_at:new Date().toISOString()}}

async function pushAll(){if(!me)return;clearTimeout(pushT);pushT=null;
 try{if(prof){const s=myStats();await sb.from('profiles').update(s).eq('id',me.id);Object.assign(prof,s)}
  const S=A.S;await sb.from('user_state').upsert({id:me.id,state:S,updated:S.updated||0})}catch(e){}}
function dirty(){if(!me||pushT)return;pushT=setTimeout(pushAll,15000)}
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&pushT)pushAll()});

async function pullState(){try{const {data}=await sb.from('user_state').select('state,updated').eq('id',me.id).maybeSingle();const S=A.S;
 if(data&&data.state&&data.state.v===1&&data.updated>(S.updated||0)){A.S=Object.assign(A.fresh(),data.state);try{localStorage.setItem(A.KEY,JSON.stringify(A.S))}catch(e){}A.applyTheme();A.render();toast('Прогрес синхронізовано')}
 else pushAll()}catch(e){}}

async function loadMe(){const {data}=await sb.from('profiles').select('*').eq('id',me.id).maybeSingle();prof=data||null;
 const f=await sb.from('friends').select('friend_id').eq('user_id',me.id);friends=new Set((f.data||[]).map(r=>r.friend_id))}

async function onSession(s){const u=s&&s.user;if(regging){me=u||me;ready=true;return}if(ready&&(u&&u.id)===(me&&me.id))return;me=u||null;prof=null;friends=new Set();cache={};
 if(me){await loadMe();await pullState();if(!prof&&A.view.n!=='sme')A.go('sme')}
 ready=true;A.render()}
if(on){sb.auth.getSession().then(({data})=>onSession(data.session)).catch(()=>{ready=true;A.render()});setTimeout(()=>{if(!ready)A.render()},8500);sb.auth.onAuthStateChange((ev,s)=>{if(ev==='SIGNED_IN'||ev==='SIGNED_OUT')onSession(s)})}

/* ---------- data ---------- */
async function board(k){const key='b'+k;if(cache[key]&&Date.now()-cache[key].ts<30000)return;
 const [what,per,sc]=k.split('|');const col=what==='xp'?'xp':(per==='week'?'week_sec':'total_sec');
 let q=sb.from('profiles').select('id,nick,avatar,xp,total_sec,week_sec,streak').order(col,{ascending:false}).limit(100);
 if(sc==='fr')q=q.in('id',[me.id,...friends]);
 const {data,error}=await q;cache[key]={ts:Date.now(),rows:data||[],col,err:error&&error.message};rerender('rating')}
async function user(id){const key='u'+id;const {data}=await sb.from('profiles').select('*').eq('id',id).maybeSingle();cache[key]={ts:Date.now(),p:data};rerender('uprof')}
async function search(qs){const key='s';cache[key]={q:qs,rows:null};A.render();
 const {data}=await sb.from('profiles').select('id,nick,avatar,xp,total_sec').ilike('nick','%'+qs.replace(/[%_]/g,'')+'%').limit(20);cache[key]={q:qs,rows:data||[]};rerender('friends')}
async function friendList(){const key='fl';if(cache[key]&&Date.now()-cache[key].ts<30000)return;const ids=[...friends];
 const {data}=ids.length?await sb.from('profiles').select('id,nick,avatar,xp,total_sec').in('id',ids):{data:[]};cache[key]={ts:Date.now(),rows:data||[]};rerender('friends')}
async function setFriend(id,add){try{if(add){await sb.from('friends').insert({user_id:me.id,friend_id:id});friends.add(id);toast('Додано в друзі')}else{await sb.from('friends').delete().eq('user_id',me.id).eq('friend_id',id);friends.delete(id)}}catch(e){}
 Object.keys(cache).forEach(k=>{if(k[0]==='b'||k==='fl')delete cache[k]});A.render()}

/* ---------- views ---------- */
const stuck=()=>backBar('Рейтинг і друзі')+`<div class="card"><h3>Не вдалося підключитися</h3><p class="mute">Перевір інтернет і спробуй ще раз.</p><button class="btn" data-a="socRetry">Спробувати ще раз</button></div>`;
const needAuth=()=>!on?(SB_URL&&!window.supabase?stuck():off()):(!ready?(Date.now()-T0>8000?stuck():backBar('Рейтинг і друзі')+loading):(!me?V.sauth():null));
const tabsRow=cur=>`<div class="seg" style="margin-bottom:14px"><button class="${cur==='rating'?'on':''}" data-a="soc" data-v="rating">${icon('trophy',18)} Рейтинг</button><button class="${cur==='friends'?'on':''}" data-a="soc" data-v="friends">${icon('heart',18)} Друзі</button><button class="${cur==='sme'?'on':''}" data-a="soc" data-v="sme">${icon('prof',18)} Я</button></div>`;
const row=(p,i,val)=>`<button class="lbr ${p.id===me.id?'me':''}" data-a="uprof" data-u="${p.id}">${i!=null?`<span class="rk ${i<3?'t'+(i+1):''}">${i+1}</span>`:''}${av(p,40)}<span class="nm">${esc(p.nick)}${p.id===me.id?' <span class="mute small">(я)</span>':''}</span><span class="vl">${val}</span></button>`;

V.rating=()=>{const g=needAuth();if(g)return g;const v=A.view;v.k=v.k||'time';v.per=v.per||'week';v.sc=v.sc||'all';
 const key=[v.k==='xp'?'xp':'time',v.per,v.sc].join('|');const c=cache['b'+key];if(!c||Date.now()-c.ts>30000)board(key);
 let list=loading;if(c){if(c.err)list=`<div class="card socerr">${esc(c.err)}</div>`;else{const mi=c.rows.findIndex(r=>r.id===me.id);
  list=(mi>=0?`<p class="mono mute" style="margin:0 6px 10px">Твоє місце: ${mi+1} з ${c.rows.length}</p>`:'')+`<div class="lb">${c.rows.map((p,i)=>row(p,i,v.k==='xp'?p.xp+' XP':fmt(p[c.col]))).join('')||'<p class="mute">Поки нікого немає.</p>'}</div>`}}
 return backBar('Рейтинг і друзі')+tabsRow('rating')+
 `<div class="seg" style="margin-bottom:10px"><button class="${v.k==='time'?'on':''}" data-a="rk" data-v="time">${icon('learn',18)} Час навчання</button><button class="${v.k==='xp'?'on':''}" data-a="rk" data-v="xp">${icon('star',18)} Бали (XP)</button></div>
 <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">${v.k==='time'?`<div class="seg sm" style="flex:1;min-width:200px"><button class="${v.per==='week'?'on':''}" data-a="rper" data-v="week">Цей тиждень</button><button class="${v.per==='all'?'on':''}" data-a="rper" data-v="all">Весь час</button></div>`:''}<div class="seg sm" style="flex:1;min-width:200px"><button class="${v.sc==='all'?'on':''}" data-a="rsc" data-v="all">Усі</button><button class="${v.sc==='fr'?'on':''}" data-a="rsc" data-v="fr">Друзі</button></div></div>`+list};

V.friends=()=>{const g=needAuth();if(g)return g;const c=cache.fl;if(!c)friendList();const s=cache.s;
 const res=s?(s.rows===null?loading:`<div class="lb">${s.rows.map(p=>`<div class="lbr ${p.id===me.id?'me':''}"><button data-a="uprof" data-u="${p.id}" style="display:flex;align-items:center;gap:12px;flex:1;min-width:0;text-align:left">${av(p,40)}<span class="nm">${esc(p.nick)}</span></button>${p.id===me.id?'':friends.has(p.id)?`<span class="pill">${icon('check',16)} друг</span>`:`<button class="btn" style="min-height:40px;padding:0 16px" data-a="fadd" data-u="${p.id}">${icon('plus',18)} Додати</button>`}</div>`).join('')||'<p class="mute">Нікого не знайдено.</p>'}</div>`):'';
 return backBar('Рейтинг і друзі')+tabsRow('friends')+
 `<div class="socf"><div style="display:flex;gap:8px"><input class="search" id="fq" placeholder="Нік друга…" value="${esc(s?s.q:'')}" autocomplete="off"><button class="btn" data-a="fsearch">Знайти</button></div></div><div style="margin-top:12px">${res}</div>
 <div class="sec-h"><h2>Мої друзі</h2><span class="mute small">${friends.size}</span></div>`+(!c?loading:`<div class="lb">${c.rows.map(p=>row(p,null,fmt(p.total_sec))).join('')||'<p class="mute">Знайди одногрупників за ніком і додай їх.</p>'}</div>`)};

V.uprof=()=>{const g=needAuth();if(g)return g;const id=A.view.u,c=cache['u'+id];if(!c||Date.now()-c.ts>30000)user(id);
 if(!c)return backBar('Профіль')+loading;const p=c.p;if(!p)return backBar('Профіль')+'<p class="mute">Профіль не знайдено.</p>';
 const sx=p.stats||{},d7=sx.d7||[],end=sx.d7end?new Date(sx.d7end+'T12:00:00'):new Date();const wd=t('weekD');
 const days=d7.map((m,i)=>{const d=new Date(end);d.setDate(d.getDate()-(6-i));return{l:Array.isArray(wd)?wd[d.getDay()]:'',m}});const mx=Math.max(20,...days.map(d=>d.m));
 const fr=p.id===me.id?'':friends.has(p.id)?`<button class="btn ghost" data-a="fdel" data-u="${p.id}">${icon('check',18)} У друзях · прибрати</button>`:`<button class="btn" data-a="fadd" data-u="${p.id}">${icon('plus',18)} Додати в друзі</button>`;
 return backBar('Профіль')+`<div class="card hero p"><div class="soch">${av(p,72)}<div style="min-width:0"><h2 style="overflow-wrap:anywhere">${esc(p.nick)}</h2><div class="small" style="opacity:.8">${t('level')} ${sx.lvn||1} · ${esc(sx.lv||'')}</div></div></div>
 <div style="display:flex;gap:22px;flex-wrap:wrap;margin-top:14px"><div class="stat"><b>${p.xp}</b><span class="small">XP</span></div><div class="stat"><b>${fmt(p.total_sec)}</b><span class="small">${t('total')}</span></div><div class="stat"><b>${fmt(p.week_sec)}</b><span class="small">за 7 днів</span></div><div class="stat"><b>${icon('flame',18)} ${p.streak}</b><span class="small">${t('streak')}</span></div><div class="stat"><b>${p.topics_done}/${(window.TOPICS||[]).length}</b><span class="small">тем пройдено</span></div></div></div>
 ${fr?`<div style="margin-top:12px">${fr}</div>`:''}
 ${days.length?`<div class="card" style="margin-top:12px"><h3>${t('week')}</h3><div class="chart">${days.map(d=>`<div><span>${d.m||''}</span><i style="height:${d.m/mx*100}%"></i><span class="mute">${d.l}</span></div>`).join('')}</div></div>`:''}
 <div class="sec-h"><h2>${t('progress')}</h2></div><div class="card"><div class="stack">${(window.TOPICS||[]).map(x=>{const v=(sx.prog||{})[x.id]||0;return`<div><div style="display:flex;justify-content:space-between;gap:8px"><span class="small" style="font-weight:700">${x.n}. ${x.title}</span><span class="small">${v}%</span></div><div class="bar"><i style="width:${v}%"></i></div></div>`}).join('')}</div></div>
 <p class="mute small" style="margin:12px 6px">Оновлено: ${p.updated_at?new Date(p.updated_at).toLocaleString('uk-UA'):'—'}</p>`};

V.sme=()=>{const g=needAuth();if(g)return g;const v=A.view;const p=prof||{nick:'',avatar:null};const a=v.newAv!==undefined?v.newAv:p.avatar;
 return backBar(prof?'Мій профіль':'Створи профіль')+(prof?tabsRow('sme'):'')+`<div class="card"><div class="soch"><label class="avpick" aria-label="Змінити аватарку">${av({nick:v.nick||p.nick||'?',avatar:a},88)}<span class="ed">${icon('pen',16)}</span><input type="file" id="avIn" accept="image/*"></label>
 <div class="mute small">Натисни на аватарку, щоб вибрати фото.${a?`<br><button class="mono" data-a="avDel" style="margin-top:8px;text-decoration:underline">прибрати фото</button>`:''}</div></div>
 <div class="socf" style="margin-top:16px"><label for="nk">Нік (його бачать інші)</label><input class="search" id="nk" maxlength="24" value="${esc(v.nick!==undefined?v.nick:p.nick)}" placeholder="Наприклад, Аліна" autocomplete="off">
 ${v.err?`<div class="socerr">${esc(v.err)}</div>`:''}<button class="btn" data-a="meSave">${icon('check',18)} Зберегти</button></div></div>
 ${prof?`<div class="card" style="margin-top:12px"><div class="small mute">Логін для входу: <b>${esc((me.email||'').replace(MAILDOM,''))}</b></div><div class="small mute" style="margin-top:6px">Прогрес синхронізується між усіма пристроями, де ти увійшла.</div><button class="btn ghost" style="margin-top:12px" data-a="logout">Вийти з акаунта</button></div>`:''}`};

V.sauth=()=>{const v=A.view;const reg=v.reg;
 return backBar('Рейтинг і друзі')+`<div class="card"><h3>${reg?'Реєстрація':'Вхід'}</h3><p class="mute small">Акаунт потрібен для рейтингу, друзів і синхронізації прогресу між телефоном і iPad.</p>
 <div class="socf"><label for="lg">Логін (латиницею)</label><input class="search" id="lg" autocapitalize="none" autocomplete="username" value="${esc(v.lg||'')}" placeholder="alina_k">
 <label for="pw">Пароль (від 6 символів)</label><input class="search" id="pw" type="password" autocomplete="${reg?'new-password':'current-password'}">
 ${reg?`<label for="nk">Нік (його бачать інші)</label><input class="search" id="nk" maxlength="24" value="${esc(v.nk||'')}" placeholder="Аліна">`:''}
 ${v.err?`<div class="socerr">${esc(v.err)}</div>`:''}<button class="btn" data-a="${reg?'doReg':'doLogin'}">${v.busy?'…':reg?'Створити акаунт':'Увійти'}</button>
 <button class="mono" style="margin-top:6px;text-decoration:underline" data-a="authT">${reg?'Вже є акаунт? Увійти':'Немає акаунта? Зареєструватися'}</button></div></div>`};

/* ---------- entry points (wrap existing views) ---------- */
const H0=V.home;V.home=()=>{const h=H0(),btn=bb('p wide','data-a="rating"','trophy','Рейтинг і друзі',me&&prof?'Ти: '+esc(prof.nick):'Змагайся з одногрупниками'),mk='<div class="sec-h"><h2>Тренування</h2></div>';
 return h.includes(mk)?h.replace(mk,`<div style="margin-top:14px">${btn}</div>`+mk):h+btn};
const P0=V.profile;V.profile=()=>{const h=P0();const card=me&&prof?`<div class="card" style="margin-bottom:12px"><div class="soch"><button data-a="soc" data-v="sme">${av(prof,56)}</button><div style="flex:1;min-width:0"><h3 style="margin:0">${esc(prof.nick)}</h3><button class="mono mute" data-a="soc" data-v="sme">редагувати профіль →</button></div></div>
 <div style="display:flex;gap:8px;margin-top:12px"><button class="btn" style="flex:1" data-a="rating">${icon('trophy',18)} Рейтинг</button><button class="btn ghost" style="flex:1" data-a="soc" data-v="friends">${icon('heart',18)} Друзі</button></div></div>`
 :bb('p wide" style="margin-bottom:12px','data-a="rating"','trophy','Рейтинг і друзі',on?'Увійди, щоб бачити рейтинг':'Скоро');
 const i=h.indexOf('<div class="card hero p">');return i<0?card+h:h.slice(0,i)+card+h.slice(i)};

/* ---------- avatar ---------- */
document.addEventListener('change',e=>{if(e.target.id!=='avIn')return;const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),z=128;c.width=c.height=z;const s=Math.min(im.width,im.height);c.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,z,z);
  const v=A.view;v.newAv=c.toDataURL('image/jpeg',.82);const nk=document.getElementById('nk');if(nk)v.nick=nk.value;A.render()};im.src=r.result};r.readAsDataURL(f)});

/* ---------- actions ---------- */
const val=id=>{const e=document.getElementById(id);return e?e.value.trim():''};
async function doAuth(reg){const v=A.view;const lg=val('lg').toLowerCase(),pw=(document.getElementById('pw')||{}).value||'',nk=val('nk');v.lg=lg;v.nk=nk;v.err='';
 if(!/^[a-z0-9_.]{3,20}$/.test(lg)){v.err='Логін: 3–20 латинських літер, цифр, _ або крапка.';return A.render()}
 if(pw.length<6){v.err='Пароль має бути від 6 символів.';return A.render()}
 if(reg&&(nk.length<2||nk.length>24)){v.err='Нік: від 2 до 24 символів.';return A.render()}
 v.busy=1;A.render();const email=lg+MAILDOM;regging=reg;
 try{if(reg){const {data:ex}=await sb.from('profiles').select('id').ilike('nick',nk).limit(1);
   const {data,error}=await sb.auth.signUp({email,password:pw});if(error)throw error;if(!data.session)throw new Error('Увімкнено підтвердження пошти. Вимкни «Confirm email» у Supabase.');
   me=data.user;const s=myStats();const r=await sb.from('profiles').insert(Object.assign({id:me.id,nick:(ex&&ex.length)?nk+'_'+Math.floor(Math.random()*90+10):nk},s)).select().single();if(r.error)throw r.error;prof=r.data;
   if(ex&&ex.length)toast('Нік був зайнятий, змінено на '+prof.nick);ready=true;await pullState();regging=false;A.go('rating',{},false)}
  else{const {error}=await sb.auth.signInWithPassword({email,password:pw});if(error)throw error;A.go('rating',{},false)}}
 catch(e){regging=false;v.busy=0;const m=(e&&e.message)||'';v.err=/already registered|already exists/i.test(m)?'Такий логін уже зайнятий.':/Invalid login/i.test(m)?'Неправильний логін або пароль.':m||'Помилка, спробуй ще раз.';A.render()}}
async function saveMe(){const v=A.view;const nk=val('nk');v.nick=nk;v.err='';if(nk.length<2||nk.length>24){v.err='Нік: від 2 до 24 символів.';return A.render()}
 const row=Object.assign({id:me.id,nick:nk,avatar:v.newAv!==undefined?v.newAv:(prof?prof.avatar:null)},myStats());
 const r=prof?await sb.from('profiles').update(row).eq('id',me.id).select().single():await sb.from('profiles').insert(row).select().single();
 if(r.error){v.err=r.error.code==='23505'?'Цей нік уже зайнятий.':r.error.message;return A.render()}
 prof=r.data;delete v.newAv;delete v.nick;cache={};toast('Збережено');A.go('rating',{},false)}

window.SOC={dirty,
 act(a,b,d){switch(a){
  case'rating':A.go('rating');return true;
  case'socRetry':location.reload();return true;
  case'soc':A.go(d.v,{},A.view.n!=='rating'&&A.view.n!=='friends'&&A.view.n!=='sme');return true;
  case'rk':A.view.k=d.v;A.render();return true;
  case'rper':A.view.per=d.v;A.render();return true;
  case'rsc':A.view.sc=d.v;A.render();return true;
  case'uprof':A.go('uprof',{u:d.u});return true;
  case'fadd':setFriend(d.u,true);return true;
  case'fdel':setFriend(d.u,false);return true;
  case'fsearch':{const q=val('fq');if(q.length>=1)search(q);return true}
  case'authT':A.view.reg=!A.view.reg;A.view.err='';A.render();return true;
  case'doLogin':doAuth(false);return true;
  case'doReg':doAuth(true);return true;
  case'meSave':saveMe();return true;
  case'avDel':A.view.newAv=null;A.render();return true;
  case'logout':pushAll().finally(()=>sb.auth.signOut());A.tab('profile');return true;
 }return false}};
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const id=e.target&&e.target.id;if(id==='fq'){e.preventDefault();const q=val('fq');if(q)search(q)}else if(id==='pw'||id==='lg'||(id==='nk'&&A.view.n==='sauth')){e.preventDefault();doAuth(!!A.view.reg)}});
A.render();
})();
