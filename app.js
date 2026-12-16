{
/* ================= i18n ================= */
const L = {
 uk:{home:'Головна',topics:'Теми',exam:'Іспит',mist:'Помилки',prof:'Профіль',hi:'Привіт!',today:'Сьогодні',goal:'Ціль дня',min:'хв',streak:'днів поспіль',xp:'XP',cont:'Продовжити',sections:'Розділи',soon:'Скоро',topicsN:'тем',
  learn:'Вчити з нуля',learnS:'Конспект + перевірка',kons:'Конспект',konsS:'Все, що треба знати',cheat:'Шпаргалка',cheatS:'Перед іспитом',atlas:'Атлас',atlasS:'Слайди і схеми',cards:'Флеш-картки',cardsS:'Питання й відповіді',test:'Тест',testS:'10 питань · 3 життя',latin:'Латина',latinS:'Пари на час',tf:'Правда чи міф',tfS:'60 секунд',order:'Порядок',orderS:'Розстав правильно',examS:'20 питань',cases:'Клінічні кейси',casesS:'Задачі формату «Крок 1»',facts:'Цікаве',factsS:'Факти, що запам\'ятовуються',mistS:'Повтори помилки',
  back:'Назад',next:'Далі',check:'Перевірити',again:'Ще раз',finish:'Завершити',know:'Знаю',dont:'Ще вчу',flip:'Натисни, щоб перевернути',lives:'життя',score:'Результат',correct:'Правильно',wrong:'Неправильно',truth:'Правда',myth:'Міф',start:'Почати',time:'Час',best:'Рекорд',
  noMist:'Помилок немає. Так тримати!',mistIntro:'Питання, де ти помилялась. Дві правильні відповіді поспіль — і питання зникає зі списку.',settings:'Налаштування',lang:'Мова',theme:'Тема',light:'Світла',dark:'Темна',auto:'Авто',reset:'Скинути прогрес',resetQ:'Точно скинути весь прогрес?',yes:'Так, скинути',no:'Скасувати',
  level:'Рівень',total:'Всього навчання',week:'Останні 7 днів',progress:'Прогрес по темах',badges:'Нагороди',contentNote:'Навчальний текст поки українською з латиною. Переклад змісту англійською і німецькою додамо пізніше.',
  wholeSec:'Весь розділ',chooseExam:'Обери, з чого іспит',read:'Прочитано',of:'з',done:'Готово!',xpGot:'+{n} XP',slides:'слайдів',search:'Пошук терміна…',sync:'Синхронізація між пристроями',syncOn:'увімкнена',syncOff:'тільки цей пристрій',
  quick:'Швидка перевірка',step:'Крок',learnDone:'Тему пройдено! Тепер спробуй Тест або Іспит.',gameOver:'Життя закінчились',pairsDone:'Всі пари знайдено',orderHint:'Натискай пункти в правильному порядку',showAns:'Показати відповідь',
  video:'Відео',videoS:'Відеоматеріали теми',terms:'термінів',q:'питань',body:'Покажи на тілі',bodyS:'Знайди на 3D-скелеті',type:'Надрукуй назву',typeS:'3D-кістка і латина',qc:'Питання',latC:'Картки латини',pairs:'Пари на час',deckT:'Атлас MedMind',openFile:'Відкрити весь файл',toc:'Зміст',clin:'Клініка',slidesTo:'Слайди до розділу',page:'стор.',where:'Де це?',right:'Права сторона пацієнта — ліворуч на екрані',weekD:['Нд','Пн','Вт','Ср','Чт','Пт','Сб']},
 en:{home:'Home',topics:'Topics',exam:'Exam',mist:'Mistakes',prof:'Profile',hi:'Hi!',today:'Today',goal:'Daily goal',min:'min',streak:'day streak',xp:'XP',cont:'Continue',sections:'Sections',soon:'Soon',topicsN:'topics',
  learn:'Learn from scratch',learnS:'Notes + checks',kons:'Notes',konsS:'Everything to know',cheat:'Cheat sheet',cheatS:'Before the exam',atlas:'Atlas',atlasS:'Slides & schemes',cards:'Flashcards',cardsS:'Questions & answers',test:'Test',testS:'10 questions · 3 lives',latin:'Latin',latinS:'Timed pairs',tf:'True or myth',tfS:'60 seconds',order:'Order',orderS:'Put in order',examS:'20 questions',cases:'Clinical cases',casesS:'Apply knowledge',facts:'Fun facts',factsS:'Memorable facts',mistS:'Review mistakes',
  back:'Back',next:'Next',check:'Check',again:'Again',finish:'Finish',know:'Know it',dont:'Still learning',flip:'Tap to flip',lives:'lives',score:'Score',correct:'Correct',wrong:'Wrong',truth:'True',myth:'Myth',start:'Start',time:'Time',best:'Best',
  noMist:'No mistakes. Keep it up!',mistIntro:'Questions you got wrong. Answer twice in a row correctly and they disappear.',settings:'Settings',lang:'Language',theme:'Theme',light:'Light',dark:'Dark',auto:'Auto',reset:'Reset progress',resetQ:'Reset all progress?',yes:'Yes, reset',no:'Cancel',
  level:'Level',total:'Total study time',week:'Last 7 days',progress:'Progress by topic',badges:'Badges',contentNote:'Study content is in Ukrainian with Latin for now. English and German content will come later.',
  wholeSec:'Whole section',chooseExam:'Choose exam scope',read:'Read',of:'of',done:'Done!',xpGot:'+{n} XP',slides:'slides',search:'Search a term…',sync:'Sync across devices',syncOn:'on',syncOff:'this device only',
  quick:'Quick check',step:'Step',learnDone:'Topic complete! Now try the Test or Exam.',gameOver:'Out of lives',pairsDone:'All pairs found',orderHint:'Tap items in the right order',showAns:'Show answer',
  video:'Videos',videoS:'Topic videos',terms:'terms',q:'questions',body:'Point on the body',bodyS:'Map game',type:'Type the name',typeS:'3D bone + Latin',qc:'Questions',latC:'Latin cards',pairs:'Timed pairs',deckT:'MedMind atlas',openFile:'Open full file',toc:'Contents',clin:'Clinical',slidesTo:'Slides for this section',page:'p.',where:'Where is it?',right:'Patient\'s right is on your left',weekD:['Su','Mo','Tu','We','Th','Fr','Sa']},
 de:{home:'Start',topics:'Themen',exam:'Prüfung',mist:'Fehler',prof:'Profil',hi:'Hallo!',today:'Heute',goal:'Tagesziel',min:'Min',streak:'Tage in Folge',xp:'XP',cont:'Weiter',sections:'Bereiche',soon:'Bald',topicsN:'Themen',
  learn:'Von Grund auf',learnS:'Skript + Checks',kons:'Skript',konsS:'Alles zum Lernen',cheat:'Spickzettel',cheatS:'Vor der Prüfung',atlas:'Atlas',atlasS:'Folien & Schemata',cards:'Karteikarten',cardsS:'Fragen & Antworten',test:'Test',testS:'10 Fragen · 3 Leben',latin:'Latein',latinS:'Paare auf Zeit',tf:'Wahr oder Mythos',tfS:'60 Sekunden',order:'Reihenfolge',orderS:'Richtig ordnen',examS:'20 Fragen',cases:'Klinische Fälle',casesS:'Wissen anwenden',facts:'Interessantes',factsS:'Merkwürdige Fakten',mistS:'Fehler wiederholen',
  back:'Zurück',next:'Weiter',check:'Prüfen',again:'Nochmal',finish:'Beenden',know:'Kann ich',dont:'Lerne noch',flip:'Zum Umdrehen tippen',lives:'Leben',score:'Ergebnis',correct:'Richtig',wrong:'Falsch',truth:'Wahr',myth:'Mythos',start:'Start',time:'Zeit',best:'Rekord',
  noMist:'Keine Fehler. Weiter so!',mistIntro:'Fragen, bei denen du Fehler gemacht hast. Zweimal richtig hintereinander – und sie verschwinden.',settings:'Einstellungen',lang:'Sprache',theme:'Design',light:'Hell',dark:'Dunkel',auto:'Auto',reset:'Fortschritt löschen',resetQ:'Wirklich alles löschen?',yes:'Ja, löschen',no:'Abbrechen',
  level:'Level',total:'Lernzeit gesamt',week:'Letzte 7 Tage',progress:'Fortschritt pro Thema',badges:'Abzeichen',contentNote:'Lerninhalte vorerst auf Ukrainisch mit Latein. Englisch und Deutsch folgen später.',
  wholeSec:'Ganzer Bereich',chooseExam:'Prüfungsumfang wählen',read:'Gelesen',of:'von',done:'Fertig!',xpGot:'+{n} XP',slides:'Folien',search:'Begriff suchen…',sync:'Sync zwischen Geräten',syncOn:'an',syncOff:'nur dieses Gerät',
  quick:'Kurzer Check',step:'Schritt',learnDone:'Thema geschafft! Jetzt Test oder Prüfung.',gameOver:'Keine Leben mehr',pairsDone:'Alle Paare gefunden',orderHint:'Tippe in der richtigen Reihenfolge',showAns:'Antwort zeigen',
  video:'Videos',videoS:'Videos zum Thema',terms:'Begriffe',q:'Fragen',body:'Am Körper zeigen',bodyS:'Kartenspiel',type:'Namen tippen',typeS:'3D-Knochen + Latein',qc:'Fragen',latC:'Latein-Karten',pairs:'Paare auf Zeit',deckT:'MedMind-Atlas',openFile:'Ganze Datei öffnen',toc:'Inhalt',clin:'Klinik',slidesTo:'Folien zum Abschnitt',page:'S.',where:'Wo ist das?',right:'Rechte Seite des Patienten ist links',weekD:['So','Mo','Di','Mi','Do','Fr','Sa']}
};
const LEVELS=['Першокурсник','Знавець хребців','Лицар черепа','Майстер латини','Остеолог','Професор анатомії','Легенда кафедри'];

/* ================= state ================= */
const KEY='anat.v1';
const fresh=()=>({v:1,xp:0,days:{},lang:'uk',theme:'dark',goal:20,topics:{},mist:{},best:{},last:null,updated:0});
let S=fresh();
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1)S=Object.assign(fresh(),s)}catch(e){}
if(!S.m2){S.m2=1;S.theme='dark'}
const t=k=>(L[S.lang]||L.uk)[k]||L.uk[k]||k;
const tr=o=>typeof o==='string'?o:(o[S.lang]||o.uk);
const dkey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const day=()=>{const k=dkey();return S.days[k]||(S.days[k]={sec:0,xp:0})};
const tp=id=>S.topics[id]||(S.topics[id]={read:[],cards:{},best:0,tests:0});
let dirty=false;
function save(){S.updated=Date.now();dirty=true;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}scheduleSync()}
/* звуки: синтез WebAudio, без файлів */
let AC=null;
function snd(k){if(S.snd===false)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t0=AC.currentTime,out=AC.createGain();out.gain.value=.5;out.connect(AC.destination);
 const tone=(f,st,d,v,type='sine',f2)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t0+st);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+st+d);g.gain.setValueAtTime(0,t0+st);g.gain.linearRampToValueAtTime(v,t0+st+.006);g.gain.exponentialRampToValueAtTime(.0001,t0+st+d);o.connect(g);g.connect(out);o.start(t0+st);o.stop(t0+st+d+.02)};
 const click=(v,f)=>{const n=AC.sampleRate*.025,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,4);const src=AC.createBufferSource(),bp=AC.createBiquadFilter(),g=AC.createGain();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=1.2;g.gain.value=v;src.buffer=b;src.connect(bp);bp.connect(g);g.connect(out);src.start(t0)};
 if(k==='key'){click(.55,2400+Math.random()*500);tone(1700+Math.random()*200,0,.03,.025,'triangle')}
 else if(k==='tap'){click(.22,1800)}
 else if(k==='ok'){tone(880,0,.14,.12,'sine');tone(1318.5,.07,.22,.1,'sine')}
 else if(k==='bad'){tone(220,0,.22,.12,'triangle',150);tone(233,0,.22,.05,'sine',160)}
 else if(k==='err'){tone(170,0,.09,.09,'triangle',130)}
 else if(k==='word'){[784,988,1175].forEach((f,i)=>tone(f,i*.05,.25,.08,'sine'))}
 else if(k==='flip'){click(.3,900);tone(520,0,.06,.03,'sine',760)}
 else if(k==='done'){[523.25,659.25,783.99,1046.5].forEach((f,i)=>{tone(f,i*.09,.7,.08,'sine');tone(f*2,i*.09,.35,.02,'sine')})}
}catch(e){}}
function addXP(n){snd('done');S.xp+=n;day().xp+=n;save();toast(t('xpGot').replace('{n}',n))}
function streak(){let n=0,d=new Date();const act=k=>S.days[k]&&(S.days[k].xp>0||S.days[k].sec>=60);if(!act(dkey(d)))d.setDate(d.getDate()-1);while(act(dkey(d))){n++;d.setDate(d.getDate()-1)}return n}
function level(){const i=Math.min(LEVELS.length-1,Math.floor(S.xp/300));return{i,name:LEVELS[i],cur:S.xp-i*300,need:300}}
const GLOWS=[['#F0619E','Рожевий'],['#F0524F','Червоний'],['#F5943C','Помаранчевий'],['#E9C64A','Золотий'],['#4FD18B','Зелений'],['#3CCFD0','Бірюзовий'],['#4F9BFF','Синій'],['#9D7CFF','Фіолетовий']];
function applyTheme(){const r=document.documentElement;r.style.setProperty('--glow',S.glow||'#F0619E');if(S.theme==='auto')r.removeAttribute('data-theme');else r.dataset.theme=S.theme;r.lang=S.lang==='uk'?'uk':S.lang}
applyTheme();

/* study time: counts while page visible and user active */
let lastAct=Date.now();
['pointerdown','keydown','scroll','touchstart'].forEach(e=>addEventListener(e,()=>lastAct=Date.now(),{passive:true}));
setInterval(()=>{if(document.visibilityState==='visible'&&Date.now()-lastAct<120000){day().sec+=10;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(day().sec%60===0)dirty=true,scheduleSync()}},10000);

/* optional cross-device sync */
let db=null,uid=null,syncT=null;
function scheduleSync(){if(window.SOC)SOC.dirty();if(!db)return;clearTimeout(syncT);syncT=setTimeout(pushSync,4000)}
async function pushSync(){if(!db||!dirty)return;dirty=false;try{await db.doc('data/users/'+uid+'/state').set({json:JSON.stringify(S),updated:S.updated})}catch(e){}}
(async()=>{try{if(!window.claude||!claude.use)return;const d=await claude.use('db'),u=await claude.use('user');if(!d||!u)return;uid=await u.id();if(!uid)return;db=d;
 const snap=await db.doc('data/users/'+uid+'/state').get();
 if(snap.exists){const r=snap.data();if(r.updated>S.updated){const s=JSON.parse(r.json);if(s&&s.v===1){S=Object.assign(fresh(),s);localStorage.setItem(KEY,JSON.stringify(S));applyTheme();render()}}else if(r.updated<S.updated){dirty=true;pushSync()}}
 else if(!snap.metadata||!snap.metadata.fromCache){dirty=true;pushSync()}
}catch(e){db=null}})();

/* ================= data helpers ================= */
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);
const byId={};TOPICS.forEach(x=>byId[x.id]=x);
const secTopics=sid=>TOPICS.filter(x=>x.section===sid).sort((a,b)=>a.n-b.n);
/* question bank: authored MCQ + generated from terms */
const QB={};
function bank(T){
 if(QB[T.id])return QB[T.id];
 const out=[];
 (T.quiz||[]).forEach((q,i)=>out.push({id:T.id+'|q|'+i,q:q[0],o:q[1],c:q[2],e:q[3]||''}));
 (T.cases||[]).forEach((q,i)=>out.push({id:T.id+'|c|'+i,q:q.s+' '+q.q,o:q.a,c:q.c,e:q.e||'',kase:1,krok:q.krok?1:0}));
 const tm=T.terms||[];
 tm.forEach((x,i)=>{
  const wrongU=pick(tm.filter((_,j)=>j!==i),3).map(y=>y[1]);
  const o1=shuffle([x[1]].concat(wrongU));out.push({id:T.id+'|tl|'+i,q:'Що означає «'+x[0]+'»?',o:o1,c:o1.indexOf(x[1]),e:x[0]+' — '+x[1],gen:1});
  const wrongL=pick(tm.filter((_,j)=>j!==i),3).map(y=>y[0]);
  const o2=shuffle([x[0]].concat(wrongL));out.push({id:T.id+'|tu|'+i,q:'Як латиною: «'+x[1]+'»?',o:o2,c:o2.indexOf(x[0]),e:x[1]+' — '+x[0],gen:1});
 });
 return QB[T.id]=out;
}
function qById(id){const T=byId[id.split('|')[0]];if(!T)return null;return bank(T).find(q=>q.id===id)||tbank(T).find(q=>q.id===id)||ebank(T).find(q=>q.id===id)}
/* окремий банк питань для іспиту */
const EB={};
function ebank(T){if(EB[T.id])return EB[T.id];const L=(typeof EXAM!=='undefined'&&EXAM[T.id])||[];return EB[T.id]=L.map((x,i)=>({id:T.id+'|x|'+i,q:x[0],o:x[1],c:0,e:x[2]||''}))}
function examQs(T,n){const e=ebank(T);if(!e.length)return mixQs(T,n);if(e.length>=n)return pick(e,n);return shuffle(e.concat(pick(bank(T).filter(q=>q.kase),n-e.length)))}
/* питання з введенням відповіді */
const TB={};
function tbank(T){if(TB[T.id])return TB[T.id];const out=[];(T.terms||[]).forEach((x,i)=>{const la=x[0],ua=x[1];
  out.push({id:T.id+'|ty|'+i,typed:1,q:'Напиши латиною: «'+ua+'»',a:la,e:ua+' — '+la});
  if(ua.split(/\s+/).length<=3)out.push({id:T.id+'|tu2|'+i,typed:1,q:'Напиши українською: «'+la+'»',a:ua,e:la+' — '+ua})});return TB[T.id]=out}
const nrm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’ʼ`]/g,"'").replace(/\([^)]*\)/g,' ').replace(/[.,;:!?«»"–—-]/g,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const m=a.length,n=b.length;if(Math.abs(m-n)>3)return 9;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function gradeT(q,inp){const u=nrm(inp);if(!u)return 0;const alts=q.a.split(/\s*[\/;]\s*/).map(nrm);for(const a of alts){if(u===a)return 2;const tol=a.length>=12?2:a.length>=6?1:0;if(lev(u,a)<=tol)return 1}return 0}
function caseSet(T){const all=bank(T).filter(q=>q.kase),k=all.filter(q=>q.krok),o=all.filter(q=>!q.krok);const nk=Math.min(k.length,14);return shuffle(pick(k,nk).concat(pick(o,20-nk)))}
function withTyped(qs,share){const tids=[...new Set(qs.map(q=>q.id.split('|')[0]))];let pool=[];tids.forEach(id=>{if(byId[id])pool=pool.concat(tbank(byId[id]))});if(!pool.length)return qs;
 const n=Math.round(qs.length*share);const ty=pick(pool,n);const keep=shuffle(qs).slice(0,qs.length-ty.length);return shuffle(keep.concat(ty))}
function mixQs(T,n){const b=bank(T).filter(q=>!q.kase);const au=b.filter(q=>!q.gen),ge=b.filter(q=>q.gen);const na=Math.min(au.length,Math.ceil(n*.65));return shuffle(pick(au,na).concat(pick(ge,n-na)))}
function shuffleQ(q){if(q.typed)return q;const idx=shuffle(q.o.map((_,i)=>i));return Object.assign({},q,{o:idx.map(i=>q.o[i]),c:idx.indexOf(q.c)})}
function markAns(q,ok){snd(ok?'ok':'bad');if(!ok){S.mist[q.id]={n:0,w:(S.mist[q.id]?.w||0)+1}}else if(S.mist[q.id]){S.mist[q.id].n++;if(S.mist[q.id].n>=2)delete S.mist[q.id]}save()}
function progress(T){const p=tp(T.id),k=T.konspekt.length||1,tm=(T.terms||[]).length||1;const r=Math.min(1,p.read.length/k),c=Math.min(1,Object.entries(p.cards).filter(([k,b])=>!isNaN(k)&&b>=2).length/tm),b=(p.best||0)/100;return Math.round((r*.3+c*.3+b*.4)*100)}

/* ================= UI helpers ================= */
const $app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2500)}
let view={n:'home'},hist=[],timers=[];
function clearTimers(){timers.forEach(clearInterval);timers=[]}
function go(n,p={},push=true){clearTimers();if(push)hist.push(view);view=Object.assign({n},p);render();scrollTo(0,0)}
function back(){clearTimers();view=hist.pop()||{n:'home'};render();scrollTo(0,0)}
function tab(n){hist=[];clearTimers();view={n};render();scrollTo(0,0)}
const backBar=(title,extra='')=>`<div class="back"><button class="ico" data-a="back" aria-label="${t('back')}">←</button><h3 style="flex:1">${title}</h3>${extra}</div>`;
const ring=(v,size=86,c='currentColor')=>{const r=size/2-7,C=2*Math.PI*r;return`<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width="8"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-Math.min(1,v))}" transform="rotate(-90 ${size/2} ${size/2})"/></svg>`};
const MODES=[['learn','b'],['type','p'],['cheat','y'],['atlas','o'],['cards','b'],['test','p'],['latin','y'],['body','o'],['exam','p'],['cases','b'],['facts','o'],['video','g'],['mist','l']];
const DECKS={trunk:{n:35,name:'Вступ. Кістки тулуба',c:'y'},skull:{n:67,name:'Кістки черепа',c:'p'},upper:{n:17,name:'Кістки верхньої кінцівки',c:'b'},lower:{n:31,name:'Кістки нижньої кінцівки',c:'o'}};
const pg=(d,i)=>d+'-'+String(i).padStart(2,'0')+'.jpg';
const latc=s=>s.replace(/(^|[^A-Za-z&;#])([A-Z]?[a-z]{2,}(?:[ .\-]+[a-zA-Z]{2,})*)/g,(m,a,b)=>a+'<i class="lt">'+b+'</i>');
/* line icons */
const ICN={
sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
pin:'<path d="M12 22s7-6.6 7-12a7 7 0 0 0-14 0c0 5.4 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
topics:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
exam:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/><path d="M22 9v6"/>',
mist:'<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
prof:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
learn:'<path d="M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1z"/><path d="M12 6v14"/>',
kons:'<path d="M6 2h9l5 5v15H6z"/><path d="M15 2v5h5M9 12h8M9 16h8M9 8h3"/>',
cheat:'<path d="M5 3h14v18H5z"/><path d="M9 7h6M9 11h6M9 15h3"/>',
atlas:'<rect x="3" y="4" width="18" height="16" rx="1.5"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-6-6-9 9"/>',
cards:'<rect x="6" y="3" width="13" height="17" rx="2"/><path d="M3 7v12a2 2 0 0 0 2 2h10"/>',
test:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11"/>',
latin:'<path d="M4 21h16M5 21V9M19 21V9M9.5 21V9M14.5 21V9M3 9h18L12 3z"/>',
type:'<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h.01M7.5 14h9"/>',
body:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
cases:'<path d="M6 3v6a5 5 0 0 0 10 0V3"/><path d="M11 14v2a5 5 0 0 0 10 0v-2"/><circle cx="21" cy="12" r="2"/>',
facts:'<path d="M12 3a6 6 0 0 0-4 10.5V17h8v-3.5A6 6 0 0 0 12 3z"/><path d="M9 21h6"/>',
video:'<rect x="3" y="5" width="14" height="14" rx="2"/><path d="M17 10l4-2.5v9L17 14"/>',snd:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',flame:'<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 3 2 4 3 4 0-4-2-6 0-10z"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
bone:'<path d="M7.5 4.5a2.5 2.5 0 0 0-4 3 2.5 2.5 0 0 0 3 4l6 6a2.5 2.5 0 0 0 4 3 2.5 2.5 0 0 0 3-4 2.5 2.5 0 0 0-4-3l-6-6a2.5 2.5 0 0 0-2-3z"/>',
joint:'<circle cx="12" cy="12" r="3.5"/><path d="M12 8.5V2M12 15.5V22M9 4h6M9 20h6"/>',
muscle:'<path d="M4 15c2-6 6-9 10-9 3 0 6 2 6 5s-3 5-7 5c-2 0-3 2-5 3-2 0-4-2-4-4z"/>',
lungs:'<path d="M12 3v8M12 11c-2 0-3-1-4-2-2 0-5 5-5 10 0 1 1 2 2 2 3 0 6-2 7-5zM12 11c2 0 3-1 4-2 2 0 5 5 5 10 0 1-1 2-2 2-3 0-6-2-7-5z"/>',
trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
star:'<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.3L12 17.5 6.4 20.4l1.1-6.3L3 9.7l6.2-.9z"/>',
heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
pen:'<path d="M15 4l5 5L9 20H4v-5z"/><path d="M13 6l5 5"/>',
back:'<path d="M15 5l-7 7 7 7"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',check:'<path d="M5 12l5 5 9-10"/>'};
const icon=(n,s=24,fill)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${fill||'none'}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICN[n]||''}</svg>`;
const SECI={osteo:'bone',arthro:'joint',myo:'muscle',splanch:'lungs'};
function nav(){const cur={home:'home',topics:'topics',section:'topics',topic:'topics',examPick:'exam',prep:'exam',mistakes:'mist',profile:'prof',settings:'prof',deck:'home'}[view.n];
 document.getElementById('nav').innerHTML='<div class="brand">Анатомія<span class="mono">osteologia</span></div>'+['home','topics','exam','mist','prof'].map(k=>`<button data-tab="${k}" class="${cur===k?'on':''}">${icon(k,22)}${t(k)}</button>`).join('')}
const bb=(c,a,ic,title,sub,extra='')=>`<button class="bigbtn ${c}" ${a}><span class="em">${icon(ic,28)}</span><b>${title}</b><span class="s">${sub}</span>${extra}</button>`;

/* ================= views ================= */
const V={};
const BODL=[['sphenoidale','Клиноподібна кістка','Os sphenoidale','skull_sphenoidale'],['frontale','Лобова кістка','Os frontale','skull_frontale'],['temporale','Скронева кістка','Os temporale','skull_temporale'],['occipitale','Потилична кістка','Os occipitale','skull_occipitale'],['ethmoidale','Решітчаста кістка','Os ethmoidale','skull_ethmoidale'],['maxilla','Верхня щелепа','Maxilla','skull_maxilla'],['mandibula','Нижня щелепа','Mandibula','skull_mandibula'],['zygomaticum','Вилична кістка','Os zygomaticum','skull_zygomaticum'],['parietale','Тім\'яна кістка','Os parietale','skull_parietale'],['vomer','Леміш','Vomer','skull_vomer'],['palatinum','Піднебінна кістка','Os palatinum','skull_palatinum'],['lacrimale','Слізна кістка','Os lacrimale','skull_lacrimale'],['nasale','Носова кістка','Os nasale','skull_nasale'],['clavicula','Ключиця','Clavicula','skeleton_clavicula'],['scapula','Лопатка','Scapula','skeleton_scapula'],['humerus','Плечова кістка','Humerus','skeleton_humerus'],['radius','Променева кістка','Radius','skeleton_radius'],['ulna','Ліктьова кістка','Ulna','skeleton_ulna'],['femur','Стегнова кістка','Femur','skeleton_femur'],['tibia','Великогомілкова кістка','Tibia','skeleton_tibia'],['coxa','Тазова кістка','Os coxae','skeleton_coxa'],['sacrum','Крижова кістка','Os sacrum','spine_sacr']];
function bod(){const n=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);return BODL[n%BODL.length]}
V.home=()=>{const d=day(),mins=Math.floor(d.sec/60),lv=level(),st=streak();const B=bod();
 return `<div class="top"><div class="mono mute">${new Date().toLocaleDateString(S.lang==='uk'?'uk-UA':S.lang,{weekday:'long',day:'numeric',month:'long'})}</div><div class="sp"></div><button class="pill" data-a="cal" aria-label="Календар занять">${icon('flame',16)} ${st}</button><button class="ico" data-a="sndT" aria-label="Звук" title="${S.snd===false?'Звук вимкнено':'Звук увімкнено'}">${icon(S.snd===false?'mute':'snd',20)}</button><button class="ico" data-a="palT" aria-label="Колір світіння"><i class="gdot"></i></button><button class="ico" data-a="themeT" aria-label="${t('theme')}">${icon(isDark()?'sun':'moon',20)}</button><button class="ico" data-a="settings" aria-label="${t('settings')}">${icon('gear',20)}</button></div>
 ${view.pal?`<div class="card palc"><span class="mono">Колір світіння</span>${glowRow()}</div>`:''}
 <section class="bod"><div class="bodt"><span class="mono">Кістка дня</span><div class="bodw">${B[2].toLowerCase()}</div><div class="bodu">${B[1]}</div><p class="bodd">${D3[B[0]]||''}</p>
  <div class="bodb"><button class="btn" data-a="typeAll" data-g="${B[0]}">${icon('type',20)} ${t('type')}</button><button class="btn ghost" data-a="sk3d">${icon('bone',20)} 3D-скелет</button></div></div>
  <div class="bodi v3 v3hero" id="v3"><div class="v3load"><img src="img/loc/${B[3]}.webp" alt=""></div><span class="mono hint3">Потягни, щоб обертати</span></div></section>
 <div class="kpis"><div><b>${mins}<small>/${S.goal}</small></b><span class="mono">хв сьогодні</span><div class="bar"><i style="width:${Math.min(100,mins/S.goal*100)}%"></i></div></div><div><b>${st}</b><span class="mono">${t('streak')}</span></div><div><b>${S.xp}</b><span class="mono">XP · ${t('level')} ${lv.i+1}</span></div></div>
 ${route('osteo')}
 <div class="sec-h"><h2>${t('sections')}</h2></div>
 <div class="grid">${SECTIONS.map(s=>{const n=secTopics(s.id).length;return bb(s.color+(s.active?'':' lock'),s.active?`data-a="section" data-id="${s.id}"`:'',SECI[s.id]||'bone',tr(s.name),s.active?n+' '+t('topicsN'):t('soon'))}).join('')}</div>
 <div class="sec-h"><h2>Тренування</h2></div>
 <div class="grid">${bb('p','data-a="typeAll"','type',t('type'),'Усі кістки в 3D')}${bb('o','data-a="bodyAll"','body',t('body'),'Знайди кістку на 3D-скелеті')}${bb('g','data-a="sk3d"','bone','3D-скелет','Обертай і вивчай')}${bb('y','data-a="prep"','learn','Підготовка до іспиту',S.plan?Math.max(0,Math.round((pd(S.plan.date)-pd(dkey()))/864e5))+' дн. до іспиту':'План по днях')}${bb('b','data-a="examPick"','exam',t('exam'),t('examS'))}${bb('l','data-a="mistakes"','mist',t('mist'),Object.keys(S.mist).length+'')}${bb('g','data-a="notes"','pen','Мої нотатки',ntCount()+' записів')}</div>
 <div class="sec-h"><h2>${t('deckT')}</h2></div>
 <div class="grid">${Object.entries(DECKS).map(([k,d])=>bb(d.c,`data-a="deck" data-d="${k}" data-p="1"`,'atlas',d.name,d.n+' '+t('page'))).join('')}</div>
 <div class="sec-h"><h2>Відеоматеріали</h2></div>
 <div class="grid">${bb('g','data-a="videos"','video','Відео по темах',vidCount()?vidCount()+' відео':'Скоро тут')}</div>`};
V.topics=()=>`<div class="top"><h1>${t('topics')}</h1></div>`+SECTIONS.map(s=>`<div class="sec-h"><h2>${tr(s.name)}</h2><span class="mute small">${s.active?'':t('soon')}</span></div>`+(s.active?topicList(s.id):'')).join('');
function topicList(sid){return `<div class="stack">${secTopics(sid).map(x=>`<button class="topic ${x.color}" data-a="topic" data-id="${x.id}"><span class="num">${x.n}</span><span class="t"><b>${x.title}</b><span class="small" style="opacity:.75;font-style:italic">${x.lat||''}</span><div class="bar"><i style="width:${progress(x)}%"></i></div></span></button>`).join('')}</div>`}
V.section=()=>{const s=SECTIONS.find(x=>x.id===view.id);return backBar(tr(s.name))+route(s.id,1)+topicList(s.id)};
V.topic=()=>{const T=byId[view.id];if(S.last!==T.id){S.last=T.id;save()}const p=progress(T);
 return backBar('')+`<div class="card hero ${T.color}" style="min-height:170px;margin-bottom:14px"><div class="ring">${ring(p/100,80)}<div style="position:absolute;inset:0;display:grid;place-items:center;font-weight:800">${p}%</div></div>
 <div class="small" style="font-weight:800;opacity:.7;letter-spacing:.02em">Тема ${T.n}</div><h2 style="max-width:72%;margin-top:6px">${T.title}</h2><div class="small" style="opacity:.85;margin-top:8px;font-style:italic">${T.lat||''}</div><div class="small" style="opacity:.75;margin-top:4px">${(T.terms||[]).length} ${t('terms')} · ${bank(T).length} ${t('q')} · ${(T.imgs||[]).length} ${t('slides')}</div></div>
 <div class="grid">${MODES.map(([m,c])=>bb(c,`data-a="mode" data-m="${m}"`,m,t(m),t(m+'S'))).join('')}</div>`};


/* --- маршрут тем --- */
function isDark(){return S.theme==='dark'||(S.theme==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches)}
function tDone(T){const p=tp(T.id);return p.read.length>=T.konspekt.length&&(p.best||0)>=60}
const R3={osteo:{w:512,h:1268,an:{os1:[270,484],os2:[248,311],os3:[249,85],os4:[239,126],os5:[258,155],os6:[224,124],os7:[275,117],os8:[366,354],os9:[303,745]},
 st:{os1:[110,540],os2:[100,330],os3:[110,48],os4:[70,150],os5:[110,250],os6:[400,48],os7:[440,160],os8:[460,380],os9:[440,800]}}};
function route(sid,noHead){const R=R3[sid];if(!R)return'';const ts=secTopics(sid);
 const done=ts.filter(tDone).length,cur=ts.find(x=>!tDone(x))||ts[ts.length-1];
 const pts=ts.map(x=>R.st[x.id]);let d='M'+pts[0].join(',');
 for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;
  d+=` C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)},${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)},${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0]},${p2[1]}`}
 const lay=ts.map(x=>{const dn=tDone(x),c=x===cur;if(!dn&&!c)return'';const u=`img/route/${x.id}.webp`;return `<img class="rb ${c?'cur':''}" src="${u}" alt=""><i class="rg ${c?'cur':''}" style="-webkit-mask-image:url(${u});mask-image:url(${u})"></i>`}).join('');
 const st=ts.map((x,i)=>{const [cx,cy]=pts[i],[ax,ay]=R.an[x.id],dn=tDone(x),c=x===cur;
  return `<g class="stn ${dn?'dn':''} ${c?'cur':''}" data-a="topic" data-id="${x.id}"><line class="ld" x1="${cx}" y1="${cy}" x2="${ax}" y2="${ay}"/><circle class="ad" cx="${ax}" cy="${ay}" r="5"/>${c?`<circle class="halo" cx="${cx}" cy="${cy}" r="48"/>`:''}<circle class="sc" cx="${cx}" cy="${cy}" r="36"/><text x="${cx}" y="${cy+11}">${dn?'✓':x.n}</text></g>`}).join('');
 return `${noHead?'':`<div class="sec-h"><h2>Маршрут · ${tr(SECTIONS.find(x=>x.id===sid).name)}</h2></div>`}<div class="route card"><div class="rmap r3wrap"><div class="r3"><img class="rgh" src="img/route/ghost.webp" alt="">${lay}<svg viewBox="0 0 ${R.w} ${R.h}"><path class="rpath" d="${d}"/>${st}</svg></div></div>
 <div class="rinfo"><div class="small mute">Пройдено ${done} з ${ts.length}</div><div class="bar" style="margin:6px 0 16px"><i style="width:${done/ts.length*100}%"></i></div>
 <div class="rnext"><div class="small" style="opacity:.75">${done>=ts.length?'Усі станції пройдено':'Наступна станція'} · ${cur.n} з ${ts.length}</div><h3 style="margin:6px 0 4px">${cur.title}</h3><div class="small" style="font-style:italic;opacity:.8">${cur.lat||''}</div>
 <div class="small" style="opacity:.75;margin-top:6px">${tp(cur.id).read.length}/${cur.konspekt.length} розділів · тест ${tp(cur.id).best||0}%</div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn" data-a="pgo" data-m="learn" data-id="${cur.id}">Почати урок</button><button class="btn ghost" data-a="topic" data-id="${cur.id}">Усе по темі</button></div></div>
 <div class="small mute" style="margin-top:10px">Пройдені теми світяться на скелеті. Станція пройдена, коли прочитано всі розділи і тест ≥ 60%.</div></div></div>`}
function mini(T,i){const L=T.loc&&T.loc[i];if(!L)return'';const [m,r]=L,M=MAPS[m];const nm=(M&&M.regions[r])||[r,''];
 return `<button class="mini" data-a="mini3" data-r="${r}"><img loading="lazy" src="img/loc/${m}_${r}.webp" alt=""><span>${icon('pin',14)} Де це: <b>${nm[1]}</b> <i class="lt">${nm[0]}</i></span><em class="mono">Відкрити в 3D</em></button>`}
const MINI3={sternum:['manubrium','corpusSterni','xiphoideus'],costae:['costa1','costaVera','costaSpuria','costaFl'],carpus:['scaphoideum','lunatum','triquetrum','pisiforme','trapezium','trapezoideum','capitatum','hamatum'],tarsus:['talus','calcaneus','naviculare','cuboideum','cuneiforme'],
 cranium:['frontale','parietale','occipitale','sphenoidale','ethmoidale','temporale','maxilla','mandibula','nasale','palatinum','zygomaticum','lacrimale','concha','vomer'],columna:['C1','C2','cerv','C7','thor','Th1','Th10','Th11','Th12','lumb','sacrum'],cerv:['C1','C2','cerv','C7'],thor:['Th1','thor','Th10','Th11','Th12'],lumb:['lumb'],sacr:['sacrum'],cocc:['sacrum']};
function miniAfter(){document.querySelectorAll('.mini[data-hl]').forEach(m=>{const r=m.dataset.hl;m.querySelectorAll(`[data-r="${r}"],[data-g="${r}"]`).forEach(e=>e.classList.add('hl'))})}
/* --- 3D-скелет і гра «Покажи на тілі» --- */
const G3={C1:'Атлант (C1)',C2:'Осьовий хребець (C2)',C7:'Виступний хребець (C7)',cerv:'Шийні хребці C3–C6',thor:'Грудні хребці Th2–Th9',Th1:'I грудний хребець',Th10:'X грудний хребець',Th11:'XI грудний хребець',Th12:'XII грудний хребець',lumb:'Поперекові хребці',sacrum:'Крижова кістка (з куприком)',
 manubrium:'Руків\'я груднини',corpusSterni:'Тіло груднини',xiphoideus:'Мечоподібний відросток',costa1:'I ребро',costaVera:'Справжні ребра (II–VII)',costaSpuria:'Несправжні ребра (VIII–X)',costaFl:'Коливні ребра (XI–XII)',
 metacarpi:'П\'ясткові кістки',phalangesManus:'Фаланги пальців кисті',metatarsi:'Плеснові кістки',phalangesPedis:'Фаланги пальців стопи',cuneiforme:'Клиноподібні кістки стопи',teeth:'Зуби'};
const G3LAT={cerv:'Vertebrae cervicales',thor:'Vertebrae thoracicae',lumb:'Vertebrae lumbales',costaVera:'Costae verae',costaSpuria:'Costae spuriae',costaFl:'Costae fluctuantes',metacarpi:'Ossa metacarpi',phalangesManus:'Phalanges digitorum manus',metatarsi:'Ossa metatarsi',phalangesPedis:'Phalanges digitorum pedis',cuneiforme:'Ossa cuneiformia',teeth:'Dentes'};
const SKULL3=['frontale','parietale','occipitale','sphenoidale','ethmoidale','temporale','maxilla','mandibula','nasale','palatinum','zygomaticum','lacrimale','concha','vomer'];
const B3={os1:{q:['C1','C2','C7','cerv','thor','Th1','Th12','lumb','sacrum'],f:['C1','C2','cerv','C7','thor','Th1','Th10','Th11','Th12','lumb','sacrum'],dir:[1,0,.35]},
 os2:{q:['sacrum','manubrium','corpusSterni','xiphoideus','costa1','costaVera','costaSpuria','costaFl'],f:['manubrium','corpusSterni','xiphoideus','costa1','costaVera','costaSpuria','costaFl','sacrum']},
 os3:{q:['frontale','parietale','occipitale','ethmoidale'],f:SKULL3,dir:[1,.15,.8]},os4:{q:['sphenoidale','temporale','occipitale','frontale','parietale'],f:SKULL3,dir:[1,.1,.4]},
 os5:{q:['maxilla','mandibula','palatinum','zygomaticum','nasale','lacrimale','vomer','concha','hyoideum'],f:SKULL3,dir:[.6,0,1]},os6:{q:['ethmoidale','lacrimale','maxilla','zygomaticum','sphenoidale','frontale','palatinum','vomer','concha','nasale'],f:SKULL3,dir:[.5,.1,1]},
 os7:{q:SKULL3.concat(['hyoideum']),f:SKULL3,dir:[1,.2,.7]},
 os8:{q:['clavicula','scapula','humerus','radius','ulna','scaphoideum','lunatum','triquetrum','pisiforme','trapezium','trapezoideum','capitatum','hamatum','metacarpi','phalangesManus'],f:['clavicula','scapula','humerus','radius','ulna','metacarpi','phalangesManus'],dir:[.3,0,1]},
 os9:{q:['coxa','sacrum','femur','patella','tibia','fibula','talus','calcaneus','naviculare','cuboideum','cuneiforme','metatarsi','phalangesPedis'],f:['coxa','femur','patella','tibia','fibula','talus','calcaneus','metatarsi','phalangesPedis'],dir:[.3,0,1]}};
let V3D=null;const G3V=new Set(['sk3d','body3d','type3d','home']);
function v3dKill(){if(V3D){try{V3D.destroy()}catch(e){}V3D=null}}
function g3name(g,lab){return G3[g]||(lab?lab.ua:g)}
function g3lat(g,lab){return G3LAT[g]||(lab?lab.lat:'')}
V.sk3d=()=>`<div class="ty">${tyTop('3D-скелет','Обертай · торкнись кістки')}
 <div class="tystage"><div class="v3 v3full" id="v3"><div class="v3load">Завантажую 3D-модель…</div></div></div>
 <div class="tyb"><div class="mono tyr">Анатомічний атлас 3D</div><div class="tyw sm" id="g3lat">sceleton</div><div class="tyd" id="g3name">Вибери кістку</div>
 <div class="seg g3seg"><button data-a="g3f" data-f="all">Увесь</button><button data-a="g3f" data-f="skull">Череп</button><button data-a="g3f" data-f="trunk">Тулуб</button><button data-a="g3f" data-f="arm">Рука</button><button data-a="g3f" data-f="leg">Нога</button></div>
 <p class="mono tysrc">3D: BodyParts3D © DBCLS · CC BY 4.0</p></div></div>`;
const tyTop=(a,b,extra='')=>`<div class="tytop"><button class="ico" data-a="back" aria-label="${t('back')}">${icon('back',20)}</button><div class="tyt"><span class="mono">${b}</span><b>${a}</b></div><div class="sp"></div>${extra}</div>`;
const F3={skull:[SKULL3,[1,.15,.8]],trunk:[['manubrium','corpusSterni','xiphoideus','costa1','costaVera','costaSpuria','costaFl','cerv','thor','lumb','sacrum','C1','C2','C7'],[.4,.1,1]],arm:[['clavicula','scapula','humerus','radius','ulna','metacarpi','phalangesManus'],[.3,0,1]],leg:[['coxa','femur','patella','tibia','fibula','calcaneus','metatarsi','phalangesPedis'],[.3,0,1]]};
V.body3d=()=>{const T=view.id&&byId[view.id];return `<div class="ty">${tyTop(T?T.title:'Усі кістки',(T?'Тема '+T.n+' · ':'')+t('body'),'<span class="pill xp" id="g3xp"></span>')}
 <div class="tystage"><div class="v3 v3full" id="v3"><div class="v3load">Завантажую 3D-модель…</div></div></div>
 <div class="tyb"><div class="mono tyr"><span>Покажи на скелеті</span> · <span id="g3k"></span></div><div class="tyw sm" id="g3q">…</div><div class="tyd" id="g3lat"></div><div class="tyd" id="g3res"></div>
 <div class="tyact"><button class="btn ghost sm" data-a="g3hint">Підказка</button><button class="btn ghost sm" data-a="g3frame">Центрувати</button><button class="btn sm" data-a="g3next" id="g3nb" style="display:none">Далі →</button></div>
 <p class="mono tysrc">3D: BodyParts3D © DBCLS · CC BY 4.0</p></div></div>`};
function g3after(){const el=document.getElementById('v3');if(!el||V3D)return;const T=view.id&&byId[view.id];const cfg=T?B3[T.id]:null;
 let pick=view.n==='sk3d'?(lab)=>{const g=lab.lab.g;V3D.paint(p=>p.lab.g===g?'hot':'ghost');V3D.frame([g],null,1.15,true,.18);document.getElementById('g3name').textContent=g3name(g,lab.lab)+(G3[g]?'':lab.lab.side);document.getElementById('g3lat').textContent=(g3lat(g,lab.lab)||'').toLowerCase()}:g3pick;
 if(view.n==='type3d'||view.n==='home')pick=null;const spin={sk3d:.5,body3d:.35,type3d:.7,home:1.1}[view.n];import('./3d/viewer.js').then(m=>m.mount(el,{focus:cfg?cfg.f:(view.focus||null),dir:cfg?cfg.dir:null,onPick:pick,spin,hero:view.n==='home'})).then(api=>{if(!document.getElementById('v3')){api.destroy();return}V3D=api;el.querySelector('.v3load')?.remove();
  if(view.n==='type3d')return tyStart();if(view.n==='home'){const B=bod(),sel=tySel(B[0]);V3D.paint(x=>sel(x)?'hot':'ghost');V3D.frame(sel,DIR3[B[0]]||[.35,.1,1],1.1,false,.2);el.classList.add('on');return}
  if(view.n==='sk3d'&&view.focus){const f=new Set(view.focus);V3D.paint(x=>f.has(x.lab.g)?'hot':'ghost');const n=view.fname;if(n){document.getElementById('g3name').textContent=n[0];document.getElementById('g3lat').textContent=(n[1]||'').toLowerCase()}}if(view.n==='body3d'){const gs=V3D.groups();const pool=(cfg?cfg.q:[...gs.keys()].filter(g=>g!=='teeth'&&g!=='sesamoid')).filter(g=>gs.has(g));view.labs=gs;view.qs=shuffle(pool.slice()).slice(0,10);view.k=0;view.ok=0;view.ans=null;g3show()}})
 .catch(e=>{el.innerHTML='<div class="v3load">Не вдалося запустити 3D на цьому пристрої. Спробуй інший браузер.</div>';console.error(e)})}
function g3show(){const g=view.qs[view.k];const k=document.getElementById('g3k');if(!k)return;
 if(g===undefined){if(!view.saved){view.saved=1;addXP(view.ok*6)}document.getElementById('g3q').textContent=`Готово: ${view.ok} з ${view.qs.length}`;document.getElementById('g3lat').textContent='';document.getElementById('g3res').innerHTML=`<button class="btn" data-a="g3again">Ще раз</button>`;document.getElementById('g3nb').style.display='none';return}
 const lab=view.labs.get(g);k.textContent=`${view.k+1} / ${view.qs.length}`;document.getElementById('g3xp').textContent=view.ok*6+' XP';document.getElementById('g3q').textContent=g3name(g,lab);document.getElementById('g3lat').textContent=g3lat(g,lab);document.getElementById('g3res').textContent='';document.getElementById('g3nb').style.display='none';V3D.reset();{const T=view.id&&byId[view.id],c=T&&B3[T.id];if(view.k)V3D.frame(c?c.f:null,c?c.dir:null,.78,true)}}
function g3pick(p){if(view.ans!==null||!view.qs)return;const g=view.qs[view.k];if(g===undefined)return;const ok=p.lab.g===g;view.ans=ok;if(ok)view.ok++;snd(ok?'ok':'bad');
 V3D.paint(x=>x.lab.g===g?'ok':(!ok&&x.id===p.id?'bad':'ghost'));V3D.frame(x=>x.lab.g===g||(!ok&&x.id===p.id),null,1.25,true,.25);document.getElementById('g3res').innerHTML=ok?'<b style="color:#5BD68A">Правильно!</b>':`<b style="color:#E0605A">Ні, це ${g3name(p.lab.g,p.lab)}${G3[p.lab.g]?'':p.lab.side}.</b> Правильну кістку підсвічено зеленим.`;document.getElementById('g3nb').style.display=''}

/* --- гра «Надрукуй назву» --- */
const D3={C1:'перший шийний хребець, кільце без тіла',C2:'має зуб, навколо якого обертається атлант',C7:'найдовший остистий відросток, легко промацати',cerv:'малі хребці з отворами в поперечних відростках',thor:'мають реберні ямки для з\'єднання з ребрами',lumb:'наймасивніші хребці, без реберних ямок',sacrum:'п\'ять зрощених хребців у формі клина',
 manubrium:'верхня частина груднини з яремною вирізкою',corpusSterni:'середня, найдовша частина груднини',xiphoideus:'нижній кінець груднини, часто хрящовий',costa1:'найкоротше й найширше ребро, борозна підключичної артерії',costaVera:'ребра, що самі доходять до груднини',costaSpuria:'приєднуються до хряща вищого ребра',costaFl:'вільні передні кінці, лежать у м\'язах',
 frontale:'утворює лоб і дах очних ямок',parietale:'парна кістка склепіння, дах і бокові стінки',occipitale:'задня частина черепа з великим отвором',sphenoidale:'кістка-«метелик» у центрі основи черепа',ethmoidale:'легка кістка між очними ямками, ґратчаста пластинка',temporale:'містить орган слуху й рівноваги',
 maxilla:'парна кістка з найбільшою пазухою',mandibula:'єдина рухома кістка черепа',nasale:'дві маленькі пластинки спинки носа',palatinum:'задня частина твердого піднебіння',zygomaticum:'утворює вилицю і частину очної ямки',lacrimale:'найменша кістка лицевого черепа',concha:'окрема кістка на бічній стінці носа',vomer:'задня частина носової перегородки',hyoideum:'не з\'єднується з іншими кістками',
 clavicula:'S-подібна, єдиний кістковий зв\'язок руки з тулубом',scapula:'плоска трикутна кістка на спині',humerus:'довга кістка плеча',radius:'на боці великого пальця',ulna:'на боці мізинця, утворює лікоть',
 scaphoideum:'найчастіше ламається серед кісток зап\'ястка',lunatum:'має форму півмісяця',triquetrum:'тригранна, у проксимальному ряду',pisiforme:'сесамоподібна, лежить на тригранній',trapezium:'зчленовується з першою п\'ястковою',trapezoideum:'мала кістка дистального ряду',capitatum:'найбільша кістка зап\'ястка',hamatum:'має гачок',
 metacarpi:'п\'ять трубчастих кісток долоні',phalangesManus:'кістки пальців, у великому дві',coxa:'зростаються клубова, сіднична й лобкова',femur:'найдовша кістка тіла',patella:'найбільша сесамоподібна кістка',tibia:'несе вагу тіла, медіальна кісточка',fibula:'тонка, латеральна кісточка',
 talus:'передає вагу з гомілки на стопу',calcaneus:'найбільша кістка стопи',naviculare:'медіальна кістка між таранною і клиноподібними',cuboideum:'латеральна кістка передплесни',cuneiforme:'три кістки перед човноподібною',metatarsi:'п\'ять кісток середини стопи',phalangesPedis:'кістки пальців стопи'};
const TY_LAT={C7:'Vertebra prominens',costa1:'Costa prima',sacrum:'Os sacrum'};
const TY_UA={cerv:'Шийні хребці',thor:'Грудні хребці',C7:'Виступний хребець',C2:'Осьовий хребець',costa1:'Перше ребро',costaVera:'Справжні ребра',costaSpuria:'Несправжні ребра',costaFl:'Коливні ребра',sacrum:'Крижова кістка'};
const TY_SKIP=new Set(['Th1','Th10','Th11','Th12','teeth','sesamoid','other']);
const DIR3={occipitale:[-.3,.25,-1],parietale:[.9,.8,.1],scapula:[.25,.1,-1],sacrum:[.2,.1,1],coxa:[.5,.1,1],sphenoidale:[1,.35,.5],ethmoidale:[.7,.2,1],temporale:[1,.1,.2],palatinum:[.5,-.6,.8],vomer:[1,0,.4],lacrimale:[.8,.1,1],concha:[1,0,.6],hyoideum:[.4,-.2,1],
 C1:[.6,.5,1],C2:[.8,.2,1],cerv:[1,0,.5],thor:[1,0,.4],lumb:[1,0,.5],C7:[1,0,-.3],talus:[.6,.8,.6],calcaneus:[1,.2,.1],cuneiforme:[.3,1,.6],naviculare:[.3,1,.6],cuboideum:[1,.8,.4],clavicula:[0,.5,1],humerus:[.3,0,1],femur:[.3,0,1]};
const tyN=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’ʼ`]/g,"'");
const LIMB=new Set(B3.os8.q.concat(B3.os9.q).filter(g=>g!=='sacrum'));
const tySel=g=>x=>x.lab.g===g&&(!LIMB.has(g)||!x.lab.side||x.lab.side.includes('прав'));
const isL=c=>/[a-zа-яіїєґ']/i.test(c);
function tyWord(g,lab){return(S.tyl==='ua'?(TY_UA[g]||g3name(g,lab).replace(/\s*\(.*?\)/g,'')):(TY_LAT[g]||g3lat(g,lab))).trim().toLowerCase()}
V.type3d=()=>{const T=view.id&&byId[view.id];return `<div class="ty">
 <div class="tytop"><button class="ico" data-a="back" aria-label="${t('back')}">${icon('back',20)}</button><div class="tyt"><span class="mono">${T?'Тема '+T.n:'Остеологія'}</span><b>${T?T.title:'Усі кістки'}</b></div><div class="sp"></div>
 <div class="seg tyl"><button data-a="tyl" data-l="lat" class="${S.tyl!=='ua'?'on':''}">Lat</button><button data-a="tyl" data-l="ua" class="${S.tyl==='ua'?'on':''}">Укр</button></div></div>
 <div class="tystage" data-a="tyfocus"><div class="v3 v3full" id="v3"><div class="v3load">Завантажую 3D-модель…</div></div><div class="tydots" id="tydots"></div></div>
 <div class="tyb"><div class="mono tyr" id="tyr">&nbsp;</div><div class="tyw" id="tyw" data-a="tyfocus"></div><div class="tyd" id="tyd">&nbsp;</div>
 <input id="tyi" class="tyi" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-label="Надрукуй назву кістки">
 <div class="tyact" id="tyact"><button class="btn ghost sm" data-a="tyhint">Підказка</button><button class="btn ghost sm" data-a="tyskip">Пропустити</button></div>
 <p class="mono tysrc">3D: BodyParts3D © DBCLS · CC BY 4.0</p></div></div>`};
function tyStart(){const T=view.id&&byId[view.id];const cfg=T?B3[T.id]:null;const gs=V3D.groups();view.labs=gs;
 let pool=(cfg?cfg.q:[...gs.keys()]).filter(g=>gs.has(g)&&!TY_SKIP.has(g));pool=shuffle(pool).slice(0,8);
 if(view.first&&gs.has(view.first)){pool=[view.first].concat(pool.filter(g=>g!==view.first)).slice(0,8)}
 Object.assign(view,{set:pool,round:1,k:0,pos:0,err:0,hint:0,okN:0,totE:0,done:false,xp:0});tyShow()}
function tyShow(){const g=view.set[view.k];const lab=view.labs.get(g);view.word=tyWord(g,lab);view.pos=0;view.err=0;view.hint=0;view.lock=false;
 while(view.pos<view.word.length&&!isL(view.word[view.pos]))view.pos++;
 const sel=tySel(g);V3D.paint(x=>sel(x)?'hot':'ghost');const T=view.id&&byId[view.id],c=T&&B3[T.id];V3D.frame(sel,DIR3[g]||(c&&c.dir)||[.35,.1,1],1.05,true,.16);V3D.spin(.7);
 document.getElementById('tyr').textContent=`РАУНД ${view.round} З 3 · ${['','ДРУКУЙ ПО ПІДКАЗЦІ','ПЕРША ЛІТЕРА','З ПАМ\'ЯТІ'][view.round]} · ${view.k+1}/${view.set.length}`;
 const alt=S.tyl==='ua'?(TY_LAT[g]||g3lat(g,lab)):(TY_UA[g]||g3name(g,lab).replace(/\s*\(.*?\)/g,''));
 document.getElementById('tyd').innerHTML=`${view.round===1?`<i>${esc(alt)}</i> · `:''}${esc(D3[g]||'')}`;
 document.getElementById('tyact').innerHTML=`<button class="btn ghost sm" data-a="tyhint">Підказка</button><button class="btn ghost sm" data-a="tyskip">Пропустити</button>`;
 document.getElementById('tydots').innerHTML=view.set.map((_,i)=>`<i class="${i<view.k?'d':i===view.k?'c':''}"></i>`).join('');
 tyDraw();tyFocus()}
function tyDraw(cls){const w=view.word,p=view.pos,r=view.round;let h='';
 for(let i=0;i<w.length;i++){const c=w[i];if(i===p)h+='<span class="car"></span>';
  if(i<p)h+=`<span class="t">${esc(c)}</span>`;else if(r===1||!isL(c)||(r===2&&(i===0||!isL(w[i-1]))))h+=`<span class="r">${c===' '?'&nbsp;':esc(c)}</span>`;else if(r===2)h+='<span class="u"></span>';}
 if(p>=w.length)h+='<span class="car"></span>';
 const el=document.getElementById('tyw');el.innerHTML=h;el.className='tyw r'+r+(cls?' '+cls:'');if(cls)setTimeout(()=>el.classList.remove(cls),350)}
function tyFocus(){const i=document.getElementById('tyi');if(i&&!view.done)i.focus({preventScroll:true})}
function tyKey(ch){if(view.lock||view.done||!view.word)return;if(!isL(ch))return;const w=view.word;
 if(tyN(ch)===tyN(w[view.pos])){snd('key');view.pos++;while(view.pos<w.length&&!isL(w[view.pos]))view.pos++;tyDraw();if(view.pos>=w.length)tyOk()}else{snd('err');view.err++;view.totE++;tyDraw('shake')}}
function tyOk(){view.lock=true;snd('word');const g=view.set[view.k];const sel=tySel(g);V3D.paint(x=>sel(x)?'ok':'ghost');const gain=view.hint?0:view.err?1:3;view.xp+=gain;if(!view.hint)view.okN++;
 document.getElementById('tyw').classList.add('win');setTimeout(()=>{if(view.n!=='type3d')return;view.k++;if(view.k<view.set.length)return tyShow();tyRoundEnd()},900)}
function tyRoundEnd(){const n=view.set.length,acc=Math.round(view.okN/n*100);view.done=true;V3D.spin(.5);
 const last=view.round>=3;if(last&&!view.saved){view.saved=1;if(view.xp)addXP(view.xp)}
 document.getElementById('tyr').textContent=last?'УСІ ТРИ РАУНДИ ПРОЙДЕНО':`РАУНД ${view.round} ЗАВЕРШЕНО`;
 document.getElementById('tyw').innerHTML=`<span class="t">${acc}%</span>`;document.getElementById('tyw').className='tyw';
 document.getElementById('tyd').textContent=`${view.okN} з ${n} без підказок · помилок: ${view.totE}`+(last?` · +${view.xp} XP`:'');
 document.getElementById('tyact').innerHTML=last?`<button class="btn" data-a="tyagain">Ще раз</button><button class="btn ghost" data-a="back">Готово</button>`:`<button class="btn" data-a="tynext">Раунд ${view.round+1} →</button>`}

/* --- конспект --- */
function splitH(h){const m=h.match(/^(.*?)\s*\(([^)]*[a-z][^)]*)\)\s*(.*)$/);return m?[m[1]+(m[3]?(/^[:,.]/.test(m[3])?'':' ')+m[3]:''),m[2]]:[h,'']}
function figs(T,i){const f=T.fig&&T.fig[i];if(!f)return'';const [d,a,b]=f;if(b<=a)return'';let h='';for(let k=a+1;k<=Math.min(b,a+5);k++)h+=`<button data-a="deck" data-d="${d}" data-p="${k}"><img loading="lazy" src="img/${pg(d,k)}" alt=""></button>`;
 return `<div class="fig">${h}</div>`}
V.kons=()=>{const T=byId[view.id],p=tp(T.id);
 return backBar(t('kons'),`<span class="pill">${p.read.length}/${T.konspekt.length}</span>`)+
 `<div class="chips" id="toc">${T.konspekt.map((s,i)=>`<button data-a="goSec" data-i="${i}" class="${p.read.includes(i)?'on':''}">${splitH(s.h)[0]}</button>`).join('')}</div>`+
 T.konspekt.map((s,i)=>{const [h,l]=splitH(s.h);const f=T.fig&&T.fig[i];
  return `<section class="doc k2" id="sec${i}"><span class="tagc">Тема ${T.n} · розділ ${i+1}</span><h2 class="kh">${h}</h2>${l?`<div class="kl">${l}</div>`:''}
  <div class="kgrid"><div class="ktext" data-s="${i}">${s.html}${T.clin&&T.clin[i]?`<div class="clin"><b class="t">${t('clin')}</b>${T.clin[i]}</div>`:''}</div>
  ${f?`<figure class="kfig"><button data-a="deck" data-d="${f[0]}" data-p="${f[1]}"><img loading="lazy" src="img/${pg(f[0],f[1])}" alt=""></button><figcaption>MedMind · ${t('page')} ${f[1]}${f[2]>f[1]?'–'+f[2]:''} · натисни, щоб відкрити</figcaption>${figs(T,i)}</figure>`:''}</div>
  ${notesH(T,i)}<p><button class="btn ${p.read.includes(i)?'ghost':''}" data-a="readSec" data-i="${i}">${p.read.includes(i)?icon('check',18)+' '+t('read'):t('read')+'?'}</button></p></section>`}).join('')};
V.cheat=()=>{const T=byId[view.id];return backBar(t('cheat'))+`<section class="doc"><div class="hb"><h3>${T.title} <em>${T.lat||''}</em></h3></div><ol class="cheatl">${T.cheat.map(c=>`<li><span>${latc(c)}</span></li>`).join('')}</ol></section>`};
V.atlas=()=>{const T=byId[view.id],im=T.imgs||[];let g='',lastCap='';
 const decks={};im.forEach(x=>{const m=x.src.match(/^(\w+)-(\d+)/);const d=m[1],n=+m[2];decks[d]=decks[d]||[n,n];decks[d][0]=Math.min(decks[d][0],n);decks[d][1]=Math.max(decks[d][1],n)});
 im.forEach((x,i)=>{const m=x.src.match(/^(\w+)-(\d+)/);if(x.cap!==lastCap){if(g)g+='</div>';g+=`<h3 style="margin:18px 4px 10px">${x.cap}</h3><div class="gal">`;lastCap=x.cap}g+=`<button data-a="deck" data-d="${m[1]}" data-p="${+m[2]}"><img loading="lazy" src="img/${x.src}" alt="${esc(x.cap)}"></button>`});
 return backBar(t('atlas'))+Object.entries(decks).map(([d,[a,b]])=>`<button class="topic ${DECKS[d].c}" style="margin-bottom:10px" data-a="deck" data-d="${d}" data-p="${a}"><span class="num">${icon('atlas',24)}</span><span class="t"><b>${t('openFile')}: ${DECKS[d].name}</b><span class="small">MedMind · ${DECKS[d].n} ${t('page')} · ця тема з ${a} по ${b}</span></span>${icon('arrow',22)}</button>`).join('')+g+'</div>'};
V.deck=()=>{const d=DECKS[view.d],z=view.z||1;let h='';for(let i=1;i<=d.n;i++)h+=`<div class="pgw ${view.mk?'mk':''}" style="width:${z*100}%"><img class="deckpg" id="pg${i}" data-i="${i}" loading="lazy" style="aspect-ratio:.71" src="img/${pg(view.d,i)}" alt="${i}"><canvas data-k="${mkKey(i)}"></canvas></div>`;
 return backBar(d.name,`<span class="pill" id="pgc">${view.p||1} / ${d.n}</span>`)+`<div class="seg" style="margin-bottom:12px">${[1,1.6,2.2].map(k=>`<button class="${z===k?'on':''}" data-a="zoom" data-z="${k}">${Math.round(k*100)}%</button>`).join('')}</div><div class="deckwrap">${h}</div>
 <div class="mkbar ${view.mk?'on':''}"><button class="mkt" data-a="mkT">${icon('pen',18)} ${view.mk?'Маркер увімкнено':'Маркер'}</button>${view.mk?Object.keys(MKC).map(c=>`<button class="hd hl-${c} ${(view.mkc||'y')===c?'on':''}" data-a="mkc" data-c="${c}" aria-label="колір"></button>`).join('')+`<button class="mkb" data-a="mkw">${(view.mkw||.022)>.03?'Товстий':'Тонкий'}</button><button class="mkb" data-a="mkUndo">Скасувати</button>`:''}</div>`};
function deckAfter(){const el=document.getElementById('pg'+(view.p||1));if(el&&view.p>1)setTimeout(()=>el.scrollIntoView(),60);const c=document.getElementById('pgc');const n=DECKS[view.d].n;
 const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){view.p=+e.target.dataset.i;if(c)c.textContent=view.p+' / '+n}})},{rootMargin:'-45% 0px -45% 0px'});document.querySelectorAll('.deckpg').forEach(x=>io.observe(x));view._io=io}

/* --- флеш-картки --- */
V.cards=()=>{const T=byId[view.id],p=tp(T.id);view.dir=view.dir||'q';const q=view.dir==='q';const ttl=q?t('cards'):t('latC');
 if(!view.deck){const items=q?(T.quiz||[]).map((x,i)=>'q'+i):T.terms.map((x,i)=>String(i));view.deck=items.sort((a,b)=>(p.cards[a]||0)-(p.cards[b]||0)||Math.random()-.5).slice(0,20);view.k=0;view.ok=0}
 const seg='';
 if(view.k>=view.deck.length)return backBar(ttl)+seg+`<div class="card hero o" style="margin-top:12px"><h2>${t('done')}</h2><div class="disp" style="font-size:44px">${view.ok}/${view.deck.length}</div><button class="btn" data-a="cardsAgain">${t('again')}</button></div>`;
 const key=view.deck[view.k],box=p.cards[key]||0;let f,b,b2='';
 if(q){const x=T.quiz[+key.slice(1)];f=esc(x[0]);b=esc(x[1][x[2]]);b2=x[3]?esc(x[3]):''}else{const x=T.terms[+key];f=esc(view.dir==='lat'?x[0]:x[1]);b=esc(view.dir==='lat'?x[1]:x[0])}
 return backBar(ttl,`<span class="pill">${view.k+1}/${view.deck.length}</span>`)+seg+
 `<div class="flip" data-a="flip"><div class="in"><div class="f ${T.color}"><div class="small" style="opacity:.6">${'●'.repeat(Math.min(4,box))}${'○'.repeat(4-Math.min(4,box))}</div><div class="big" style="margin:14px 0;${q?'font-size:20px':''}">${f}</div><div class="small" style="opacity:.6">${t('flip')}</div></div><div class="f bk card"><div class="big" style="${q?'font-size:21px':''}">${b}</div>${b2?`<div class="mute" style="margin-top:12px">${b2}</div>`:''}</div></div></div>
 <div class="grid"><button class="btn ghost full" data-a="card" data-k="0">${t('dont')}</button><button class="btn full" data-a="card" data-k="1">${icon('check',18)} ${t('know')}</button></div>`};

/* --- тест / іспит / помилки --- */
const hearts=(l,m)=>`<span class="pill" style="color:var(--acc)">${icon('heart',16,'currentColor').repeat(l)}${icon('heart',16).repeat(m-l)}</span>`;
function startQuiz(kind,qs,opt={}){if(kind==='exam')qs=withTyped(qs,.3);go('quiz',{kind,qs:qs.map(shuffleQ),k:0,ok:0,lives:opt.lives||0,ans:null,title:opt.title,tid:opt.tid,wrong:[],log:[],rv:'all'})}
V.quiz=()=>{const v=view;const q=v.qs[v.k];
 if(v.livesLeft===undefined)v.livesLeft=v.lives;
 if(!q||(v.lives&&v.livesLeft===0)){return quizEnd()}
 const hud=`<div class="hud"><span class="pill">${v.k+1}/${v.qs.length}</span>${v.lives?hearts(v.livesLeft,v.lives):''}<span class="pill">${icon('check',14)} ${v.ok}</span></div><div class="bar" style="margin-bottom:14px"><i style="width:${v.k/v.qs.length*100}%"></i></div>`;
 const T=byId[q.id.split('|')[0]];
 return backBar(v.title,v.kind==='exam'?`<button class="btn sm ghost" data-a="qfinish">Завершити</button>`:'')+hud+`<div class="qcard ${q.kase?'p':(T?T.color:'y')}">${q.kase?`<div class="tag">${q.krok?'Формат «Крок 1»':t('cases')}</div>`:''}<div class="q">${esc(q.q)}</div></div>`+
 (q.typed?tyQ(q,v):q.o.map((o,i)=>`<button class="opt ${v.ans!==null?(i===q.c?'ok':(i===v.ans?'bad':'')):''}" data-a="ans" data-i="${i}" ${v.ans!==null?'disabled':''}>${esc(o)}</button>`).join(''))+
 (v.ans!==null?`${q.e?`<div class="expl">${esc(q.e)}</div>`:''}<button class="btn full" data-a="qnext">${t('next')} →</button>`:'')};
function tyQ(q,v){const done=v.ans!==null;const g=v.ans;
 return `<div class="tin"><input id="tans" class="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Введи відповідь…" value="${done?esc(v.typedVal||''):''}" ${done?'disabled':''}>${done?'':`<button class="btn" data-a="tcheck">Перевірити</button>`}</div>
 ${done?`<div class="opt ${g?'ok':'bad'}" style="pointer-events:none">${g===2?'Правильно!':g===1?'Зараховано, але є помилка в написанні.':g===3?'Зараховано тобою як правильну.':'Неправильно.'} Відповідь: <b>${esc(q.a)}</b></div>${g===0?`<button class="btn ghost full tover" data-a="tover">${icon('check',16)} Я відповіла правильно</button><p class="small mute" style="margin:6px 2px 12px">Натисни, якщо машина не зрозуміла відповідь або це лише описка. Питання зарахується.</p>`:''}`:''}`}
function quizEnd(){const v=view,pct=Math.round(v.ok/v.qs.length*100);
 if(!v.ended){v.ended=1;let xp=v.ok*5+(v.kind==='exam'?20:10)+(pct===100?30:0);
  if(v.tid&&(v.kind==='test'||v.kind==='exam')){const p=tp(v.tid);p.tests++;if(pct>p.best)p.best=pct}
  addXP(xp)}
 return backBar(v.title)+`<div class="card hero ${pct>=80?'o':pct>=50?'y':'p'}"><div class="ring">${ring(pct/100,90)}<div style="position:absolute;inset:0;display:grid;place-items:center;font-weight:800">${pct}%</div></div>
  <div class="small" style="font-weight:800">${v.lives&&v.livesLeft===0?t('gameOver'):t('done')}</div><div class="disp" style="font-size:44px">${v.ok}/${v.qs.length}</div>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-a="qagain">${t('again')}</button><button class="btn ghost" data-a="back">${t('finish')}</button></div></div>
  ${qReview(v)}`}
function qReview(v){const L=(v.log||[]).map((x,i)=>x&&Object.assign({i},x)).filter(Boolean);if(!L.length)return'';const bad=L.filter(x=>!x.ok).length,rv=v.rv||'all';
 const list=L.filter(x=>rv==='all'||(rv==='bad'?!x.ok:x.ok));
 return `<div class="sec-h"><h2>Розбір відповідей</h2></div><div class="rvsum"><span class="pill ok">${icon('check',14)} ${L.length-bad} правильно</span><span class="pill bad">✕ ${bad} помилок</span></div>
 <div class="seg" style="margin:10px 0 12px"><button class="${rv==='all'?'on':''}" data-a="rv" data-v="all">Усі</button><button class="${rv==='bad'?'on':''}" data-a="rv" data-v="bad">Помилки</button><button class="${rv==='ok'?'on':''}" data-a="rv" data-v="ok">Правильні</button></div>
 <div class="stack">${list.map(x=>{const q=x.q,right=q.typed?q.a:q.o[q.c];return `<div class="rv ${x.ok?'ok':'bad'}"><div class="mono">Питання ${x.i+1}${q.typed?' · письмова відповідь':''}${x.ov?' · зараховано тобою':x.g===1?' · з опискою':''}</div><b>${esc(q.q)}</b>
  <div class="rva"><span class="mute">Твоя відповідь:</span> <span class="${x.ok?'gk':'bk'}">${esc(x.a||'—')}</span></div>${x.ok&&!x.ov&&x.g!==1&&!q.typed?'':`<div class="rva"><span class="mute">Правильна:</span> <span class="gk">${esc(right)}</span></div>`}${q.e&&!x.ok?`<div class="small mute" style="margin-top:6px">${esc(q.e)}</div>`:''}</div>`}).join('')||'<p class="mute">Тут порожньо.</p>'}</div>`}

/* --- вчити з нуля --- */
V.learn=()=>{const T=byId[view.id],p=tp(T.id);view.lq=view.lq||{};
 const chk=i=>{if(!(i%2===1||i===T.konspekt.length-1))return'';if(!view.lq[i])view.lq[i]={qs:mixQs(T,2).map(shuffleQ),ans:[null,null]};const L=view.lq[i];
  return `<section class="card lchk"><span class="tagc">Перевір себе</span>${L.qs.map((q,j)=>{const a=L.ans[j];return `<div class="q" style="margin:12px 0 8px;font-weight:700">${esc(q.q)}</div>`+q.o.map((o,k)=>`<button class="opt ${a!==null?(k===q.c?'ok':(k===a?'bad':'')):''}" data-a="lqa" data-s="${i}" data-j="${j}" data-i="${k}" ${a!==null?'disabled':''}>${esc(o)}</button>`).join('')+(a!==null&&q.e?`<div class="expl">${esc(q.e)}</div>`:'')}).join('')}</section>`};
 const all=p.read.length>=T.konspekt.length;
 const nc=ntCountT(T.id);return backBar(t('learn'),`<button class="ico nbtn" data-a="nPanel" aria-label="Нотатки" title="Нотатки">${icon('pen',18)}${nc?`<b>${nc}</b>`:''}</button><span class="pill">${p.read.length}/${T.konspekt.length}</span>`)+
 `<div class="chips" id="toc">${T.konspekt.map((s,i)=>`<button data-a="goSec" data-i="${i}" class="${p.read.includes(i)?'on':''}">${i+1}. ${splitH(s.h)[0]}</button>`).join('')}</div>`+
 T.konspekt.map((s,i)=>{const [h,l]=splitH(s.h);const f=null,mm=mini(T,i),gf=(T.gfig&&T.gfig[i]||[]).map(g=>/\.mp4$/.test(g[0])?`<div class="gfig"><video src="${g[0]}" autoplay loop muted playsinline preload="metadata"></video><span>${g[1]}${g[2]?` <i class="src">· ${g[2]}</i>`:''}</span></div>`:`<button class="gfig" data-a="zimg" data-src="${g[0]}" data-cap="${esc(g[1])}"><img loading="lazy" src="${g[0]}" alt=""><span>${g[1]}${g[2]?` <i class="src">· ${g[2]}</i>`:''}</span></button>`).join('');
  return `<section class="doc k2" id="sec${i}"><span class="tagc">Тема ${T.n} · розділ ${i+1} з ${T.konspekt.length}</span><h2 class="kh">${h}</h2>${l?`<div class="kl">${l}</div>`:''}
  <div class="kgrid"><div class="ktext" data-s="${i}">${s.html}${T.clin&&T.clin[i]?`<div class="clin"><b class="t">${t('clin')}</b>${T.clin[i]}</div>`:''}</div>
  ${f||mm||gf?`<figure class="kfig">${mm}${gf}</figure>`:''}</div>
  ${notesH(T,i)}<p><button class="btn ${p.read.includes(i)?'ghost':''}" data-a="readSec" data-i="${i}">${p.read.includes(i)?icon('check',18)+' '+t('read'):t('read')+'?'}</button></p></section>`+chk(i)}).join('')+
 `<div class="card hero ${all?'o':'l'}"><h2>${all?t('done'):'Далі'}</h2><p>${all?t('learnDone'):'Познач усі розділи прочитаними, потім пройди тест, щоб закрити станцію.'}</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-a="mode" data-m="test">${t('test')}</button><button class="btn ghost" data-a="mode" data-m="cards">${t('cards')}</button></div></div>`};
V.kons=V.learn;

/* --- латина --- */
V.latin=()=>{const T=byId[view.id];
 if(!view.sub)return backBar(t('latin'))+`<div class="grid">${bb('y','data-a="latPairs"','latin',t('pairs'),'3 раунди по 6 пар')}${bb('b','data-a="latCards"','cards',t('latC'),'Латина → українська')}</div><p class="mute small" style="margin-top:12px">${t('best')}: ${S.best['latin:'+T.id]?S.best['latin:'+T.id]+' с':'—'}</p>`;
 if(!view.round){view.round=1;view.t0=Date.now();view.pen=0;newRound(T)}
 const el=((Date.now()-view.t0)/1000+view.pen).toFixed(0);
 if(view.round>3){const tm=+view.final,bk='latin:'+T.id,best=S.best[bk];if(!view.saved){view.saved=1;if(!best||tm<best)S.best[bk]=tm;addXP(25)}
  return backBar(t('latin'))+`<div class="card hero y"><h2>${t('pairsDone')}</h2><div class="disp" style="font-size:44px">${tm} с</div><div>${t('best')}: ${S.best[bk]} с</div><button class="btn" data-a="latAgain">${t('again')}</button></div>`}
 return backBar(t('pairs'),`<span class="pill">${view.round}/3</span><span class="pill timer" id="tm">${el}s</span>`)+`<p class="mute small">Знайди пари: латинський термін і його переклад. Помилка додає 3 секунди.</p><div class="pairs">`+
  view.tiles.map((x,i)=>`<button data-a="tile" data-i="${i}" class="${x.done?'done':''} ${view.sel===i?'sel':''} ${x.wr?'wr':''}" ${x.l?'style="font-style:italic;color:var(--lat)"':''}>${esc(x.txt)}</button>`).join('')+'</div>'};
function newRound(T){const ps=pick(T.terms.map((x,i)=>i),6);view.tiles=shuffle(ps.map(i=>({k:i,txt:T.terms[i][0],l:1})).concat(ps.map(i=>({k:i,txt:T.terms[i][1]}))));view.sel=null}

/* --- покажи на тілі --- */
function bodyQs(T){const items=[];const cfg=T?T.body:{skeleton:'all',skull:'all',spine:'all'};
 Object.entries(cfg||{}).forEach(([mid,list])=>{const M=MAPS[mid];const ids=list==='all'?Object.keys(M.regions):list;
  ids.forEach(r=>{const x=M.regions[r];if(!x)return;items.push({m:mid,r,p:x[0],s:x[1]});items.push({m:mid,r,p:x[1],s:''})});
  (M.extra||[]).filter(e=>ids.includes(e[0])).forEach(e=>items.push({m:mid,r:e[0],p:e[1],s:'',hint:1}))});
 return pick(items,10)}
V.body=()=>{const T=view.id&&byId[view.id];if(!view.qs){view.qs=bodyQs(T);view.k=0;view.ok=0;view.ans=null;view.combo=0}
 const q=view.qs[view.k];
 if(!q){if(!view.saved){view.saved=1;addXP(view.ok*6)}return backBar(t('body'))+`<div class="game"><div class="meta"><span>${t('done')}</span></div><div class="pr">${view.ok} / ${view.qs.length}</div><p class="xp">+${view.ok*6} XP</p><button class="btn" style="background:#5BD68A;color:#0b1410" data-a="bodyAgain">${t('again')}</button></div>`}
 const M=MAPS[q.m];
 return backBar(t('body'))+`<div class="game"><div class="meta"><span>${view.k+1} / ${view.qs.length}</span><span>${M.name}</span><span class="xp">${view.ok*6} XP</span>${view.combo>1?`<span>${icon('flame',13)} ×${view.combo}</span>`:''}</div>
 <div class="small" style="margin-top:12px;opacity:.7">${q.hint?'Де це?':t('where')}</div><div class="pr">${esc(q.p)}</div>${q.s?`<div class="small" style="opacity:.75">${esc(q.s)}</div>`:''}
 ${q.m==='skeleton'?`<div class="small" style="opacity:.55;margin-top:6px">${t('right')}</div>`:''}
 <svg viewBox="${M.view}" id="bmap">${M.svg}</svg>
 ${view.ans?`<div style="margin-top:10px;font-weight:800;color:${view.ans==='ok'?'#5BD68A':'#E0605A'}">${view.ans==='ok'?t('correct')+' · +6 XP':t('wrong')+': '+esc(M.regions[q.r][1])}</div><button class="btn full" style="margin-top:10px;background:#E8F2EC;color:#101915" data-a="bodyNext">${t('next')} →</button>`:''}</div>`};
function bodyAfter(){const q=view.qs&&view.qs[view.k];if(!q||!view.ans)return;const sv=document.getElementById('bmap');if(!sv)return;
 sv.querySelectorAll(`[data-r="${q.r}"],[data-g="${q.r}"]`).forEach(e=>e.classList.add('ok'));
 if(view.ans==='bad'&&view.clicked)sv.querySelectorAll(`[data-r="${view.clicked}"]`).forEach(e=>e.classList.add('bad'))}


/* --- підготовка до іспиту --- */
const pd=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const fmtD=d=>d.toLocaleDateString(S.lang==='uk'?'uk-UA':S.lang,{weekday:'short',day:'numeric',month:'short'});
function buildPlan(P){const start=pd(P.start),end=pd(P.date);const out=[];for(let d=new Date(start);d<end;d.setDate(d.getDate()+1))out.push({d:new Date(d),k:dkey(d),tasks:[]});
 if(!out.length)return out;
 const ts=P.topics.map(id=>byId[id]).filter(Boolean);
 const last=out[out.length-1];const study=out.length>1?out.slice(0,-1):out;
 const slots=Math.max(1,Math.floor(study.length*0.75));const per=Math.max(1,Math.ceil(ts.length/slots));
 let di=0;for(let i=0;i<ts.length;i+=per){const day=study[Math.min(di,study.length-1)];ts.slice(i,i+per).forEach(T=>day.tasks.push(['learn',T.id,'Вчити: '+T.title],['cards',T.id,'Флеш-картки: тема '+T.n],['test',T.id,'Тест: тема '+T.n]));di++}
 const learned=[];let ti=0;
 study.forEach(day=>{day.tasks.forEach(x=>{if((x[0]==='kons'||x[0]==='learn')&&!learned.includes(x[1]))learned.push(x[1])});
  if(!day.tasks.length&&learned.length){const a=learned[ti%learned.length],b=learned[(ti+1)%learned.length];ti+=2;day.tasks.push(['cheat',a,'Шпаргалка: тема '+byId[a].n],['latin',a,'Латина: тема '+byId[a].n],['body',b,'Покажи на тілі: тема '+byId[b].n],['mist','','Повтори помилки'])}});
 if(out.length>1){ts.forEach(T=>last.tasks.push(['cheat',T.id,'Шпаргалка: тема '+T.n]));last.tasks.push(['examAll','','Пробний іспит: 20 питань з усіх тем'])}
 return out}
V.prep=()=>{const P=S.plan;
 if(!P||view.edit){const def=P||{name:'Іспит з остеології',date:'',topics:secTopics('osteo').map(x=>x.id)};
  return backBar('Підготовка до іспиту')+`<div class="card"><p class="mute small" style="margin-top:0">Вкажи дату іспиту і теми. Я розподілю теми по днях, залишу дні на повторення, а напередодні буде пробний іспит.</p>
  <label class="small mute">Назва</label><input class="search" id="pname" value="${esc(def.name)}" style="margin:6px 0 12px">
  <label class="small mute">Дата іспиту</label><input class="search" type="date" id="pdate" value="${def.date}" min="${dkey(new Date(Date.now()+864e5))}" style="margin:6px 0 12px">
  <div class="small mute" style="margin-bottom:6px">Теми</div>${TOPICS.map(x=>`<label class="chk"><input type="checkbox" value="${x.id}" ${def.topics.includes(x.id)?'checked':''}> ${x.n}. ${x.title}</label>`).join('')}
  <p><button class="btn full" data-a="planSave">Скласти план</button></p>${P?`<button class="btn ghost full" data-a="planDel">Видалити план</button>`:''}</div>`}
 const plan=buildPlan(P),today=dkey();const left=Math.round((pd(P.date)-pd(today))/864e5);
 let all=0,dn=0;plan.forEach(d=>d.tasks.forEach((x,i)=>{all++;if(P.done[d.k+'|'+i])dn++}));
 return backBar('Підготовка до іспиту',`<button class="ico" data-a="planEdit" aria-label="edit">${icon('gear',18)}</button>`)+
 `<div class="card hero p"><div class="ring">${ring(all?dn/all:0,86)}<div style="position:absolute;inset:0;display:grid;place-items:center;font-weight:800">${all?Math.round(dn/all*100):0}%</div></div>
  <div class="small" style="opacity:.75">${esc(P.name)}</div><div class="disp" style="font-size:40px">${left>0?left+' дн.':left===0?'Сьогодні!':'Минув'}</div><div class="small">${fmtD(pd(P.date))} · ${dn}/${all} завдань</div></div>`+
 plan.map(d=>{const isT=d.k===today,past=d.k<today;return `<div class="card" style="margin-top:12px;${past?'opacity:.55;':''}${isT?'outline:2px solid var(--acc);':''}"><div style="display:flex;justify-content:space-between;gap:8px"><b>${isT?'Сьогодні · ':''}${fmtD(d.d)}</b><span class="small mute">${d.tasks.filter((x,i)=>P.done[d.k+'|'+i]).length}/${d.tasks.length}</span></div>
  ${d.tasks.map((x,i)=>{const done=P.done[d.k+'|'+i];return `<div class="ptask"><button class="pchk ${done?'on':''}" data-a="ptog" data-k="${d.k}|${i}" aria-label="done">${done?icon('check',16):''}</button><button class="plab" data-a="pgo" data-m="${x[0]}" data-id="${x[1]}" style="${done?'text-decoration:line-through;opacity:.6':''}">${esc(x[2])}</button></div>`}).join('')||'<div class="small mute">Вільний день</div>'}</div>`}).join('')};
V.facts=()=>{const T=byId[view.id],cs=['y','p','b','o','l','g'];return backBar(t('facts'))+`<div class="stack">${T.facts.map((f,i)=>`<div class="card ${cs[i%6]}"><div style="opacity:.8">${icon('facts',24)}</div><p style="margin:8px 0 0;font-weight:700">${f}</p></div>`).join('')}</div>`};
V.examPick=()=>`<div class="top"><h1>${t('exam')}</h1></div><div style="margin-bottom:14px">${bb('y wide','data-a="prep"','learn','Підготовка до іспиту',S.plan?esc(S.plan.name)+' · '+fmtD(pd(S.plan.date)):'Вистав дату — отримаєш план по днях')}</div><p class="mute">${t('chooseExam')} · ${t('examS')}</p>`+SECTIONS.filter(s=>s.active).map(s=>`<div style="margin-bottom:12px">${bb(s.color+' wide',`data-a="examSec" data-id="${s.id}"`,'exam',t('wholeSec')+': '+tr(s.name),t('examS'))}</div>`+secTopics(s.id).map(x=>`<button class="topic ${x.color}" style="margin-bottom:10px" data-a="examTopic" data-id="${x.id}"><span class="num">${x.n}</span><span class="t"><b>${x.title}</b><span class="small">${t('best')}: ${tp(x.id).best}%</span></span></button>`).join('')).join('');
V.mistakes=()=>{const ids=Object.keys(S.mist).filter(id=>qById(id)&&(!view.id||id.startsWith(view.id+'|')));
 const head=view.id?backBar(t('mist')):`<div class="top"><h1>${t('mist')}</h1></div>`;
 if(!ids.length)return head+`<div class="card hero o"><h2>${icon('check',30)}</h2><p style="font-weight:800">${t('noMist')}</p></div>`;
 const per={};ids.forEach(id=>{const k=id.split('|')[0];per[k]=(per[k]||0)+1});
 return head+`<p class="mute">${t('mistIntro')}</p><button class="btn full" data-a="mistGo">${t('start')} · ${ids.length}</button><div class="stack" style="margin-top:14px">${Object.entries(per).map(([k,n])=>`<div class="topic ${byId[k].color}"><span class="num">${byId[k].n}</span><span class="t"><b>${byId[k].title}</b></span><span class="pill">${n}</span></div>`).join('')}</div>`};
V.profile=()=>{const lv=level(),st=streak();let tot=0;Object.values(S.days).forEach(d=>tot+=d.sec);
 const days=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const r=S.days[dkey(d)];days.push({l:t('weekD')[d.getDay()],m:Math.round((r?r.sec:0)/60)})}
 const mx=Math.max(S.goal,...days.map(d=>d.m));
 const bd=[[st>=3,'flame','3 дні поспіль'],[st>=7,'trophy','Тиждень без пропусків'],[S.xp>=500,'star','500 XP'],[TOPICS.some(x=>tp(x.id).best===100),'check','Ідеальний тест'],[Object.values(S.best).length>=5,'body','5 рекордів в іграх'],[TOPICS.filter(x=>x.section==='osteo').every(x=>progress(x)>=80),'bone','Остеологію опановано']];
 return `<div class="top"><h1>${t('prof')}</h1><div class="sp"></div><button class="ico" data-a="settings">${icon('gear',20)}</button></div>
 <div class="card hero p"><div class="small" style="font-weight:800;opacity:.75">${t('level')} ${lv.i+1}</div><h2>${lv.name}</h2><div class="bar"><i style="width:${lv.cur/lv.need*100}%"></i></div><div class="small">${lv.cur}/${lv.need} XP</div>
 <div style="display:flex;gap:22px;flex-wrap:wrap"><button class="stat stb" data-a="cal"><b>${icon('flame',18)} ${st}</b><span class="small">${t('streak')} · календар →</span></button><div class="stat"><b>${S.xp}</b><span class="small">XP</span></div><div class="stat"><b>${Math.floor(tot/3600)}г ${Math.floor(tot%3600/60)}хв</b><span class="small">${t('total')}</span></div></div></div>
 <div class="card" style="margin-top:12px"><h3>${t('week')}</h3><div class="chart">${days.map(d=>`<div><span>${d.m||''}</span><i style="height:${d.m/mx*100}%;${d.m>=S.goal?'background:var(--acc)':''}"></i><span class="mute">${d.l}</span></div>`).join('')}</div><div class="small mute" style="margin-top:8px">${t('goal')}: ${S.goal} ${t('min')}</div></div>
 <div class="sec-h"><h2>${t('progress')}</h2></div><div class="card"><div class="stack">${TOPICS.map(x=>`<div><div style="display:flex;justify-content:space-between;gap:8px"><span class="small" style="font-weight:700">${x.n}. ${x.title}</span><span class="small">${progress(x)}%</span></div><div class="bar"><i style="width:${progress(x)}%"></i></div></div>`).join('')}</div></div>
 <div class="sec-h"><h2>${t('badges')}</h2></div><div class="grid">${bd.map(b=>`<div class="card ${b[0]?'y':''}" style="${b[0]?'':'opacity:.45'}">${icon(b[1],28)}<b class="small" style="display:block;margin-top:8px">${b[2]}</b></div>`).join('')}</div>`};
const glowRow=()=>`<div class="glows">${GLOWS.map(([c,n])=>`<button class="gl ${ (S.glow||'#F0619E')===c?'on':''}" style="--g:${c}" data-a="glow" data-v="${c}" aria-label="${n}" title="${n}"></button>`).join('')}</div>`;
V.settings=()=>`${backBar(t('settings'))}<div class="stack">
 <div class="card"><h3 style="margin-bottom:6px">Звук</h3><p class="small mute" style="margin:0 0 12px">Тихі клацання клавіш, сигнали правильної й неправильної відповіді, мелодія після завершення.</p><div class="seg"><button class="${S.snd===false?'':'on'}" data-a="sndSet" data-v="1">Увімкнено</button><button class="${S.snd===false?'on':''}" data-a="sndSet" data-v="0">Вимкнено</button></div></div>
 <div class="card"><h3 style="margin-bottom:6px">Колір світіння</h3><p class="small mute" style="margin:0 0 12px">Акцент для кісток у 3D, слів і кнопок. Фон лишається як у темі.</p>${glowRow()}</div>
 <div class="card"><h3 style="margin-bottom:10px">${t('lang')}</h3><div class="seg">${[['uk','UA'],['en','EN'],['de','DE']].map(([k,l])=>`<button class="${S.lang===k?'on':''}" data-a="lang" data-v="${k}">${l}</button>`).join('')}</div><p class="small mute">${t('contentNote')}</p></div>
 <div class="card"><h3 style="margin-bottom:10px">${t('theme')}</h3><div class="seg">${['dark','light','auto'].map(k=>`<button class="${S.theme===k?'on':''}" data-a="theme" data-v="${k}">${t(k)}</button>`).join('')}</div></div>
 <div class="card"><h3 style="margin-bottom:10px">${t('goal')}</h3><div class="seg">${[10,20,30,60].map(k=>`<button class="${S.goal===k?'on':''}" data-a="goal" data-v="${k}">${k}</button>`).join('')}</div></div>
 <div class="card"><h3>${t('sync')}</h3><p class="small mute">${db?t('syncOn'):t('syncOff')}</p></div>
 <div class="card">${view.confirm?`<p style="font-weight:800">${t('resetQ')}</p><div style="display:flex;gap:10px"><button class="btn" data-a="resetYes">${t('yes')}</button><button class="btn ghost" data-a="resetNo">${t('no')}</button></div>`:`<button class="btn ghost" data-a="reset">${t('reset')}</button>`}</div></div>`;

function render(){if(view._io){view._io.disconnect();view._io=null}if(!G3V.has(view.n))v3dKill();else if(V3D&&!document.getElementById('v3'))v3dKill();const f=V[view.n]||V.home;$app.innerHTML=f();nav();
 if(view.n==='deck')deckAfter();if(view.n==='body')bodyAfter();if(G3V.has(view.n)){v3dKill();g3after()}document.body.classList.toggle('imm',['type3d','sk3d','body3d'].includes(view.n));miniAfter();npClose();document.querySelector('.nsheet')?.remove();hlAfter();if(view.n==='deck')mkAfter();vidAfter();vidParts();hlHide();setTimeout(fabUpd,0);
 if(view.n==='latin'&&view.sub&&view.round<=3){clearTimers();timers.push(setInterval(()=>{const el=document.getElementById('tm');if(el)el.textContent=((Date.now()-view.t0)/1000+view.pen).toFixed(0)+'s'},500))}}



/* --- нотатки --- */
function ntCount(){let n=0;for(const t in (S.notes||{}))for(const s in S.notes[t])n+=S.notes[t][s].length;return n}
function ntCountT(tid){let n=0;Object.values((S.notes||{})[tid]||{}).forEach(L=>n+=L.length);return n}
/* нотатки, прив'язані до слова */
function ntAfter(){const st=ntStore(view.id);document.querySelectorAll('.ktext[data-s]').forEach(el=>{const sec=el.dataset.s;(st[sec]||[]).forEach((n,k)=>{if(n.s==null)return;try{if(el.textContent.substr(n.s,n.l)!==n.q)return;
 const ns=txtNodes(el);let pos=0;const parts=[];for(const x of ns){const L=x.nodeValue.length;const a=Math.max(n.s,pos),b=Math.min(n.s+n.l,pos+L);if(b>a)parts.push([x,a-pos,b-pos]);pos+=L;if(pos>=n.s+n.l)break}
 let last=null,first=null;for(const [x,a,b] of parts){if(!x.nodeValue.slice(a,b).trim())continue;const r=document.createRange();r.setStart(x,a);r.setEnd(x,b);const m=document.createElement('mark');m.className='nh';m.dataset.sec=sec;m.dataset.n=k;r.surroundContents(m);if(!first){first=m;m.id='nm-'+sec+'-'+k}last=m}
 if(last){const ic=document.createElement('button');ic.className='nic';ic.dataset.sec=sec;ic.dataset.n=k;ic.setAttribute('aria-label','Нотатка');ic.innerHTML=icon('pen',12);last.after(ic)}}catch(e){}})})}
let npEl=null;
function npClose(){if(npEl){npEl.remove();npEl=null}}
function npPlace(el,rect){document.body.appendChild(el);const w=Math.min(360,innerWidth-24);el.style.width=w+'px';const x=Math.max(12,Math.min(innerWidth-w-12,rect.left+rect.width/2-w/2));el.style.left=x+'px';el.style.top=(rect.bottom+scrollY+10)+'px';npEl=el;
 const b=el.getBoundingClientRect();if(b.bottom>innerHeight-10)scrollBy({top:b.bottom-innerHeight+20,behavior:'smooth'})}
function npView(sec,k,rect){npClose();hlHide();const n=(ntStore(view.id)[sec]||[])[k];if(!n)return;const el=document.createElement('div');el.className='npop';
 el.innerHTML=`<div class="mono">Нотатка · ${new Date(n.u).toLocaleDateString('uk-UA',{day:'numeric',month:'short'})}</div><blockquote>${esc(n.q)}</blockquote><div class="nt">${esc(n.t).replace(/\n/g,'<br>')}</div><div class="nmeta"><button data-p="edit">Редагувати</button><button data-p="del">Видалити</button><button data-p="x">Закрити</button></div>`;
 el.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const p=b.dataset.p;if(p==='x')npClose();if(p==='edit'){npEdit({sec,k,s:n.s,l:n.l,q:n.q,t:n.t},rect)}if(p==='del'){const st=ntStore(view.id);st[sec].splice(k,1);save();npClose();const y=scrollY;render();scrollTo(0,y);toast('Нотатку видалено')}});npPlace(el,rect)}
function npEdit(o,rect){npClose();const el=document.createElement('div');el.className='npop ned';
 el.innerHTML=`<div class="mono">${o.k==='new'?'Нова нотатка':'Редагування'}</div><blockquote>${esc(o.q.trim().slice(0,200))}</blockquote><textarea rows="3" placeholder="Твоя нотатка до цього місця…">${esc(o.t||'')}</textarea><div class="nmeta"><button class="btn sm" data-p="save">Зберегти</button><button class="btn sm ghost" data-p="x">Скасувати</button></div>`;
 el.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;if(b.dataset.p==='x'){npClose();return}
  const v=el.querySelector('textarea').value.trim();if(!v){toast('Нотатка порожня');return}const st=ntStore(view.id);const L=st[o.sec]=st[o.sec]||[];
  if(o.k==='new')L.push({s:o.s,l:o.l,q:o.q,t:v,u:Date.now()});else{L[o.k].t=v;L[o.k].u=Date.now()}save();npClose();const y=scrollY;render();scrollTo(0,y);toast('Нотатку збережено')});
 npPlace(el,rect);setTimeout(()=>el.querySelector('textarea').focus({preventScroll:true}),30)}
function nJump(sec,k){const el=document.getElementById('nm-'+sec+'-'+k)||document.getElementById('nt'+sec)||document.getElementById('sec'+sec);if(!el)return;const go=()=>el.scrollIntoView({block:'center',behavior:'smooth'});go();setTimeout(go,450);el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),2600)}
function nPanel(){npClose();hlHide();const T=byId[view.id],st=ntStore(T.id),L=[];Object.entries(st).forEach(([sec,a])=>a.forEach((n,k)=>L.push({sec,k,n})));L.sort((a,b)=>a.sec-b.sec||(a.n.s??1e9)-(b.n.s??1e9));
 const el=document.createElement('div');el.className='nsheet';
 el.innerHTML=`<div class="nsh"><div class="nsh-h"><h3>Нотатки · Тема ${T.n}</h3><button class="ico" data-p="x" aria-label="Закрити">✕</button></div>${L.length?L.map(({sec,k,n})=>`<button class="note nlink" data-p="go" data-s="${sec}" data-k="${k}"><span class="mono">Розділ ${+sec+1} · ${esc(splitH((T.konspekt[sec]||{}).h||'')[0])}</span>${n.q?`<blockquote>${esc(n.q.trim().slice(0,160))}</blockquote>`:''}<div class="nt">${esc(n.t).replace(/\n/g,'<br>')}</div></button>`).join(''):`<p class="mute">Тут ще порожньо. Виділи слово в тексті й обери «Нотатка».</p>`}<button class="btn ghost full" data-p="all">Усі мої нотатки</button></div>`;
 el.addEventListener('click',e=>{if(e.target===el){el.remove();return}const b=e.target.closest('[data-p]');if(!b)return;el.remove();if(b.dataset.p==='go')nJump(b.dataset.s,b.dataset.k);if(b.dataset.p==='all')go('notes',{})});document.body.appendChild(el)}
addEventListener('pointerdown',e=>{if(npEl&&!npEl.contains(e.target)&&!e.target.closest('mark.nh,.nic,.hlbar'))npClose()},true);
function ntStore(tid){S.notes=S.notes||{};return S.notes[tid]||(S.notes[tid]={})}
function notesH(T,i){const L=ntStore(T.id)[i]||[];const ed=view.ned&&view.ned.s==i?view.ned:null;
 const card=(n,k)=>ed&&ed.k===k?ntForm(i,k,n.q,n.t):`<div class="note">${n.q?`<blockquote>${esc(n.q)}</blockquote>`:''}<div class="nt">${esc(n.t).replace(/\n/g,'<br>')}</div><div class="nmeta"><span class="mono">${new Date(n.u).toLocaleDateString('uk-UA',{day:'numeric',month:'short'})}</span><button data-a="nEdit" data-s="${i}" data-k="${k}">Редагувати</button><button data-a="nDel" data-s="${i}" data-k="${k}">Видалити</button></div></div>`;
 return `<div class="notes" id="nt${i}">${L.map((n,k)=>n.s==null?card(n,k):'').join('')}${ed&&ed.k==='new'?ntForm(i,'new',ed.q,''):`<button class="nadd" data-a="nNew" data-s="${i}">${icon('pen',16)} Нотатка</button>`}</div>`}
function ntForm(i,k,q,t){return `<div class="note ned">${q?`<blockquote>${esc(q)}</blockquote>`:''}<textarea id="nta" rows="4" placeholder="Твоя нотатка…">${esc(t||'')}</textarea><div class="nmeta"><button class="btn sm" data-a="nSave" data-s="${i}" data-k="${k}">Зберегти</button><button class="btn sm ghost" data-a="nCancel">Скасувати</button></div></div>`}
function ntFocus(i){setTimeout(()=>{const el=document.getElementById('nta');if(el){el.focus({preventScroll:true});document.getElementById('nt'+i)?.scrollIntoView({block:'center',behavior:'smooth'})}},60)}
/* календар стріку */
const dAct=k=>S.days[k]&&(S.days[k].xp>0||S.days[k].sec>=60);
function bestStreak(){const ks=Object.keys(S.days).filter(dAct).sort();let b=0,c=0,prev=null;for(const k of ks){const d=pd(k);c=prev&&Math.round((d-prev)/864e5)===1?c+1:1;b=Math.max(b,c);prev=d}return b}
V.cal=()=>{const now=new Date(),off=view.m||0,base=new Date(now.getFullYear(),now.getMonth()+off,1),Y=base.getFullYear(),M=base.getMonth();
 const nd=new Date(Y,M+1,0).getDate(),lead=(base.getDay()+6)%7,today=dkey();let act=0,sec=0,xp=0,cells='';
 for(let i=0;i<lead;i++)cells+='<i></i>';
 for(let d=1;d<=nd;d++){const k=dkey(new Date(Y,M,d)),r=S.days[k],on=dAct(k),mn=r?Math.round(r.sec/60):0;if(r){sec+=r.sec;xp+=r.xp}if(on)act++;
  const lv=!on?0:mn>=S.goal*2?4:mn>=S.goal?3:mn>=10?2:1;cells+=`<span class="cd l${lv} ${k===today?'td':''} ${k>today?'fu':''}" title="${mn} хв · ${r?r.xp:0} XP"><b>${d}</b>${on?`<em>${mn}′</em>`:''}</span>`}
 let tot=0,all=0;Object.keys(S.days).forEach(k=>{tot+=S.days[k].sec;if(dAct(k))all++});
 const mName=base.toLocaleDateString('uk-UA',{month:'long',year:'numeric'});
 const months=[];for(let i=5;i>=0;i--){const b=new Date(now.getFullYear(),now.getMonth()-i,1);const pre=dkey(b).slice(0,7);let n=0;Object.keys(S.days).forEach(k=>{if(k.startsWith(pre)&&dAct(k))n++});months.push({l:b.toLocaleDateString('uk-UA',{month:'short'}).replace('.',''),n,dm:new Date(b.getFullYear(),b.getMonth()+1,0).getDate()})}
 return backBar('Календар занять')+`<div class="card cal"><div class="calh"><button class="ico" data-a="calM" data-d="-1" aria-label="Попередній місяць">‹</button><h3>${mName}</h3><button class="ico" data-a="calM" data-d="1" ${off>=0?'disabled':''} aria-label="Наступний місяць">›</button></div>
 <div class="calg">${['Пн','Вт','Ср','Чт','Пт','Сб','Нд'].map(x=>`<span class="mono">${x}</span>`).join('')}${cells}</div>
 <div class="calk mono"><span>Менше</span><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><span>Більше</span></div></div>
 <div class="grid calst"><div class="card"><b>${act}</b><span class="small mute">днів занять за місяць</span></div><div class="card"><b>${Math.floor(sec/3600)?Math.floor(sec/3600)+' год ':''}${Math.round(sec%3600/60)} хв</b><span class="small mute">часу за місяць</span></div><div class="card"><b>${xp}</b><span class="small mute">XP за місяць</span></div><div class="card"><b>${act?Math.round(sec/60/act):0} хв</b><span class="small mute">в середньому за день</span></div><div class="card"><b>${streak()}</b><span class="small mute">поточний стрік</span></div><div class="card"><b>${bestStreak()}</b><span class="small mute">найдовший стрік</span></div><div class="card"><b>${all}</b><span class="small mute">усього днів занять</span></div><div class="card"><b>${Math.floor(tot/3600)} год ${Math.round(tot%3600/60)} хв</b><span class="small mute">усього часу</span></div></div>
 <div class="card calm" style="margin-top:12px"><h3>Останні 6 місяців</h3><div class="chart">${months.map(m=>`<div><span>${m.n||''}</span><i style="height:${m.n/Math.max(1,...months.map(x=>x.n))*100}%"></i><span class="mute">${m.l}</span></div>`).join('')}</div><p class="small mute" style="margin-bottom:0">День зараховується, якщо ти вчилась хоча б 1 хвилину або отримала XP. Яскравіше, коли виконана денна ціль (${S.goal} хв).</p></div>`};
/* відео */
const VIDS=()=>typeof VIDEOS!=='undefined'?VIDEOS:{};
function vidAfter(){document.querySelectorAll('video[data-st]').forEach(v=>{const st=+v.dataset.st,go=()=>{if(!v._s&&v.readyState>=1){v._s=1;try{v.currentTime=st}catch(e){}}};v.addEventListener('loadedmetadata',go);v.addEventListener('play',go);go()})}
function vidPart(v,i,play){const P=v.dataset.parts.split('|');if(i<0||i>=P.length)return;v.dataset.i=i;v.src=P[i];v.load();if(play)v.play().catch(()=>{});v.closest('.vcard').querySelectorAll('[data-vp]').forEach(b=>b.classList.toggle('on',+b.dataset.vp===i))}
function vidParts(){document.querySelectorAll('video[data-parts]').forEach(v=>{v.addEventListener('ended',()=>vidPart(v,+v.dataset.i+1,true));v.closest('.vcard').querySelectorAll('[data-vp]').forEach(b=>b.addEventListener('click',()=>vidPart(v,+b.dataset.vp,true)))})}
function vidCount(){return Object.values(VIDS()).reduce((a,L)=>a+L.length,0)}
function vidCard(v){const yt=/youtu\.?be/.test(v.src),ext=/^https?:/.test(v.src);
 if(ext)return `<a class="vcard link" href="${esc(v.src)}" target="_blank" rel="noopener">${icon('video',26)}<span><b>${esc(v.t)}</b><span class="small mute">${yt?'YouTube':'Посилання'} · відкриється в новій вкладці</span></span></a>`;
 const P=v.parts;return `<div class="vcard"><video src="${esc(P?P[0]:v.src)}"${P?` data-parts="${esc(P.join('|'))}" data-i="0"`:''} controls playsinline preload="metadata"${v.st?` data-st="${v.st}"`:''}${v.p?` poster="${esc(v.p)}"`:''}></video><b>${esc(v.t)}</b>${v.d?`<span class="small mute">${esc(v.d)}</span>`:''}${P?`<div class="vparts">${P.map((x,i)=>`<button class="${i?'':'on'}" data-vp="${i}">Частина ${i+1}</button>`).join('')}<span class="small mute">далі вмикається сама</span></div>`:''}</div>`}
V.video=()=>{const V0=VIDS(),Ts=view.id?[byId[view.id]]:TOPICS.filter(x=>x.section==='osteo');const n=Ts.reduce((a,T)=>a+(V0[T.id]||[]).length,0);
 const body=Ts.map(T=>{const L=V0[T.id]||[];if(view.id||L.length)return `<div class="sec-h"><h2>${T.n}. ${esc(T.title)}</h2><span class="mute small">${L.length||''}</span></div>${L.length?`<div class="vgrid">${L.map(vidCard).join('')}</div>`:''}`;return''}).join('');
 return backBar(view.id?t('video'):'Відео по темах',n?`<span class="pill">${n}</span>`:'')+(n?body:`<div class="card"><h3 style="margin-top:0">Тут будуть твої відео</h3><p class="mute">Відео розкладаються по темах, як атлас. Надішли їх у чат проєкту, і я додам їх сюди. Можна також скинути посилання на YouTube.</p></div>`+(view.id?'':body))};
V.notes=()=>{const all=[];for(const T of TOPICS){const st=(S.notes||{})[T.id]||{};for(const [sec,L] of Object.entries(st))L.forEach((n,k)=>all.push({T,sec:+sec,k,n}))}
 all.sort((a,b)=>b.n.u-a.n.u);
 return backBar('Мої нотатки',`<span class="pill">${all.length}</span>`)+(all.length?`<div class="stack">${all.map(({T,sec,k,n})=>{const h=splitH((T.konspekt[sec]||{}).h||'')[0];return `<button class="note nlink" data-a="nGo" data-id="${T.id}" data-s="${sec}" data-k="${k}"><span class="mono">Тема ${T.n} · ${esc(h)}</span>${n.q?`<blockquote>${esc(n.q)}</blockquote>`:''}<div class="nt">${esc(n.t).replace(/\n/g,'<br>')}</div></button>`}).join('')}</div>`:`<div class="card"><p>Поки що нотаток немає.</p><p class="small mute">У «Вчити з нуля» виділи слово чи фразу й обери «Нотатка»: вона залишиться прямо біля цього місця. Натиснеш на нотатку тут, і я перенесу тебе саме туди.</p></div>`)};

/* --- виділення маркером: конспект (текст) і атлас (малювання) --- */
const HLC=[['y','Жовтий'],['g','Зелений'],['p','Рожевий'],['b','Синій']];
function hlStore(tid){S.hl=S.hl||{};return S.hl[tid]||(S.hl[tid]={})}
function txtNodes(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const a=[];let n;while(n=w.nextNode())a.push(n);return a}
function wrapRange(root,s,l,cls,k){const ns=txtNodes(root);let pos=0;const parts=[];for(const n of ns){const L=n.nodeValue.length;const a=Math.max(s,pos),b=Math.min(s+l,pos+L);if(b>a)parts.push([n,a-pos,b-pos]);pos+=L;if(pos>=s+l)break}
 for(const [n,a,b] of parts){if(!n.nodeValue.slice(a,b).trim())continue;const r=document.createRange();r.setStart(n,a);r.setEnd(n,b);const m=document.createElement('mark');m.className='hl hl-'+cls;m.dataset.k=k;r.surroundContents(m)}}
function hlAfter(){if(view.n!=='learn'&&view.n!=='kons')return;ntAfter();const st=hlStore(view.id);document.querySelectorAll('.ktext[data-s]').forEach(el=>{const L=st[el.dataset.s]||[];L.forEach((h,k)=>{try{const full=el.textContent;if(full.substr(h.s,h.l)===h.t)wrapRange(el,h.s,h.l,h.c,k)}catch(e){}})})}
let hlBar=null;
function hlHide(){if(hlBar){hlBar.remove();hlBar=null}}
function hlShow(rect,html){hlHide();const b=document.createElement('div');b.className='hlbar';b.innerHTML=html;document.body.appendChild(b);const w=b.offsetWidth;b.style.left=Math.max(8,Math.min(innerWidth-w-8,rect.left+rect.width/2-w/2))+'px';const top=rect.bottom+10;b.style.top=(top+50>innerHeight?rect.top-54:top)+'px';hlBar=b;
 b.addEventListener('pointerdown',e=>e.preventDefault());b.addEventListener('click',hlClick)}
function hlSel(){const sel=getSelection();if(!sel||sel.isCollapsed||!sel.rangeCount)return null;const r=sel.getRangeAt(0);const el=r.commonAncestorContainer.nodeType===1?r.commonAncestorContainer:r.commonAncestorContainer.parentElement;const box=el&&el.closest('.ktext[data-s]');if(!box)return null;
 const pre=document.createRange();pre.selectNodeContents(box);pre.setEnd(r.startContainer,r.startOffset);const s=pre.toString().length,t=r.toString();if(!t.trim())return null;return {box,s,l:t.length,t,rect:r.getBoundingClientRect()}}
let hlCur=null,hlT=0;
document.addEventListener('selectionchange',()=>{if(view.n!=='learn'&&view.n!=='kons')return;clearTimeout(hlT);hlT=setTimeout(()=>{const x=hlSel();if(!x){if(hlBar&&hlBar.dataset.m==='new')hlHide();return}hlCur=x;hlShow(x.rect,HLC.map(([c,n])=>`<button class="hd hl-${c}" data-h="${c}" aria-label="${n}"></button>`).join('')+`<button class="hn" data-hn="1">${icon('pen',14)} Нотатка</button>`);hlBar.dataset.m='new'},220)});
function hlClick(e){const b=e.target.closest('[data-h],[data-hdel],[data-hn]');if(!b)return;
 if(b.dataset.hn&&hlCur){const c=hlCur,sec=c.box.dataset.s,r=c.rect;getSelection().removeAllRanges();hlHide();npEdit({sec,k:'new',s:c.s,l:c.l,q:c.t},r);return}
 if(b.dataset.h&&hlCur){const st=hlStore(view.id);const k=hlCur.box.dataset.s;(st[k]=st[k]||[]).push({s:hlCur.s,l:hlCur.l,t:hlCur.t,c:b.dataset.h});save();getSelection().removeAllRanges();hlHide();const y=scrollY;render();scrollTo(0,y);toast('Виділено')}
 if(b.dataset.hdel!==undefined){const [sec,k]=b.dataset.hdel.split(':');const st=hlStore(view.id);if(st[sec]){st[sec].splice(+k,1);save()}hlHide();const y=scrollY;render();scrollTo(0,y)}}
$app.addEventListener('click',e=>{const nm=e.target.closest('mark.nh,.nic');if(nm&&getSelection().isCollapsed){e.stopPropagation();e.preventDefault();npView(nm.dataset.sec,+nm.dataset.n,nm.getBoundingClientRect());return}const m=e.target.closest('mark.hl');if(!m||!getSelection().isCollapsed)return;const sec=m.closest('.ktext').dataset.s;hlShow(m.getBoundingClientRect(),`<button class="btn sm ghost" data-hdel="${sec}:${m.dataset.k}">Прибрати виділення</button>`);hlBar.dataset.m='del'},true);
addEventListener('scroll',()=>{if(hlBar&&hlBar.dataset.m==='del')hlHide()},{passive:true});

/* атлас: маркер поверх сторінок */
const MKC={y:'#FFD43B',g:'#51CF66',p:'#F06595',b:'#4DABF7'};
function mkKey(i){return view.d+'-'+i}
function mkDraw(cv){const k=cv.dataset.k,L=(S.marks||{})[k]||[];const W=cv.width=cv.clientWidth*devicePixelRatio,H=cv.height=cv.clientHeight*devicePixelRatio;const x=cv.getContext('2d');x.clearRect(0,0,W,H);
 for(const st of L){x.globalAlpha=.38;x.strokeStyle=MKC[st.c]||MKC.y;x.lineWidth=st.w*W;x.lineCap='round';x.lineJoin='round';x.beginPath();for(let i=0;i<st.p.length;i+=2){const px=st.p[i]*W,py=st.p[i+1]*H;i?x.lineTo(px,py):x.moveTo(px,py)}if(st.p.length===2)x.lineTo(st.p[0]*W+.1,st.p[1]*H);x.stroke()}}
function mkAfter(){document.querySelectorAll('.pgw canvas').forEach(cv=>{const img=cv.previousElementSibling;const go=()=>mkDraw(cv);if(img.complete&&img.naturalWidth)go();else img.addEventListener('load',go,{once:true});
 let cur=null;cv.addEventListener('pointerdown',e=>{if(!view.mk)return;e.preventDefault();cv.setPointerCapture(e.pointerId);const r=cv.getBoundingClientRect();cur={c:view.mkc||'y',w:+(view.mkw||.022),p:[+((e.clientX-r.left)/r.width).toFixed(4),+((e.clientY-r.top)/r.height).toFixed(4)]};S.marks=S.marks||{};const k=cv.dataset.k;(S.marks[k]=S.marks[k]||[]).push(cur);view.mlast=k;mkDraw(cv)});
 cv.addEventListener('pointermove',e=>{if(!cur)return;const r=cv.getBoundingClientRect();const x=+((e.clientX-r.left)/r.width).toFixed(4),y=+((e.clientY-r.top)/r.height).toFixed(4);const n=cur.p.length;if(Math.hypot(x-cur.p[n-2],(y-cur.p[n-1])*r.height/r.width)<.004)return;cur.p.push(x,y);mkDraw(cv)});
 const end=()=>{if(cur){cur=null;save()}};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end)})}

/* введення для «Надрукуй назву» */
$app.addEventListener('input',e=>{if(e.target.id!=='tyi')return;const v=e.target.value;e.target.value='';for(const ch of v)tyKey(ch)});
document.addEventListener('keydown',e=>{if(view.n==='quiz'&&e.key==='Enter'){const b=document.querySelector('[data-a=tcheck],[data-a=qnext]');if(b&&(e.target.id==='tans'||b.dataset.a==='qnext')){e.preventDefault();b.click()}return}if(view.n!=='type3d'||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='Enter'){const b=document.querySelector('#tyact .btn:not(.ghost)');if(b){e.preventDefault();b.click()}return}
 if(e.target.id==='tyi')return;if(e.key.length===1){e.preventDefault();tyKey(e.key);tyFocus()}});

/* плаваючі кнопки «Назад» і «Нагору» */
const FAB=document.createElement('div');FAB.className='fab';FAB.innerHTML=`<button data-f="back" aria-label="Назад">${icon('back',20)}<span>Назад</span></button><button data-f="top" aria-label="Нагору"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg><span>Нагору</span></button>`;document.body.appendChild(FAB);
FAB.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;if(b.dataset.f==='top')scrollTo({top:0,behavior:'smooth'});else{hlHide();back()}});
function fabUpd(){const on=scrollY>500&&!document.body.classList.contains('imm');FAB.classList.toggle('on',on);FAB.querySelector('[data-f=back]').style.display=hist.length?'':'none'}
addEventListener('scroll',fabUpd,{passive:true});
/* ================= events ================= */
document.getElementById('nav').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(!b)return;const k=b.dataset.tab;tab({home:'home',topics:'topics',exam:'examPick',mist:'mistakes',prof:'profile'}[k])});
$app.addEventListener('click',e=>{
 const r=e.target.closest('#bmap [data-r]');
 if(r&&view.n==='body'&&!view.ans){const q=view.qs[view.k];const ok=r.dataset.r===q.r||r.dataset.g===q.r;view.ans=ok?'ok':'bad';view.clicked=r.dataset.r;snd(ok?'ok':'bad');if(ok){view.ok++;view.combo++}else view.combo=0;render();return}
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,d=b.dataset;const T=view.id&&byId[view.id];if(window.SOC&&SOC.act(a,b,d))return;if(!/^(ans|tcheck|card|lqa|tile|sndT|sndSet)$/.test(a))snd('tap');
 switch(a){
 case'back':back();break;
 case'settings':go('settings');break;
 case'section':go('section',{id:d.id});break;
 case'topic':go('topic',{id:d.id});break;
 case'examPick':tab('examPick');break;
 case'mistakes':tab('mistakes');break;
 case'deck':go('deck',{d:d.d,p:+d.p||1,z:1});break;
 case'zoom':{const p=view.p;view.z=+d.z;render();const el=document.getElementById('pg'+p);if(el)el.scrollIntoView();break}
 case'bodyAll':go('body3d',{});break;
 case'sk3d':go('sk3d',{});break;
 case'typeAll':go('type3d',{first:d.g});break;
 case'tyfocus':tyFocus();break;
 case'tyl':S.tyl=d.l;save();if(view.set){view.labs=V3D?V3D.groups():view.labs;document.querySelectorAll('.tyl button').forEach(x=>x.classList.toggle('on',x.dataset.l===d.l));if(!view.done)tyShow()}break;
 case'tyhint':{if(view.done||view.lock)break;view.hint++;const w=view.word;view.pos++;while(view.pos<w.length&&!isL(w[view.pos]))view.pos++;tyDraw();if(view.pos>=w.length)tyOk();else tyFocus();break}
 case'tyskip':{if(view.done||view.lock)break;view.hint++;view.pos=view.word.length;tyDraw();tyOk();break}
 case'tynext':view.round++;view.k=0;view.okN=0;view.totE=0;view.done=false;view.set=shuffle(view.set);tyShow();break;
 case'tyagain':view.saved=0;tyStart();break;
 case'g3hint':{if(!V3D||!view.qs)break;const g=view.qs[view.k];if(g!==undefined&&view.ans===null){V3D.paint(x=>x.lab.g===g?'hint':'ghost');V3D.frame([g],null,1.25,true,.25);view.ans=false;document.getElementById('g3res').textContent='Ось де вона. Підказка — без балів.';document.getElementById('g3nb').style.display=''}break}
 case'g3next':view.k++;view.ans=null;g3show();break;
 case'g3again':view.qs=shuffle(view.qs);view.k=0;view.ok=0;view.ans=null;view.saved=0;g3show();break;
 case'g3frame':{const T=view.id&&byId[view.id],c=T&&B3[T.id];if(V3D)V3D.frame(c?c.f:null,c?c.dir:null);break}
 case'g3f':{if(!V3D)break;const f=F3[d.f];V3D.reset();V3D.frame(f?f[0]:null,f?f[1]:null,.78,true);document.getElementById('g3name').textContent='Вибери кістку';document.getElementById('g3lat').textContent='sceleton';break}
 case'mini3':{const r=d.r,gs=MINI3[r]||[r];const sp=b.querySelector('span');go('sk3d',{focus:gs,fname:[b.querySelector('b').textContent,b.querySelector('i').textContent]});break}
 case'prep':go('prep',{});break;
 case'planEdit':view.edit=1;render();break;
 case'planDel':S.plan=null;save();view.edit=0;render();break;
 case'planSave':{const date=document.getElementById('pdate').value;const topics=[...document.querySelectorAll('.chk input:checked')].map(x=>x.value);
  if(!date||date<=dkey()){toast('Обери дату в майбутньому');return}if(!topics.length){toast('Обери хоча б одну тему');return}
  const old=S.plan;S.plan={name:document.getElementById('pname').value||'Іспит',date,topics,start:old&&old.start||dkey(),done:old?old.done:{}};save();view.edit=0;render();break}
 case'ptog':{S.plan.done[d.k]=!S.plan.done[d.k];if(S.plan.done[d.k]){S.xp+=5;day().xp+=5}save();const y=scrollY;render();scrollTo(0,y);break}
 case'pgo':{const m=d.m,id=d.id;
  if(m==='examAll'){let qs=[];S.plan.topics.forEach(x=>{if(byId[x])qs=qs.concat(mixQs(byId[x],4))});return startQuiz('exam',pick(qs,20),{title:t('exam')})}
  if(m==='mist')return go('mistakes',{});
  if(m==='test')return startQuiz('test',mixQs(byId[id],10),{lives:3,title:t('test'),tid:id});
  go(m,{id});break}

 case'bodyAgain':Object.assign(view,{qs:null,saved:0});render();break;
 case'bodyNext':view.k++;view.ans=null;view.clicked=null;render();break;
 case'mode':{const m=d.m,id=view.id;
  if(m==='test')return startQuiz('test',mixQs(T,10),{lives:3,title:t('test'),tid:id});
  if(m==='exam')return startQuiz('exam',mixQs(T,20),{title:t('exam')+' · '+T.n,tid:id});
  if(m==='mist')return go('mistakes',{id});
  if(m==='body')return go('body3d',{id});
  if(m==='type')return go('type3d',{id});
  if(m==='cases')return startQuiz('cases',caseSet(T),{title:t('cases'),tid:id});
  if(view.n===m)return go(m,{id},false);
  go(m,{id});break}
 case'themeT':S.theme=isDark()?'light':'dark';save();applyTheme();render();break;
 case'lqa':{const L=view.lq[d.s],j=+d.j;if(!L||L.ans[j]!==null)return;const q=L.qs[j];L.ans[j]=+d.i;const ok=L.ans[j]===q.c;markAns(q,ok);if(ok){S.xp+=5;day().xp+=5;save()}const y=scrollY;render();scrollTo(0,y);break}
 case'zimg':{const o=document.createElement('div');o.className='lbox';o.innerHTML=`<img src="${d.src}" alt=""><p>${d.cap}</p><button class="ico" aria-label="close">✕</button>`;o.onclick=()=>o.remove();document.body.appendChild(o);break}
 case'goSec':{const el=document.getElementById('sec'+d.i);if(el)el.scrollIntoView({behavior:'smooth'});break}
 case'goToc':{const el=document.getElementById('toc');if(el)el.scrollIntoView({behavior:'smooth'});break}
 case'readSec':{const p=tp(T.id),i=+d.i;if(!p.read.includes(i)){p.read.push(i);addXP(5)}else{p.read=p.read.filter(x=>x!==i);save()}const y=scrollY;render();scrollTo(0,y);break}
 case'flip':b.classList.toggle('on');break;
 case'cdir':view.dir=d.d;view.deck=null;render();break;
 case'card':{snd(+d.k?'ok':'flip');const p=tp(T.id),i=view.deck[view.k];if(+d.k){p.cards[i]=Math.min(4,(p.cards[i]||0)+1);view.ok++;S.xp+=2;day().xp+=2}else p.cards[i]=0;save();view.k++;render();break}
 case'cardsAgain':view.deck=null;render();break;
 case'latPairs':view.sub='pairs';view.round=0;view.saved=0;render();break;
 case'latCards':go('cards',{id:view.id,dir:'lat'});break;
 case'ans':{if(view.ans!==null)return;const q=view.qs[view.k],i=+d.i,ok=i===q.c;view.ans=i;(view.log=view.log||[])[view.k]={q,a:q.o[i],ok};markAns(q,ok);if(ok)view.ok++;else{view.wrong.push(q);if(view.lives)view.livesLeft--}render();break}
 case'nNew':view.ned={s:d.s,k:'new',q:''};{const y=scrollY;render();scrollTo(0,y)}ntFocus(d.s);break;
 case'nEdit':view.ned={s:d.s,k:+d.k};{const y=scrollY;render();scrollTo(0,y)}ntFocus(d.s);break;
 case'nCancel':view.ned=null;{const y=scrollY;render();scrollTo(0,y)}break;
 case'nSave':{const v=(document.getElementById('nta')||{}).value||'';const st=ntStore(view.id);const L=st[d.s]=st[d.s]||[];
  if(!v.trim()){toast('Нотатка порожня');break}if(d.k==='new')L.push({q:view.ned.q||'',t:v.trim(),u:Date.now()});else{L[+d.k].t=v.trim();L[+d.k].u=Date.now()}save();view.ned=null;const y=scrollY;render();scrollTo(0,y);toast('Нотатку збережено');break}
 case'nDel':{const st=ntStore(view.id);(st[d.s]||[]).splice(+d.k,1);save();const y=scrollY;render();scrollTo(0,y);break}
 case'notes':go('notes',{});break;
 case'nGo':go('learn',{id:d.id});setTimeout(()=>nJump(d.s,d.k),80);break;
 case'nPanel':nPanel();break;
 case'sndT':S.snd=S.snd===false;save();{const y=scrollY;render();scrollTo(0,y)}if(S.snd)snd('ok');toast(S.snd?'Звук увімкнено':'Звук вимкнено');break;
 case'sndSet':S.snd=d.v==='1';save();{const y=scrollY;render();scrollTo(0,y)}if(S.snd)snd('ok');break;
 case'cal':go('cal',{m:0});break;
 case'calM':view.m=Math.min(0,(view.m||0)+(+d.d));render();break;
 case'videos':go('video',{});break;
 case'toTop':scrollTo({top:0,behavior:'smooth'});break;
 case'mkT':{view.mk=!view.mk;const y=scrollY;render();scrollTo(0,y);if(view.mk)toast('Малюй пальцем по сторінці. Щоб гортати, вимкни маркер');break}
 case'mkc':view.mkc=d.c;document.querySelectorAll('.mkbar .hd').forEach(x=>x.classList.toggle('on',x.dataset.c===d.c));break;
 case'mkw':{view.mkw=(view.mkw||.022)>.03?.022:.045;b.textContent=view.mkw>.03?'Товстий':'Тонкий';break}
 case'mkUndo':{const k=view.mlast;if(!k||!S.marks||!S.marks[k]||!S.marks[k].length){toast('Немає що скасувати');break}S.marks[k].pop();save();const cv=document.querySelector(`canvas[data-k="${k}"]`);if(cv)mkDraw(cv);break}
 case'qfinish':{const n=view.k+(view.ans!==null?1:0);if(!n){back();break}view.qs=view.qs.slice(0,n);view.k=n;view.ans=null;render();scrollTo(0,0);break}
 case'tover':{const q=view.qs[view.k];if(view.ans!==0)break;view.ans=3;view.ok++;view.wrong=view.wrong.filter(x=>x!==q);if(view.lives)view.livesLeft++;const m=S.mist[q.id];if(m){if(m.w<=1&&!m.n)delete S.mist[q.id];else m.w--}const L=(view.log||[])[view.k];if(L){L.ok=true;L.ov=1}save();snd('ok');render();break}
 case'rv':view.rv=d.v;{const y=scrollY;render();scrollTo(0,y)}break;
 case'qnext':view.k++;view.ans=null;render();scrollTo(0,0);setTimeout(()=>{const i=document.getElementById('tans');if(i)i.focus()},50);break;
 case'tcheck':{if(view.ans!==null)return;const q=view.qs[view.k],inp=document.getElementById('tans');const val=inp?inp.value:'';if(!val.trim()){toast('Введи відповідь');return}const g=gradeT(q,val);view.ans=g;view.typedVal=val;const ok=g>0;(view.log=view.log||[])[view.k]={q,a:val,ok,g};markAns(q,ok);if(ok)view.ok++;else{view.wrong.push(q);if(view.lives)view.livesLeft--}render();break}
 case'qagain':{const v=view;const qs=v.kind==='cases'&&v.tid?caseSet(byId[v.tid]):v.kind==='test'?mixQs(byId[v.tid],10):v.kind==='exam'&&v.tid?withTyped(examQs(byId[v.tid],20),.3):shuffle(v.qs);view=Object.assign({},v,{qs:qs.map(shuffleQ),k:0,ok:0,ans:null,ended:0,wrong:[],log:[],rv:'all',livesLeft:v.lives});render();break}
 case'examSec':{const ts=secTopics(d.id);let qs=[];ts.forEach(x=>qs=qs.concat(examQs(x,4)));startQuiz('exam',pick(qs,20),{title:t('exam')+' · '+t('wholeSec')});break}
 case'examTopic':startQuiz('exam',examQs(byId[d.id],20),{title:t('exam')+' · '+byId[d.id].n,tid:d.id});break;
 case'mistGo':{const ids=Object.keys(S.mist).filter(id=>qById(id)&&(!view.id||id.startsWith(view.id+'|')));startQuiz('mist',shuffle(ids).slice(0,20).map(qById),{title:t('mist')});break}
 case'lnext':{const st=view.steps[view.k];const p=tp(T.id);if(!p.read.includes(st.r)){p.read.push(st.r);S.xp+=3;day().xp+=3;save()}view.k++;view.qi=0;view.ans=null;render();scrollTo(0,0);break}
 case'lans':{if(view.ans!==null)return;const q=view.steps[view.k].q[view.qi];view.ans=+d.i;markAns(q,view.ans===q.c);if(view.ans===q.c){S.xp+=5;day().xp+=5;save()}render();break}
 case'lqnext':{view.ans=null;view.qi++;if(view.qi>=view.steps[view.k].q.length){view.k++;view.qi=0;if(view.k>=view.steps.length)addXP(30)}render();scrollTo(0,0);break}
 case'tile':{const i=+d.i,x=view.tiles[i];view.tiles.forEach(y=>y.wr=0);if(view.sel===null||view.sel===i){view.sel=view.sel===i?null:i;return render()}
  const y=view.tiles[view.sel];if(y.k===x.k&&!!y.l!==!!x.l){snd('ok');x.done=y.done=1;view.sel=null;if(view.tiles.every(z=>z.done)){view.round++;if(view.round>3)view.final=((Date.now()-view.t0)/1000+view.pen).toFixed(0);else newRound(T)}}else{snd('bad');x.wr=y.wr=1;view.pen+=3;view.sel=null}render();break}
 case'latAgain':view.round=0;view.saved=0;render();break;
 case'lang':S.lang=d.v;save();applyTheme();render();break;
 case'theme':S.theme=d.v;save();applyTheme();render();break;
 case'glow':S.glow=d.v;save();applyTheme();if(V3D&&V3D.repaint)V3D.repaint();document.querySelectorAll('.gl').forEach(x=>x.classList.toggle('on',x.dataset.v===d.v));break;
 case'palT':view.pal=!view.pal;render();break;
 case'goal':S.goal=+d.v;save();render();break;
 case'reset':view.confirm=1;render();break;
 case'resetNo':view.confirm=0;render();break;
 case'resetYes':{const keep={lang:S.lang,theme:S.theme,goal:S.goal,m2:1};S=Object.assign(fresh(),keep);save();view.confirm=0;toast('✓');render();break}
 }});
/* hooks for social.js */
window.APP={get S(){return S},set S(v){S=v},get view(){return view},V,go,back,tab,render,save,t,icon,backBar,bb,esc,toast,fresh,KEY,applyTheme,dkey,streak,level,progress,snd};
render();
}
