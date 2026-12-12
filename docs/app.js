{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const sysCalm=matchMedia('(prefers-reduced-motion:reduce)').matches;let calm=sysCalm;try{if(localStorage.getItem('chuyen-dong')=='1')calm=false}catch{}
document.documentElement.classList.toggle('calm',calm);
const DAY=864e5,isD=s=>/^\d{4}-\d\d-\d\d$/.test(s||''),D=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const num=d=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY),today=()=>new Date();
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fd=s=>{const d=D(s);return d.getDate()+' tháng '+(d.getMonth()+1)+', '+d.getFullYear()};
const fr=m=>{if(!m.end||m.end<=m.date)return fd(m.date);const a=D(m.date),b=D(m.end);return a.getFullYear()!=b.getFullYear()?fd(m.date)+' – '+fd(m.end):a.getMonth()!=b.getMonth()?a.getDate()+' tháng '+(a.getMonth()+1)+' – '+fd(m.end):a.getDate()+'–'+fd(m.end)};
const plain=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d');
const T={trip:'Chuyến đi',day:'Ngày kỷ niệm',moment:'Khoảnh khắc'};
const CN=Object.fromEntries(MAP.W.filter(w=>w.i).map(w=>[w.i,w.n]));Object.assign(CN,{HK:'Hồng Kông',MO:'Ma Cao'});

/* ---------- tranh minh hoạ cho kỷ niệm chưa có ảnh ---------- */
const pine=(x,y,s,c)=>`<path d="M${x} ${y-90*s}l${26*s} ${45*s}h${-13*s}l${24*s} ${40*s}h${-74*s}l${24*s} ${-40*s}h${-13*s}z" fill="${c}"/>`;
const art={
pine:`<path fill="#f7ddd8" d="M0 0h400v300H0z"/><circle cx="290" cy="80" r="34" fill="#ffd2ae"/><path d="M0 170Q100 90 200 150T400 120V300H0Z" fill="#b5c9d8"/><path d="M0 210Q120 150 240 200T400 180V300H0Z" fill="#9dbba7"/>${pine(60,240,1,'#5f8a78')+pine(110,255,1.2,'#4f7a6b')+pine(330,240,1.1,'#5f8a78')+pine(370,265,1.3,'#4f7a6b')+pine(285,230,.7,'#7ba38f')}<path d="M0 262Q200 220 400 262V300H0Z" fill="#c9b6d6"/>`,
sea:`<path fill="#fbd9cb" d="M0 0h400v300H0z"/><circle cx="200" cy="128" r="42" fill="#f79a86"/><path d="M0 130h400v110H0z" fill="#8fc0d4"/><path d="M165 140h70l-18 60h-34z" fill="#fbc9b4"/><path d="M0 215Q100 195 200 220T400 210V300H0Z" fill="#f7e3c3"/><path d="M330 250Q340 170 318 110" stroke="#8b6468" stroke-width="9" fill="none"/><path d="M318 112q-60-20-74 24 34-26 74-24-50-46-82-22 40 0 82 22 10-60 60-50-44 14-60 50 60-16 66 34-24-34-66-34" fill="#5f947e"/>`,
lantern:`<path fill="#4f4a70" d="M0 0h400v300H0z"/><path d="M0 120h110v100H0zM120 95h120v125H120zM250 125h150v95H250z" fill="#e9b25f"/><path d="M-8 122L52 88l66 34zM112 98l68-40 68 40zM242 128l80-38 88 38z" fill="#7c4b52"/><path d="M0 218h400v82H0z" fill="#5c6c97"/><path d="M20 12Q200 70 390 8" stroke="#2f2a45" stroke-width="2" fill="none"/>${[[70,44,'#e8556a'],[140,58,'#f6b24f'],[215,60,'#ef8a9a'],[290,48,'#f4cf6b'],[350,34,'#e8556a']].map(([x,y,c])=>`<ellipse cx="${x}" cy="${y+14}" rx="19" ry="22" fill="${c}"/><path d="M${x-2} ${y+36}h4v15h-4z" fill="${c}"/><ellipse cx="${x}" cy="${y+205}" rx="13" ry="5" fill="${c}" opacity=".7"/>`).join('')}`,
terrace:`<path fill="#dcebf2" d="M0 0h400v300H0z"/><path d="M0 110Q90 30 190 90T400 50V300H0Z" fill="#a9bfd3"/><path d="M0 150Q150 90 400 130V300H0Z" fill="#e9d27e"/><path d="M0 180Q160 120 400 165V300H0Z" fill="#cfc66e"/><path d="M0 212Q170 155 400 200V300H0Z" fill="#b3bd6c"/><path d="M0 246Q190 190 400 236V300H0Z" fill="#93aa68"/><path d="M262 166h46v28h-46z" fill="#9b6a5e"/><path d="M252 168l33-24 33 24z" fill="#6d4a4c"/><g fill="#fff" opacity=".7"><ellipse cx="110" cy="120" rx="80" ry="13"/><ellipse cx="320" cy="92" rx="70" ry="11"/></g>`,
sakura:`<path fill="#dcebf3" d="M0 0h400v300H0z"/><path d="M0 220Q200 170 400 214V300H0Z" fill="#a9c09c"/><path d="M190 212h110v-20H190zM196 160h98v34h-98zM206 122h78v24h-78z" fill="#f2dfce"/><path d="M172 166q73-10 73-30 0 20 73 30zM186 126q59-8 59-28 0 20 59 28zM176 198q69-6 69-22 0 16 69 22z" fill="#a34550"/><path d="M243 66h4v36h-4z" fill="#a34550"/><path d="M20 300Q70 170 40 60M52 190Q110 120 150 110" stroke="#7c5358" stroke-width="13" fill="none"/><g fill="#f5b3bf"><circle cx="40" cy="50" r="48"/><circle cx="105" cy="70" r="42"/><circle cx="150" cy="104" r="28"/><circle cx="20" cy="112" r="36"/></g><g fill="#fcdbe0"><circle cx="60" cy="40" r="24"/><circle cx="112" cy="60" r="18"/><circle cx="330" cy="240" r="4"/><circle cx="200" cy="250" r="4"/><circle cx="150" cy="180" r="4"/></g>`,
paris:`<path fill="#f9d9d3" d="M0 0h400v300H0z"/><g fill="#fff" opacity=".7"><ellipse cx="90" cy="70" rx="60" ry="13"/><ellipse cx="320" cy="50" rx="56" ry="11"/></g><path d="M0 205h60v-24h50v30h60v-14h70v14h70v-28h50v20h40v97H0z" fill="#c6bfd6"/><path d="M196 24h8l6 78 12 60 34 92h-28q-28-44-56 0h-28l34-92 12-60z" fill="#8d6a76"/><path d="M182 100h36v8h-36zM170 158h60v9h-60z" fill="#6f4f5d"/><path d="M0 250Q200 232 400 250V300H0Z" fill="#a3bd9a"/><g fill="#86a583"><circle cx="40" cy="244" r="26"/><circle cx="88" cy="250" r="20"/><circle cx="330" cy="246" r="26"/><circle cx="376" cy="240" r="30"/></g>`,
bali:`<path fill="#fde0c8" d="M0 0h400v300H0z"/><circle cx="200" cy="140" r="50" fill="#f9a98b"/><path d="M0 190Q120 110 200 180T400 170V300H0Z" fill="#a0a8c9"/><path d="M0 222h400v78H0z" fill="#93c3d2"/><path d="M60 240h86v-12H60zM70 222h66l-9-14H79zM80 206h46l-8-14H88zM89 190h28l-7-14h-14zM98 174h10l-5-22z" fill="#6f4f5d"/><path d="M330 262Q340 170 318 104" stroke="#8b6468" stroke-width="9" fill="none"/><path d="M318 106q-60-20-74 24 34-26 74-24-50-46-82-22 40 0 82 22 10-60 60-50-44 14-60 50 60-16 66 34-24-34-66-34" fill="#5f947e"/><path d="M230 300Q300 244 410 252V300Z" fill="#f3dcb8"/>`,
lake:`<path fill="#fbd3c6" d="M0 0h400v300H0z"/><path d="M0 60h400v60H0z" fill="#f9bcb4" opacity=".6"/><circle cx="250" cy="130" r="36" fill="#f4836f"/><path d="M0 140h60v-18h26v18h50v-30h16v30h80v-14h40v14h128v22H0z" fill="#9d8fb0"/><path d="M0 160h400v140H0z" fill="#e7b5bd"/><path d="M228 168h46l-8 78h-30z" fill="#f9a08a" opacity=".8"/><path d="M70 224q40 26 92 0l-9 22H80z" fill="#7c4b52"/><path d="M0 0q60 30 48 130M30 0q62 40 66 110M66 0q50 30 72 80" stroke="#6f9a7f" stroke-width="5" fill="none" stroke-linecap="round"/>`,
coffee:`<path fill="#f1dfd2" d="M0 0h400v300H0z"/><path d="M230 0h130v140H230z" fill="#cfe4ee"/><path d="M291 0h7v140h-7zM230 66h130v7H230z" fill="#fff"/><path d="M0 200h400v100H0z" fill="#c79a82"/>${[[130,'#fff'],[250,'#f6c9c6']].map(([x,c])=>`<ellipse cx="${x}" cy="238" rx="62" ry="14" fill="#a97c68"/><path d="M${x-42} 172h84q0 62-42 62t-42-62z" fill="${c}"/><path d="M${x+38} 182q30 0 22 22-6 14-30 12" fill="none" stroke="${c}" stroke-width="8"/><ellipse cx="${x}" cy="172" rx="42" ry="10" fill="#7a4c40"/><path d="M${x-8} 152q-14-20 0-36t0-34" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`).join('')}`,
rain:`<path fill="#c3d7e3" d="M0 0h400v300H0z"/><path d="M0 130h70v130H0zM90 100h80v160H90zM300 110h100v150H300z" fill="#a4bace"/><path fill="#fbe3a9" d="M106 124h16v20h-16zM138 160h16v20h-16zM322 138h18v22h-18zM360 176h18v22h-18z"/><path d="M0 250h400v50H0z" fill="#8faabf"/><path d="M170 262q-4-68 18-72 22 4 20 72zM206 262q-2-64 18-68 24 4 20 68z" fill="#7a6a94"/><circle cx="190" cy="174" r="16" fill="#4b2938"/><circle cx="222" cy="180" r="15" fill="#6b4038"/><path d="M204 50h5v140h-5z" fill="#4b2938"/><path d="M110 142q8-76 96-82 88 6 96 82-24-18-48 0-24-18-48 0-24-18-48 0-24-18-48 0z" fill="#d9465f"/><path stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7" d="M40 40l-8 24M90 60l-8 24M340 50l-8 24M370 90l-8 24M60 190l-8 24M320 210l-8 24M140 30l-8 24M280 24l-8 24"/>`,
noodle:`<path fill="#f8d7cd" d="M0 0h400v300H0z"/><ellipse cx="200" cy="250" rx="150" ry="22" fill="#e3aa9d"/><path d="M76 150h248q-8 100-124 100T76 150z" fill="#7fa9c4"/><path d="M84 178h232l-4 12H88z" fill="#fff" opacity=".8"/><ellipse cx="200" cy="150" rx="124" ry="30" fill="#f3d9a4"/><path d="M110 152q40-26 80 0t90-4M124 162q40-22 80-2t74-6" stroke="#fff6df" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="160" cy="144" rx="26" ry="11" fill="#c27a6b"/><ellipse cx="236" cy="152" rx="26" ry="10" fill="#c27a6b"/><g fill="#7fa56f"><circle cx="200" cy="138" r="8"/><circle cx="216" cy="134" r="6"/><circle cx="188" cy="160" r="6"/></g><path d="M250 140L356 40M266 146L374 56" stroke="#8b5a4d" stroke-width="7" stroke-linecap="round"/><path d="M160 108q-14-18 0-34t0-32M206 104q-14-18 0-34t0-32" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`,
cake:`<path fill="#d7e8f1" d="M0 0h400v300H0z"/><path d="M0 232h400v68H0z" fill="#f6cfc4"/><ellipse cx="200" cy="248" rx="130" ry="16" fill="#fff"/><path d="M100 164h200v78q-100 16-200 0z" fill="#fff3e2"/><path d="M100 160h200v26q-14 22-28 2-14 26-30 2-14 20-28 0-14 28-30 0-14 20-28-2-14 22-28-2-14 20-28-4z" fill="#f08d9b"/><ellipse cx="200" cy="160" rx="100" ry="17" fill="#f7aab4"/>${[160,200,240].map(x=>`<path d="M${x-4} 112h8v44h-8z" fill="#7fa9c4"/><path d="M${x} 84q13 18 0 28-13-10 0-28z" fill="#f9b04f"/>`).join('')}<g fill="#c8324f"><circle cx="128" cy="156" r="9"/><circle cx="272" cy="156" r="9"/><circle cx="180" cy="168" r="8"/><circle cx="222" cy="168" r="8"/></g><g fill="#f08d9b"><circle cx="50" cy="60" r="20"/><circle cx="350" cy="80" r="23"/></g><circle cx="88" cy="92" r="16" fill="#f9cf8c"/><path d="M50 80q4 40-6 70M350 103q-6 40 6 60M88 108q4 30-4 50" stroke="#7c5a66" stroke-width="1.5" fill="none"/>`};
const artSvg=k=>`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g filter="url(#wc)" transform="translate(-14 -12) scale(1.08)">${art[k]}</g></svg>`;
const img=(id,a)=>`<img src="${U(id)}" alt="${esc(a)}" loading="lazy">`;
const has=m=>m.photos.length||art[m.art];
const U=id=>TEP(id),wide=()=>innerWidth>innerHeight*1.05;
/* mọi ảnh, video của một kỷ niệm; video xen sau tấm thứ ba. r: tỉ lệ ngang/dọc */
const media=m=>{const a=m.photos.map(id=>({id,r:m.ar[id]||AR[id]}));a.splice(Math.min(3,a.length),0,...m.videos.map(v=>({id:v.v,p:v.p,r:v.r||.5625,v:1})));return a};
const AR={},mem=m=>[...m.photos,...m.videos.flatMap(v=>[v.v,v.p])].filter(Boolean);
let arT;function measure(ms){const L=[...new Set(ms.flatMap(m=>m.photos.filter(i=>!m.ar[i]&&!AR[i])))];L.forEach(id=>{AR[id]=.8;const i=new Image;i.onload=()=>{AR[id]=i.naturalWidth/i.naturalHeight||1;clearTimeout(arT);arT=setTimeout(line,200)};i.src=U(id)})}
const pic=(m,i=0)=>`<span class="pic">${m.photos[i]?img(m.photos[i],'Ảnh: '+m.line):art[m.art]?artSvg(m.art):''}</span>`;

/* ---------- dữ liệu ---------- */
let db=null,assets=null,canW=false,all=[],raw={},cp={},loaded=false,filter='',year=today().getFullYear(),dirtyMap=true;
const clean=(id,x)=>{if(!x||!isD(x.date))return null;const n=v=>typeof v=='number'&&isFinite(v);
 return{id,type:Object.hasOwn(T,x.type)?x.type:'moment',date:x.date,end:isD(x.end)?x.end:'',line:String(x.line||''),more:String(x.more||''),place:String(x.place||''),lat:n(x.lat)&&n(x.lon)?x.lat:null,lon:n(x.lon)?x.lon:null,cc:/^[A-Z]{2}$/.test(x.cc)?x.cc:'',prov:n(x.prov)?x.prov:0,photos:Array.isArray(x.photos)?x.photos.filter(p=>typeof p=='string'):[],videos:Array.isArray(x.videos)?x.videos.filter(v=>v&&typeof v.v=='string').map(v=>({v:v.v,p:typeof v.p=='string'?v.p:'',r:n(v.r)&&v.r>.2&&v.r<5?v.r:.5625})):[],ar:Object.fromEntries(Object.entries(x.ar||{}).filter(([,v])=>n(v)&&v>.2&&v<5)),art:Object.hasOwn(art,x.art||'')?x.art:'',yearly:!!x.yearly,sample:!!x.sample}};
const byId=id=>all.find(m=>m.id==id);
function note(t){if(!loaded)$('#tl').innerHTML=`<div class="empty"><h2>${esc(t)}</h2></div>`}
async function boot(){
 const late=setTimeout(()=>note('Chưa mở được sổ. Trang vẫn đang thử kết nối lại…'),12000);
 const use=async n=>{try{return await window.claude?.use(n)??null}catch{return null}};
 const[d,u]=await Promise.all([use('db'),use('user')]);
 if(!d){clearTimeout(late);note('Hãy đăng nhập Claude bằng tài khoản được mời để mở cuốn sổ này.');return}
 let c=null;try{c=await u?.can('data.write')}catch{}
 db=d;canW=c!==false;gate();head();
 use('assets').then(a=>{assets=a});
 const bad=()=>{clearTimeout(late);loaded?toast('Mất kết nối với sổ. Hãy tải lại trang.'):note('Không mở được sổ. Hãy tải lại trang.')};
 db.collection('memories').onSnapshot(s=>{if(s.metadata.fromCache&&s.empty)return;clearTimeout(late);loaded=true;raw={};
  all=s.docs.map(x=>{raw[x.id]=x.data();return clean(x.id,x.data())}).filter(Boolean).sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:a.id<b.id?1:-1);render()},bad);
 db.doc('settings/couple').onSnapshot(s=>{cp=s.exists?s.data():{};head();days();demo()},bad);
}
const gate=()=>$$('[data-add]').forEach(b=>b.hidden=!canW);
const start=()=>isD(cp.start)?cp.start:'';
function head(){const n=[cp.a,cp.b].filter(Boolean).map(String);$('#who').innerHTML=esc(n.join(' & ')||'Hai đứa mình')+(canW&&db?' <u>'+(n.length?'Sửa':'Điền tên và ngày quen')+'</u>':'');
 const s=start();$('#days').hidden=!s;if(s)$('#nd').textContent=Math.max(0,num(today())-num(D(s))).toLocaleString('vi-VN')}
const demo=()=>{$('#demo').hidden=!(canW&&(cp.sample||all.some(m=>m.sample)))};
function render(){measure(all);head();demo();chips();line();show();days();dirtyMap=true;if(!$('#v-ban-do').hidden){mapData(!seen);seen=true}}

/* ---------- dòng thời gian ---------- */
const chips=()=>{$('#fl').innerHTML=[['','Tất cả'],...Object.entries(T)].map(([k,n])=>`<button class="chip" data-f="${k}" aria-pressed="${filter==k}">${n} ${k?all.filter(m=>m.type==k).length:all.length}</button>`).join('')};
/* bìa hợp với màn hình đang xem: ngang thì ảnh ngang, dọc thì ảnh dọc */
function cover(m){const P=media(m).filter(x=>!x.v);if(!P.length)return[];const w=wide(),f=P.find(x=>w?x.r>1.2:x.r<1);return f?[f]:w&&P.length>1?P.slice(0,3):[P[0]]}
const name=m=>m.place||m.line;
/* chia ảnh thành các hàng kín mép, không cắt ảnh */
function rows(L,W){if(!L.length)return[];const H=W<640?W*.64:Math.min(460,W*.31),T=W/H,n=L.length,best=[0],from=[0];
 for(let j=1;j<=n;j++){best[j]=1/0;let sum=0;for(let i=j-1;i>=0&&j-i<8;i--){sum+=L[i].r||1;const q=Math.log(sum/T),c=best[i]+q*q*(q<0?1.5:1);if(c<best[j]){best[j]=c;from[j]=i}}}
 const R=[];for(let j=n;j>0;j=from[j])R.unshift(L.slice(from[j],j));return R}
function scene(m){const M=media(m),C=cover(m),cid=C.map(x=>x.id),at0=M.findIndex(x=>x.id==cid[0]),rest=M.filter(x=>!cid.includes(x.id)),nm=name(m),at=`data-o="${esc(m.id)}"`,fs=Math.max(7.5,Math.min(17,165/nm.length)),fm=Math.min(nm.length>40?10:23,165/Math.max(...nm.split(' ').map(w=>w.length)));
 return`<section class="sc" data-s="${esc(m.id)}"><button class="cov" ${at} data-i="${at0}"><span class="im">${C.map(x=>`<img src="${U(x.id)}" alt="Ảnh: ${esc(m.line)}" loading="lazy">`).join('')}</span><span class="t"><span class="d">${esc(fr(m))}</span><span class="big" style="--fs:${fs.toFixed(1)}vw;--fm:${fm.toFixed(1)}vw">${esc(nm)}</span>${nm!=m.line?`<span class="h">${esc(m.line)}</span>`:''}</span></button>
<div class="wall">${m.more?`<p class="mr">${esc(m.more)}</p>`:''}${rows(rest,innerWidth).map(R=>`<div class="rw">${R.map(x=>`<button style="--r:${(x.r||1).toFixed(3)}" ${at} data-i="${M.indexOf(x)}" aria-label="${x.v?'Xem video':'Xem ảnh'}: ${esc(m.line)}">${x.v?`<video src="${U(x.id)}" ${x.p?`poster="${U(x.p)}"`:''} muted loop playsinline preload="none"></video><span class="vd">Video</span>`:`<img src="${U(x.id)}" alt="" loading="lazy">`}</button>`).join('')}</div>`).join('')}
<div class="act row"><button class="b g" data-film="${esc(m.id)}">Chiếu kỷ niệm này</button>${canW?`<button class="b g" data-e="${esc(m.id)}">Sửa</button><button class="b g" data-del="${esc(m.id)}">Xóa</button>`:''}</div></div></section>`}
function card(m){return`<button class="m" data-m="${esc(m.id)}">${m.photos.length?pic(m):''}<span class="t"><span class="h">${esc(m.line)}</span><span class="d">${esc(fr(m))}${m.place?' · '+esc(m.place):''}</span></span></button>`}
/* lấy tông màu của ảnh bìa làm màu nền cho cả chương */
function tint(img,sc){try{const c=document.createElement('canvas');c.width=c.height=12;const x=c.getContext('2d');x.drawImage(img,0,0,12,12);const d=x.getImageData(0,0,12,12).data;let R=0,G=0,B=0,W=0;
 for(let i=0;i<d.length;i+=4){const a=Math.max(d[i],d[i+1],d[i+2]),b=Math.min(d[i],d[i+1],d[i+2]),w=(a-b)/255+.02;R+=d[i]*w;G+=d[i+1]*w;B+=d[i+2]*w;W+=w}
 R/=W;G/=W;B/=W;const a=Math.max(R,G,B),b=Math.min(R,G,B),k=a-b||1;let h=a==R?(G-B)/k:a==G?2+(B-R)/k:4+(R-G)/k;h=(h*60+360)%360;
 sc.style.setProperty('--c',`hsl(${h|0} ${Math.max(28,Math.min(48,Math.round(k/(a||1)*75)))}% 12%)`)}catch{}}
const vis=new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting&&!calm&&!$('#film').open?e.target.play().catch(()=>{}):e.target.pause()}),{threshold:.35});
function line(){if(!loaded)return;const q=plain($('#q').value.trim()),L=all.filter(m=>(!filter||m.type==filter)&&(!q||plain([m.line,m.more,m.place,CN[m.cc],fd(m.date)].join(' ')).includes(q)));
 if(!L.length){$('#tl').innerHTML=all.length?`<div class="empty"><h2>Chưa có kỷ niệm nào khớp</h2><p>Thử chữ khác hoặc chọn “Tất cả”.</p></div>`:`<div class="empty"><h2>Trang đầu tiên đang chờ hai mình</h2><p>Chỉ cần một câu và một ngày. Ảnh, nơi chốn có thì thêm.</p>${canW?'<div class="row"><button class="b p" data-add>Viết kỷ niệm đầu tiên</button></div>':''}</div>`;return}
 vis.disconnect();let h='',run=false;L.forEach(m=>{const big=m.photos.length>2||m.photos.length&&m.type!='moment';if(!big&&!run)h+='<div class="run">';if(big&&run)h+='</div>';run=!big;h+=big?scene(m):card(m)});
 $('#tl').innerHTML=h+(run?'</div>':'');$$('.sc').forEach(sc=>{const i=sc.querySelector('.cov img');if(i.complete&&i.naturalWidth)tint(i,sc);else i.onload=()=>tint(i,sc)});$$('.rw video').forEach(v=>vis.observe(v))}
let lw=innerWidth,lo=wide(),lt;addEventListener('resize',()=>{clearTimeout(lt);lt=setTimeout(()=>{if(Math.abs(innerWidth-lw)>40||wide()!=lo){lw=innerWidth;lo=wide();line();show()}},250)});

/* ---------- cảnh mở đầu: ảnh chuyển chậm, cánh hoa rơi ---------- */
let hk='',ht,hi=0,petals;
function show(){const w=wide(),L=all.flatMap(m=>{const c=cover(m);return c.length==1&&(w?c[0].r>1.2:1)?[c[0].id]:[]}).slice(0,6);if(!L.length&&all[0]?.photos[0])L.push(all[0].photos[0]);
 const g=all.find(m=>m.photos.length);if(g&&$('#gp')&&!$('#gp img')){const p=media(g).find(x=>!x.v&&x.r>1.2)||media(g).find(x=>!x.v);$('#gp').innerHTML=`<img src="${U(p.id)}" alt="">`}
 if(L.join()==hk)return;hk=L.join();clearInterval(ht);hi=0;$('#hs').innerHTML=L.map((id,i)=>`<img ${i?'data-src':'src'}="${U(id)}" alt="" class="${i?'':'on'}">`).join('');
 const I=$$('#hs img'),load=i=>{if(I[i]?.dataset.src){I[i].src=I[i].dataset.src;delete I[i].dataset.src}};setTimeout(()=>load(1),1500);
 if(I.length>1&&!calm)ht=setInterval(()=>{if(scrollY>innerHeight||$('#film').open)return;const n=(hi+1)%I.length;if(!I[n].complete||!I[n].naturalWidth){load(n);return}I[hi].classList.remove('on');I[n].classList.add('on');hi=n;load((n+1)%I.length)},5500)}
{const c=$('#petal'),x=c.getContext('2d');let P=[],w,h,on=false,t0=0;const fitC=()=>{const k=Math.min(2,devicePixelRatio);w=c.clientWidth;h=c.clientHeight;c.width=w*k;c.height=h*k;x.setTransform(k,0,0,k,0,0)};
 const mk=y=>({x:Math.random()*w*1.2-w*.1,y:y??-30,s:5+Math.random()*10,v:22+Math.random()*34,a:Math.random()*6,b:Math.random()*6,c:['#e2405c','#f6a5ad','#ffd0cc','#b81f3f'][Math.random()*4|0]});
 const tick=t=>{if(!on||calm)return;const d=Math.min(.05,(t-t0)/1000);t0=t;x.clearRect(0,0,w,h);P.forEach((p,i)=>{p.y+=p.v*d;p.a+=d*1.3;p.b+=d*.9;p.x+=Math.sin(p.b)*26*d+9*d;if(p.y>h+30)P[i]=mk();x.save();x.translate(p.x,p.y);x.rotate(p.a*.6);x.scale(1,.35+.65*Math.abs(Math.sin(p.a)));x.fillStyle=p.c;x.beginPath();x.moveTo(0,-p.s);x.bezierCurveTo(p.s*1.2,-p.s*.7,p.s*.9,p.s*.8,0,p.s);x.bezierCurveTo(-p.s*.9,p.s*.8,-p.s*1.2,-p.s*.7,0,-p.s);x.fill();x.restore()});requestAnimationFrame(tick)};
 {new ResizeObserver(fitC).observe(c);new IntersectionObserver(([e])=>{const was=on;on=e.isIntersecting;if(on&&!was&&!calm){if(!P.length){fitC();P=Array.from({length:innerWidth<640?18:34},()=>mk(Math.random()*h))}t0=performance.now();requestAnimationFrame(tick)}}).observe(c);petals=()=>{if(calm)return x.clearRect(0,0,w,h);fitC();P=Array.from({length:innerWidth<640?18:34},()=>mk(Math.random()*h));t0=performance.now();requestAnimationFrame(tick)}}}

new IntersectionObserver(([e])=>document.body.classList.toggle('dau',e.intersectionRatio>.25),{threshold:.25}).observe($('#hero'));

/* ---------- nhạc ---------- */
const au=$('#au');let want=false,duck=false,ft;
const fade=(to,end)=>{clearInterval(ft);ft=setInterval(()=>{const v=au.volume,n=v+Math.sign(to-v)*.05;if(Math.abs(to-v)<=.05||au.volume==1&&to==1){au.volume=to;clearInterval(ft);end?.()}else au.volume=Math.max(0,Math.min(1,n))},60)};
function music(){const on=want&&!duck&&!document.hidden;if(on){if(au.paused)au.volume=0;au.play().then(()=>{if(want&&!duck)fade(.8)}).catch(()=>{want=false;mark()})}else if(!au.paused)fade(0,()=>au.pause());mark()}
const mark=()=>{$('#mu').classList.toggle('on',want&&!duck);$('#mu').setAttribute('aria-pressed',want)};
$('#mu').onclick=()=>{want=!want;music()};document.addEventListener('visibilitychange',music);
const enter=m=>{const g=$('#gate');if(g.classList.contains('open'))return;want=m;music();g.classList.add('open');document.documentElement.style.overflow='';setTimeout(()=>{g.remove();$('#cine').focus({preventScroll:true})},calm?0:2300)};
if(sysCalm){$('#mo').hidden=false;$('#mo input').checked=!calm;$('#mo input').onchange=e=>{calm=!e.target.checked;document.documentElement.classList.toggle('calm',calm);try{localStorage.setItem('chuyen-dong',calm?'0':'1')}catch{}hk='';show();petals()}}
document.documentElement.style.overflow='hidden';$('#go').onclick=()=>enter(true);$('#go0').onclick=()=>enter(false);$('#go').focus();

/* ---------- máy chiếu: xem từng tấm hoặc chiếu tự động ---------- */
const F={L:[],i:0,go:false,n:0,t:0,raf:0,el:0},film=$('#film'),PLAY='M7 4l13 8-13 8z',PAUSE='M6 4h4v16H6zM14 4h4v16h-4z';
const reel=(ms,cap)=>ms.flatMap(m=>{let M=media(m);if(cap&&M.length>cap){const v=M.filter(x=>x.v),p=M.filter(x=>!x.v),n=Math.max(1,cap-v.length),k=p.filter((_,i)=>Math.floor(i*n/p.length)!=Math.floor((i-1)*n/p.length));k.splice(Math.min(3,k.length),0,...v);M=k}return M.map((x,i)=>({...x,m,i,n:M.length}))});
function cinema(L,i=0,go=false){if(!L.length)return;F.L=L;F.go=go;if(!film.open)film.showModal();$$('.rw video').forEach(v=>v.pause());slide(i)}
function mode(){film.classList.toggle('go',F.go);$('#pp').innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${F.go?PAUSE:PLAY}"/></svg>`;$('#pp').setAttribute('aria-label',F.go?'Tạm dừng':'Chiếu tự động')}
async function slide(i,again){const me=++F.n;cancelAnimationFrame(F.raf);$('#ft').className='';if(i<0)i=0;if(i>=F.L.length){if(!F.go)return slide(F.L.length-1);return theEnd()}
 F.i=i;const s=F.L[i],m=s.m,[a,b]=$$('#film .ly'),old=a.classList.contains('on')?a:b,ly=old==a?b:a;
 old.querySelector('video')?.pause();mode();film.classList.toggle('vid',!!s.v);ly.innerHTML='<canvas width="32" height="20"></canvas>';const cv=ly.firstChild;let el;
 const blur=im=>{try{const x=cv.getContext('2d');x.filter='blur(1.5px)';x.drawImage(im,0,0,32,20)}catch{}};
 if(s.v){el=document.createElement('video');el.playsInline=true;el.controls=!F.go;if(s.p){el.poster=U(s.p);const p=new Image;p.onload=()=>blur(p);p.src=U(s.p)}el.src=U(s.id)}else{el=new Image;el.alt='Ảnh: '+m.line;el.src=U(s.id)}
 ly.append(el);$('#cnt').textContent=`${s.i+1}/${s.n}`;$('#bar').innerHTML=Array.from({length:s.n},(_,k)=>`<i class="${k<s.i?'ok':k==s.i?'now':''}"></i>`).join('');
 const nm=name(m);$('#fc').innerHTML=`<div><div class="pl">${esc(nm)}</div><div class="d">${esc(fr(m))}${nm!=m.line?' · '+esc(m.line):''}</div></div>${!F.go&&canW?`<button class="b l" data-e="${esc(m.id)}">Sửa kỷ niệm</button>`:''}`;
 if(!s.v){try{await el.decode()}catch{}if(me!=F.n)return;blur(el)}
 if(!film.open)return;old.classList.remove('on');ly.classList.add('on');setTimeout(()=>{if(!old.classList.contains('on'))old.innerHTML=''},950);
 const nx=F.L[i+1];if(nx&&!nx.v)new Image().src=U(nx.id);
 duck=!!s.v;music();let dur=4800;
 if(F.go&&s.i==0){$('#ft').innerHTML=`<b>${esc(nm)}</b><span>${esc(fr(m))}${nm!=m.line?'<br>'+esc(m.line):''}</span>`;$('#ft').className='on';$('#fc').style.opacity=0;dur=6400;setTimeout(()=>{if(me==F.n){$('#ft').className='';$('#fc').style.opacity=''}},3000)}else $('#fc').style.opacity='';
 const bar=$('#bar .now');
 if(s.v){el.play().catch(()=>{el.muted=true;el.play().catch(()=>{})});el.onended=()=>{if(me==F.n&&F.go)slide(F.i+1)};el.onerror=()=>{if(me!=F.n)return;F.go?slide(F.i+1):toastIn('Máy này không phát được video.')};
  const f=()=>{if(me!=F.n)return;bar.style.setProperty('--p',el.duration?el.currentTime/el.duration:0);F.raf=requestAnimationFrame(f)};f()}
 else if(F.go){const t0=performance.now();const f=t=>{if(me!=F.n)return;const p=Math.max(0,(t-t0)/dur);bar.style.setProperty('--p',Math.min(1,p));p<1?F.raf=requestAnimationFrame(f):slide(F.i+1)};F.raf=requestAnimationFrame(f)}}
const toastIn=t=>{$('#fc').insertAdjacentHTML('beforeend',`<span class="d">${esc(t)}</span>`)};
function theEnd(){F.go=false;mode();duck=false;music();$('#ft').innerHTML='<b>Còn tiếp…</b><div class="row"><button class="b p" id="ag">Chiếu lại</button><button class="b g" data-x>Về sổ</button></div>';$('#ft').className='on end';$('#ag').onclick=()=>{F.go=true;slide(0)};$('#ag').focus()}
$('#pp').onclick=()=>{F.go=!F.go;if(F.L[F.i].v){mode();const v=$('#film .ly.on video');if(v){v.controls=!F.go;F.go?v.play():v.pause()}}else slide(F.i)};
$('#pv').onclick=()=>slide(F.i-1);$('#nx').onclick=()=>slide(F.i+1);
film.onkeydown=e=>{if($('#ft').classList.contains('end'))return;if(e.key=='ArrowLeft')slide(F.i-1);else if(e.key=='ArrowRight')slide(F.i+1);else if(e.key==' '&&!e.target.closest('button,video')){e.preventDefault();$('#pp').click()}};
{let x=null,y;film.addEventListener('touchstart',e=>{x=e.touches.length==1&&!(e.target.closest('video')&&e.touches[0].clientY>innerHeight-110)?e.touches[0].clientX:null;y=e.touches[0].clientY},{passive:true});film.addEventListener('touchend',e=>{if(x==null||$('#ft').classList.contains('end'))return;const d=e.changedTouches[0].clientX-x,v=e.changedTouches[0].clientY-y;x=null;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(v)*1.4)slide(F.i+(d<0?1:-1));else if(v>110)film.close()})}
new MutationObserver(()=>{if(film.open)return;F.n++;F.go=false;cancelAnimationFrame(F.raf);$$('#film .ly').forEach(l=>{l.querySelector('video')?.pause();l.className='ly';l.innerHTML=''});duck=false;music();$$('.rw video').forEach(v=>{vis.unobserve(v);vis.observe(v)})}).observe(film,{attributeFilter:['open']});
$('#cine').onclick=()=>{const L=reel([...all].reverse(),8);L.length?cinema(L,0,true):toast(loaded?'Thêm ảnh vào một kỷ niệm rồi quay lại xem phim nhé.':'Sổ đang mở, đợi một chút nhé.')};

/* ---------- xem một kỷ niệm ---------- */
function open(m,i=0){if(m.photos.length||m.videos.length)return cinema(reel([m]),i);const v=$('#view');
 v.innerHTML=`<div class="pad"><div class="top"><span class="hint">${T[m.type]} · ${esc(fr(m))}</span><button class="x" data-x aria-label="Đóng">×</button></div><p class="h">${esc(m.line)}</p>${m.more?`<p class="more">${esc(m.more)}</p>`:''}${m.place?`<p class="hint">${esc(m.place)}</p>`:''}<div class="row">${canW?`<button class="b l" data-e="${esc(m.id)}">Sửa</button><button class="b l" data-del="${esc(m.id)}">Xóa</button>`:''}</div></div>`;
 if(!v.open)v.showModal();v.scrollTop=0}
let last='';
function random(){if(!all.length)return toast('Sổ chưa có kỷ niệm nào.');const L=all.filter(m=>m.id!=last||all.length==1),m=L[Math.random()*L.length|0];last=m.id;open(m)}

/* ---------- xóa, có hoàn tác ---------- */
let tt,onEnd=null;
function toast(t,undo,end){clearTimeout(tt);onEnd?.();onEnd=end||null;const b=$('#toast');b.innerHTML=`<span>${esc(t)}</span>${undo?'<button>Hoàn tác</button>':''}`;b.hidden=false;
 if(undo)b.querySelector('button').onclick=()=>{onEnd=null;b.hidden=true;clearTimeout(tt);undo()};
 tt=setTimeout(()=>{b.hidden=true;const f=onEnd;onEnd=null;f?.()},undo?9000:4500)}
const trash=ids=>{if(assets)ids.forEach(id=>assets.delete(id).catch(()=>{}))};
async function remove(ms,msg,keep){const old=ms.map(m=>[m.id,raw[m.id]]),done=[];
 const back=async()=>{try{for(const[id,x]of done)await db.doc('memories/'+id).set(x);if(keep)await db.doc('settings/couple').set(keep)}catch{toast('Chưa hoàn tác được hết, hãy kiểm tra lại sổ.')}};
 try{for(const o of old){await db.doc('memories/'+o[0]).delete();done.push(o)}if(keep)await db.doc('settings/couple').delete();toast(msg,back,()=>trash(ms.flatMap(mem)))}
 catch{toast('Chưa xóa được. Hãy thử lại.',done.length?back:null)}}

/* ---------- thêm, sửa ---------- */
let cur=null,pics=[],spot=null,ftype='moment',busy=false;
$('#i-area').innerHTML='<option value="">Không ghim</option><option value="x" hidden></option><optgroup label="Việt Nam">'+[...MAP.V].sort((a,b)=>a.n.localeCompare(b.n,'vi')).map(p=>`<option value="p${p.id}">${p.n}</option>`).join('')+'</optgroup><optgroup label="Thế giới">'+Object.entries(CN).filter(e=>e[0]!='VN').sort((a,b)=>a[1].localeCompare(b[1],'vi')).map(([i,n])=>`<option value="c${i}">${esc(n)}</option>`).join('')+'</optgroup>';
const types=()=>{$('#ty').innerHTML=Object.entries(T).map(([k,n])=>`<button type="button" class="chip" data-t="${k}" aria-pressed="${k==ftype}">${n}</button>`).join('');$('#el').hidden=ftype!='trip';$('#yl').hidden=ftype!='day';$('#dl').textContent=ftype=='trip'?'Từ ngày':'Ngày'};
const MAXP=24,showPics=()=>{$('#pics').innerHTML=pics.map((p,i)=>`<div>${p.pu||p.p||!p.vid?`<img src="${p.pu||(p.p?U(p.p):p.id?U(p.id):p.url)}" alt="${p.vid?'Video':'Ảnh'} ${i+1}">`:''}${p.vid?'<span class="vb">Video</span>':''}<button type="button" class="rm" data-rm="${i}" aria-label="Bỏ mục ${i+1}"><i>×</i></button></div>`).join('')+(assets&&pics.length<MAXP?'<label class="add">Thêm ảnh hoặc video<input type="file" id="i-pic" accept="image/*,video/*" multiple aria-label="Thêm ảnh hoặc video"></label>':'');
 $('#ph').textContent=assets?'Tấm đầu tiên là ảnh bìa. Video tối đa 30 MB.':'Tài khoản này chưa có quyền tải ảnh. Chủ sổ cần mời bạn với quyền Editor.'};
const showSpot=()=>{const o=$('#i-area').options[1];if(spot){o.hidden=false;o.textContent=spot.name;$('#i-area').value='x'}else{o.hidden=true;$('#i-area').value=''}};
function edit(m){cur=m||null;pics=m?[...m.photos.map(id=>({id,r:m.ar[id]||AR[id]})),...m.videos.map(v=>({id:v.v,p:v.p,r:v.r,vid:1}))]:[];ftype=m?.type||'moment';
 spot=m&&m.lat!=null?{name:m.place||CN[m.cc]||'Vị trí đã ghim',lat:m.lat,lon:m.lon,cc:m.cc,prov:m.prov}:null;
 $('#et').textContent=m?'Sửa kỷ niệm':'Thêm kỷ niệm';$('#i-line').value=m?.line||'';$('#i-more').value=m?.more||'';$('#i-date').value=m?.date||iso(today());$('#i-end').value=m?.end||'';$('#i-year').checked=m?.type=='day'?m.yearly:true;$('#i-place').value=m?.place||'';$('#sug').innerHTML='';$('#fe').hidden=true;
 types();showPics();showSpot();$('#view').close();film.close();$('#edit').showModal();$('#edit').scrollTop=0}

/* kinh, vĩ độ <-> toạ độ bản đồ (phép chiếu Miller, mép cắt ở 30°T) */
const PX=lon=>((lon+30+360)%360)*10,PY=lat=>MAP.top-1.25*Math.log(Math.tan(Math.PI/4+.4*lat*Math.PI/180))*1800/Math.PI;
const unY=y=>(Math.atan(Math.exp((MAP.top-y)*Math.PI/1800/1.25))-Math.PI/4)/.4*180/Math.PI,unX=x=>{const l=x/10-30;return l>180?l-360:l};
$('#i-area').onchange=e=>{const v=e.target.value;if(v=='x')return;const o=v[0]=='p'?MAP.V.find(p=>p.id==v.slice(1)):v[0]=='c'?MAP.W.find(w=>w.i==v.slice(1)):null;
 spot=o?{name:o.i?CN[o.i]:o.n,lat:unY(o.c[1]),lon:unX(o.c[0]),cc:o.i||'VN',prov:o.i?0:o.id}:null;if(o&&!$('#i-place').value)$('#i-place').value=spot.name};
$('#i-place').oninput=e=>{const q=plain(e.target.value.trim());if(spot){spot=null;showSpot()}if(q.length<2){$('#sug').innerHTML='';return}
 const s=PLACES.map((p,i)=>{const n=plain(p[0]);return[n.startsWith(q)?0:n.includes(' '+q)?1:n.includes(q)?2:plain(CN[p[3]]).startsWith(q)?3:9,i]}).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,5);
 $('#sug').innerHTML=s.map(([,i])=>`<button type="button" data-pl="${i}">${esc(PLACES[i][0])} <small>${esc(CN[PLACES[i][3]]||'')}</small></button>`).join('')};
async function shrink(f){const b=await createImageBitmap(f),k=Math.min(1,1800/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.round(b.width*k);c.height=Math.round(b.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(b,0,0,c.width,c.height);b.close();const r=c.width/c.height;return new Promise((ok,j)=>c.toBlob(o=>o?ok({blob:o,r}):j(Error()),'image/jpeg',.86))}
const clip=f=>new Promise((ok,no)=>{const v=document.createElement('video'),url=URL.createObjectURL(f),t=setTimeout(()=>no(Error()),15000);v.muted=true;v.playsInline=true;v.preload='auto';v.onerror=()=>{clearTimeout(t);no(Error())};v.onloadeddata=()=>{v.currentTime=Math.min(1,(v.duration||2)/2)};v.onseeked=()=>{clearTimeout(t);const k=Math.min(1,900/Math.max(v.videoWidth,v.videoHeight)),c=document.createElement('canvas');if(!v.videoWidth)return no(Error());c.width=v.videoWidth*k;c.height=v.videoHeight*k;c.getContext('2d').drawImage(v,0,0,c.width,c.height);c.toBlob(o=>o?ok({vid:1,blob:f,url,pb:o,pu:URL.createObjectURL(o),r:v.videoWidth/v.videoHeight}):no(Error()),'image/jpeg',.82)};v.src=url});
const fail=t=>{$('#fe').textContent=t;$('#fe').hidden=!t;if(t)$('#fe').scrollIntoView({block:'nearest'})};
$('#pics').onchange=async e=>{const fs=[...e.target.files].slice(0,MAXP-pics.length),bad=[],big=[];fail('');
 for(const f of fs){const vd=f.type.startsWith('video/');if(vd&&f.size>30*1048576){big.push(f.name);continue}try{if(vd)pics.push(await clip(f));else{const o=await shrink(f);pics.push({...o,url:URL.createObjectURL(o.blob)})}}catch{bad.push(f.name)}}
 showPics();if(bad.length||big.length)fail([bad.length&&'Không đọc được '+bad.join(', ')+'. Hãy đổi ảnh sang JPG, video sang MP4 rồi thêm lại.',big.length&&big.join(', ')+' nặng quá 30 MB. Hãy cắt ngắn rồi thêm lại.'].filter(Boolean).join(' '))};
$('#f').onsubmit=async e=>{e.preventDefault();if(busy)return;fail('');const ln=$('#i-line').value.trim(),date=$('#i-date').value,end=ftype=='trip'?$('#i-end').value:'';
 if(!ln)return fail('Viết một câu ngắn để sau này còn nhớ nhé.');if(!isD(date))return fail('Chọn ngày của kỷ niệm.');if(end&&end<date)return fail('Ngày về đang trước ngày đi.');
 busy=true;const b=$('#save'),n=pics.filter(p=>!p.id).length;b.disabled=true;let k=0;
 try{for(const p of pics)if(!p.id){b.textContent=`Đang tải ${++k}/${n}…`;if(p.pb&&!p.p)p.p=(await assets.upload(p.pb)).id;p.id=(await assets.upload(p.blob)).id}
  b.textContent='Đang lưu…';const ph=pics.filter(p=>!p.vid),vs=pics.filter(p=>p.vid),ids=[...ph.map(p=>p.id),...vs.flatMap(p=>[p.id,p.p])],R=v=>+v.toFixed(3),x={type:ftype,date,line:ln,photos:ph.map(p=>p.id),ar:Object.fromEntries(ph.filter(p=>p.r).map(p=>[p.id,R(p.r)]))},more=$('#i-more').value.trim(),pl=$('#i-place').value.trim();
  if(vs.length)x.videos=vs.map(p=>({v:p.id,p:p.p||'',r:R(p.r)}));if(end)x.end=end;if(more)x.more=more;if(pl)x.place=pl;if(spot)Object.assign(x,{lat:+spot.lat.toFixed(4),lon:+spot.lon.toFixed(4),cc:spot.cc,prov:spot.prov||0});
  if(ftype=='day')x.yearly=$('#i-year').checked;if(cur?.art&&!ids.length)x.art=cur.art;
  const gone=(cur?mem(cur):[]).filter(i=>!ids.includes(i));
  await(cur?db.doc('memories/'+cur.id):db.collection('memories').doc()).set(x);trash(gone);$('#edit').close();toast(cur?'Đã lưu thay đổi.':'Đã cất kỷ niệm vào sổ.')}
 catch(err){fail(err?.code=='quota_exceeded'?'Sổ đã đầy dung lượng. Hãy xóa bớt ảnh cũ rồi lưu lại.':err?.code=='invalid_argument'?'Tài khoản này chưa có quyền ghi vào sổ. Chủ sổ cần mời bạn với quyền Editor.':'Chưa lưu được, nội dung vẫn còn ở đây. Hãy thử lại.')}
 finally{busy=false;b.disabled=false;b.textContent='Lưu kỷ niệm'}};
$('#who').onclick=()=>{if(!canW||!db)return;$('#u-a').value=cp.a||'';$('#u-b').value=cp.b||'';$('#u-d').value=start();$('#ue').hidden=true;$('#us').showModal()};
$('#uf').onsubmit=async e=>{e.preventDefault();const s=$('#u-d').value,er=t=>{$('#ue').textContent=t;$('#ue').hidden=false};if(!isD(s)||D(s)>today())return er('Chọn một ngày từ hôm nay trở về trước.');
 try{await db.doc('settings/couple').set({a:$('#u-a').value.trim(),b:$('#u-b').value.trim(),start:s});$('#us').close()}catch{er('Chưa lưu được. Hãy thử lại.')}};

/* ---------- ngày của mình ---------- */
function days(){const t=today(),n0=num(t),up=[];
 const yr=(s,name)=>{const d=D(s);let y=t.getFullYear(),x=new Date(y,d.getMonth(),d.getDate());if(num(x)<n0)x=new Date(++y,d.getMonth(),d.getDate());up.push({n:num(x)-n0,d:iso(x),name,k:Math.max(0,y-d.getFullYear())})};
 const ys=all.filter(m=>m.type=='day'&&m.yearly);ys.forEach(m=>yr(m.date,m.line));const s=start();
 if(s){if(!ys.some(m=>m.date==s))yr(s,'Ngày bắt đầu bên nhau');const a=n0-num(D(s)),g=(Math.floor(a/500)+1)*500,x=D(s);x.setDate(x.getDate()+g);up.push({n:g-a,d:iso(x),name:g.toLocaleString('vi-VN')+' ngày bên nhau'})}
 all.filter(m=>m.type!='moment'&&!m.yearly&&num(D(m.date))>n0).forEach(m=>up.push({n:num(D(m.date))-n0,d:m.date,name:m.line}));
 up.sort((a,b)=>a.n-b.n);const f=up[0];
 $('#next').innerHTML=f?`<span>${f.n?'Sắp tới, còn':'Chính là'}</span><b>${f.n?f.n+' ngày':'Hôm nay'}</b><h2>${esc(f.name)}</h2><span>${esc(fd(f.d))}${f.k?', tròn '+f.k+' năm':''}</span>`:'<h2>Chưa có ngày nào để đếm ngược</h2><p>Thêm một “Ngày kỷ niệm” và chọn nhắc hằng năm.</p>';
 $('#up').innerHTML=up.slice(1,7).map(u=>`<li><span>${esc(u.name)}<small>${esc(fd(u.d))}${u.k?', tròn '+u.k+' năm':''}</small></span><b>${u.n?`còn ${u.n} ngày`:'hôm nay'}</b></li>`).join('');
 const cs=new Set(all.filter(m=>m.cc).map(m=>m.cc)),ps=new Set(all.filter(m=>m.prov).map(m=>m.prov));
 $('#st').innerHTML=[[all.filter(m=>m.type=='trip').length,'chuyến đi'],[cs.size,'quốc gia, vùng lãnh thổ'],[ps.size,'tỉnh thành Việt Nam'],[all.filter(m=>m.type=='moment').length,'khoảnh khắc nhỏ']].map(([n,l])=>`<span><b>${n}</b>${l}</span>`).join('');
 calendar()}
function calendar(){const at={},rank={moment:1,trip:2,day:3};all.forEach(m=>{let a=num(D(m.date));const b=m.end?Math.min(num(D(m.end)),a+90):a;for(;a<=b;a++)(at[a]??=[]).push(m)});
 const now=today().getFullYear(),ys=all.map(m=>+m.date.slice(0,4)),lo=Math.min(...ys,start()?+start().slice(0,4):now,now),hi=Math.max(...ys,now);year=Math.min(hi,Math.max(lo,year));
 const month=i=>{const f=(new Date(year,i,1).getDay()+6)%7,l=new Date(year,i+1,0).getDate();
  const cell=d=>{const L=at[num(new Date(year,i,d))];if(!L)return`<span>${d}</span>`;const m=[...L].sort((a,b)=>rank[b.type]-rank[a.type])[0];return`<button class="${m.type}0" data-m="${esc(m.id)}" aria-label="${d} tháng ${i+1}: ${esc(m.line)}">${d}</button>`};
  return`<div><h3>Tháng ${i+1}</h3><div class="g7">${'<i></i>'.repeat(f)}${Array.from({length:l},(_,d)=>cell(d+1)).join('')}</div></div>`};
 $('#cal').innerHTML=`<header><button data-y="-1" aria-label="Năm trước" ${year<=lo?'disabled':''}>‹</button><h2>Năm ${year}</h2><button data-y="1" aria-label="Năm sau" ${year>=hi?'disabled':''}>›</button></header><div class="ms">${Array.from({length:12},(_,i)=>month(i)).join('')}</div><div class="key"><span><i style="background:var(--red)"></i>Ngày kỷ niệm</span><span><i style="background:#f6c9b8"></i>Chuyến đi</span><span><i style="background:var(--sky2)"></i>Khoảnh khắc</span></div>`}

/* ---------- bản đồ ---------- */
const map=$('#map'),W=3600;let cam={x:1400,y:800,w:1800},raf=0,built=false,seen=false,pts=[],playing=0,onId='',pk='';
function build(){built=true;$('#land').innerHTML=MAP.W.map(w=>`<path class="c" data-c="${w.i}" d="${w.d}"><title>${esc(CN[w.i]||w.n)}</title></path>`).join('')
 +`<g transform="translate(${MAP.vo}) scale(${1/6})">${MAP.V.map(p=>`<path class="pv" data-p="${p.id}" d="${p.d}"/>`).join('')}</g>`
 +MAP.isl.map(g=>`<g class="isl">${g.p.map(p=>`<path class="c" data-c="VN" d="M${p[0]-.6} ${p[1]}a.6.45 0 1 0 1.2 0a.6.45 0 1 0-1.2 0z"/>`).join('')}<text data-x="${g.p[0][0]+(g.n=='Hoàng Sa'?6:18)}" data-y="${g.p[0][1]+(g.n=='Hoàng Sa'?11:14)}">${g.n}</text></g>`).join('')}
const size=()=>{const r=map.getBoundingClientRect();return[r.width||800,r.height||600]};
function draw(){const[pw,ph]=size(),ar=ph/pw;cam.w=Math.max(9,Math.min(W,cam.w));const h=cam.w*ar;
 cam.x=Math.max(cam.w/2,Math.min(W-cam.w/2,cam.x));cam.y=h>MAP.h?MAP.h/2:Math.max(h/2,Math.min(MAP.h-h/2,cam.y));
 map.setAttribute('viewBox',[cam.x-cam.w/2,cam.y-h/2,cam.w,h].map(v=>v.toFixed(3)).join(' '));const u=cam.w/pw;
 map.classList.toggle('vn',u<.55);map.style.touchAction=cam.w>2600?'pan-y':'none';$$('.isl text').forEach(t=>t.setAttribute('transform',`translate(${t.dataset.x} ${t.dataset.y}) scale(${u})`));
 const g=[];for(const p of pts){const q=g.find(q=>Math.hypot(q.x-p.x,q.y-p.y)<30*u);q?q.l.push(p):g.push({x:p.x,y:p.y,l:[p]})}
 const key=g.map(q=>q.l.map(p=>p.m.id).join()).join('|')+onId;
 if(key!=pk){pk=key;$('#pins').innerHTML=g.map(q=>{const ns=[...new Set(q.l.map(p=>p.m.place||CN[p.m.cc]||''))];return`<g class="pin ${q.l.some(p=>p.m.id==onId)?'on':''}" role="button" tabindex="0" aria-label="${esc(ns.join(', '))}, ${q.l.length} kỷ niệm"><circle r="22" cy="-16" fill="transparent"/><path d="M0 0C-5-7-17-14-17-24C-17-32-11-36-7-36C-3-36-1-34 0-31C1-34 3-36 7-36C11-36 17-32 17-24C17-14 5-7 0 0Z"/>${q.l.length>1?`<text class="k" y="-16">${q.l.length}</text>`:''}<text class="n" y="17">${esc(ns.length==1?ns[0]:'')}</text></g>`}).join('')}
 const box=[];$$('.pin').forEach((e,i)=>{const q=g[i];e.q=q;e.setAttribute('transform',`translate(${q.x} ${q.y}) scale(${u})`);
  const t=e.querySelector('.n'),w=t.textContent.length*7.4+8,X=q.x/u,Y=q.y/u,b=[X-w/2,Y+4,X+w/2,Y+22];
  const hit=box.some(c=>b[0]<c[2]&&b[2]>c[0]&&b[1]<c[3]&&b[3]>c[1])||g.some((o,j)=>j!=i&&Math.abs(o.x/u-X)<w/2+17&&o.y/u-36<b[3]&&o.y/u>b[1]);
  t.style.display=hit?'none':'';if(!hit)box.push(b)})}
function fly(x,y,w,ms=1300){cancelAnimationFrame(raf);w=Math.max(9,Math.min(W,w));if(calm||!ms){cam={x,y,w};draw();return Promise.resolve()}
 const a={...cam},t0=performance.now(),dist=Math.hypot(x-a.x,y-a.y)*1.15,up=dist>Math.max(a.w,w)?Math.log(dist/Math.sqrt(a.w*w)):0;
 return new Promise(r=>{const f=t=>{const p=Math.max(0,Math.min(1,(t-t0)/ms)),e=p<.5?2*p*p:1-(2-2*p)**2/2;cam={x:a.x+(x-a.x)*e,y:a.y+(y-a.y)*e,w:Math.exp(Math.log(a.w)+(Math.log(w)-Math.log(a.w))*e+up*Math.sin(Math.PI*e))};draw();if(p<1)raf=requestAnimationFrame(f);else r()};raf=requestAnimationFrame(f)})}
function fit(ps,min=60,ms){if(!ps.length)return fly(1500,800,W,ms);const[pw,ph]=size(),xs=ps.map(p=>p.x),ys=ps.map(p=>p.y),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);return fly((a+b)/2,(c+d)/2,Math.max(min,(b-a)*1.35,(d-c)*1.45*pw/ph),ms)}
const goVN=ms=>{const[pw,ph]=size();return fly(1377,868,Math.max(150,205*pw/ph),ms)};
function mapData(first){if(!built)build();dirtyMap=false;
 pts=all.filter(m=>m.lat!=null&&Math.abs(m.lat)<=78&&Math.abs(m.lon)<=180).map(m=>({m,x:PX(m.lon),y:PY(m.lat)}));
 const cs=new Set(all.map(m=>m.cc)),ps=new Set(all.map(m=>m.prov));$$('#land .c').forEach(e=>e.classList.toggle('v',!!e.dataset.c&&cs.has(e.dataset.c)));$$('.pv').forEach(e=>e.classList.toggle('v',ps.has(+e.dataset.p)));pk='';
 const by={};pts.forEach(p=>{const c=by[p.m.cc]??={},k=p.m.place||CN[p.m.cc]||'Chưa đặt tên';(c[k]??=[]).push(p)});
 $('#side').innerHTML=pts.length?'<h2>Những nơi mình đã qua</h2>'+Object.entries(by).sort((a,b)=>Object.keys(b[1]).length-Object.keys(a[1]).length).map(([c,o])=>`<h3>${esc(CN[c]||'Nơi khác')}</h3><ul>${Object.entries(o).map(([k,l])=>`<li><button data-at="${esc(l[0].m.id)}"><span>${esc(k)}</span><small>${l.length>1?l.length+' kỷ niệm':l[0].m.date.slice(0,4)}</small></button></li>`).join('')}</ul>`).join(''):'<h2>Bản đồ đang trống</h2><p>Kỷ niệm nào có nơi chốn sẽ tự hiện thành một trái tim ở đây.</p>';
 if(first)fit(pts,60,0);else draw()}
const capt=(m,o='')=>{const c=$('#cap');c.hidden=!m;if(m)c.innerHTML=`${has(m)?pic(m):'<span class="pic"></span>'}<div class="t"><small>${esc(fr(m))}</small><p class="h">${esc(m.line)}</p>${o||`<button class="b l" data-m="${esc(m.id)}">Mở kỷ niệm</button>`}</div>`};
const stop=()=>{if(!playing)return;playing=0;onId='';$('#play').textContent='Kể lại hành trình';$('#arc').removeAttribute('d');cancelAnimationFrame(raf);capt(null)};
async function play(){if(playing)return stop();const L=[...pts].reverse();if(!L.length)return toast('Chưa có kỷ niệm nào được ghim.');
 const me=playing=Date.now(),wait=ms=>new Promise(r=>setTimeout(r,ms));$('#play').textContent='Dừng lại';capt(null);let a=null;
 for(const p of L){const d=a?Math.hypot(a.x-p.x,a.y-p.y):0;if(d){$('#arc').setAttribute('d',`M${a.x} ${a.y}Q${(a.x+p.x)/2} ${(a.y+p.y)/2-d*.22} ${p.x} ${p.y}`);capt(null)}
  onId=p.m.id;await Promise.race([fly(p.x,p.y,p.m.cc=='VN'?110:260,d>200?2400:1500),wait(3500)]);if(playing!=me)return;
  capt(p.m,`<small>${esc(p.m.place)}</small>`);await wait(2600);if(playing!=me)return;a=p}
 stop();fit(pts)}
$('#play').onclick=play;$('#zi').onclick=()=>{stop();fly(cam.x,cam.y,cam.w/1.8,350)};$('#zo').onclick=()=>{stop();fly(cam.x,cam.y,cam.w*1.8,350)};
const placeList=l=>{const v=$('#view');v.innerHTML=`<div class="pad side"><div class="top"><h2>${esc(l[0].m.place)}</h2><button class="x" data-x aria-label="Đóng">×</button></div><ul>${l.map(p=>`<li><button data-m="${esc(p.m.id)}"><span>${esc(p.m.line)}</span><small>${esc(fd(p.m.date))}</small></button></li>`).join('')}</ul></div>`;if(!v.open)v.showModal()};
const pin=e=>{const q=e.q;stop();capt(null);const s=Math.max(...q.l.map(p=>Math.hypot(p.x-q.x,p.y-q.y)));if(s>.3&&cam.w>12)return fit(q.l,9);q.l.length==1?open(q.l[0].m):placeList(q.l)};
{const P=new Map;let moved=0;
 map.onpointerdown=e=>{P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size==1)moved=0};
 map.onpointermove=e=>{const o=P.get(e.pointerId);if(!o)return;const u=cam.w/size()[0],dx=e.clientX-o[0],dy=e.clientY-o[1];
  if(P.size==1){moved+=Math.abs(dx)+Math.abs(dy);if(moved<5)return;if(!map.hasPointerCapture(e.pointerId)){stop();cancelAnimationFrame(raf);map.setPointerCapture(e.pointerId)}cam.x-=dx*u;cam.y-=dy*u}
  else{moved=9;stop();const q=[...P].find(([k])=>k!=e.pointerId)[1],a=Math.hypot(o[0]-q[0],o[1]-q[1]),b=Math.hypot(e.clientX-q[0],e.clientY-q[1]);cam.w*=Math.max(.8,Math.min(1.25,a/(b||1)));cam.x-=dx*u/2;cam.y-=dy*u/2}
  P.set(e.pointerId,[e.clientX,e.clientY]);draw()};
 map.onpointerup=map.onpointercancel=map.onpointerleave=e=>{P.delete(e.pointerId)};
 map.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();stop();cancelAnimationFrame(raf);cam.w*=Math.exp(e.deltaY*.004);draw()},{passive:false});
 map.onclick=e=>{if(moved>=5)return;const p=e.target.closest('.pin');if(p)pin(p);else if(e.target.dataset.c=='VN'&&cam.w>600){stop();goVN()}}}
map.onkeydown=e=>{const p=e.target.closest('.pin');if(p&&(e.key=='Enter'||e.key==' ')){e.preventDefault();pin(p)}};
const ro=new ResizeObserver(()=>{if(built&&!$('#v-ban-do').hidden)draw()});ro.observe($('#mb'));

/* ---------- điều hướng và sự kiện ---------- */
const toNav=b=>scrollTo({top:$('main').offsetTop-$('#nav').offsetHeight,behavior:calm?'instant':b});
const V=['chuyen-minh','ban-do','ngay-cua-minh'];
function route(){const h=location.hash.slice(1),v=V.includes(h)?h:V[0];V.forEach(x=>$('#v-'+x).hidden=x!=v);$$('nav a').forEach(a=>a.hash=='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(v=='ban-do'){if(dirtyMap||!built)mapData(!seen);if(loaded)seen=true}else stop();if(V.includes(h))toNav('instant')}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
 if('add'in d){if(db)edit();else toast('Sổ chưa mở xong, đợi một chút nhé.')}
 else if('x'in d)t.closest('dialog').close();
 else if(d.m||d.o){const m=byId(d.m||d.o);if(m)open(m,+d.i||0)}
 else if(d.film){const m=byId(d.film);if(m)cinema(reel([m]),0,true)}
 else if(d.e)edit(byId(d.e));
 else if(d.del){const m=byId(d.del);$('#view').close();if(m)remove([m],'Đã xóa kỷ niệm.')}
 else if('f'in d){filter=d.f;chips();line();$(`[data-f="${filter}"]`).focus()}
 else if(d.t){ftype=d.t;types();$(`[data-t="${ftype}"]`).focus()}
 else if(d.rm){const[p]=pics.splice(+d.rm,1);[p.url,p.pu].forEach(u=>u&&URL.revokeObjectURL(u));showPics()}
 else if(d.pl){const p=PLACES[+d.pl];spot={name:p[0],lat:p[1],lon:p[2],cc:p[3],prov:p[4]||0};$('#i-place').value=p[0];$('#sug').innerHTML='';showSpot();$('#i-place').focus()}
 else if(d.y){year+=+d.y;calendar()}
 else if(d.go){stop();capt(null);if(d.go=='v')goVN();else fly(1500,800,W)}
 else if(d.at){stop();const p=pts.find(p=>p.m.id==d.at);if(p){fly(p.x,p.y,p.m.cc=='VN'?90:220);capt(p.m);if(innerWidth<=900)$('#mb').scrollIntoView({block:'center'})}}
 else if(t.matches('nav a')&&t.hash==location.hash)toNav('smooth')});
$('#rnd').onclick=random;$('#q').oninput=line;$('#wipe').onclick=()=>remove(all.filter(m=>m.sample),'Đã xóa dữ liệu mẫu.',cp.sample?{...cp}:null);
$('#view').addEventListener('click',e=>{if(e.target==$('#view'))$('#view').close()});
chips();head();route();boot();
}
