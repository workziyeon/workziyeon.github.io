{
const IC={
 back:'<path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
 x:'<path d="M18 6L6 18M6 6l12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
 chev:'<path d="M9 18l6-6-6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
 user:'<circle cx="12" cy="8" r="4.2" fill="currentColor"/><path d="M3.5 21a8.5 8.5 0 0 1 17 0z" fill="currentColor"/>',
 qr:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3z" fill="currentColor"/><path d="M5.5 5.5h2v2h-2zM16.5 5.5h2v2h-2zM5.5 16.5h2v2h-2z" fill="#fff"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3v2h-3zM14 18h2v3h-2z" fill="currentColor"/>',
 store:'<path d="M3 9l1.6-5h14.8L21 9a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z" fill="currentColor"/><path d="M4.5 12v9h15v-9" fill="currentColor" opacity=".55"/><path d="M10 21v-5h4v5z" fill="#fff"/>',
 search:'<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
 alert:'<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M12 7v6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="16.8" r="1.4" fill="#fff"/>',
 spark:'<path d="M12 2.5l2.6 6.6 6.9 2.9-6.9 2.9L12 21.5l-2.6-6.6L2.5 12l6.9-2.9z" fill="currentColor"/>',
 people:'<circle cx="9" cy="7.8" r="3.8" fill="currentColor"/><path d="M1.8 20.5a7.2 7.2 0 0 1 14.4 0z" fill="currentColor"/><circle cx="17" cy="8.6" r="3" fill="currentColor" opacity=".55"/><path d="M17.6 13.2a6 6 0 0 1 4.8 7.3h-4.2a8.4 8.4 0 0 0-2.6-6.9z" fill="currentColor" opacity=".55"/>',
 gift:'<rect x="3" y="8" width="18" height="5" rx="1.5" fill="currentColor"/><rect x="4.5" y="13" width="15" height="8" rx="1.5" fill="currentColor" opacity=".6"/><path d="M12 8v13" stroke="#fff" stroke-width="2"/><path d="M12 8c-1.5-4-6-4.5-5.8-1.8C6.4 8 12 8 12 8zm0 0c1.5-4 6-4.5 5.8-1.8C17.6 8 12 8 12 8z" fill="currentColor"/>',
 globe:'<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M2.8 12h18.4M12 2.5c2.7 2.8 4 6 4 9.5s-1.3 6.7-4 9.5M12 2.5c-2.7 2.8-4 6-4 9.5s1.3 6.7 4 9.5" stroke="#fff" stroke-width="1.5" fill="none"/>',
 bookmark:'<path d="M6 2.5h12v19l-6-4.2-6 4.2z" fill="currentColor"/>',
 barcode:'<path d="M3 5v14M6 5v14M10 5v14M13 5v14M17 5v14M21 5v14" stroke="currentColor" stroke-width="2"/>',
 home:'<path d="M3 10.5L12 3l9 7.5V21h-6v-6H9v6H3z" fill="currentColor"/>',
 map:'<path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" fill="currentColor"/><circle cx="12" cy="9" r="2.6" fill="#fff"/>',
 list:'<rect x="3" y="4" width="18" height="4" rx="2" fill="currentColor"/><rect x="3" y="10" width="18" height="4" rx="2" fill="currentColor"/><rect x="3" y="16" width="12" height="4" rx="2" fill="currentColor"/>',
 camera:'<path d="M8.5 4h7l1.6 2.5H20a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2h2.9z" fill="currentColor"/><circle cx="12" cy="13" r="4" fill="#fff"/><circle cx="12" cy="13" r="2.2" fill="currentColor"/>',
 bell:'<path d="M12 2.5a6 6 0 0 0-6 6v4.2L4 16.5h16l-2-3.8V8.5a6 6 0 0 0-6-6z" fill="currentColor"/><path d="M9.5 18.5a2.5 2.5 0 0 0 5 0z" fill="currentColor"/>',
 ticket:'<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5V10a2 2 0 0 0 0 4v3.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5V14a2 2 0 0 0 0-4z" fill="currentColor"/>',
 clip:'<path d="M16.5 6.5l-7.8 7.8a2 2 0 0 0 2.8 2.8l8-8a4 4 0 0 0-5.7-5.7l-8.2 8.2a6 6 0 0 0 8.5 8.5l6.6-6.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
 clock:'<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M12 6.5V12l3.5 2.2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>'};
const ic=(k,s=24,c='')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true" style="flex:none;${c?'color:'+c:''}">${IC[k]}</svg>`;
const seal=(s=28)=>`<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-label="사장님 확인" style="flex:none"><path d="M46.6 3.2a10 10 0 0 1 6.8 0l33 12.2A6 6 0 0 1 90.4 21V47c0 24-16.4 41.6-38.2 50.2a6 6 0 0 1-4.4 0C26 88.6 9.6 71 9.6 47V21a6 6 0 0 1 4-5.6z" fill="var(--seal)"/><path d="M33 50.5l11.5 11.5 23-24" fill="none" stroke="#fff" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const food=(k,s=72,r=14)=>`<img class="food" src="img/${k}.jpg?v=2" alt="" width="${s}" height="${s}" style="width:${s}px;height:${s}px;object-fit:cover;border-radius:${r}px;background:#f2f4f6">`;
const TILE=[['#ffe3d3','#e8582a'],['#e6f5ff','#0a84c6'],['#fff3d6','#c98a2e'],['#e7f8ef','#1f9a5c'],['#f3e8ff','#7c4dcc']];
const thumb=(m,s=72,r=14)=>{if(m.img)return food(m.img,s,r);const t=TILE[m.ko.charCodeAt(0)%TILE.length];return `<span class="food" style="width:${s}px;height:${s}px;border-radius:${r}px;background:${t[0]};color:${t[1]};font-weight:800;font-size:${Math.round(s*.36)}px">${m.ko[0]}</span>`;};
const AL={egg:['달걀','Egg'],milk:['우유','Milk'],wheat:['밀','Wheat'],peanut:['땅콩','Peanut'],shrimp:['새우','Shrimp'],crab:['게','Crab'],walnut:['호두','Walnut'],cashew:['캐슈너트','Cashew'],soy:['대두','Soy'],fish:['생선','Fish'],pine:['잣','Pine nut'],sesame:['참깨','Sesame'],buckwheat:['메밀','Buckwheat'],squid:['오징어','Squid'],clam:['조개류','Shellfish'],sulfite:['아황산류','Sulfites'],treenut:['기타 견과류','Other tree nuts'],pork:['돼지고기','Pork'],beef:['쇠고기','Beef'],chicken:['닭고기','Chicken'],peach:['복숭아','Peach'],tomato:['토마토','Tomato'],celery:['셀러리','Celery'],mustard:['겨자','Mustard'],lupin:['루핀','Lupin']};
const SUBS=['almond','pecan','pistachio','hazelnut','macadamia','brazil'];
Object.assign(AL,{almond:['아몬드','Almond'],pecan:['피칸','Pecan'],pistachio:['피스타치오','Pistachio'],hazelnut:['헤이즐넛','Hazelnut'],macadamia:['마카다미아','Macadamia'],brazil:['브라질너트','Brazil nut']});
const ALK=Object.keys(AL).filter(a=>!SUBS.includes(a));
const REPK=ALK.flatMap(a=>a==='treenut'?SUBS:[a]);
// 매장이 '견과류'로만 표시했으면 세부 견과류는 '확인 필요'로 봐요
const ING=(m,a)=>m.ing[a]||(SUBS.includes(a)&&m.ing.treenut&&m.ing.treenut[0]==='yes'?['unknown',m.ing.treenut[1],'견과류로만 표시돼 있어요']:undefined);
const nutChips=(sel,act,lab)=>ALK.map(a=>{if(a!=='treenut')return `<button class="chip ${sel.includes(a)?'on':''}" data-act="${act}" data-a="${a}">${sel.includes(a)?ic('check',16):''}${lab(a)}</button>`;
 const n=SUBS.filter(x=>sel.includes(x)).length,open=S.nutOpen||n>0;
 return `<button class="chip ${n?'on':''}" data-act="nutOpen">${n?ic('check',16):''}${lab(a)}${n?' '+n:''} <span style="display:inline-block;transform:rotate(${open?-90:90}deg);font-size:12px">›</span></button>`+(open?`<div class="subchips">${SUBS.map(x=>`<button class="chip ${sel.includes(x)?'on':''}" data-act="${act}" data-a="${x}">${sel.includes(x)?ic('check',14):''}${lab(x)}</button>`).join('')}</div>`:'');}).join('');
const SRC={ai:['AI 예상','spark','var(--g600)'],report:['손님 제보','people','var(--g600)'],owner:['사장님 확인','seal','var(--deep)']};
const josa=(w,a,b)=>w+(((w.charCodeAt(w.length-1)-0xAC00)%28)?a:b);
const RESTS=[
 {id:'jungang',name:'중앙식당',cat:'한식',dist:'350m',walk:4,x:120,y:238,owner:'11월 30일',img:'sundubu'},
 {id:'soban',name:'소반 비빔밥',cat:'한식',dist:'480m',walk:6,x:318,y:180,owner:'11월 28일',img:'bibimbap'},
 {id:'mtendon',name:'명동 텐동',cat:'일식',dist:'620m',walk:8,x:70,y:330,owner:null,img:'tendon'},
 {id:'bunsik',name:'한남 분식',cat:'분식',dist:'700m',walk:9,x:268,y:346,owner:'11월 25일',img:'tteok'}];
const RR=id=>RESTS.find(r=>r.id===id);
const Y=(n='',s='owner')=>['yes',s,n],U=(n='',s='ai')=>['unknown',s,n];
const mk=(rest,id,ko,en,price,img,ing,own=true)=>({rest,id,ko,en,price,img,ing,log:own?[['owner',RR(rest).name+' 사장님이 확인했어요',RR(rest).owner?RR(rest).owner.replace('월 ','.').replace('일',''):'']]:[['ai','메뉴판 사진으로 추정했어요','11.20']]});
const BASE=()=>({points:1000,hist:[['소반 비빔밥 · 사장님 확인','11.28','+200P'],['명동 텐동 제보','11.21','+100P']],my:['shrimp'],saved:[],coupons:[],
 menus:[
 {rest:'jungang',id:'sundubu',img:'sundubu',ko:'순두부찌개',en:'Soft tofu stew',price:9000,tool:'해물 메뉴와 같은 냄비를 써요',toolA:'shrimp',ing:{shrimp:['yes','owner','양념에 새우젓'],clam:['yes','owner','바지락'],soy:['yes','owner','순두부'],egg:['yes','owner','날달걀'],pork:['yes','owner','다진 돼지고기']},log:[['ai','메뉴 이름으로 추정했어요','11.12'],['report','“양념에 새우젓을 넣는대요”','11.20'],['owner','김서현 사장님이 확인했어요','11.30']]},
 {rest:'jungang',id:'bibim',img:'bibimbap',ko:'돌솥비빔밥',en:'Stone-pot bibimbap',price:10000,ing:{egg:['yes','owner','달걀 프라이'],soy:['yes','owner','간장 양념'],wheat:['yes','owner','고추장'],sesame:['yes','owner','참기름'],beef:['yes','owner','소고기 볶음']},log:[['ai','메뉴 이름으로 추정했어요','11.12'],['owner','김서현 사장님이 확인했어요','11.30']]},
 {rest:'jungang',id:'kimchi',img:'kimchi',ko:'김치찌개',en:'Kimchi stew',price:9000,ing:{soy:['yes','owner','두부'],pork:['yes','ai','돼지고기'],shrimp:['unknown','ai','육수 정보 없음'],fish:['unknown','ai','멸치 육수일 수 있음']},log:[['ai','육수는 아직 확인 전이에요','11.12']]},
 {rest:'jungang',id:'dak',img:'dak',ko:'닭강정',en:'Dakgangjeong',price:8000,tool:'땅콩 토핑과 같은 집게를 써요',toolA:'peanut',ing:{chicken:['yes','owner','닭고기'],peanut:['yes','owner','땅콩 토핑'],treenut:['yes','owner','견과류 토핑'],wheat:['yes','owner','튀김옷'],soy:['yes','owner','간장 소스'],sesame:['yes','owner','깨 토핑']},log:[['report','“땅콩 가루를 뿌려줘요”','11.18'],['owner','김서현 사장님이 확인했어요','11.30']]},
 {rest:'jungang',id:'tendon',img:'tendon',ko:'텐동',en:'Tempura rice bowl',price:12000,fry:true,ing:{shrimp:['yes','ai','새우튀김'],wheat:['yes','ai','튀김옷'],egg:['yes','ai','튀김옷'],soy:['unknown','ai','덮밥 소스 · 시판'],peanut:['unknown','ai','튀김기 공유 확인 전'],squid:['unknown','ai','오징어튀김 포함 확인 전']},draft:true,log:[['ai','메뉴판 사진으로 초안을 만들었어요','12.1']]},
 {rest:'jungang',id:'doenjang',img:'doenjang',ko:'된장찌개',en:'Soybean paste stew',price:8000,ing:{soy:['yes','owner','된장'],clam:['yes','owner','바지락']},log:[['owner','김서현 사장님이 확인했어요','11.30']]},
 mk('soban','s1','비빔밥','Bibimbap',9000,'bibimbap',{egg:Y('달걀'),soy:Y('간장'),wheat:Y('고추장'),sesame:Y('참기름'),beef:Y('소고기')}),
 mk('soban','s2','된장찌개','Soybean paste stew',8000,'doenjang',{soy:Y('된장'),clam:Y('바지락')}),
 mk('soban','s3','해물파전','Seafood pancake',14000,null,{shrimp:Y('해물'),clam:Y('해물'),squid:Y('오징어'),wheat:Y('부침가루'),egg:Y('반죽')}),
 mk('soban','s4','콩나물국밥','Bean sprout soup',8000,null,{soy:Y('콩나물'),fish:U('육수 확인 전')}),
 mk('soban','s5','잡채','Japchae',11000,null,{soy:Y('간장'),sesame:Y('참기름'),beef:Y('소고기')}),
 mk('soban','s6','김치전','Kimchi pancake',12000,'kimchi',{wheat:Y('부침가루'),egg:Y('반죽'),shrimp:U('김치 젓갈 확인 전')}),
 mk('mtendon','t1','텐동','Tempura rice bowl',12000,'tendon',{shrimp:Y('새우튀김','ai'),wheat:Y('튀김옷','ai'),egg:Y('튀김옷','ai'),peanut:U('튀김기 공유'),squid:U('오징어튀김 포함 확인 전')},false),
 mk('mtendon','t2','에비동','Shrimp tempura bowl',13000,'tendon',{shrimp:Y('새우튀김','ai'),wheat:Y('튀김옷','ai'),egg:Y('튀김옷','ai')},false),
 mk('mtendon','t3','야채텐동','Vegetable tempura bowl',11000,null,{wheat:Y('튀김옷','ai'),egg:Y('튀김옷','ai'),shrimp:U('튀김기 공유')},false),
 mk('mtendon','t4','우동','Udon',8000,null,{wheat:Y('면','ai'),soy:Y('간장','ai'),fish:U('가쓰오 육수')},false),
 mk('bunsik','b1','떡볶이','Tteokbokki',5000,'tteok',{wheat:Y('밀떡'),soy:Y('고추장'),fish:Y('어묵')}),
 mk('bunsik','b2','김밥','Gimbap',4000,null,{egg:Y('달걀'),sesame:Y('참기름'),soy:Y('단무지'),pork:Y('햄')}),
 mk('bunsik','b3','순대','Sundae',5000,null,{soy:Y('당면'),wheat:Y('당면'),pork:Y('돼지 창자·선지')}),
 mk('bunsik','b4','모둠튀김','Fried snacks',5000,null,{wheat:Y('튀김옷'),egg:Y('튀김옷'),shrimp:Y('새우튀김'),squid:Y('오징어튀김')})],
 inbox:[{id:1,menu:'kimchi',from:'손님 제보',a:'shrimp',v:'yes',text:'“육수에 새우를 넣는다고 직원분이 말했어요”',time:'오늘 12:40'}],
 noti:[],fx:null,sheet:null,pin:null,hf:{safe:false,owner:false},cat:'추천',q:'',
 role:'app',app:'home',rest:'jungang',menu:null,filter:'all',rep:{a:'shrimp',v:'yes',text:''},loading:false,
 qr:{v:'language',lang:'en',my:['peanut'],ask:null},
 own:{v:'home',draft:null,tool:null,barcode:false,step:0,found:null}});
let S=BASE();try{const k=localStorage.getItem('allg-role');if(k)S.role=k;}catch(e){}
const won=n=>n.toLocaleString('ko-KR')+'원';
const M=id=>S.menus.find(m=>m.id===id);
const RM=r=>S.menus.filter(m=>m.rest===r&&(r!=='jungang'||!m.draft||S.role==='owner'));
const J=()=>S.menus.filter(m=>m.rest==='jungang'&&!m.draft);
function status(m,my){let st='safe',r=[];for(const a of my){const x=ING(m,a);if(x&&x[0]==='yes'){st='no';r.push([a,'yes']);}}
 if(st!=='no'){for(const a of my){const x=ING(m,a);if(x&&x[0]==='unknown'){st='check';r.push([a,'unk']);}if(m.toolA===a){st='check';r.push([a,'tool']);}}}
 const why=r.map(([a,k])=>k==='tool'?'교차접촉 주의':AL[a][0]+(k==='yes'?' 포함':' 확인 전'));
 const whyEn=r.map(([a,k])=>k==='tool'?'shared tools':AL[a][1]+(k==='yes'?' included':' not confirmed'));
 const note=r.filter(x=>x[1]==='yes').map(([a])=>ING(m,a)[2]).filter(Boolean);
 return {st,why,whyEn,note};}
const rstat=(rid,my=S.my)=>{const ms=RM(rid).filter(m=>!m.draft);const s=ms.map(m=>status(m,my).st);return {safe:s.filter(x=>x==='safe').length,check:s.filter(x=>x==='check').length,total:ms.length};};
const B={safe:['먹을 수 있어요','b-safe'],no:['포함','b-no'],check:['확인 필요','b-check']};
const BE={safe:['Safe','b-safe'],no:['Contains','b-no'],check:['Ask staff','b-check']};
const badge=(t,c)=>`<span class="bd ${c}">${t}</span>`;
const num=(k,v,fmt='')=>`<span data-num="${k}" data-v="${v}" data-f="${fmt}">${fmtN(v,fmt)}</span>`;
const fmtN=(v,f)=>f==='p'?Math.round(v).toLocaleString()+'P':Math.round(v).toLocaleString();
const sb=(dark)=>`<div class="sb" style="${dark?'color:#fff':''}"><span>9:41</span><svg width="62" height="12" viewBox="0 0 64 12" aria-hidden="true"><rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor"/><rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/><rect x="42" y="1" width="19" height="10" rx="3" fill="none" stroke="currentColor"/><rect x="44" y="3" width="15" height="6" rx="1.5" fill="currentColor"/></svg></div>`;
const nav=(t,back,right='',dark)=>`<div class="nav" style="${dark?'color:#fff':''}"><button class="ib" data-act="${back}" aria-label="뒤로">${ic(back.startsWith('close')?'x':'back')}</button><span>${t}</span><span class="ib">${right}</span></div>`;
const drawOK=(bg='var(--weak)',col='var(--act)',kind='check')=>`<div class="drawc" style="width:84px;height:84px;border-radius:42px;background:${bg};display:grid;place-items:center;color:${col}">${kind==='check'?`<svg width="44" height="44" viewBox="0 0 24 24"><path class="dp" d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`:ic('alert',44)}</div>`;
/* ---------- 손님 앱 ---------- */
function mapSvg(){let seed=11;const r=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
 let bl='';for(let y=-20;y<840;y+=34)for(let x=-30;x<420;x+=40){if(Math.abs(y-210)<14||Math.abs(x-170)<16)continue;const w=26+r()*10,h=20+r()*8;bl+=`<rect x="${x+r()*4}" y="${y+r()*4}" width="${w}" height="${h}" rx="3"/>`;}
 const poi=(x,y,t,c)=>`<g><circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#d5d9de"/><circle cx="${x}" cy="${y}" r="4" fill="${c}"/><text x="${x}" y="${y+21}" text-anchor="middle" font-size="10.5" fill="#8a929b" stroke="#f2f3f5" stroke-width="3" paint-order="stroke">${t}</text></g>`;
 const pin=(R)=>{const on=S.pin===R.id,st=rstat(R.id),dim=(S.hf.safe&&!st.safe)||(S.hf.owner&&!R.owner)||(S.cat!=='추천'&&S.cat!==R.cat);
  return `<g data-act="pin" data-r="${R.id}" class="pin ${on?'pinon':''}" style="cursor:pointer;opacity:${dim?.35:1};transition:opacity .3s"><circle cx="${R.x}" cy="${R.y}" r="${on?18:14}" fill="${on?'var(--act)':'#fff'}" stroke="${on?'#fff':'#c9ced4'}" stroke-width="3" style="filter:drop-shadow(0 2px 3px rgba(0,0,0,.2))"/><path transform="translate(${R.x-8} ${R.y-8}) scale(.67)" d="M7 2v8a3 3 0 0 0 3 3v9h2V2h-1v8H10V2H9v8H8V2zm10 0c-2 0-3.5 2.5-3.5 6s1.5 5 2.5 5.5V22h2V2z" fill="${on?'#fff':'#8b95a1'}"/>${st.safe?`<circle cx="${R.x+14}" cy="${R.y-13}" r="9" fill="${on?'#191f28':'var(--act)'}"/><text x="${R.x+14}" y="${R.y-9}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${st.safe}</text>`:''}<text x="${R.x}" y="${R.y+(on?34:29)}" text-anchor="middle" font-size="12" font-weight="700" fill="${on?'#0a84c6':'#4e5968'}" stroke="#fff" stroke-width="3.5" paint-order="stroke">${R.name}</text></g>`;};
 return `<svg viewBox="0 0 390 820" width="100%" height="100%" preserveAspectRatio="xMidYMin slice" style="position:absolute;inset:0" role="img" aria-label="내 근처 지도"><g data-act="mapbg">
 <rect width="390" height="820" fill="#f2f3f5"/><g fill="#e5e8eb">${bl}</g>
 <path d="M-10 300 C 90 280 150 260 260 190 S 380 120 410 110 L410 150 C 360 170 330 190 280 225 S 120 320 -10 340z" fill="#dcefe0"/>
 <path d="M-20 352 L420 138" stroke="#e0e3e7" stroke-width="22"/><path d="M-20 352 L420 138" stroke="#fff" stroke-width="18"/>
 <path d="M0 210H390M0 560H390M170 0V820M60 0 L140 820M300 0 L250 820" stroke="#fff" stroke-width="9"/><path d="M-20 700 C 120 650 260 690 420 620 L420 660 C 260 730 120 690 -20 740z" fill="#dcefe0"/>
 <path d="M-20 360 L420 146" stroke="#d6463c" stroke-width="5" opacity=".9"/>
 <rect x="196" y="236" width="60" height="22" rx="11" fill="#d6463c"/><text x="226" y="251" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">한강진</text>
 ${[[186,268,'1'],[262,226,'2'],[270,256,'3']].map(([x,y,t])=>`<rect x="${x}" y="${y}" width="14" height="16" rx="2" fill="#ffd43b" stroke="#e0b800"/><text x="${x+7}" y="${y+12}" text-anchor="middle" font-size="10" font-weight="700" fill="#5c4a00">${t}</text>`).join('')}
 <text x="345" y="150" text-anchor="middle" font-size="11" fill="#6f9b78" stroke="#dcefe0" stroke-width="3" paint-order="stroke">한남근린공원</text>
 <text x="176" y="40" font-size="10.5" fill="#9aa1a9" transform="rotate(90 176 40)">대사관로</text>
 ${poi(345,250,'카페','#c08a5a')}${poi(40,190,'주민센터','#8b95a1')}${poi(130,350,'약국','#4cb782')}${poi(60,500,'편의점','#4cb782')}${poi(320,470,'은행','#8b95a1')}${poi(210,620,'한남초','#c08a5a')}</g>
 <circle class="me" cx="196" cy="300" r="26" fill="#1e9beb" opacity=".14"/><circle cx="196" cy="300" r="8" fill="#1e9beb" stroke="#fff" stroke-width="3"/>
 ${RESTS.map(pin).join('')}</svg>`;}
const tabbar=(cur)=>`<div data-ind="tabs" class="tbar">${[['home','map','내 근처'],['search','search','검색'],['saved','bookmark','저장'],['my','user','내 정보']].map(([k,i,l])=>`<button data-act="tab" data-t="${k}" class="${cur===k?'on':''}">${ic(i,22)}${l}</button>`).join('')}</div>`;
const restRow=(R,i)=>{const st=rstat(R.id);return `<button class="row" data-act="openRest" data-r="${R.id}">${food(R.img,64)}<span class="t"><b>${R.name}</b><span class="mut">${R.cat} · ${R.dist} · 도보 ${R.walk}분</span><span class="tags">${st.safe?badge('<span>먹을 수 있는 메뉴 '+num('rs-'+R.id,st.safe)+'개</span>','b-safe'):''}${st.check?badge('확인 필요 '+st.check+'개','b-check'):''}${R.owner?`<span style="display:inline-flex;gap:4px;align-items:center">${seal(18)}<span class="mut">사장님 확인</span></span>`:'<span class="mut">AI 추정 정보</span>'}</span></span>${ic('chev',20,'var(--g400)')}</button>`;};
function appHome(){
 const pill=(t,on,act,k='')=>`<button data-act="${act}" data-k="${k}" class="mpill ${on?'on':''}">${t}</button>`;
 const list=RESTS.filter(R=>(S.cat==='추천'||R.cat===S.cat)&&(!S.hf.safe||rstat(R.id).safe)&&(!S.hf.owner||R.owner));
 const P=S.pin&&RR(S.pin),pst=P&&rstat(P.id);
 return `<div class="home ${S.hpos==='full'?'full':''}">
 <div class="hmap">${mapSvg()}</div>
 ${P?`<button class="pv" data-act="openRest" data-r="${P.id}">${food(P.img,56,12)}<span class="t" style="flex:1;text-align:left"><b style="display:block;font-size:16px">${P.name}</b><span class="mut" style="font-size:13px">${P.cat} · 도보 ${P.walk}분</span><span style="display:flex;gap:4px;margin-top:4px">${pst.safe?badge('먹을 수 있는 메뉴 '+pst.safe+'개','b-safe'):badge('먹을 수 있는 메뉴 없음','b-g')}</span></span>${ic('chev',20,'var(--g400)')}</button>`:
 `<button data-act="locate" aria-label="내 위치" class="fab"><svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="none" stroke="#191f28" stroke-width="2"/><circle cx="12" cy="12" r="2.5" fill="#191f28"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="#191f28" stroke-width="2"/></svg></button>`}
 <div class="hsh"><button class="hgrab" data-act="sheetToggle" aria-label="목록 펼치기"><i></i></button><div class="hlist" data-sc>
 <div data-ind="cat" class="ctabs">${['추천','한식','일식','분식'].map(t=>`<button data-act="cat" data-k="${t}" class="${S.cat===t?'on':''}">${t}</button>`).join('')}</div>
 <div style="display:flex;justify-content:space-between;align-items:baseline;margin-top:16px"><b style="font-size:19px">내 근처 식당 ${num('rcount',list.length)}곳</b><span class="mut">도보 10분 안</span></div>
 ${list.map(restRow).join('')||'<p class="mut" style="text-align:center;padding:30px 0">조건에 맞는 식당이 없어요</p>'}
 </div></div>
 <div class="htop"><div class="hbg"></div>${sb()}
 <div class="hsearch"><button data-act="tab" data-t="search" style="flex:1;display:flex;gap:10px;align-items:center;height:100%;text-align:left">${ic('search',22,'var(--g500)')}<span style="flex:1;color:var(--g400)">내 근처 식당·메뉴 검색</span></button><button data-act="tab" data-t="my" class="bd b-safe" style="padding:6px 10px">${ic('gift',15)} ${num('points',S.points,'p')}</button></div>
 <div class="hchips">${pill('내 알레르기 · '+(S.my.map(a=>AL[a][0]).join('·')||'없음')+' '+ic('chev',14),false,'sheet','allergy')}${pill(seal(16)+'사장님 확인',S.hf.owner,'hf','owner')}${pill((S.hf.safe?ic('check',15):'')+'먹을 수 있는 곳',S.hf.safe,'hf','safe')}</div></div>
 <button class="mapbtn" data-act="mapFull">${ic('map',18)}지도 보기</button>${tabbar('home')}</div>`;}
function appSearch(){return sb()+`<div style="display:flex;gap:6px;align-items:center;padding:4px 14px 10px"><button class="ib" data-act="tab" data-t="home" aria-label="뒤로" style="width:40px;height:40px;display:grid;place-items:center">${ic('back')}</button><label style="flex:1;height:46px;border-radius:14px;background:var(--g100);display:flex;gap:8px;align-items:center;padding:0 12px">${ic('search',20,'var(--g500)')}<input id="q" value="${S.q.replace(/"/g,'&quot;')}" placeholder="메뉴, 식당, ‘새우 없는’" autocomplete="off" style="flex:1;border:0;background:none;font:inherit;font-size:16px;outline:0;color:var(--g900)">${S.q?`<button data-act="qclear" aria-label="지우기" style="width:22px;height:22px;border-radius:11px;background:var(--g400);color:#fff;display:grid;place-items:center">${ic('x',14)}</button>`:''}</label></div>
 <div class="body" data-sc id="sres">${searchResults()}</div>`;}
function searchResults(){const q=S.q.trim();
 if(!q)return `<h3 style="margin-top:8px">이렇게 찾아보세요</h3><div class="chips">${['새우 없는','땅콩 없는','찌개','분식','텐동'].map(t=>`<button class="chip" data-act="qset" data-k="${t}">${ic('search',15,'var(--g500)')}${t}</button>`).join('')}</div>
 <h3>내 알레르기 기준으로 보여줘요</h3><div class="card grc" style="font-size:14px">${ic('alert',20,'var(--g500)')}<span>지금 기준: <b>${S.my.map(a=>AL[a][0]).join('·')||'없음'}</b> · 검색어에 ‘○○ 없는’을 붙이면 그 재료도 함께 빼요</span></div>`;
 const extra=REPK.filter(a=>q.includes(AL[a][0]+' 없')||q.includes(AL[a][0]+'없')||q.includes(AL[a][0]+' 빼')||q.includes(AL[a][0]+' 안'));
 let term=q;extra.forEach(a=>{term=term.replace(AL[a][0],'');});term=term.replace(/없는|없이|빼고|빼|안 들어간|메뉴|\s+/g,'').trim();
 const my=[...new Set([...S.my,...extra])];
 const rs=term?RESTS.filter(R=>R.name.includes(term)||R.cat.includes(term)):[];
 let ms=S.menus.filter(m=>!m.draft&&(!term||m.ko.includes(term)||RR(m.rest).cat.includes(term)||RR(m.rest).name.includes(term)));
 if(extra.length)ms=ms.filter(m=>status(m,my).st!=='no');
 const ord={safe:0,check:1,no:2};ms.sort((a,b)=>ord[status(a,my).st]-ord[status(b,my).st]);
 return `${extra.length?`<div class="card weakc" style="margin:4px 0 6px;font-size:14px">${ic('spark',20)}<span><b>${extra.map(a=>AL[a][0]).join('·')}</b>${josa(extra.map(a=>AL[a][0]).join('·'),'이','가').slice(-1)} 없는 메뉴를 찾았어요 · 내 알레르기 ${S.my.map(a=>AL[a][0]).join('·')}도 함께 뺐어요</span></div>`:''}
 ${rs.length?`<h3 style="margin-top:12px">식당 ${rs.length}</h3>${rs.map(restRow).join('')}`:''}
 <h3 style="margin-top:12px">메뉴 ${ms.length}</h3>
 ${ms.map(m=>{const s=status(m,my);return `<button class="row" data-act="openMenu" data-id="${m.id}">${thumb(m,56)}<span class="t"><b>${hl(m.ko,term)}</b><span class="mut">${RR(m.rest).name} · 도보 ${RR(m.rest).walk}분 · ${won(m.price)}</span><span style="display:block;margin-top:4px">${s.st==='no'?badge(s.why[0],'b-no'):badge(B[s.st][0],B[s.st][1])}</span></span>${ic('chev',20,'var(--g400)')}</button>`;}).join('')||'<p class="mut" style="text-align:center;padding:30px 0">찾는 메뉴가 없어요</p>'}`;}
const hl=(t,q)=>q&&t.includes(q)?t.replace(q,`<span style="color:var(--act)">${q}</span>`):t;
function appSaved(){const list=S.saved.map(RR);return sb()+`<div class="nav" style="padding:0 22px"><b style="font-size:22px">저장</b></div><div class="body" data-sc>
 ${list.length?list.map(restRow).join(''):`<div class="res" style="padding-top:90px">${ic('bookmark',56,'var(--g200)')}<b style="font-size:18px">저장한 가게가 없어요</b><span class="mut">식당 화면에서 ${ic('bookmark',14)} 를 누르면 여기에 모여요<br>사장님이 정보를 바꾸면 알려드려요</span><button class="sm" style="flex:none;margin-top:8px" data-act="tab" data-t="home">근처 식당 보기</button></div>`}
 </div>${tabbar('saved')}`;}
const CPN=[['c1','중앙식당 2,000원 할인',1000,'jungang'],['c2','소반 비빔밥 음료 1잔',800,'soban'],['c3','한남 분식 튀김 추가',500,'bunsik']];
function appMy(){return sb()+`<div class="nav" style="padding:0 22px"><b style="font-size:22px">내 정보</b></div><div class="body" data-sc>
 <div style="display:flex;gap:14px;align-items:center;margin:6px 0 18px"><span style="width:56px;height:56px;border-radius:28px;background:var(--weak);display:grid;place-items:center;color:var(--deep)">${ic('user',30)}</span><span><b style="font-size:19px;display:block">이수빈</b><span class="mut">제보 ${S.hist.filter(h=>h[0].includes('제보')).length}번 · 확인된 제보 ${S.hist.filter(h=>h[0].includes('확인')).length}번</span></span></div>
 <button class="card grc" style="width:100%;text-align:left" data-act="sheet" data-k="allergy"><span style="flex:1"><span class="mut" style="font-size:13px">내 알레르기</span><span class="chips" style="margin-top:6px;gap:6px">${S.my.map(a=>badge(AL[a][0],'b-f')).join('')||'<span class="mut">아직 없어요</span>'}</span></span>${ic('chev',20,'var(--g400)')}</button>
 <div style="background:linear-gradient(135deg,#1e9beb,#5bc2ff);color:#fff;border-radius:22px;padding:20px;margin-top:12px"><div style="font-size:14px;opacity:.9">내 포인트</div><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:32px;letter-spacing:-.02em">${num('points',S.points,'p')}</b>${ic('gift',34)}</div><div style="font-size:13px;opacity:.9">제보 100P · 사장님 확인 200P</div></div>
 ${S.coupons.length?`<h3>내 쿠폰</h3>${S.coupons.map(c=>`<div class="cpn"><div style="display:flex;justify-content:space-between;align-items:center"><b>${c[1]}</b>${badge('사용 가능','b-safe')}</div><div class="bars" aria-label="바코드"></div><div class="mut" style="font-size:12px;letter-spacing:.2em;text-align:center">8801 2412 ${c[0].toUpperCase()} 0042</div></div>`).join('')}`:''}
 <h3>포인트로 바꾸기</h3>${CPN.filter(c=>!S.coupons.find(x=>x[0]===c[0])).map(c=>`<div class="kv">${food(RR(c[3]).img,44,12)}<span class="t"><b style="display:block;font-size:15px">${c[1]}</b><span class="mut">${c[2].toLocaleString()}P</span></span><button class="sm ${S.points>=c[2]?'':'l'}" style="flex:none" data-act="redeem" data-k="${c[0]}">교환</button></div>`).join('')}
 <h3>포인트 내역</h3>${S.hist.slice(0,6).map(h=>`<div class="kv"><span class="t">${h[0]}<br><span class="mut">${h[1]}</span></span><b style="color:${h[2][0]==='-'?'var(--g700)':'var(--deep)'}">${h[2]}</b></div>`).join('')}
 </div>${tabbar('my')}`;}
function appRest(){const R=RR(S.rest);const head=sb()+nav(R.name,'goBack',`<button data-act="save" aria-label="저장" class="${S.saved.includes(R.id)?'bm on':'bm'}">${ic('bookmark')}</button>`);
 if(S.loading)return head+`<div class="body"><div class="sk" style="width:46%;height:28px;margin-top:8px"></div><div class="sk" style="width:62%;height:16px;margin-top:10px"></div><div class="sk" style="height:80px;margin-top:16px;border-radius:18px"></div><div class="sk" style="height:46px;margin-top:14px;border-radius:12px"></div>${[0,1,2].map(()=>`<div style="display:flex;gap:14px;margin-top:18px"><div style="flex:1"><div class="sk" style="width:30%;height:20px"></div><div class="sk" style="width:55%;height:20px;margin-top:8px"></div><div class="sk" style="width:40%;height:16px;margin-top:8px"></div></div><div class="sk" style="width:76px;height:76px;border-radius:14px"></div></div>`).join('')}</div>`;
 const rows=RM(R.id).filter(m=>!m.draft).map(m=>({m,s:status(m,S.my)}));const cnt=k=>rows.filter(r=>k==='all'||r.s.st===k).length;
 const list=rows.filter(r=>S.filter==='all'||r.s.st===S.filter);
 return head+`<div class="body" data-sc>
 <h2 style="margin-bottom:2px">${R.name}</h2><div class="mut">${R.cat} · 도보 ${R.walk}분 · 메뉴 ${rows.length}개</div>
 ${R.owner?`<div class="card weakc" style="margin-top:14px">${seal(34)}<span><b style="display:block">사장님이 ${R.owner}에 확인했어요</b><span style="font-size:13px">확인 전 정보는 따로 표시해요</span></span></div>`:`<div class="card orc" style="margin-top:14px">${ic('spark',28)}<span><b style="display:block">아직 사장님이 확인하지 않았어요</b><span style="font-size:13px">메뉴판 사진으로 AI가 추정한 정보예요</span></span></div>`}
 <div class="seg" data-ind="rf">${[['all','전체'],['safe','먹을 수 있음'],['check','확인 필요']].map(([k,l])=>`<button class="${S.filter===k?'on':''}" data-act="filter" data-k="${k}">${l} ${cnt(k)}</button>`).join('')}</div>
 ${list.map(({m,s})=>`<button class="row" data-act="openMenu" data-id="${m.id}"><span class="t">${s.st==='no'?badge(s.why[0],'b-no'):badge(B[s.st][0],B[s.st][1])}<b style="margin-top:6px">${m.ko}</b><span class="mut">${s.st==='no'?(s.note.join(' · ')||s.why.join(' · ')):s.why.length?s.why.join(' · '):'내 알레르기 성분 없음'}</span><span style="display:block;font-weight:700;color:var(--g700);margin-top:2px">${won(m.price)}</span></span>${thumb(m,76)}</button>`).join('')||'<p class="mut" style="padding:30px 0;text-align:center">이 조건에 맞는 메뉴가 없어요</p>'}
 </div><div class="cta"><button class="btn" data-act="filter" data-k="${S.filter==='safe'?'all':'safe'}">${S.filter==='safe'?'전체 메뉴 보기':'먹을 수 있는 메뉴만 보기'}</button></div>`;}
function appMenu(){const m=M(S.menu),s=status(m,S.my);const mine=S.my.filter(a=>ING(m,a)||m.toolA===a),others=Object.keys(m.ing).filter(a=>!S.my.includes(a));
 const hit=S.my.filter(a=>ING(m,a)&&ING(m,a)[0]==='yes');
 const box=s.st==='no'?['redc','alert',josa(hit.map(a=>AL[a][0]).join('·'),'이','가')+' 들어가요',ING(m,hit[0])[2]||'다른 메뉴를 골라 주세요']:s.st==='check'?['orc','alert','확인이 필요해요',s.why.join(' · ')]:['weakc','check','내 알레르기 성분이 없어요',m.log.some(l=>l[0]==='owner')?'사장님이 확인한 정보예요':'AI가 추정한 정보예요'];
 const kv=(a)=>{const x=ING(m,a);const v=x?x[0]:'no';const col=v==='yes'?'var(--red)':v==='unknown'?'var(--or)':'var(--deep)';return `<div class="kv"><span class="t" style="font-weight:${S.my.includes(a)?700:400}">${AL[a][0]} <span class="mut" style="font-weight:400">${x&&x[2]?'· '+x[2]:''}</span></span><b style="color:${col};font-size:15px">${v==='yes'?'들어가요':v==='unknown'?'확인 전':'안 들어가요'}</b></div>`;};
 return sb()+nav(m.ko,'goBack')+`<div class="body" data-sc>
 <div class="hero">${m.img?`<img src="img/${m.img}.jpg?v=2" alt="${m.ko}">`:`<div style="height:100%;display:grid;place-items:center;background:${TILE[m.ko.charCodeAt(0)%TILE.length][0]};color:${TILE[m.ko.charCodeAt(0)%TILE.length][1]};font-size:64px;font-weight:800">${m.ko[0]}</div>`}</div>
 <div style="margin-top:18px">${s.st==='no'?badge('포함','b-no'):badge(B[s.st][0],B[s.st][1])}</div><h2 style="margin-bottom:0">${m.ko}</h2><div style="font-weight:500;color:var(--g700)">${RR(m.rest).name} · ${won(m.price)}</div>
 <div class="card ${box[0]}" style="margin-top:16px">${ic(box[1],24)}<span><b style="display:block">${box[2]}</b><span style="font-size:14px">${box[3]}</span></span></div>
 ${s.st==='check'?`<button class="card grc" style="width:100%;margin-top:10px;text-align:left" data-act="ask">${ic('people',22,'var(--deep)')}<span style="flex:1"><b style="display:block;color:var(--deep)">직원에게 바로 물어보기</b><span style="font-size:13px">질문 화면을 만들어 드려요 · 답변은 사장님께 전달돼요</span></span>${ic('chev',20,'var(--g400)')}</button>`:''}
 <h3>알레르기 성분</h3><div class="mut">내 기준을 먼저 보여드려요</div>${mine.map(kv).join('')}${others.map(kv).join('')}
 ${m.tool?`<h3>조리도구</h3><div class="kv"><span class="t">${m.tool}</span>${badge('교차접촉 주의','b-check')}</div>`:''}
 <h3>정보는 이렇게 모였어요</h3>${m.log.map(([k,t,d])=>`<div class="tl"><span class="dot" style="${k==='owner'?'background:#e3fbef':''}">${k==='owner'?seal(26):ic(SRC[k][1],20,SRC[k][2])}</span><span><b style="display:block;color:${k==='owner'?'#00a862':'inherit'}">${SRC[k][0]}</b><span class="mut">${t}${d?' · '+d:''}</span></span></div>`).join('')}
 </div><div class="cta"><button class="btn light" data-act="openReport">정보가 달라요</button><button class="btn" data-act="save">${S.saved.includes(m.rest)?'저장한 가게예요':'가게 저장하기'}</button></div>`;}
function appAsk(){const m=M(S.menu);const as=S.my.filter(a=>(ING(m,a)&&ING(m,a)[0]==='unknown')||m.toolA===a);const nm=as.map(a=>AL[a][0]).join('·');
 return sb()+nav('직원에게 묻기','closeAsk')+`<div class="body">
 <div style="display:flex;gap:8px;align-items:center;color:var(--deep);font-weight:700;margin:2px 0 14px">${ic('people',20)} 이 화면을 직원에게 보여주세요</div>
 <div style="background:var(--weak);border-radius:22px;padding:22px">${badge(m.ko,'b-f')}<div class="big" style="margin:14px 0">저는 ${S.my.map(a=>AL[a][0]).join('·')} 알레르기가 있어요.<br>${m.ko}에 ${josa(nm,'이','가')} 들어가나요?${m.toolA&&S.my.includes(m.toolA)?'<br>같은 조리도구를 쓰나요?':''}</div><div style="border-top:1px solid #fff;padding-top:12px;font-size:14px;color:var(--deep)">I have a ${S.my.map(a=>AL[a][1].toLowerCase()).join(' and ')} allergy. Does the ${m.en.toLowerCase()} contain ${as.map(a=>AL[a][1].toLowerCase()).join(' or ')}?</div></div>
 <h3>직원 답변</h3><div style="display:flex;gap:8px"><button class="btn light" data-act="askAns" data-v="yes">들어가요</button><button class="btn" data-act="askAns" data-v="no">안 들어가요</button></div>
 <div class="card grc" style="margin-top:14px;font-size:13px">${seal(22)}<span>답변은 사장님 확인 요청으로 함께 전달되고 제보 포인트 100P를 드려요</span></div></div>`;}
function appReport(){const m=M(S.menu),r=S.rep;
 return sb()+nav('정보 제보','closeReport')+`<div class="body"><div class="mut">${RR(m.rest).name} · ${m.ko}</div><h2>어떤 성분이 달라요?</h2>
 <div class="chips">${REPK.map(a=>`<button class="chip ${r.a===a?'on':''}" data-act="repA" data-a="${a}">${AL[a][0]}</button>`).join('')}</div>
 <div class="seg" data-ind="rv" style="margin-top:16px">${[['yes','들어가요'],['no','안 들어가요']].map(([k,l])=>`<button class="${r.v===k?'on':''}" data-act="repV" data-k="${k}">${l}</button>`).join('')}</div>
 <h3>어디서 알게 됐나요?</h3><textarea id="repText" placeholder="예: 직원분이 양념에 새우젓을 넣는다고 했어요">${r.text}</textarea>
 <div class="card weakc" style="margin-top:16px">${ic('gift',28)}<span><b style="display:block">제보하면 100P를 드려요</b><span style="font-size:13px">사장님이 확인하면 200P를 더 드려요</span></span></div>
 </div><div class="cta"><button class="btn" data-act="sendReport">제보 보내기</button></div>`;}
function appDone(){return sb()+`<div class="body"><div class="res">${drawOK()}<h2 style="margin:6px 0 0">제보가 접수됐어요</h2><div style="color:var(--g700)">사장님이 확인하면 메뉴 정보에 반영되고<br>200P를 더 드려요</div>
 <div class="pts"><div class="mut">내 포인트</div><div style="display:flex;align-items:center;justify-content:space-between"><b style="font-size:30px">${num('points',S.points,'p')}</b>${badge('+100P','b-f')}</div>
 ${S.hist.slice(0,3).map(h=>`<div style="display:flex;justify-content:space-between;padding:10px 0;border-top:1px solid var(--g200);margin-top:8px"><span>${h[0]}<br><span class="mut">${h[1]}</span></span><b style="color:var(--deep)">${h[2]}</b></div>`).join('')}</div></div></div>
 <div class="cta" style="flex-direction:column"><button class="btn" data-act="doneBack">확인</button><button class="btn light" data-act="goRole" data-r="owner">사장님 화면에서 확인해 보기</button></div>`;}
function sheetAllergy(){return `<div class="sheet-bg" data-act="closeSheet"></div><div class="sheet" role="dialog" aria-label="내 알레르기"><div class="grab"><i></i></div>
 <b style="font-size:21px;display:block">못 먹는 재료를 골라 주세요</b><div class="mut" style="margin:4px 0 14px">고르는 즉시 지도와 메뉴 숫자가 바뀌어요</div>
 <div class="chips">${nutChips(S.my,'myA',a=>AL[a][0])}</div>
 <div class="card grc" style="margin-top:16px;font-size:14px">${ic('map',20,'var(--g500)')}<span>근처에서 먹을 수 있는 메뉴 <b style="color:var(--deep)">${num('allsafe',RESTS.reduce((s,R)=>s+rstat(R.id).safe,0))}개</b></span></div>
 <button class="btn" style="width:100%;margin-top:14px" data-act="closeSheet">완료</button></div>`;}
/* ---------- 테이블 QR ---------- */
const L=(en,ko)=>S.qr.lang==='en'?en:ko;
function qrLanguage(){const notice=!!S.qr.languageNotice;return sb()+`<div class="url">allg.kr/jungang</div><div class="body" data-sc ${notice?'inert':''} style="padding-top:20px;padding-bottom:32px">
 <div class="mut">중앙식당 · Jungang Sikdang</div>
 <div style="width:56px;height:56px;border-radius:18px;background:var(--weak);display:grid;place-items:center;margin:24px 0 18px">${ic('globe',28,'var(--deep)')}</div>
 <h2 style="font-size:26px;margin-bottom:8px">Choose your language</h2><p class="mut" style="font-size:16px;margin:0 0 22px">언어를 선택해 주세요</p>
 <div style="display:grid;gap:10px">${[['ko','한국어','Korean'],['en','English','English'],['ja','日本語','Japanese'],['zh','中文','Chinese'],['vi','Tiếng Việt','Vietnamese'],['th','ไทย','Thai'],['es','Español','Spanish'],['fr','Français','French'],['ar','العربية','Arabic']].map(([k,label,sub])=>`<button class="card grc" style="width:100%;text-align:left;padding:16px 18px" data-act="qrLang" data-k="${k}" lang="${k}"><span style="flex:1"><b style="display:block;font-size:19px" ${k==='ar'?'dir="rtl"':''}>${label}</b>${k!=='en'?`<span class="mut" lang="en">${sub}</span>`:''}</span>${ic('chev',22,'var(--g400)')}</button>`).join('')}</div>
 </div>${notice?`<div style="position:absolute;inset:0;z-index:30;background:rgba(25,31,40,.45);display:flex;align-items:center;justify-content:center;padding:24px"><div role="dialog" aria-modal="true" aria-labelledby="qr-language-title" aria-describedby="qr-language-description" style="width:100%;max-width:320px;background:#fff;border-radius:24px;padding:26px 22px 22px;box-shadow:0 12px 40px rgba(0,0,0,.16)">
 <div style="width:48px;height:48px;border-radius:16px;background:var(--weak);display:grid;place-items:center;margin-bottom:18px">${ic('globe',25,'var(--deep)')}</div>
 <h2 id="qr-language-title" style="font-size:20px;margin:0 0 12px">아직 준비 중인 언어예요</h2>
 <p id="qr-language-description" style="font-size:15px;line-height:1.65;color:var(--g700);margin:0 0 22px">현재는 한국어와 영어만<br>테스트할 수 있어요.<span lang="en" style="display:block;font-size:13px;color:var(--g500);margin-top:10px">This demo is available in Korean and English.</span></p>
 <button class="btn" style="width:100%;height:50px;min-height:50px;font-size:16px" data-act="qrCloseLanguageNotice">확인 / OK</button>
 </div></div>`:''}`;}
function qrSelect(){const q=S.qr;return sb()+`<div class="url">allg.kr/jungang</div><div class="nav"><button class="ib" data-act="qrChooseLanguage" aria-label="${L('Back to language selection','언어 선택으로 돌아가기')}">${ic('back')}</button><span>${L('Select your allergies','알레르기 선택')}</span><span class="ib" aria-hidden="true"></span></div><div class="body">
 <div class="mut">Jungang Sikdang · 중앙식당</div><h2 style="font-size:26px">${L('What can’t you eat?','못 먹는 재료를 골라 주세요')}</h2><div style="color:var(--g700)">${L('No app, no sign-up. Nothing is saved.','앱 설치도 가입도 필요 없어요. 저장하지 않아요.')}</div>
 <button class="chip" style="margin-top:18px" data-act="qrChooseLanguage">${ic('globe',18)}${L('English · Change language','한국어 · 언어 변경')}</button>
 <h3>${L('Select your allergies','내 알레르기')}</h3><div class="chips">${nutChips(q.my,'qrA',a=>L(AL[a][1],AL[a][0]))}</div>
 <div class="card grc" style="margin-top:18px;font-size:13px">${ic('globe',20,'var(--g600)')}<span>${L('Each ingredient is listed once, combining Korea, EU, US and Japan labeling lists.','한국·EU·미국·일본 표시 기준을 합쳐 재료마다 한 번씩만 보여줘요.')}</span></div>
 </div><div class="cta"><button class="btn" data-act="qrGo" ${q.my.length?'':'disabled'}>${L('Show my menu','내 메뉴 보기')}</button></div>`;}
function qrMenu(){const q=S.qr,rows=J().map(m=>({m,s:status(m,q.my)}));const c=k=>rows.filter(r=>r.s.st===k).length;
 return sb()+`<div class="url">allg.kr/jungang</div><div class="body" data-sc>
 <div style="display:flex;justify-content:space-between;align-items:flex-end"><div><h2 style="margin-bottom:4px">${L('Menu for you','내 메뉴')}</h2><div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span class="mut">${L('Avoiding','피하는 재료')}</span>${q.my.map(a=>badge(L(AL[a][1],AL[a][0]),'b-f')).join('')}</div></div><button style="color:var(--deep);font-weight:700" data-act="qrBack">${L('Change','바꾸기')}</button></div>
 <div class="sum"><div class="weakc"><b>${num('q-safe',c('safe'))}</b>${L('Safe','먹을 수 있어요')}</div><div class="orc"><b>${num('q-check',c('check'))}</b>${L('Ask staff','확인 필요')}</div><div class="redc"><b>${num('q-no',c('no'))}</b>${L('Contains','포함')}</div></div>
 ${rows.map(({m,s})=>`<button class="row" data-act="qrInfo" data-id="${m.id}">${thumb(m,60)}<span class="t"><b>${L(m.en,m.ko)}</b><span class="mut">${L(m.ko,m.en)} · ${s.why.length?L(s.whyEn.join(', '),s.why.join(', ')):L('None of yours listed','내 알레르기 성분 없음')}</span><span style="display:block;margin-top:4px">${badge(L(BE[s.st][0],B[s.st][0]),BE[s.st][1])}</span></span>${ic('chev',20,'var(--g400)')}</button>`).join('')}
 </div><div class="cta"><button class="btn" data-act="qrAskFirst" ${c('check')?'':'disabled'}>${c('check')?L('Ask staff about '+c('check')+' item'+(c('check')>1?'s':''),'확인 필요한 메뉴 직원에게 묻기'):L('Nothing to ask','물어볼 메뉴가 없어요')}</button></div>`;}
function qrDetail(){const q=S.qr,m=M(q.det),s=status(m,q.my);const mine=q.my.filter(a=>ING(m,a)||m.toolA===a),others=Object.keys(m.ing).filter(a=>!q.my.includes(a));
 const hit=q.my.filter(a=>ING(m,a)&&ING(m,a)[0]==='yes');
 const box=s.st==='no'?['redc','alert',L('Contains '+hit.map(a=>AL[a][1].toLowerCase()).join(' and '),josa(hit.map(a=>AL[a][0]).join('·'),'이','가')+' 들어가요'),L('Please choose another dish',ING(m,hit[0])[2])]:s.st==='check'?['orc','alert',L('Ask staff before ordering','주문 전에 직원에게 확인해요'),L(s.whyEn.join(', '),s.why.join(' · '))]:['weakc','check',L('None of your allergens','내 알레르기 성분이 없어요'),L('Checked by the owner','사장님이 확인한 정보예요')];
 const kv=a=>{const x=ING(m,a);const v=x?x[0]:'no';const col=v==='yes'?'var(--red)':v==='unknown'?'var(--or)':'var(--deep)';return `<div class="kv"><span class="t" style="font-weight:${q.my.includes(a)?700:400}">${L(AL[a][1],AL[a][0])}${q.lang==='ko'&&x&&x[2]?` <span class="mut" style="font-weight:400">· ${x[2]}</span>`:''}</span><b style="color:${col};font-size:15px">${v==='yes'?L('Contains','들어가요'):v==='unknown'?L('Not confirmed','확인 전'):L('Not included','안 들어가요')}</b></div>`;};
 return sb()+`<div class="url">allg.kr/jungang</div>`+nav(L(m.en,m.ko),'qrMenu')+`<div class="body" data-sc>
 <div class="hero" style="height:210px">${m.img?`<img src="img/${m.img}.jpg?v=2" alt="">`:`<div style="height:100%;display:grid;place-items:center;background:${TILE[m.ko.charCodeAt(0)%TILE.length][0]};font-size:60px;font-weight:800;color:${TILE[m.ko.charCodeAt(0)%TILE.length][1]}">${m.ko[0]}</div>`}</div>
 <div style="margin-top:18px">${badge(L(BE[s.st][0],B[s.st][0]),BE[s.st][1])}</div><h2 style="margin-bottom:0">${L(m.en,m.ko)}</h2><div style="font-weight:500;color:var(--g700)">${L(m.ko,m.en)} · ${won(m.price)}</div>
 <div class="card ${box[0]}" style="margin-top:16px">${ic(box[1],24)}<span><b style="display:block">${box[2]}</b><span style="font-size:14px">${box[3]}</span></span></div>
 <h3>${L('Allergens','알레르기 성분')}</h3><div class="mut">${L('Yours are shown first','내 기준을 먼저 보여드려요')}</div>${mine.map(kv).join('')}${others.map(kv).join('')}
 ${m.tool?`<h3>${L('Cookware','조리도구')}</h3><div class="kv"><span class="t">${L('Shared with other dishes',m.tool)}</span>${badge(L('Cross-contact','교차접촉 주의'),'b-check')}</div>`:''}
 <button class="card grc" style="width:100%;margin-top:18px;text-align:left" data-act="qrRep">${ic('people',22,'var(--g600)')}<span style="flex:1"><b style="display:block">${L('Something looks wrong?','정보가 달라요')}</b><span style="font-size:13px;color:var(--g600)">${L('Tell the owner what staff told you · no sign-up','직원에게 들은 내용을 사장님께 알려 주세요 · 가입 없이')}</span></span>${ic('chev',18,'var(--g400)')}</button>
 </div><div class="cta">${s.st==='check'?`<button class="btn light" data-act="qrMenu">${L('Back','돌아가기')}</button><button class="btn" data-act="qrAsk" data-id="${m.id}">${L('Ask staff','직원에게 묻기')}</button>`:`<button class="btn light" data-act="qrMenu">${L('Back to menu','메뉴로 돌아가기')}</button>`}</div>`;}
function qrStaff(){const q=S.qr,m=M(q.ask);const as=q.my.filter(a=>(ING(m,a)&&ING(m,a)[0]==='unknown')||m.toolA===a);const nm=as.map(a=>AL[a][0]).join('·');const en=as.map(a=>AL[a][1].toLowerCase()).join(' or ');
 return sb()+`<div class="url">allg.kr/jungang</div><div class="body">
 <div style="display:flex;gap:8px;align-items:center;color:var(--deep);font-weight:700;margin:6px 0 14px">${ic('people',20)} ${L('Show this screen to the staff','이 화면을 직원에게 보여주세요')}</div>
 <div style="background:var(--weak);border-radius:22px;padding:22px">${badge(m.ko,'b-f')}<div class="big" style="margin:14px 0">저는 ${q.my.map(a=>AL[a][0]).join('·')} 알레르기가 있어요.<br>${m.ko}에 ${josa(nm,'이','가')} 들어가나요?${m.toolA&&q.my.includes(m.toolA)?'<br>같은 조리도구를 쓰나요?':''}</div><div style="border-top:1px solid #fff;padding-top:12px;font-size:14px;color:var(--deep)">I have a ${q.my.map(a=>AL[a][1].toLowerCase()).join(' and ')} allergy. Does the ${m.en.toLowerCase()} contain ${en}?</div></div>
 <h3>직원 답변</h3><div style="display:flex;gap:8px"><button class="btn light" data-act="staff" data-v="yes">들어가요</button><button class="btn" data-act="staff" data-v="no">안 들어가요</button></div>
 <div class="card grc" style="margin-top:14px;font-size:13px">${seal(22)}<span>답변은 사장님 확인 요청으로 함께 전달돼요</span></div>
 </div><div class="cta"><button class="btn light" data-act="qrMenu">${L('Back to menu','메뉴로 돌아가기')}</button></div>`;}
function qrReport(){const q=S.qr,m=M(q.det),r=q.rep;
 return sb()+`<div class="url">allg.kr/jungang</div>`+nav(L('Report','정보 제보'),'closeQrRep')+`<div class="body"><div class="mut">${L(m.en,m.ko)} · ${L('Jungang Sikdang','중앙식당')}</div><h2>${L('Which ingredient is different?','어떤 성분이 달라요?')}</h2>
 <div class="chips">${REPK.map(a=>`<button class="chip ${r.a===a?'on':''}" data-act="qrRepA" data-a="${a}">${L(AL[a][1],AL[a][0])}</button>`).join('')}</div>
 <div class="seg" data-ind="qrv" style="margin-top:16px">${[['yes',L('It’s in this dish','들어가요')],['no',L('It’s not in it','안 들어가요')]].map(([k,l])=>`<button class="${r.v===k?'on':''}" data-act="qrRepV" data-k="${k}">${l}</button>`).join('')}</div>
 <h3>${L('How do you know? (optional)','어디서 알게 됐나요? (선택)')}</h3><textarea id="qrRepText" placeholder="${L('e.g. Staff said the sauce has peanuts','예: 직원분이 소스에 땅콩이 들어간대요')}">${r.text}</textarea>
 <div class="card grc" style="margin-top:16px;font-size:13px">${seal(22)}<span>${L('No sign-up needed. It shows on the menu after the owner checks it.','가입 없이 보낼 수 있어요. 사장님이 확인한 뒤 메뉴 정보에 반영돼요.')}</span></div>
 </div><div class="cta"><button class="btn" data-act="qrRepSend">${L('Send to owner','사장님께 보내기')}</button></div>`;}
function qrRepDone(){const q=S.qr,m=M(q.det);return sb()+`<div class="url">allg.kr/jungang</div><div class="body"><div class="res">${drawOK()}
 <h2 style="margin:6px 0 0">${L('Thanks for letting us know','알려 주셔서 고마워요')}</h2>
 <div style="color:var(--g700)">${L('We sent it to the owner. Once checked, the menu info is updated for everyone.','사장님께 전달했어요. 사장님이 확인하면 모든 손님에게 반영돼요.')}</div>
 <div class="card grc" style="margin-top:12px;text-align:left">${thumb(m,48)}<span><b style="display:block">${L(m.en,m.ko)}</b><span class="mut">${L('Guest report · waiting for owner','손님 제보 · 사장님 확인 대기')}</span></span></div></div></div>
 <div class="cta" style="flex-direction:column"><button class="btn" data-act="qrMenu">${L('Back to menu','메뉴로 돌아가기')}</button><button class="btn light" data-act="goRole" data-r="owner">사장님 화면으로 가기</button></div>`;}
function qrDone(){const q=S.qr,m=M(q.ask);const yes=q.ans==='yes';return sb()+`<div class="url">allg.kr/jungang</div><div class="body"><div class="res">
 ${yes?drawOK('var(--redW)','var(--red)','alert'):drawOK()}
 <h2 style="margin:6px 0 0">${yes?L('Better skip this one','이 메뉴는 피하는 게 좋아요'):L('Staff says it’s free of it','직원이 안 들어간다고 했어요')}</h2>
 <div style="color:var(--g700)">${L('The answer was sent to the owner. It shows as confirmed once the owner checks it.','답변을 사장님께 보냈어요. 사장님이 확인하면 확정 정보로 바뀌어요.')}</div>
 <div class="card grc" style="margin-top:12px;text-align:left">${thumb(m,48)}<span><b style="display:block">${L(m.en,m.ko)}</b><span class="mut">${L('Staff answer · waiting for owner','직원 답변 · 사장님 확인 대기')}</span></span></div></div></div>
 <div class="cta" style="flex-direction:column"><button class="btn" data-act="qrMenu">${L('Back to menu','메뉴로 돌아가기')}</button><button class="btn light" data-act="goRole" data-r="owner">사장님 화면으로 가기</button></div>`;}
/* ---------- 사장님 ---------- */
const JM=()=>S.menus.filter(m=>m.rest==='jungang');
function ownHome(){const drafts=JM().filter(m=>m.draft),d=drafts.length,n=S.inbox.filter(r=>M(r.menu).rest==='jungang').length,ok=JM().filter(m=>!m.draft&&Object.values(m.ing).every(x=>x[1]==='owner')).length;
 return sb()+`<div class="nav" style="padding:0 22px"><b style="font-size:20px">중앙식당 ▾</b><span style="display:flex;gap:6px;align-items:center">${seal(24)}<span class="bd b-g">사장님</span></span></div><div class="body" data-sc>
 <h2>서현 사장님,<br>${n+d?`확인할 일이 ${num('todo',n+d)}개 있어요`:'오늘 확인할 일을 다 했어요'}</h2>
 <div style="border:1px solid var(--g200);border-radius:20px;padding:4px 18px">
 <button class="row" style="border-bottom:1px solid var(--g200)" data-act="ownInbox"><span class="dot" style="width:42px;height:42px;border-radius:21px;background:var(--g100);display:grid;place-items:center;color:var(--g600)">${ic('people',22)}</span><span class="t"><b style="font-size:16px">손님 제보 · 직원 답변</b><span class="mut">${n?[...new Set(S.inbox.map(r=>M(r.menu).ko))].join(' · '):'새 제보가 없어요'}</span></span>${badge(n+'건',n?'b-check':'b-g')}${ic('chev',18,'var(--g400)')}</button>
 <button class="row" style="border:0" data-act="ownDraft"><span class="dot" style="width:42px;height:42px;border-radius:21px;background:var(--g100);display:grid;place-items:center;color:var(--g600)">${ic('spark',22)}</span><span class="t"><b style="font-size:16px">AI 초안</b><span class="mut">${d?drafts.map(m=>m.ko).join(' · '):'모두 확인했어요'}</span></span>${badge(d+'건',d?'b-safe':'b-g')}${ic('chev',18,'var(--g400)')}</button></div>
 <button class="scanc" data-act="ownScan"><span style="flex:1;text-align:left"><b style="display:block;font-size:17px">메뉴판 찍고 메뉴 추가하기</b><span style="font-size:13px;opacity:.9">사진 한 장이면 AI가 재료까지 정리해요</span></span><span class="camb">${ic('camera',26)}</span></button>
 <label class="upl">${ic('clip',22,'var(--deep)')}<span style="flex:1"><b style="display:block">메뉴판 파일 올리기</b><span class="mut" style="font-size:13px">사진·이미지·PDF 모두 돼요</span></span>${ic('chev',18,'var(--g400)')}<input type="file" class="mf" accept="image/*,.pdf,application/pdf" hidden></label>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px"><div style="background:var(--g50);border-radius:16px;padding:16px"><b style="font-size:24px;color:var(--deep)">${num('asked',42+S.inbox.length)}번</b><div class="mut" style="font-size:13px">이번 주 대신 답한<br>알레르기 문의</div></div><div style="background:var(--g50);border-radius:16px;padding:16px"><b style="font-size:24px">${num('okm',ok)}/${JM().length}</b><div class="mut" style="font-size:13px">확인된 메뉴</div><div class="prog"><i data-prog="okm" data-v="${Math.round(ok/JM().length*100)}"></i></div></div></div>
 <div class="card weakc" style="margin-top:12px">${ic('qr',30)}<span><b style="display:block">테이블 QR 16개 연결됨</b><span style="font-size:13px">메뉴를 고치면 QR에 바로 반영돼요</span></span></div>
 </div><div class="tabbar"><span class="on">${ic('home')}홈</span><span>${ic('list')}메뉴</span><span>${ic('qr')}QR</span><span>${ic('user')}설정</span></div>`;}
function ownInbox(){const list=S.inbox.filter(r=>M(r.menu).rest==='jungang');return sb()+nav('손님 제보','ownHome')+`<div class="body" data-sc>
 <div class="card grc" style="font-size:13px">${seal(22)}<span>맞다고 확인하면 메뉴 정보에 바로 반영되고 제보한 손님에게 200P가 지급돼요</span></div>
 ${list.length?list.map(r=>{const m=M(r.menu);return `<div class="icard" style="border:1px solid var(--g200);border-radius:20px;padding:18px;margin-top:14px"><div style="display:flex;gap:12px;align-items:center">${thumb(m,44)}<span><b style="display:block">${m.ko}</b><span class="mut">${r.from} · ${r.time}</span></span></div>
 <div style="background:var(--g50);border-radius:12px;padding:12px 14px;margin:12px 0;font-weight:500">${r.text}<br><span class="mut">${AL[r.a][0]} ${r.v==='yes'?'들어가요':'안 들어가요'}</span></div>
 <div style="display:flex;gap:8px"><button class="sm l" data-act="rej" data-i="${r.id}">아니에요</button><button class="sm" data-act="acc" data-i="${r.id}">맞아요, 반영</button></div></div>`;}).join(''):`<div class="res" style="padding-top:70px">${drawOK()}<b style="font-size:19px">새 제보를 모두 확인했어요</b><span class="mut">손님 화면에 바로 반영됐어요</span></div>`}
 </div>`;}
function ownDraft(){const m=JM().find(x=>x.draft);if(!m)return ownHome();const o=S.own;if(!o.draft||o.draftId!==m.id){o.draftId=m.id;o.draft={};o.tool=null;o.barcode=false;for(const [a,x] of Object.entries(m.ing))o.draft[a]=x[0]==='yes';}
 const total=JM().length,done=JM().filter(x=>!x.draft).length;
 const rows=Object.entries(m.ing).map(([a,x])=>`<div class="kv"><button class="check ${o.draft[a]?'on':''}" data-act="dChk" data-a="${a}" aria-label="${AL[a][0]}">${o.draft[a]?ic('check',16,'#fff'):''}</button><span class="t"><b style="display:block">${AL[a][0]}</b><span class="mut">${x[2]}</span></span>${a==='soy'&&m.id==='tendon'&&!o.barcode?`<button class="bd b-safe" style="padding:8px 10px" data-act="barcode">${ic('barcode',16)} 바코드로 불러오기</button>`:badge(a==='soy'&&o.barcode?'푸드QR':'AI 예상',a==='soy'&&o.barcode?'b-safe':'b-g')}</div>`).join('');
 const need=m.fry&&!o.tool;
 return sb()+nav('메뉴 확인','ownHome',`<span class="mut">${done+1}/${total}</span>`)+`<div class="prog" style="margin:0;border-radius:0"><i data-prog="draftp" data-v="${Math.round((done+1)/total*100)}"></i></div><div class="body" data-sc>
 <div style="display:flex;gap:14px;align-items:center;margin-top:18px">${thumb(m,72)}<span><b style="font-size:20px;display:block">${m.ko}</b><span style="color:var(--deep);font-size:13px;font-weight:500;display:flex;gap:4px;align-items:center">${ic('spark',14)} AI가 메뉴판을 보고 정리했어요</span></span></div>
 <h3>들어가는 재료가 맞는지 확인해 주세요</h3>${rows}
 ${o.barcode?`<div class="card weakc" style="margin-top:12px;font-size:14px">${ic('check',18)}<span>식약처 푸드QR에서 덮밥 소스 원재료를 불러왔어요 · 대두, 밀</span></div>`:''}
 ${m.fry?`<div style="background:var(--g50);border-radius:16px;padding:16px;margin-top:18px"><b>튀김기를 다른 메뉴와 같이 쓰나요?</b><div class="mut" style="font-size:13px">같이 쓰면 손님 화면에 교차접촉 주의로 표시돼요</div><div style="display:flex;gap:8px;margin-top:12px">${[['yes','네, 같이 써요'],['no','아니요']].map(([k,l])=>`<button class="sm ${o.tool===k?'':'l'}" data-act="dTool" data-k="${k}">${l}</button>`).join('')}</div></div>`:''}
 <div class="mut" style="margin-top:14px;font-size:13px">양과 배합 비율은 공개되지 않아요</div>
 </div><div class="cta"><button class="btn" data-act="dDone" ${need?'disabled':''}>${JM().filter(x=>x.draft).length>1?'확인하고 다음 메뉴':'확인 완료'}</button></div>`;}
const BOARD=`<div class="board"><div style="font-size:13px;letter-spacing:.3em;opacity:.7">MENU</div><div style="font-size:21px;font-weight:800;margin:2px 0 12px">중앙식당 · 새 메뉴</div>${[['떡볶이','6,000'],['해물파전','14,000'],['잔치국수','7,000']].map(([a,b])=>`<div style="display:flex;gap:6px;align-items:baseline;font-weight:700;font-size:17px;margin:8px 0"><span>${a}</span><span style="flex:1;border-bottom:2px dotted rgba(60,40,20,.35)"></span><span>${b}</span></div>`).join('')}<div style="font-size:12px;opacity:.6;margin-top:10px">* 국내산 쌀 · 공깃밥 1,000</div></div>`;
function ownScan(){return `<div style="position:absolute;inset:0;background:#0d0f12;display:flex;flex-direction:column">${sb(1)}${nav('메뉴판 촬영','ownHome','',1)}
 <div style="flex:1;position:relative;display:grid;place-items:center;overflow:hidden"><div style="transform:rotate(-3deg) scale(.96);filter:brightness(.92)">${BOARD}</div>
 <div class="vf"><i></i><i></i><i></i><i></i><b class="scanl"></b></div>
 <div style="position:absolute;top:18px;left:0;right:0;text-align:center;color:#fff;font-size:15px;font-weight:500">메뉴판이 네모 안에 들어오게 맞춰 주세요</div></div>
 <div style="height:150px;display:flex;align-items:center;justify-content:center;gap:56px;color:#fff"><label class="alb" aria-label="앨범이나 PDF에서 고르기">${ic('clip',22)}<span>앨범·PDF</span><input type="file" class="mf" accept="image/*,.pdf,application/pdf" hidden></label><button class="shutter" data-act="shoot" aria-label="촬영"><i></i></button><span style="width:52px"></span></div><div class="flash"></div></div>`;}
const STEPS=['메뉴판 글자를 읽고 있어요','메뉴 3개를 찾았어요','재료를 추정하고 있어요','알레르기 성분을 정리했어요'];
function ownAnalyze(){const st=S.own.step,f=S.own.file;const prev=!f?`<div style="transform:scale(.62) rotate(-3deg)">${BOARD}</div>`:f.url?`<img src="${f.url}" alt="" style="width:100%;height:100%;object-fit:cover">`:`<div style="display:grid;justify-items:center;gap:8px;color:#fff;padding:0 16px;text-align:center"><span class="pdf">PDF</span><b style="font-size:14px;word-break:break-all">${esc(f.name)}</b><span style="font-size:12px;opacity:.7">${f.kb}</span></div>`;
 return sb()+`<div class="body"><div style="margin:18px auto 0;width:220px;height:190px;border-radius:18px;overflow:hidden;position:relative;display:grid;place-items:center;background:#2a2d31">${prev}<div class="shim"></div></div>
 <h2 style="text-align:center;margin-top:22px">${st<3?'AI가 메뉴판을 보고 있어요':'거의 다 됐어요'}</h2>
 <div class="prog" style="height:8px;margin:12px 10px 22px"><i data-prog="scan" data-v="${Math.min(100,(st+1)*25)}"></i></div>
 ${(f?[f.pdf?'PDF 페이지를 읽고 있어요':'이미지에서 글자를 읽고 있어요',...STEPS.slice(1)]:STEPS).map((t,i)=>`<div class="tl" style="opacity:${i<=st?1:.35};transition:opacity .3s"><span class="dot" style="background:${i<st?'var(--weak)':'var(--g100)'};color:var(--act)">${i<st?`<svg width="20" height="20" viewBox="0 0 24 24" class="${i===st-1?'drawi':''}"><path class="dp" d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`:i===st?'<span class="spin"></span>':''}</span><b style="font-weight:${i===st?700:500}">${t}</b></div>`).join('')}</div>`;}
const FOUND=[{rest:'jungang',id:'tteokb',img:'tteok',ko:'떡볶이',en:'Tteokbokki',price:6000,ing:{wheat:['yes','ai','밀떡'],soy:['yes','ai','고추장'],fish:['unknown','ai','어묵일 수 있음']}},
 {rest:'jungang',id:'pajeon',img:null,ko:'해물파전',en:'Seafood pancake',price:14000,ing:{shrimp:['yes','ai','해물'],clam:['yes','ai','해물'],wheat:['yes','ai','부침가루'],egg:['unknown','ai','반죽에 들어갈 수 있음']}},
 {rest:'jungang',id:'guksu',img:null,ko:'잔치국수',en:'Banquet noodles',price:7000,ing:{wheat:['yes','ai','소면'],egg:['yes','ai','지단'],fish:['unknown','ai','멸치 육수일 수 있음']}}];
function ownScanRes(){return sb()+nav('AI 분석 결과','ownHome')+`<div class="body" data-sc><h2>메뉴 3개를 찾았어요</h2>${S.own.file?`<div class="srcf">${S.own.file.url?`<img src="${S.own.file.url}" alt="">`:'<span class="pdf sm">PDF</span>'}<span style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(S.own.file.name)}</b><span class="mut" style="font-size:12px">${S.own.file.kb} · 올린 파일</span></span></div><div class="mut" style="font-size:12px;margin-top:6px">체험판이라 어떤 파일을 올려도 예시 결과를 보여드려요</div>`:''}<div class="mut" style="margin-top:8px">재료는 AI 예상이에요. 저장한 뒤 하나씩 확인하면 손님에게 공개돼요</div>
 ${FOUND.map(f=>`<div class="fcard">${thumb(f,56)}<span style="flex:1"><b style="display:block;font-size:17px">${f.ko}</b><span class="mut">${won(f.price)}</span><span class="chips" style="gap:6px;margin-top:8px">${Object.entries(f.ing).map(([a,x])=>badge(AL[a][0]+(x[0]==='unknown'?' ?':''),x[0]==='unknown'?'b-check':'b-g')).join('')}</span></span></div>`).join('')}
 </div><div class="cta"><button class="btn" data-act="saveFound">AI 초안 3개 저장하기</button></div>`;}
/* ---------- render / motion ---------- */
const scr=document.getElementById('scr');scr.innerHTML='<div class="toast" role="status"></div><div class="fxl" aria-hidden="true"></div>';
let tt;function toast(t){clearTimeout(tt);const el=scr.querySelector('.toast');el.textContent=t;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');tt=setTimeout(()=>el.classList.remove('show'),2000);}
const ROLES=[['app','user','손님 앱','이수빈 · 방문 전에 메뉴 찾기'],['qr','qr','테이블 QR','에밀리 첸 · 가입 없이 내 언어로'],['owner','store','사장님','김서현 · 필요한 것만 고치기']];
const TRY={app:['지도에서 식당 핀을 눌러 보세요','알레르기를 바꾸면 숫자가 바로 바뀌어요','검색에 ‘땅콩 없는’을 입력해 보세요','메뉴에서 제보하고 포인트를 쿠폰으로 바꿔 보세요'],qr:['언어를 바꾸고 알레르기를 골라 보세요','확인 필요한 메뉴를 직원에게 물어보세요','직원 답변은 사장님 화면으로 넘어가요'],owner:['메뉴판을 찍어 AI 초안을 만들어 보세요','손님 제보를 반영하면 손님에게 알림이 가요','초안을 확인하면 QR과 앱에 바로 공개돼요']};
const DEP={app:{home:0,search:0,saved:0,my:0,rest:1,menu:2,report:9,ask:9,done:3},qr:{language:0,select:1,menu:2,detail:3,staff:4,done:5,report:9,repdone:5},owner:{home:0,inbox:1,draft:1,scan:9,analyze:2,scanres:3}};
const view=()=>S.role==='app'?S.app:S.role==='qr'?S.qr.v:S.own.v;
let last=null;const prevNum={},prevInd={},prevProg={};let prevSheet=null,prevPin=null,lastTap=null;
const EZ='cubic-bezier(.2,.9,.25,1)';
const RM_=matchMedia('(prefers-reduced-motion: reduce)').matches;
function html(){if(S.role==='app')return ({home:appHome,search:appSearch,saved:appSaved,my:appMy,rest:appRest,menu:appMenu,report:appReport,ask:appAsk,done:appDone}[S.app]||appHome)()+(S.sheet==='allergy'?sheetAllergy():'');
 if(S.role==='qr')return ({language:qrLanguage,select:qrSelect,menu:qrMenu,detail:qrDetail,staff:qrStaff,done:qrDone,report:qrReport,repdone:qrRepDone}[S.qr.v])();
 return ({home:ownHome,inbox:ownInbox,draft:ownDraft,scan:ownScan,analyze:ownAnalyze,scanres:ownScanRes}[S.own.v])();}
function render(o={}){
 document.getElementById('roles').innerHTML=ROLES.map(([k,i,t,d])=>`<button class="role ${S.role===k?'on':''}" data-act="goRole" data-r="${k}"><span class="ic">${ic(i,26,S.role===k?'#fff':'var(--deep)')}</span><span><strong>${t}</strong><span>${d}</span></span></button>`).join('');
 document.getElementById('try').innerHTML=`<b>이렇게 눌러 보세요</b>`+TRY[S.role].map(t=>`<span>${ic('check',16,'var(--act)')}${t}</span>`).join('');
 document.getElementById('mtabs').innerHTML=ROLES.map(([k,i,t])=>`<button class="${S.role===k?'on':''}" data-act="goRole" data-r="${k}">${ic(i,18)}${t}</button>`).join('');
 const v=view(),key=S.role+':'+v+(v==='draft'?JM().find(x=>x.draft)?.id:'')+(v==='rest'?S.rest:'')+(v==='menu'?S.menu:''),dep=DEP[S.role][v]??0;
 const ls=[...scr.querySelectorAll(':scope > .layer')],old=ls.pop();ls.forEach(l=>l.remove());
 if(old&&last&&last.key===key){const sc=[...old.querySelectorAll('[data-sc]')].map(e=>e.scrollTop);old.innerHTML=html();old.querySelectorAll('[data-sc]').forEach((e,i)=>{if(sc[i])e.scrollTop=sc[i];});post(old,!!o.enter);}
 else{const nl=document.createElement('div');nl.className='layer';nl.innerHTML=html();
  let kind='fade';if(old&&last){if(last.role!==S.role)kind='role';else if(dep===9&&last.dep!==9)kind='up';else if(last.dep===9&&dep!==9)kind='down';else if(dep>last.dep)kind='push';else if(dep<last.dep)kind='pop';}
  if(!old||RM_)kind='none';
  if(kind==='pop'||kind==='down')scr.insertBefore(nl,old);else scr.insertBefore(nl,scr.querySelector('.toast'));
  const A=(el,k,d=380)=>el.animate(k,{duration:d,easing:EZ});
  if(kind==='push'){A(nl,[{transform:'translateX(100%)'},{transform:'none'}]);A(old,[{transform:'none',filter:'brightness(1)'},{transform:'translateX(-28%)',filter:'brightness(.85)'}]).onfinish=()=>old.remove();}
  else if(kind==='pop'){A(nl,[{transform:'translateX(-28%)',filter:'brightness(.85)'},{transform:'none',filter:'brightness(1)'}]);A(old,[{transform:'none'},{transform:'translateX(100%)'}]).onfinish=()=>old.remove();}
  else if(kind==='up'){A(nl,[{transform:'translateY(100%)'},{transform:'none'}],420);setTimeout(()=>old.remove(),430);}
  else if(kind==='down'){A(old,[{transform:'none'},{transform:'translateY(100%)'}],360).onfinish=()=>old.remove();}
  else if(kind==='role'){A(nl,[{opacity:0,transform:'scale(.97)'},{opacity:1,transform:'none'}],320);A(old,[{opacity:1},{opacity:0}],200).onfinish=()=>old.remove();}
  else if(kind==='fade'){A(nl,[{opacity:0},{opacity:1}],200);A(old,[{opacity:1},{opacity:0}],160).onfinish=()=>old.remove();}
  else if(old)old.remove();
  post(nl,kind!=='none'||!old);}
 last={key,dep,role:S.role};}
function post(L,enter){
 const languageDialog=L.querySelector('[data-act="qrCloseLanguageNotice"]');if(languageDialog)languageDialog.focus({preventScroll:true});
 else if(S.qr.returnLanguageFocus){const target=L.querySelector('[data-act="qrLang"][data-k="'+S.qr.returnLanguageFocus+'"]');if(target)target.focus({preventScroll:true});S.qr.returnLanguageFocus=null;}
 if(enter&&!RM_){[...L.querySelectorAll('[data-sc] > *, .body > *')].slice(0,16).forEach((k,i)=>{k.classList.add('stg');k.style.setProperty('--i',i);});setTimeout(()=>L.querySelectorAll('.stg').forEach(k=>k.classList.remove('stg')),1200);}
 L.querySelectorAll('[data-num]').forEach(el=>{const k=el.dataset.num,v=+el.dataset.v,f=el.dataset.f,p=prevNum[k];prevNum[k]=v;if(p==null||p===v||RM_)return;const t0=performance.now(),D=750;el.classList.add('bump');
  const step=t=>{const x=Math.min(1,(t-t0)/D),e=1-Math.pow(1-x,3);el.textContent=fmtN(p+(v-p)*e,f);if(x<1)requestAnimationFrame(step);else el.classList.remove('bump');};requestAnimationFrame(step);});
 L.querySelectorAll('[data-ind]').forEach(c=>{const k=c.dataset.ind,b=c.querySelector(':scope > .on');let ind=c.querySelector(':scope > .ind');if(!ind){ind=document.createElement('i');ind.className='ind';c.prepend(ind);}
  if(!b){ind.style.opacity=0;return;}const nx=b.offsetLeft,nw=b.offsetWidth,p=prevInd[k];prevInd[k]=[nx,nw];
  if(p&&!RM_&&(p[0]!==nx||p[1]!==nw)){ind.style.transition='none';ind.style.transform=`translateX(${p[0]}px)`;ind.style.width=p[1]+'px';void ind.offsetWidth;ind.style.transition='';}
  requestAnimationFrame(()=>{ind.style.transform=`translateX(${nx}px)`;ind.style.width=nw+'px';});});
 L.querySelectorAll('[data-prog]').forEach(el=>{const k=el.dataset.prog,v=+el.dataset.v,p=prevProg[k];prevProg[k]=v;el.style.width=(p??0)+'%';void el.offsetWidth;requestAnimationFrame(()=>{el.style.width=v+'%';});});
 if(lastTap){const sel=`[data-act="${lastTap[0]}"]`+(lastTap[1]?`[data-${lastTap[1]}="${lastTap[2]}"]`:'');const el=L.querySelector(sel);if(el&&!RM_){el.classList.remove('tap');void el.getBoundingClientRect();el.classList.add('tap');}}
 const sh=L.querySelector('.sheet');if(sh&&prevSheet!==S.sheet&&!RM_){sh.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:460,easing:'cubic-bezier(.2,1.1,.3,1)'});L.querySelector('.sheet-bg').animate([{opacity:0},{opacity:1}],{duration:300});}
 prevSheet=S.sheet;if(sh)dragSheet(sh);
 const pv=L.querySelector('.pv');if(pv&&prevPin!==S.pin&&!RM_){pv.animate([{transform:'translateY(40px) scale(.96)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.2,1.2,.3,1)'});}
 prevPin=S.pin;lastTap=null;
 homeSheet(L);
 if(S.fx==='confetti'){S.fx=null;const t=L.querySelector('.drawc')||L.querySelector('.cpn:last-of-type');setTimeout(()=>confetti(t),250);}
 if(S.role==='app'&&S.noti.length&&!scr.querySelector('.push')){const n=S.noti.shift();const p=document.createElement('button');p.className='push';p.dataset.act='pushTap';p.innerHTML=`<span class="pi">${seal(26)}</span><span style="flex:1;text-align:left"><span style="font-size:12px;opacity:.7;display:block">AllG · 지금</span><b style="display:block;font-size:15px">${n[0]}</b><span style="font-size:13px;opacity:.85">${n[1]}</span></span>`;scr.appendChild(p);
  setTimeout(()=>{p.animate([{transform:'translateY(-130%)'},{transform:'none'}],{duration:520,easing:'cubic-bezier(.2,1.25,.3,1)',fill:'both'});},350);
  setTimeout(()=>{p.animate([{transform:'none'},{transform:'translateY(-130%)'}],{duration:320,easing:'ease-in',fill:'both'}).onfinish=()=>p.remove();},4200);}}
function confetti(t){if(RM_||!t)return;const r=t.getBoundingClientRect(),R=scr.getBoundingClientRect(),s=scr.getBoundingClientRect().width/scr.offsetWidth||1;const cx=(r.left+r.width/2-R.left)/s,cy=(r.top+r.height/2-R.top)/s;const box=scr.querySelector('.fxl');
 const C=['#1e9beb','#8fd5ff','#00db83','#ffd43b','#ff8a65','#191f28'];for(let i=0;i<28;i++){const d=document.createElement('i');d.style.cssText=`left:${cx}px;top:${cy}px;background:${C[i%6]};width:${6+Math.random()*5}px;height:${8+Math.random()*6}px;border-radius:${Math.random()>.5?'50%':'2px'}`;box.appendChild(d);
  const a=Math.random()*Math.PI*2,v=90+Math.random()*120,dx=Math.cos(a)*v,dy=Math.sin(a)*v-120;d.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:1},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) rotate(${Math.random()*360}deg)`,opacity:1,offset:.45},{transform:`translate(calc(-50% + ${dx*1.3}px),calc(-50% + ${dy+260}px)) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:1300+Math.random()*400,easing:'cubic-bezier(.15,.7,.4,1)'}).onfinish=()=>d.remove();}}
function closeSheet(){const L=[...scr.querySelectorAll(':scope > .layer')].pop(),sh=L&&L.querySelector('.sheet');if(!sh||RM_){S.sheet=null;render();return;}
 sh.animate([{transform:getComputedStyle(sh).transform==='none'?'none':getComputedStyle(sh).transform},{transform:'translateY(100%)'}],{duration:260,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});L.querySelector('.sheet-bg').animate([{opacity:1},{opacity:0}],{duration:260,fill:'forwards'}).onfinish=()=>{S.sheet=null;render();};}
function dragSheet(sh){const g=sh.querySelector('.grab');if(!g||g.dataset.b)return;g.dataset.b=1;let y0=null,dy=0;
 g.addEventListener('pointerdown',e=>{y0=e.clientY;dy=0;g.setPointerCapture(e.pointerId);sh.style.transition='none';});
 g.addEventListener('pointermove',e=>{if(y0==null)return;dy=Math.max(0,e.clientY-y0);sh.style.transform=`translateY(${dy}px)`;});
 g.addEventListener('pointerup',()=>{if(y0==null)return;y0=null;if(dy>90)closeSheet();else{sh.style.transition='transform .35s cubic-bezier(.2,1.2,.3,1)';sh.style.transform='';}});}
let timers=[];
function homeSheet(L){const home=L.querySelector('.home'),sh=L.querySelector('.hsh');if(!home||!sh)return;const list=sh.querySelector('.hlist'),hb=L.querySelector('.hsearch');
 const G=()=>{const H=home.clientHeight||812,top=hb?hb.offsetTop+hb.offsetHeight+6:110;return {full:top,half:Math.max(top+60,Math.min(378,H-270)),map:H-190,H};};
 let g0=G(),cur=g0[S.hpos||'half'];
 const set=(y,anim)=>{const g=G();cur=Math.max(g.full,Math.min(g.map,y));sh.style.height=(g.H-g.full)+'px';home.classList.toggle('dragging',!anim);sh.style.transition=anim&&!RM_?'transform .5s cubic-bezier(.2,1,.3,1)':'none';sh.style.transform=`translateY(${cur}px)`;home.style.setProperty('--st',cur+'px');
  const f=cur<=g.full+1;home.classList.toggle('full',f);if(!f&&list.scrollTop&&anim)list.scrollTop=0;};
 const snapTo=k=>{S.hpos=k;set(G()[k],true);};
 const pick=(p0,v)=>{const g=G(),ys=[['full',g.full],['half',g.half],['map',g.map]];let k;
  if(v<-.3||cur<p0-24){k=([...ys].reverse().find(([,y])=>y<cur-4)||ys[0])[0];}else if(v>.3||cur>p0+24){k=(ys.find(([,y])=>y>cur+4)||ys[2])[0];}else k=ys.reduce((a,b)=>Math.abs(b[1]-cur)<Math.abs(a[1]-cur)?b:a)[0];snapTo(k);};
 set(cur,false);requestAnimationFrame(()=>home.classList.remove('dragging'));
 home._snap=snapTo;home._pos=()=>S.hpos||'half';
 const atFull=()=>cur<=G().full+1;
 const attach=(el,isMap)=>{let g=null;
  el.addEventListener('touchstart',e=>{const t=e.touches[0];g={y0:t.clientY,p0:cur,mode:null,ly:t.clientY,lt:performance.now(),v:0};},{passive:true});
  el.addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dy=t.clientY-g.y0;
   if(!g.mode){if(Math.abs(dy)<5)return;g.mode=(!isMap&&atFull()&&(list.scrollTop>0||dy<0))?'list':'sheet';}
   if(g.mode==='sheet'){e.preventDefault();const n=performance.now();g.v=(t.clientY-g.ly)/Math.max(1,n-g.lt);g.ly=t.clientY;g.lt=n;set(g.p0+dy,false);}},{passive:false});
  const tend=()=>{if(g&&g.mode==='sheet'){S.noClick=performance.now();pick(g.p0,g.v);}g=null;};
  el.addEventListener('touchend',tend);el.addEventListener('touchcancel',tend);
  let m=null;el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;m={y0:e.clientY,p0:cur,drag:false,ly:e.clientY,lt:performance.now(),v:0};});
  el.addEventListener('pointermove',e=>{if(!m)return;const dy=e.clientY-m.y0;if(!m.drag){if(Math.abs(dy)<6)return;if(!isMap&&atFull()&&(list.scrollTop>0||dy<0)){m=null;return;}m.drag=true;try{el.setPointerCapture(e.pointerId);}catch(_){}}const n=performance.now();m.v=(e.clientY-m.ly)/Math.max(1,n-m.lt);m.ly=e.clientY;m.lt=n;set(m.p0+dy,false);});
  const mend=()=>{if(m&&m.drag){S.noClick=performance.now();pick(m.p0,m.v);}m=null;};el.addEventListener('pointerup',mend);el.addEventListener('pointercancel',mend);
  let wt,wp=null,wv=0;el.addEventListener('wheel',e=>{if(!isMap&&atFull()&&!(list.scrollTop<=0&&e.deltaY<0))return;e.preventDefault();if(wp==null)wp=cur;wv=e.deltaY;set(cur-e.deltaY,false);clearTimeout(wt);wt=setTimeout(()=>{pick(wp,-Math.sign(wv)*.5);wp=null;},140);},{passive:false});};
 attach(sh,false);const mp=L.querySelector('.hmap');if(mp)attach(mp,true);}
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function analyze(){S.own.v='analyze';S.own.step=0;render();[1,2,3,4].forEach(i=>later(()=>{if(S.own.v!=='analyze')return;if(i<4){S.own.step=i;render();}else{S.own.v='scanres';render();}},i*800));}
document.addEventListener('change',e=>{if(!e.target.classList.contains('mf'))return;const f=e.target.files&&e.target.files[0];if(!f)return;
 const pdf=f.type==='application/pdf'||/\.pdf$/i.test(f.name),img=f.type.startsWith('image/');
 if(!pdf&&!img){toast('이미지나 PDF 파일만 올릴 수 있어요');return;}if(f.size>20*1024*1024){toast('20MB 이하 파일만 올릴 수 있어요');return;}
 const kb=f.size>1048576?(f.size/1048576).toFixed(1)+'MB':Math.max(1,Math.round(f.size/1024))+'KB';
 const go2=url=>{timers.forEach(clearTimeout);timers=[];S.role='owner';S.own.file={name:f.name,kb,pdf,url};analyze();};
 if(img){const r=new FileReader();r.onload=()=>go2(r.result);r.readAsDataURL(f);}else go2(null);e.target.value='';});const later=(f,ms)=>timers.push(setTimeout(f,ms));
function go(a,d,b){let msg='';lastTap=null;const tk=['a','k','r','t','id','v','i'].find(x=>d[x]!=null);lastTap=[a,tk,tk?d[tk]:''];
 switch(a){
 case'goRole':S.role=d.r;S.sheet=null;try{localStorage.setItem('allg-role',d.r)}catch(_){}break;
 case'reset':timers.forEach(clearTimeout);timers=[];S=BASE();S.role='app';break;
 case'tab':S.app=d.t;S.pin=null;if(d.t==='search')setTimeout(()=>{const q=document.getElementById('q');q&&q.focus();},420);break;
 case'sheet':S.sheet=d.k;break;
 case'closeSheet':closeSheet();return;
 case'myA':S.my=S.my.includes(d.a)?S.my.filter(x=>x!==d.a):[...S.my,d.a];if(navigator.vibrate)navigator.vibrate(5);break;
 case'hf':S.hf[d.k]=!S.hf[d.k];break;
 case'cat':S.cat=d.k;break;
 case'pin':S.pin=S.pin===d.r?null:d.r;break;
 case'sheetToggle':{const h=scr.querySelector('.home');if(h&&h._snap){const p=h._pos();h._snap(p==='half'?'full':'half');}return;}
 case'mapFull':{const h=scr.querySelector('.home');if(h&&h._snap)h._snap('map');return;}
 case'mapbg':if(!S.pin)return;S.pin=null;break;
 case'locate':msg='한남동 근처 식당 4곳을 찾았어요';break;
 case'openRest':if(['home','search','saved','my'].includes(S.app))S.back=S.app;S.rest=d.r||S.rest;S.filter='all';S.pin=null;S.app='rest';S.loading=true;render();later(()=>{if(S.app==='rest'){S.loading=false;render({enter:true});}},520);return;
 case'goBack':S.app=S.app==='menu'?(S.menuBack||'rest'):(S.back||'home');break;
 case'filter':S.filter=d.k;break;
 case'openMenu':S.menuBack=S.app==='rest'?'rest':S.app;S.menu=d.id;S.rest=M(d.id).rest;S.app='menu';break;
 case'save':{const r=S.app==='menu'?M(S.menu).rest:S.rest;S.saved=S.saved.includes(r)?S.saved.filter(x=>x!==r):[...S.saved,r];msg=S.saved.includes(r)?'저장했어요 · 정보가 바뀌면 알려드려요':'저장을 취소했어요';if(navigator.vibrate)navigator.vibrate(8);break;}
 case'openReport':S.rep={a:S.my[0]||'shrimp',v:'yes',text:''};S.app='report';break;
 case'closeReport':case'closeAsk':S.app='menu';break;
 case'repA':S.rep.a=d.a;break;case'repV':S.rep.v=d.k;break;
 case'sendReport':S.inbox.push({id:Date.now(),menu:S.menu,from:'손님 제보',a:S.rep.a,v:S.rep.v,text:S.rep.text.trim()?'“'+S.rep.text.trim()+'”':'“'+josa(AL[S.rep.a][0],'이','가')+(S.rep.v==='yes'?' 들어간대요”':' 안 들어간대요”'),time:'방금',reporter:true});S.points+=100;S.hist.unshift([M(S.menu).ko+' 제보','오늘','+100P']);S.app='done';S.fx='confetti';break;
 case'doneBack':S.app='menu';break;
 case'ask':S.app='ask';break;
 case'askAns':{const m=M(S.menu);const as=S.my.find(x=>ING(m,x)&&ING(m,x)[0]==='unknown')||S.my.find(x=>m.toolA===x)||S.my[0];S.inbox.push({id:Date.now(),menu:m.id,from:'직원 답변 · 앱 질문',a:as,v:d.v,text:`${josa(AL[as][0],'이','가')} 들어가나요? → ${d.v==='yes'?'들어가요':'안 들어가요'}`,time:'방금',reporter:true});S.points+=100;S.hist.unshift([m.ko+' 직원 답변 제보','오늘','+100P']);S.app='menu';msg='답변을 사장님께 보냈어요 · +100P';break;}
 case'pushTap':S.app='my';b.remove();break;
 case'redeem':{const c=CPN.find(x=>x[0]===d.k);if(S.points<c[2]){msg=`${(c[2]-S.points).toLocaleString()}P가 더 필요해요`;b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),450);toast(msg);return;}S.points-=c[2];S.coupons.push(c);S.hist.unshift([c[1]+' 쿠폰','오늘','-'+c[2].toLocaleString()+'P']);S.fx='confetti';msg='쿠폰으로 바꿨어요';break;}
 case'qclear':S.q='';setTimeout(()=>document.getElementById('q')?.focus(),50);break;
 case'qset':S.q=d.k;break;
 case'qrLang':if(!['ko','en'].includes(d.k)){S.qr.languageNotice=d.k;break;}S.qr.languageNotice=null;S.qr.lang=d.k;S.qr.v='select';break;
 case'qrCloseLanguageNotice':S.qr.returnLanguageFocus=S.qr.languageNotice;S.qr.languageNotice=null;break;
 case'qrChooseLanguage':S.qr.v='language';break;
 case'qrA':S.qr.my=S.qr.my.includes(d.a)?S.qr.my.filter(x=>x!==d.a):[...S.qr.my,d.a];break;
 case'qrGo':case'qrMenu':S.qr.v='menu';break;case'qrBack':S.qr.v='select';break;
 case'qrInfo':S.qr.det=d.id;S.qr.v='detail';break;
 case'qrRep':S.qr.rep={a:S.qr.my[0]||'peanut',v:'yes',text:''};S.qr.v='report';break;
 case'closeQrRep':S.qr.v='detail';break;
 case'nutOpen':S.nutOpen=!S.nutOpen;break;
 case'qrRepA':S.qr.rep.a=d.a;break;case'qrRepV':S.qr.rep.v=d.k;break;
 case'qrRepSend':{const r=S.qr.rep,m=M(S.qr.det),t=r.text.trim();S.inbox.push({id:Date.now(),menu:m.id,from:'손님 제보 · QR',a:r.a,v:r.v,text:t?'“'+t+'”':'“'+josa(AL[r.a][0],'이','가')+(r.v==='yes'?' 들어간대요”':' 안 들어간대요”'),time:'방금'});S.qr.v='repdone';break;}
 case'qrAsk':S.qr.ask=d.id;S.qr.v='staff';break;
 case'qrAskFirst':{const m=J().find(m=>status(m,S.qr.my).st==='check');if(m){S.qr.ask=m.id;S.qr.v='staff';}break;}
 case'staff':{const m=M(S.qr.ask);const as=S.qr.my.find(x=>ING(m,x)&&ING(m,x)[0]==='unknown')||S.qr.my.find(x=>m.toolA===x)||S.qr.my[0];S.qr.ans=d.v;S.inbox.push({id:Date.now(),menu:m.id,from:'직원 답변 · QR 질문',a:as,v:d.v,text:`${josa(AL[as][0],'이','가')} 들어가나요? → ${d.v==='yes'?'들어가요':'안 들어가요'}`,time:'방금'});S.qr.v='done';break;}
 case'ownHome':timers.forEach(clearTimeout);timers=[];S.own.v='home';break;case'ownInbox':S.own.v='inbox';break;
 case'ownDraft':if(JM().find(m=>m.draft))S.own.v='draft';else msg='확인할 AI 초안이 없어요';break;
 case'ownScan':S.own.v='scan';break;
 case'pickFile':return;
 case'shoot':{const f=scr.querySelector('.flash');if(f)f.animate([{opacity:0},{opacity:1,offset:.15},{opacity:0}],{duration:420});if(navigator.vibrate)navigator.vibrate(12);
  S.own.file=null;later(analyze,380);return;}
 case'saveFound':FOUND.forEach(f=>{if(!M(f.id))S.menus.push({...JSON.parse(JSON.stringify(f)),draft:true,log:[['ai','메뉴판 사진으로 초안을 만들었어요','12.3']]});});S.own.v='home';msg='AI 초안 3개를 만들었어요';break;
 case'acc':case'rej':{const card=b.closest('.icard');const run=()=>{const r=S.inbox.find(x=>x.id==d.i);if(!r)return;S.inbox=S.inbox.filter(x=>x.id!=d.i);let m2='제보를 넘겼어요';if(a==='acc'){const m=M(r.menu);m.ing[r.a]=[r.v==='yes'?'yes':'no','owner',m.ing[r.a]?m.ing[r.a][2]:'사장님 확인'];m.log.push(['owner','김서현 사장님이 확인했어요','12.3']);if(r.reporter){S.points+=200;S.hist.unshift([m.ko+' · 사장님 확인','오늘','+200P']);S.noti.push(['중앙식당 사장님이 제보를 확인했어요',`${m.ko} 정보에 반영됐어요 · +200P`]);}m2=m.ko+' 정보에 반영했어요';}lastTap=null;render();toast(m2);};
  if(card&&!RM_){card.style.overflow='hidden';const h=card.offsetHeight;card.animate([{transform:'none',opacity:1},{transform:`translateX(${a==='acc'?60:-60}px)`,opacity:0}],{duration:240,easing:'ease-in',fill:'forwards'}).onfinish=()=>{card.animate([{height:h+'px',marginTop:'14px',padding:'18px'},{height:'0px',marginTop:'0px',padding:'0px 18px'}],{duration:220,easing:EZ,fill:'forwards'}).onfinish=run;};if(navigator.vibrate)navigator.vibrate(8);}else run();return;}
 case'dChk':S.own.draft[d.a]=!S.own.draft[d.a];break;
 case'barcode':S.own.barcode=true;S.own.draft.soy=true;S.own.draft.wheat=true;msg='푸드QR에서 원재료를 불러왔어요';break;
 case'dTool':S.own.tool=d.k;break;
 case'dDone':{const m=JM().find(x=>x.draft);for(const [k,v] of Object.entries(S.own.draft))m.ing[k]=[v?'yes':'no','owner',m.ing[k][2]];if(m.fry&&S.own.tool==='yes'){m.tool='튀김기를 다른 메뉴와 같이 써요';m.toolA='shrimp';}m.draft=false;m.log.push(['owner','김서현 사장님이 확인했어요','12.3']);S.own.draft=null;
  if(!JM().find(x=>x.draft)){S.own.v='home';}msg=josa(m.ko,'을','를')+' 손님 화면에 공개했어요';if(S.saved.includes('jungang'))S.noti.push(['저장한 중앙식당 메뉴가 업데이트됐어요',`${m.ko} 정보를 사장님이 확인했어요`]);break;}
 }
 render();if(msg)toast(msg);}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;if(S.noClick&&performance.now()-S.noClick<300&&b.closest('.hmap,.hsh'))return;const ta=document.getElementById('repText');if(ta)S.rep.text=ta.value;const tq=document.getElementById('qrRepText');if(tq&&S.qr.rep)S.qr.rep.text=tq.value;go(b.dataset.act,b.dataset,b);});
document.addEventListener('keydown',e=>{if(S.role==='qr'&&S.qr.languageNotice){if(e.key==='Escape'){e.preventDefault();go('qrCloseLanguageNotice',{});}else if(e.key==='Tab'){e.preventDefault();scr.querySelector('[data-act="qrCloseLanguageNotice"]')?.focus();}}});
document.addEventListener('pointerdown',e=>{const b=e.target.closest('button[disabled]');if(b){b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');}});
document.addEventListener('input',e=>{if(e.target.id==='q'){S.q=e.target.value;const r=document.getElementById('sres');if(r){r.innerHTML=searchResults();}const lb=e.target.parentElement;if(!!S.q!==!!lb.querySelector('[data-act=qclear]')){const p=e.target.selectionStart;render();const q=document.getElementById('q');q.focus();q.setSelectionRange(p,p);}}});
render();
const pw=document.getElementById('pw');function fit(){if(innerWidth<=440){pw.style.removeProperty('--s');return;}const mob=innerWidth<=900,top=mob?pw.getBoundingClientRect().top+scrollY:20;const s=Math.min(1,(innerHeight-top-(mob?14:20))/844,(innerWidth-(mob?24:32))/390);pw.style.setProperty('--s',Math.max(mob?.5:.55,s).toFixed(3));}
addEventListener('resize',fit);fit();requestAnimationFrame(fit);
}
