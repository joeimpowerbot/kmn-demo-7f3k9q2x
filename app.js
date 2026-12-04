(function(){
'use strict';
/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg=(d,w=24)=>`<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={
 back:svg('<path d="M15 5l-7 7 7 7"/>'),close:svg('<path d="M6 6l12 12M18 6L6 18"/>'),
 home:svg('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'),
 cal:svg('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
 gift:svg('<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8.5h14V12M12 8v12.5M12 8c-1.5-4-6-4-5.5-1S12 8 12 8zm0 0c1.5-4 6-4 5.5-1S12 8 12 8z"/>'),
 user:svg('<circle cx="12" cy="8.5" r="4"/><path d="M4 20.5c1.5-4 4.5-5.5 8-5.5s6.5 1.5 8 5.5"/>'),
 copy:svg('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',20),
 check:svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>',22),alert:svg('<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.01"/>',22),
 search:svg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',20),chev:svg('<path d="M9 5l7 7-7 7"/>',20),
 down:svg('<path d="M5 9l7 7 7-7"/>',20),up:svg('<path d="M5 15l7-7 7 7"/>',20),
 eye:svg('<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',20),
 eyeOff:svg('<path d="M17.94 17.94A10 10 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',20),
 nights:svg('<rect x="2" y="13" width="20" height="6" rx="2"/><path d="M2 13v-1a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v1"/><path d="M9 7V5m6 2V5"/>',28),
 rates:svg('<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5"/>',28)
};
function qrSvg(text){const q=qrcode(0,'M');q.addData(text);q.make();const n=q.getModuleCount();let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c},${r}h1v1h-1z`;return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path d="${d}" fill="#111"/></svg>`;}
const TODAY='14 ธ.ค. 2569';
const REWARDS=[
 {cost:2,title:'บัตรกำนัลอาหาร 100 บาท',desc:'ใช้ที่ร้านอาหารบนเกาะ',kind:'voucher',opts:null},
 {cost:3,title:'เครื่องดื่มหรือของหวาน 1 อย่าง',desc:'ค็อกเทล ม็อกเทล หรือฮันนี่โทสต์ไอศกรีม',kind:'item',opts:['ค็อกเทล','ม็อกเทล','ฮันนี่โทสต์ไอศกรีม']},
 {cost:5,title:'ของที่ระลึก 1 ชิ้น',desc:'หมวก เสื้อยืด หรือพวงกุญแจไม้',kind:'item',opts:['หมวก','เสื้อยืด','พวงกุญแจไม้']},
 {cost:7,title:'จานใหญ่หรือไวน์',desc:'ซีฟู้ดแพลตเตอร์ ซาชิมิแพลตเตอร์ หรือไวน์ 1 ขวด',kind:'item',opts:['ซีฟู้ดแพลตเตอร์','ซาชิมิแพลตเตอร์','ไวน์ 1 ขวด']},
 {cost:10,title:'พักฟรี 1 คืน',desc:'ได้โค้ดใช้ครั้งเดียว กรอกตอนจองผ่านเว็บไซต์',kind:'night',opts:null}
];
const MILE={3:'ค็อกเทล',5:'ของที่ระลึก',7:'แพลตเตอร์',10:'พักฟรี'};
const CODES={KITTI4M:{owner:'กิตติ ล.',mid:'m7',discount:500},TANA9Q:{owner:'ธนา ศ.',mid:'m4',discount:500},PIYA3N:{owner:'ปิยะนุช ร.',mid:'m5',discount:500}};
const ROOM=4200;
const mask=p=>{const d=String(p||'').replace(/\D/g,'');return d.length===10?`${d.slice(0,3)}-xxx-${d.slice(6)}`:'—';};

/* ---------- state ---------- */
function seed(vet){
 const M=(id,name,phone,src,nights,pts,last,consent,ledger,extra)=>Object.assign({id,name,phone,src,nights,pts,last,consent,ledger,code:null,own:0,friend:0,since:''},extra||{});
 const L=(d,t,ref,a)=>({d,t,ref,by:'ระบบ (เช็คเอาท์)',a});
 const members=[
  M('m0','ภัทรา สุขเจริญ','081-xxx-4521','LINE',vet?7:0,vet?7:0,vet?'20 ก.ค. 2569':'ยังไม่เคยพัก',true,vet?[
    L('8 พ.ย. 2569','เพื่อนพัก · นริน ก. 2 คืน','KMN-2411-0102',2),L('20 ก.ค. 2569','พักเอง 2 คืน','KMN-2407-0333',2),L('15 มี.ค. 2569','พักเอง 3 คืน','KMN-2403-0051',3)]:[],
    {code:'PATTRA7K',own:vet?5:0,friend:vet?2:0,active:vet,since:vet?'15 มี.ค. 2569':TODAY}),
  M('m1','นริน กิตติวงศ์','089-xxx-1180','เว็บไซต์',9,8,'8 พ.ย. 2569',true,[L('8 พ.ย. 2569','พักเอง 2 คืน','KMN-2411-0102',8)],{code:'NARIN2K',since:'2 ก.พ. 2568'}),
  M('m2','สมชาย วงศ์ไทย','086-xxx-3307','LINE',11,1,'28 ต.ค. 2569',false,[L('28 ต.ค. 2569','พักเอง 3 คืน','KMN-2410-0275',11),{d:'28 ต.ค. 2569',t:'แลกพักฟรี 1 คืน',ref:'KMN-R-47102',by:'ระบบ',a:-10}],{code:'SOMCH5W',since:'10 พ.ค. 2568'}),
  M('m3','กมลชนก ทองดี','083-xxx-2871','เว็บไซต์',2,2,'12 ต.ค. 2569',true,[L('12 ต.ค. 2569','พักเอง 2 คืน','KMN-2410-0090',2)],{code:'KAMON8X',since:'12 ต.ค. 2569'}),
  M('m4','ธนา ศรีสวัสดิ์','092-xxx-7745','LINE',0,3,'ยังไม่เคยพัก',true,[L('2 ธ.ค. 2569','เพื่อนพัก · ชุดโค้ด TANA9Q','—',3)],{code:'TANA9Q',since:'1 ธ.ค. 2569'}),
  M('m5','ปิยะนุช รัตนา','081-xxx-9902','เว็บไซต์',4,4,'2 ต.ค. 2569',true,[L('2 ต.ค. 2569','พักเอง 4 คืน','KMN-2410-0012',4)],{code:'PIYA3N',since:'4 มิ.ย. 2568'}),
  M('m6','David K.','095-xxx-2214','เว็บไซต์',0,0,'ยังไม่เคยพัก',false,[],{code:'DAVID6K',since:'21 ก.ย. 2569'}),
  M('m7','กิตติ ลิ้มสกุล','083-xxx-6620','LINE',5,5,'11 ส.ค. 2569',true,[L('11 ส.ค. 2569','พักเอง 5 คืน','KMN-2408-0140',5)],{code:'KITTI4M',since:'20 เม.ย. 2568'})
 ];
 const R=(d,code,owner,user,b,n,st,lb)=>({d,code,owner,user,b,n,st,lb});
 const refLog=[
  R('28 พ.ย. 2569','TANA9Q','ธนา ศ.','อรอุมา พ.','KMN-2411-0190',2,'ok','ให้แต้มแล้ว'),R('25 พ.ย. 2569','TANA9Q','ธนา ศ.','ปิยะนุช ร.','KMN-2411-0166',1,'ok','ให้แต้มแล้ว'),
  R('20 พ.ย. 2569','TANA9Q','ธนา ศ.','สมชาย ว.','KMN-2411-0150',3,'ok','ให้แต้มแล้ว'),R('12 พ.ย. 2569','TANA9Q','ธนา ศ.','กมลชนก ท.','KMN-2411-0121',2,'ok','ให้แต้มแล้ว'),
  R('6 พ.ย. 2569','TANA9Q','ธนา ศ.','David K.','KMN-2411-0098',2,'ok','ให้แต้มแล้ว'),R('30 ต.ค. 2569','PIYA3N','ปิยะนุช ร.','David K.','KMN-2410-0301',2,'no','ยกเลิกการจอง'),
  R('2 ต.ค. 2569','KITTI4M','กิตติ ล.','อรอุมา พ.','KMN-2410-0044',2,'ok','ให้แต้มแล้ว')
 ];
 const friends=[];
 if(vet){
  refLog.unshift(R('1 ธ.ค. 2569','PATTRA7K','ภัทรา ส.','ธนา ศ.','KMN-2412-0201',3,'wait','รอเช็คเอาท์'));
  refLog.push(R('25 ต.ค. 2569','PATTRA7K','ภัทรา ส.','นริน ก.','KMN-2411-0102',2,'ok','ให้แต้มแล้ว'));
  friends.push({n:'นริน ก.',d:'เช็คเอาท์ 8 พ.ย. 2569 · 2 คืน',st:'done',nights:2},{n:'ธนา ศ.',d:'จองแล้ว 19-22 ธ.ค. 2569 · 3 คืน',st:'wait',nights:3});
 }
 return {
  members,refLog,friends,
  form:{name:'ภัทรา สุขเจริญ',email:'pattra.sample@example.com',phone:'',bday:'',addr:'',who:null,interests:[],mkt:true,terms:false,open:false,errors:null},
  webAuth:{user:null},
  webForm:{name:'',email:'',password:'',showPw:false,familyStatus:'',forgotEmail:'',newPassword:'',mergePw:'',terms:false,errors:null},
  booking:{ref:'KMN-2412-0188',status:'pending',nights:2,code:null,input:'',cs:null},
  coupons:[],cseq:0,
  seedCoupons:[
   {id:'KMN-R-47102',member:'สมชาย ว.',title:'พักฟรี 1 คืน',issued:'20 ก.ย. 2569',status:'used',usedAt:'28 ต.ค. 2569'},
   {id:'KMN-R-47951',member:'นริน ก.',title:'ค็อกเทล',issued:'8 พ.ย. 2569',status:'ready',usedAt:''}],
  checkouts:[
   {id:'c0',name:'ภัทรา สุขเจริญ',ref:'KMN-2412-0188',ch:'เว็บไซต์',nights:2,mid:'m0',done:false},
   {id:'c1',name:'สมชาย ว.',ref:'KMN-2412-0175',ch:'LINE',nights:3,mid:'m2',done:true},
   {id:'c2',name:'Emma L.',ref:'AGD-88412',ch:'Agoda',nights:2,mid:null,done:false},
   {id:'c3',name:'กมลชนก ท.',ref:'KMN-2412-0190',ch:'เว็บไซต์',nights:1,mid:'m3',done:false},
   {id:'c4',name:'วรวุฒิ จ.',ref:'BKC-55021',ch:'Booking.com',nights:2,mid:null,done:false}],
  adjust:{amt:'',reason:'',err:null}
 };
}
let S=seed(false);
function freshUI(){return {role:'guest',staff:'front',g:{screen:'G01',stack:[],p:{}},c:{screen:'scan',code:''},f:{sel:'c0',detail:false},a:{screen:'list',mid:null,tab:'pts',q:'',filter:'all',rq:'',rfilter:'all',rErr:true,rBusy:false},sheet:null,modal:null,paying:false,bright:false,copied:false,toast:null,undo:null,cinput:'',fq:'',wview:'line',wscreen:'W01',wstack:[],wp:{}};}
let U=freshUI();
const me=()=>S.members[0];
const memberById=id=>S.members.find(m=>m.id===id);
const redeemable=()=>REWARDS.filter(r=>r.cost<=me().pts).length;
const codeUses=code=>S.refLog.filter(r=>r.code===code&&r.st!=='no').length;

/* ---------- toast ---------- */
let toastT;
function toast(text,undoFn){U.toast={text,undo:!!undoFn};U.undo=undoFn||null;clearTimeout(toastT);toastT=setTimeout(()=>{U.toast=null;paintToast();},undoFn?7000:3200);paintToast();}
function paintToast(){const el=$('#toast');if(!U.toast){el.innerHTML='';return;}el.innerHTML=`<div class="toast" role="status">${IC.check}<span>${esc(U.toast.text)}</span>${U.toast.undo?'<button data-act="undo">เลิกทำ</button>':''}</div>`;}

/* ---------- guest ---------- */
const sbar=d=>`<div class="sb${d?' sb-dark':''}"><span>9:41</span><span class="sb-r">LINE</span></div>`;
const appbar=(title,left)=>`<header class="appbar">${left==='back'?`<button class="iconbtn" data-act="back" aria-label="ย้อนกลับ">${IC.back}</button>`:left==='close'?`<button class="iconbtn" data-act="cscan" aria-label="ปิด">${IC.close}</button>`:'<span class="iconbtn"></span>'}<h1>${title}</h1><span class="iconbtn"></span></header>`;
const tabbar=a=>{const it=[['home','หน้าแรก','HOME'],['cal','จองห้องพัก','BOOK'],['gift','รางวัล','G07'],['user','บัญชี','ACC']];return `<nav class="tabbar" aria-label="เมนูหลัก">${it.map((x,i)=>`<button class="tab${i===a?' on':''}" data-tab="${x[2]}" ${i===a?'aria-current="page"':''}>${IC[x[0]]}<span>${x[1]}</span></button>`).join('')}</nav>`;};
function ladder(p){const cells=Array.from({length:10},(_,i)=>`<i class="${i+1<=p?'f':''}"></i>`).join('');const lb=Object.keys(MILE).map(n=>`<span style="left:${(n-0.5)*10}%" class="${n<=p?'got':''}">${n}<br><small>${MILE[n]}</small></span>`).join('');return `<div class="ladder" role="img" aria-label="${p} จาก 10 แต้ม"><div class="cells">${cells}</div><div class="lbls">${lb}</div></div>`;}
function field(id,label,o){o=o||{};const value=o.value||'',err=o.err||'';return `<div class="field"><label for="f-${id}">${label}${o.req===false?' <em>ไม่บังคับ</em>':''}</label><input id="f-${id}" class="input${err?' err':''}" data-f="${id}" type="${o.type||'text'}" ${o.mode?`inputmode="${o.mode}"`:''} value="${esc(value)}" placeholder="${esc(o.ph||'')}" ${err?`aria-invalid="true" aria-describedby="e-${id}"`:''} autocomplete="off">${err?`<p class="errmsg" id="e-${id}">${IC.alert}${err}</p>`:(o.help?`<p class="help">${o.help}</p>`:'')}</div>`;}
const nextStayCard=()=>{const b=S.booking;if(b.status==='pending')return `<button class="card row-card" data-go="BOOK"><div><p class="k">การจองที่รอชำระ</p><p class="v">12-14 ธ.ค. 2569 · 2 คืน</p><p class="s">ชำระเพื่อยืนยัน และรับ +2 แต้มหลังเช็คเอาท์</p></div>${IC.chev}</button>`;
 if(b.status==='paid')return `<section class="card row-card"><div><p class="k">เข้าพักครั้งถัดไป · ชำระแล้ว</p><p class="v">12-14 ธ.ค. 2569 · 2 คืน</p><p class="s">ได้ +2 แต้มหลังเช็คเอาท์${b.code?` · ใช้โค้ด ${esc(b.code)}`:''}</p></div></section>`;
 return `<button class="card row-card" data-go="G14"><div><p class="k">เข้าพักล่าสุด</p><p class="v">12-14 ธ.ค. 2569 · 2 คืน</p><p class="s">ได้ +2 แต้มแล้ว ดูในประวัติแต้ม</p></div>${IC.chev}</button>`;};
const cReady=()=>S.coupons.filter(c=>c.status==='ready');
function scrHome(){const m=me(),first=m.pts===0&&m.ledger.length===0;
 const refCard=`<button class="card row-card" data-go="G13"><div><p class="k">ชวนเพื่อนมาพัก</p><p class="v mono">${m.code}</p><p class="s">${first&&!S.friends.length?'ยังไม่มีเพื่อนใช้โค้ด':`ใช้ไปแล้ว ${codeUses(m.code)} จาก 5 ครั้ง · ได้ ${m.friend} แต้มจากเพื่อน`}</p></div>${IC.chev}</button>`;
 const cpn=cReady().length?`<button class="card row-card" data-go="G09L"><div><p class="k">คูปองที่รอใช้</p><p class="v">${cReady().length} ใบ</p><p class="s">ยื่นให้พนักงานสแกนที่เกาะ</p></div>${IC.chev}</button>`:'';
 if(first)return `<div class="body scroll pad-top"><p class="hello">ยินดีต้อนรับ คุณภัทรา</p><section class="pcard"><div class="prow"><div><span class="big">0</span><span class="unit">แต้ม</span></div><span class="tag">Islander</span></div><p class="next">พักครบ <b>3 คืน</b> แลกค็อกเทลแรกได้เลย</p>${ladder(0)}</section>
 ${nextStayCard()}<h3 class="sec">แต้มเข้ายังไง</h3><ol class="steps"><li><b>จองตรงกับเกาะ</b><span>ผ่านเว็บไซต์หรือ LINE โดยเข้าสู่ระบบก่อนจอง</span></li><li><b>เช็คเอาท์</b><span>แต้มเข้าบัญชีให้เอง 1 แต้มต่อคืน ไม่ต้องสแกนอะไร</span></li><li><b>แลกรางวัล</b><span>คูปองอยู่ในแอป ยื่นให้พนักงานสแกนได้เลย</span></li></ol>${cpn}${refCard}</div>
 <div class="foot above-tab"><button class="btn primary" data-tab="BOOK">จองห้องพัก</button></div>${tabbar(0)}`;
 const n=redeemable();
 return `<div class="body scroll pad-top"><p class="hello">สวัสดีค่ะ คุณภัทรา</p><section class="pcard"><div class="prow"><div><span class="big">${m.pts}</span><span class="unit">แต้ม</span></div><span class="tag">Islander</span></div><p class="next">${m.pts>=10?'แลกพักฟรี 1 คืนได้แล้ว':`อีก <b>${10-m.pts} แต้ม</b> แลกพักฟรี 1 คืน`}</p>${ladder(m.pts)}</section>
 <button class="btn primary" data-tab="G07">แลกรางวัล ${n?`<span class="pill">${n} รายการแลกได้</span>`:''}</button>${nextStayCard()}${cpn}${refCard}<button class="textlink" data-go="G14">ดูประวัติแต้มทั้งหมด</button></div>${tabbar(0)}`;}
function scrLoad(){return `<div class="body pad-top" aria-busy="true"><div class="sk" style="width:55%;height:22px"></div><section class="sk-card"><div class="sk dark" style="width:40%;height:44px"></div><div class="sk dark" style="width:70%;height:16px;margin-top:14px"></div><div class="sk dark" style="width:100%;height:14px;margin-top:22px"></div></section><div class="sk" style="height:52px;border-radius:12px"></div><div class="sk" style="height:96px;border-radius:14px"></div><div class="sk" style="height:96px;border-radius:14px"></div><p class="fine center" role="status">กำลังโหลดแต้มของคุณ</p></div>${tabbar(0)}`;}
function scrJoin(){const f=S.form,e=f.errors||{};const nerr=Object.keys(e).length;
 const chip=(grp,v,on)=>`<button type="button" class="chip${on?' on':''}" data-act="${grp}" data-v="${esc(v)}" aria-pressed="${on}">${esc(v)}</button>`;
 return `${appbar('สมัครสมาชิก Islander','back')}<div class="body scroll">
 ${nerr?`<div class="banner neg" role="alert">${IC.alert}<span>ยังสมัครไม่ได้ แก้ ${nerr} จุดด้านล่างก่อนนะคะ</span></div>`:'<p class="lead">อีกขั้นเดียว แล้วการจองครั้งนี้จะได้แต้มทันทีหลังเช็คเอาท์</p>'}
 ${field('name','ชื่อ-นามสกุล',{value:f.name,err:e.name,help:'ดึงมาจาก LINE แก้ได้'})}
 ${field('email','อีเมล',{value:f.email,err:e.email,type:'email',mode:'email'})}
 ${field('phone','เบอร์โทร',{value:f.phone,ph:'081 234 5678',err:e.phone,help:'ใช้ค้นหาสมาชิกตอนเช็คอิน',type:'tel',mode:'tel'})}
 ${field('bday','วันเกิด (พ.ศ.)',{value:f.bday,ph:'วว/ดด/ปปปป เช่น 14/02/2535',err:e.bday,mode:'numeric'})}
 <button type="button" class="check${f.mkt?' on':''}" data-act="mkt" role="checkbox" aria-checked="${f.mkt}"><span class="box">${f.mkt?IC.check:''}</span><span>รับดีลสมาชิกและข่าวสารทาง LINE และอีเมล <em>ไม่บังคับ</em></span></button>
 <button type="button" class="check${f.terms?' on':''}${e.terms?' err':''}" data-act="terms" role="checkbox" aria-checked="${f.terms}"><span class="box">${f.terms?IC.check:''}</span><span>ยอมรับ<u>เงื่อนไขสมาชิก</u>และ<u>นโยบายความเป็นส่วนตัว</u></span></button>
 ${e.terms?`<p class="errmsg inline">${IC.alert}${e.terms}</p>`:''}
 <button type="button" class="disclose${f.open?' open':''}" data-act="opt" aria-expanded="${f.open}">${f.open?IC.up:IC.down}<span>บอกเราเพิ่มอีกนิด <em>ไม่บังคับ</em></span>${f.open?'':'<small>ที่อยู่ สถานะครอบครัว ความสนใจ</small>'}</button>
 ${f.open?`${field('addr','ที่อยู่',{value:f.addr,ph:'จังหวัดก็พอ เช่น กรุงเทพฯ',req:false})}
 <div class="field"><span class="lbl">สถานะครอบครัว <em>ไม่บังคับ</em></span><div class="chips">${['โสด','คู่','มีลูก'].map(v=>chip('who',v,f.who===v)).join('')}</div></div>
 <div class="field"><span class="lbl">สนใจอะไรบนเกาะ <em>ไม่บังคับ</em></span><div class="chips">${['ดำน้ำตื้น','พายคายัค','อาหารทะเล','พักผ่อนเงียบๆ'].map(v=>chip('int',v,f.interests.includes(v))).join('')}</div></div>`:''}</div>
 <div class="foot"><button class="btn primary" data-act="join">สมัครสมาชิก</button></div>`;}
function scrWelcome(){return `<div class="hero" style="background-image:url(hero.jpg)">${sbar(true)}<div class="brand">KOH MUNNORK<small>PRIVATE ISLAND</small></div><div class="hero-t"><span class="eyebrow">BECOME AN ISLANDER</span><h2>เป็นชาวเกาะ<br>แล้วทุกการเข้าพักคุ้มขึ้น</h2></div></div>
 <div class="body scroll"><ol class="perks"><li><b>1 แต้มทุกคืนที่พัก</b><span>นับทั้งคืนที่คุณพักเอง และคืนที่เพื่อนพักด้วยโค้ดของคุณ</span></li><li><b>ดีลเฉพาะสมาชิก</b><span>ราคาและสิทธิพิเศษเมื่อจองตรงกับเกาะ</span></li><li><b>ครบ 10 แต้ม พักฟรี 1 คืน</b><span>ระหว่างทางแลกค็อกเทล ของที่ระลึก หรือซีฟู้ดแพลตเตอร์</span></li></ol><p class="fine">ใช้ได้กับการจองผ่านเว็บไซต์และ LINE ของเกาะมันนอกเท่านั้น</p></div>
 <div class="foot"><button class="btn primary" data-go="G02">สมัครหรือเข้าสู่ระบบด้วย LINE</button><button class="btn link" data-go="G02">ใช้อีเมลแทน</button><button class="btn link fine" data-act="vet">ข้ามไปดูสมาชิกที่มี 7 แต้ม (ข้อมูลตัวอย่าง)</button></div>`;}
function rw(r,i){const ok=me().pts>=r.cost;return `<li class="rw${ok?'':' lock'}"><div class="cost"><b>${r.cost}</b><span>แต้ม</span></div><div class="rt"><p class="v">${r.title}</p><p class="s">${r.desc}</p></div>${ok?`<button class="btn sm secondary" data-act="rsel" data-i="${i}" aria-label="แลก ${r.title}">แลก</button>`:`<button class="btn sm ghost" disabled>อีก ${r.cost-me().pts} แต้ม</button>`}</li>`;}
function scrRewards(){const all=REWARDS.map((r,i)=>[r,i]),now=all.filter(x=>x[0].cost<=me().pts),later=all.filter(x=>x[0].cost>me().pts);
 return `${appbar('แลกรางวัล')}<div class="body scroll"><div class="balance">คุณมี <b>${me().pts} แต้ม</b><span>คูปองใช้ได้ 6 เดือนหลังแลก</span></div>${S.coupons.length?`<button class="textlink" data-go="G09L">คูปองของฉัน (${cReady().length} รอใช้)</button>`:''}
 ${now.length?`<h3 class="sec">แลกได้ตอนนี้</h3><ul class="rws">${now.map(x=>rw(x[0],x[1])).join('')}</ul>`:`<div class="empty"><b>ยังไม่มีรางวัลที่แลกได้</b><span>สะสมครบ 2 แต้มก็แลกบัตรกำนัลอาหารได้แล้ว</span></div>`}
 ${later.length?`<h3 class="sec">สะสมอีกนิด</h3><ul class="rws">${later.map(x=>rw(x[0],x[1])).join('')}</ul>`:''}</div>${tabbar(2)}`;}
function sheetRedeem(){const s=U.sheet,r=REWARDS[s.i];
 const opts=r.opts?`<div class="radios" role="radiogroup" aria-label="เลือก 1 อย่าง">${r.opts.map(o=>`<button class="radio${s.choice===o?' on':''}" role="radio" aria-checked="${s.choice===o}" data-act="rchoice" data-v="${esc(o)}"><span class="dot"></span>${o}</button>`).join('')}</div>`:'';
 return `<div class="dim" data-act="sheetclose"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="ยืนยันการแลก"><div class="grab"></div><h2>แลก ${r.cost} แต้ม เป็น${r.title}</h2><p class="s">${r.opts?'เลือก 1 อย่าง เปลี่ยนได้ที่เคาน์เตอร์ตอนใช้':r.kind==='night'?'ได้โค้ดใช้ครั้งเดียว กรอกตอนจองบนเว็บไซต์ของเกาะ':'ยื่นคูปองให้แคชเชียร์ ระบบหักเป็นส่วนลดในบิลอาหาร'}</p>${opts}
 <dl class="kv"><dt>แต้มคงเหลือหลังแลก</dt><dd>${me().pts-r.cost} แต้ม</dd><dt>ใช้ได้ถึง</dt><dd>14 มิ.ย. 2570</dd></dl><button class="btn primary" data-act="redeem">ยืนยันแลก ${r.cost} แต้ม</button><button class="btn link" data-act="sheetclose">ยกเลิก</button></div>`;}
function scrCoupon(){const c=S.coupons.find(x=>x.id===U.g.p.id);if(!c)return scrCoupons();
 if(c.status==='used')return `${appbar('คูปองของฉัน','back')}<div class="body scroll"><section class="done"><div class="okmark">${IC.check}</div><h2>ใช้สิทธิ์แล้ว</h2><p class="v">${esc(c.choice||c.title)}</p><p class="s">${c.usedAt} · แคชเชียร์บนเกาะ</p></section><section class="card"><p class="k">แต้มคงเหลือ</p><p class="v">${me().pts} แต้ม</p><p class="s">${(()=>{const n=REWARDS.find(r=>r.cost>me().pts);return n?`อีก ${n.cost-me().pts} แต้ม แลก${n.title}ได้`:'แลกได้ทุกรายการแล้ว';})()}</p></section></div><div class="foot"><button class="btn primary" data-tab="HOME">กลับหน้าแรก</button></div>`;
 if(c.kind==='night')return `${appbar('คูปองของฉัน','back')}<div class="body scroll"><section class="coupon"><span class="state ok">พร้อมใช้</span><h2>พักฟรี 1 คืน</h2><p class="s">แลกจาก 10 แต้ม · ${c.issued}</p><p class="code mono" style="margin:22px 0 6px;font-size:26px">${c.id}</p><p class="s">โค้ดใช้ครั้งเดียว ใช้ได้ถึง ${c.expires}</p></section><div class="banner info"><b>กรอกโค้ดนี้ตอนจองบนเว็บไซต์</b><span>ไม่ต้องสแกนที่เคาน์เตอร์ ถ้าจองไม่ได้ ติดต่อแอดมินใน LINE</span></div></div><div class="foot"><button class="btn primary" data-tab="BOOK">ไปหน้าจองห้องพัก</button></div>`;
 return `${appbar('คูปองของฉัน','back')}<div class="body scroll"><section class="coupon${U.bright?' bright':''}"><span class="state ok">พร้อมใช้</span><h2>${esc(c.choice||c.title)}</h2><p class="s">แลกจาก ${c.cost} แต้ม · ${c.issued}</p><div class="qr">${qrSvg(c.id)}</div><p class="code mono">${c.id}</p><p class="s">ใช้ได้ถึง ${c.expires}</p></section><div class="banner info"><b>ยื่นหน้าจอนี้ให้พนักงานสแกน</b><span>ไม่ต้องกดใช้สิทธิ์เอง และไม่ต้องแคปหน้าจอส่งใน LINE</span></div></div><div class="foot"><button class="btn secondary" data-act="bright" aria-pressed="${U.bright}">${U.bright?'ปรับความสว่างแล้ว (แตะเพื่อยกเลิก)':'เพิ่มความสว่างหน้าจอ'}</button></div>`;}
function scrCoupons(){return `${appbar('คูปองของฉัน','back')}<div class="body scroll">${S.coupons.length?`<ul class="list">${S.coupons.map(c=>`<li><button class="li" data-go="G09" data-id="${c.id}"><div><p class="v">${esc(c.choice||c.title)}</p><p class="s mono">${c.id}</p></div><span class="state ${c.status==='ready'?'ok':'used'}">${c.status==='ready'?'พร้อมใช้':'ใช้แล้ว'}</span></button></li>`).join('')}</ul>`:`<div class="empty"><b>ยังไม่มีคูปอง</b><span>แลกรางวัลด้วยแต้มได้ที่แท็บรางวัล</span><button class="btn secondary sm" data-tab="G07">ไปหน้ารางวัล</button></div>`}</div>`;}
const bookDisc=()=>{const cs=S.booking.cs;return cs&&cs.ok?CODES[cs.code].discount:0;};
function scrBook(){const b=S.booking,disc=bookDisc(),tot=ROOM*b.nights-disc;
 const head=`<section class="card"><p class="k">บังกะโลริมทะเล<span class="sample">ตัวอย่าง</span></p><p class="v">ส. 12 ธ.ค. - จ. 14 ธ.ค. 2569</p><p class="s">2 คืน · 2 ผู้ใหญ่ · รวมเรือรับส่งไป-กลับ</p></section>`;
 if(b.status!=='pending')return `${appbar('การจองของฉัน')}<div class="body scroll">${head}<div class="banner ${b.status==='paid'?'info':'ok'}"><b>${b.status==='paid'?'ชำระแล้ว รอเข้าพัก':'เข้าพักเรียบร้อย'}</b><span>เลขการจอง ${b.ref}${b.code?` · ใช้โค้ด ${esc(b.code)}`:''}</span></div><p class="fine">เดโมนี้มีการจองตัวอย่างเพียงรายการเดียว</p></div>${tabbar(1)}`;
 const cs=b.cs;
 const codeBox=cs&&cs.ok?`<div class="inline-input ok"><span class="mono">${cs.code}</span><span class="okt">${IC.check} ใช้แล้ว</span><button class="act" data-act="rmcode">ลบ</button></div><p class="help">โค้ดของ${esc(cs.owner)} เจ้าของโค้ดจะได้ ${b.nights} แต้มเมื่อคุณเช็คเอาท์</p>`:
  `<div class="inline-input${cs&&cs.err?' bad':''}"><input id="f-code" data-f="code" class="mono" value="${esc(b.input)}" placeholder="เช่น KITTI4M" autocapitalize="characters" autocomplete="off" ${cs&&cs.err?'aria-invalid="true" aria-describedby="e-code"':''} aria-label="โค้ดส่วนลดหรือโค้ดเพื่อนแนะนำ"><button class="act" data-act="applycode">ใช้โค้ด</button></div>${cs&&cs.err?`<p class="errmsg" id="e-code">${IC.alert}${cs.err}</p>`:''}<div class="chips"><span class="fine" style="align-self:center">โค้ดตัวอย่าง:</span><button class="chip" data-act="trycode" data-v="KITTI4M">KITTI4M</button><button class="chip" data-act="trycode" data-v="TANA9Q">TANA9Q</button></div>`;
 return `${appbar('ยืนยันการจอง')}<div class="body scroll">${head}<div class="field"><span class="lbl">โค้ดส่วนลด หรือโค้ดเพื่อนแนะนำ <em>ไม่บังคับ</em></span>${codeBox}</div>
 <dl class="bill"><dt>ค่าห้อง 2 คืน<span class="sample">ตัวอย่าง</span></dt><dd>${(ROOM*b.nights).toLocaleString('th-TH')}</dd>${disc?`<dt>ส่วนลดเพื่อนแนะนำ</dt><dd class="pos">-${disc}</dd>`:''}<dt class="tot">ยอดชำระ</dt><dd class="tot">${tot.toLocaleString('th-TH')} บาท</dd></dl><div class="earn"><b>+${b.nights} แต้ม</b> เข้าบัญชีคุณภัทราหลังเช็คเอาท์</div></div>
 <div class="foot above-tab"><button class="btn primary${U.paying?' busy':''}" data-act="pay" ${U.paying?'disabled':''}>${U.paying?'กำลังชำระเงิน...':`ชำระเงิน ${tot.toLocaleString('th-TH')} บาท`}</button></div>${tabbar(1)}`;}
function scrPaid(){const b=S.booking;return `<div class="body scroll"><section class="done" style="padding-top:60px"><div class="okmark">${IC.check}</div><h2>จองเรียบร้อย</h2><p class="v">12-14 ธ.ค. 2569 · 2 คืน</p><p class="s mono">${b.ref}</p></section><section class="card"><p class="k">แต้มที่จะได้</p><p class="v">+${b.nights} แต้ม หลังเช็คเอาท์</p>${b.code?`<p class="s">ใช้โค้ด ${esc(b.code)} ส่วนลด ${CODES[b.code].discount} บาท</p>`:'<p class="s">ไม่ได้ใช้โค้ดส่วนลด</p>'}</section></div><div class="foot"><button class="btn primary" data-tab="HOME">กลับหน้าแรก</button></div>`;}
function scrRef(){const m=me(),used=codeUses(m.code),mine=S.friends;
 return `${appbar('ชวนเพื่อนมาพัก','back')}<div class="body scroll"><section class="refcode"><p class="k">โค้ดของคุณ</p><p class="big mono">${m.code}</p><button class="btn sm ghost" data-act="copy">${IC.copy} ${U.copied?'คัดลอกแล้ว':'คัดลอก'}</button></section>
 <ul class="rules"><li><b>เพื่อนได้ส่วนลด</b> เมื่อกรอกโค้ดตอนจองตรงกับเกาะ</li><li><b>คุณได้ 1 แต้ม</b> ทุกคืนที่เพื่อนพัก หลังเพื่อนเช็คเอาท์</li><li><b>ใช้ได้ 5 ครั้ง</b> ต่อโค้ด</li></ul>
 <div class="meter" role="progressbar" aria-valuenow="${used}" aria-valuemin="0" aria-valuemax="5"><div style="width:${used*20}%"></div></div><p class="s">ใช้ไปแล้ว ${used} จาก 5 ครั้ง</p><h3 class="sec">เพื่อนที่ใช้โค้ด</h3>
 ${mine.length?`<ul class="list">${mine.map(f=>`<li><div><p class="v">${f.n}</p><p class="s">${f.d}</p></div>${f.st==='done'?`<span class="amt pos">+${f.nights}</span>`:`<span class="amt wait">รอ +${f.nights}</span>`}</li>`).join('')}</ul>`:`<div class="empty"><b>ยังไม่มีเพื่อนใช้โค้ด</b><span>ส่งโค้ดให้เพื่อน แล้วรายชื่อจะขึ้นที่นี่</span></div>`}</div>
 <div class="foot"><button class="btn primary" data-act="share">ส่งโค้ดให้เพื่อนทาง LINE</button></div>`;}
function sheetShare(){return `<div class="dim" data-act="sheetclose"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="ส่งโค้ดทาง LINE"><div class="grab"></div><h2>ส่งโค้ดทาง LINE</h2><p class="s">ในแอปจริง จะเปิดหน้าเลือกเพื่อนใน LINE พร้อมข้อความนี้ (เดโมไม่ส่งข้อความจริง)</p><div class="card"><p class="s">ใช้โค้ด <b class="mono">${me().code}</b> ตอนจองห้องพักเกาะมันนอกผ่านเว็บไซต์ รับส่วนลดทันที</p></div><button class="btn primary" data-act="sheetclose">เข้าใจแล้ว</button></div>`;}
function scrHist(){const m=me();return `${appbar('ประวัติแต้ม','back')}<div class="body scroll"><div class="balance">คงเหลือ <b>${m.pts} แต้ม</b><span>พักเอง ${m.own} · จากเพื่อน ${m.friend}</span></div>${m.ledger.length?`<ul class="list">${m.ledger.map(l=>`<li><div><p class="v">${esc(l.t)}</p><p class="s">${l.d}</p></div><span class="amt ${l.a<0?'neg':'pos'}">${l.a>0?'+':'−'}${Math.abs(l.a)}</span></li>`).join('')}</ul>`:`<div class="empty"><b>ยังไม่มีรายการ</b><span>แต้มจะขึ้นที่นี่หลังเช็คเอาท์ครั้งแรก</span></div>`}<p class="fine">แต้มจากการจองผ่าน Agoda, Booking.com หรือเอเจนต์ไม่นับ เพราะโปรแกรมนี้ใช้กับการจองตรงเท่านั้น</p></div>`;}
function scrAcc(){const f=S.form,m=me();return `${appbar('บัญชี')}<div class="body scroll"><section class="card"><p class="k">ชื่อ</p><p class="v">${esc(m.name)}</p><p class="k" style="margin-top:8px">เบอร์โทร</p><p class="v">${m.phone}</p><p class="k" style="margin-top:8px">อีเมล</p><p class="v">${esc(f.email)}</p></section>
 <button type="button" class="check${f.mkt?' on':''}" data-act="mkt" role="checkbox" aria-checked="${f.mkt}"><span class="box">${f.mkt?IC.check:''}</span><span>รับดีลสมาชิกและข่าวสารทาง LINE และอีเมล</span></button>
 <button class="card row-card" data-go="G14"><div><p class="v">ประวัติแต้ม</p></div>${IC.chev}</button><button class="card row-card" data-go="G09L"><div><p class="v">คูปองของฉัน</p></div>${IC.chev}</button><button class="card row-card" data-go="G13"><div><p class="v">ชวนเพื่อนมาพัก</p></div>${IC.chev}</button></div>${tabbar(3)}`;}
/* ---------- website (desktop/tablet) ---------- */
function validateWebSignup(){const f=S.webForm,e={};if(!f.name.trim())e.name='กรอกชื่อ-นามสกุล';if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((f.email||'').trim()))e.email='อีเมลไม่ถูกต้อง เช่น name@gmail.com';if(!f.password||f.password.length<8)e.password='รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร';if(!f.terms)e.terms='ต้องยอมรับเงื่อนไขก่อนสมัคร';return e;}
function wsNav(){const u=S.webAuth.user;return `<nav class="ws-nav" role="navigation"><a class="ws-logo" data-act="wgohome" role="button" tabindex="0">KOH MUNNORK<small>PRIVATE ISLAND</small></a><div class="ws-links"><a class="ws-link" role="button" tabindex="0">HOME</a><a class="ws-link" role="button" tabindex="0">BUNGALOWS</a><a class="ws-link" role="button" tabindex="0">ISLAND LIFE</a><a class="ws-link" role="button" tabindex="0">ACTIVITIES</a><a class="ws-link" role="button" tabindex="0">CONTACT</a></div><div class="ws-actions"><button class="ws-book-btn" data-act="wbook">BOOK NOW</button><button class="ws-lang">TH&nbsp;|&nbsp;ไทย</button>${u?`<button class="ws-signin-btn on" data-act="wsignout">${esc(u.name.split(' ')[0])} ${IC.down}</button>`:`<button class="ws-signin-btn" data-act="wgosignin">${IC.user} Sign In or Join</button>`}</div></nav>`;}
function wsTierBar(pts){const tiers=[3,5,7,10];const fill=Math.min(pts/10*100,100);const labels=tiers.map(t=>`<span class="${pts>=t?'tier-done':''}" style="left:${t/10*100}%">${t}${t===10?'<small>FREE NIGHT</small>':''}</span>`).join('');return `<div class="ws-tier-bar" role="progressbar" aria-valuenow="${pts}" aria-valuemax="10" aria-label="${pts} of 10 points"><div class="ws-tier-fill" style="width:${fill}%"></div>${labels}</div>`;}
function wsHeroGuest(){return `<section class="ws-hero"><img src="hero.jpg" alt="Koh Munnork beach" class="ws-hero-img"><div class="ws-hero-ov"><h1 class="ws-h1">BECOME AN ISLANDER</h1><p class="ws-h2">FOR EVERY STAY, ISLANDER ALWAYS SAVE</p><div class="ws-perks"><div class="ws-perk">${IC.nights}<span>EARN FREE NIGHTS</span></div><div class="ws-perk">${IC.rates}<span>MEMBER RATES</span></div><div class="ws-perk">${IC.gift}<span>EXCLUSIVE PERKS</span></div></div><button class="ws-join-btn" data-act="wgosignin">Sign In or Join the tribe</button></div></section>`;}
function wsHeroMember(){const u=S.webAuth.user;const next=[3,5,7,10].find(t=>t>u.pts)||10;return `<section class="ws-hero ws-hero-member"><img src="hero.jpg" alt="Koh Munnork beach" class="ws-hero-img"><div class="ws-hero-ov"><p class="ws-member-greet">สวัสดีคุณ ${esc(u.name.split(' ')[0])}</p><div class="ws-member-pts"><span class="ws-pts-num">${u.pts}</span><span class="ws-pts-unit">แต้ม</span><span class="ws-pts-sep">·</span><span class="ws-pts-next">อีก ${next-u.pts} แต้ม ${next===10?'แลกพักฟรี':'ถึงรางวัลถัดไป'}</span></div>${wsTierBar(u.pts)}</div></section>`;}
function scrWebLanding(){const u=S.webAuth.user;return `${u?wsHeroMember():wsHeroGuest()}<div class="ws-page-body"><p class="ws-desc">KOH MUNNORK IS A SMALL PRIVATE ISLAND IN THE GULF OF THAILAND, RAYONG. WITH ONLY THREE HOURS DRIVE FROM BANGKOK, YOU WILL FIND PEACE, REST AND RELAXATION.</p><a class="ws-explore" role="button" tabindex="0">EXPLORE ISLAND LIFE</a></div>`;}
function wsAuthShell(title,content){return `<div class="ws-auth-wrap"><div class="ws-auth-card"><h2 class="ws-auth-title">${title}</h2>${content}</div></div>`;}
function wsPwField(id,label,val,show,help,err){return `<div class="field"><label for="f-${id}">${label}</label>${help?`<p class="help" id="${id}-help">${help}</p>`:''}<div class="pw-wrap${err?' has-err':''}"><input id="f-${id}" class="input${err?' err':''}" data-f="${id}" type="${show?'text':'password'}" value="${esc(val)}" autocomplete="${id==='wfpassword'?'new-password':'current-password'}" ${help?`aria-describedby="${id}-help"`:''} ${err?'aria-invalid="true"':''}><button type="button" class="pw-toggle" data-act="wtogpw" aria-label="${show?'ซ่อน':'แสดง'}รหัสผ่าน">${show?IC.eyeOff:IC.eye}</button></div>${err?`<p class="errmsg">${IC.alert}${err}</p>`:''}</div>`;}
function scrWebSignup(){const f=S.webForm,e=f.errors||{};const nerr=Object.keys(e).length;return wsAuthShell('สมัครสมาชิก Islander',`${nerr?`<div class="banner neg" role="alert">${IC.alert}<span>ยังสมัครไม่ได้ แก้ ${nerr} จุดด้านล่างก่อน</span></div>`:''}${field('wfname','ชื่อ-นามสกุล',{value:f.name,err:e.name})}${field('wfemail','อีเมล',{value:f.email,err:e.email,type:'email',mode:'email'})}${wsPwField('wfpassword','รหัสผ่าน',f.password,f.showPw,'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร',e.password)}<div class="field"><label for="f-wffamily">สถานะครอบครัว <em>ไม่บังคับ</em></label><input id="f-wffamily" class="input" data-f="wffamily" type="text" value="${esc(f.familyStatus)}" placeholder="เช่น โสด, คู่, มีลูก"></div><button type="button" class="check${f.terms?' on':''}${e.terms?' err':''}" data-act="wterms" role="checkbox" aria-checked="${f.terms}"><span class="box">${f.terms?IC.check:''}</span><span>ยอมรับ<u>เงื่อนไขสมาชิก</u>และ<u>นโยบายความเป็นส่วนตัว</u></span></button>${e.terms?`<p class="errmsg inline">${IC.alert}${e.terms}</p>`:''}<button class="btn primary" data-act="wsignupsubmit">สมัครสมาชิก</button><p class="ws-auth-alt">มีบัญชีแล้ว? <button class="textlink-inline" data-act="wgologin">เข้าสู่ระบบ</button></p><div class="ws-or"><hr><span>หรือ</span><hr></div><button class="btn secondary" data-act="wlinelogin">${IC.user} เข้าสู่ระบบด้วย LINE</button>`);}
function scrWebLogin(){const f=S.webForm,e=f.errors||{};const pwLabel=`<div class="ws-pw-label"><label for="f-wfloginpw">รหัสผ่าน</label><button class="textlink-inline sm" data-act="wgoforgot">ลืมรหัสผ่าน?</button></div>`;const pwField=`<div class="field">${pwLabel}<div class="pw-wrap${e.password?' has-err':''}"><input id="f-wfloginpw" class="input${e.password?' err':''}" data-f="wfloginpw" type="${f.showPw?'text':'password'}" value="${esc(f.password)}" autocomplete="current-password" ${e.password?'aria-invalid="true"':''}><button type="button" class="pw-toggle" data-act="wtogpw" aria-label="${f.showPw?'ซ่อน':'แสดง'}รหัสผ่าน">${f.showPw?IC.eyeOff:IC.eye}</button></div>${e.password?`<p class="errmsg">${IC.alert}${e.password}</p>`:''}</div>`;return wsAuthShell('เข้าสู่ระบบ',`${e.general?`<div class="banner neg" role="alert">${IC.alert}<span>${esc(e.general)}</span></div>`:''}${field('wfemail','อีเมล',{value:f.email,err:e.email,type:'email',mode:'email'})}${pwField}<button class="btn primary" data-act="wloginsubmit">เข้าสู่ระบบ</button><p class="ws-auth-alt">ยังไม่มีบัญชี? <button class="textlink-inline" data-act="wgosignup">สมัครสมาชิก</button></p><div class="ws-or"><hr><span>หรือ</span><hr></div><button class="btn secondary" data-act="wlinelogin">${IC.user} เข้าสู่ระบบด้วย LINE</button>`);}
function scrWebForgot(){const f=S.webForm,e=f.errors||{};return wsAuthShell('ลืมรหัสผ่าน',`<p class="lead">กรอกอีเมลที่ใช้สมัครสมาชิก เราจะส่งลิงก์ตั้งรหัสใหม่ให้</p>${field('wfforgotemail','อีเมล',{value:f.forgotEmail||'',err:e.forgotEmail,type:'email',mode:'email'})}<button class="btn primary" data-act="wsendreset">ส่งลิงก์ตั้งรหัสใหม่</button><button class="btn link" data-act="wgologin">กลับไปเข้าสู่ระบบ</button>`);}
function scrWebForgotSent(){return wsAuthShell('ส่งลิงก์แล้ว',`<div class="banner ok"><span>ถ้าอีเมลนี้มีบัญชีอยู่ เราส่งลิงก์ตั้งรหัสใหม่ไปแล้ว</span></div><p class="lead">ตรวจสอบกล่องอีเมล (รวมถึงโฟลเดอร์ spam) แล้วคลิกลิงก์ในอีเมล</p><button class="btn secondary" data-act="wgoreset">ตั้งรหัสผ่านใหม่ (ตัวอย่าง)</button><button class="btn link" data-act="wgologin">กลับไปเข้าสู่ระบบ</button>`);}
function scrWebReset(){const f=S.webForm,e=f.errors||{};return wsAuthShell('ตั้งรหัสผ่านใหม่',`<p class="lead">ลิงก์นี้ใช้ได้ครั้งเดียว (ตัวอย่างสำหรับเดโม)</p>${wsPwField('wfnewpw','รหัสผ่านใหม่',f.newPassword||'',f.showPw,'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร',e.newPassword)}<button class="btn primary" data-act="wresetsubmit">ตั้งรหัสผ่านใหม่</button>`);}
function scrWebMerge(){const f=S.webForm,e=f.errors||{};const pwField=`<div class="pw-wrap${e.mergePw?' has-err':''}"><input class="input${e.mergePw?' err':''}" data-f="wfmergepw" type="${f.showPw?'text':'password'}" value="${esc(f.mergePw||'')}" autocomplete="current-password" placeholder="รหัสผ่าน" ${e.mergePw?'aria-invalid="true"':''}><button type="button" class="pw-toggle" data-act="wtogpw">${f.showPw?IC.eyeOff:IC.eye}</button></div>${e.mergePw?`<p class="errmsg">${IC.alert}${e.mergePw}</p>`:''}`; return wsAuthShell('เชื่อมบัญชี LINE',`<div class="banner warn">${IC.alert}<span>พบบัญชีที่ใช้อีเมลนี้อยู่แล้ว ใส่รหัสผ่านเพื่อเชื่อมกับ LINE</span></div>${pwField}<button class="btn primary" data-act="wmergesubmit">เชื่อมบัญชี LINE</button><button class="btn link" data-act="wgologin">ยกเลิก</button>`);}
function websiteHTML(){const ws=U.wscreen;let sc;if(ws==='W-LOGIN')sc=scrWebLogin();else if(ws==='W-SIGNUP')sc=scrWebSignup();else if(ws==='W-FORGOT')sc=scrWebForgot();else if(ws==='W-FORGOT-SENT')sc=scrWebForgotSent();else if(ws==='W-RESET')sc=scrWebReset();else if(ws==='W-MERGE')sc=scrWebMerge();else sc=scrWebLanding();return `<div class="stage-wrap"><div class="screen website" id="website">${wsNav()}${sc}</div><p class="note">มุมมองเว็บไซต์สมาชิก · เดสก์ท็อป/แท็บเล็ต · ข้อมูลทั้งหมดเป็นตัวอย่าง</p></div>`;}
function viewSwitchHTML(){if(U.role!=='guest')return '';return `<div class="viewswitch" role="group" aria-label="เลือกช่องทาง"><button data-view="web" aria-pressed="${U.wview==='web'}">เว็บไซต์ (ใหม่)</button><button data-view="line" aria-pressed="${U.wview==='line'}">LINE OA</button></div>`;}

function guestHTML(){const g=U.g;let inner;
 switch(g.screen){case 'G01':inner=scrWelcome();break;case 'G02':inner=sbar()+scrJoin();break;case 'LOAD':inner=sbar()+scrLoad();break;case 'HOME':inner=sbar()+scrHome();break;case 'G07':inner=sbar()+scrRewards();break;case 'G09':inner=sbar()+scrCoupon();break;case 'G09L':inner=sbar()+scrCoupons();break;case 'BOOK':inner=sbar()+scrBook();break;case 'G15':inner=sbar()+scrPaid();break;case 'G13':inner=sbar()+scrRef();break;case 'G14':inner=sbar()+scrHist();break;case 'ACC':inner=sbar()+scrAcc();break;default:inner=sbar()+`<div class="body"><div class="empty"><b>ยังไม่ได้ทำหน้านี้ในเดโม</b><button class="btn secondary sm" data-tab="HOME">กลับหน้าแรก</button></div></div>`;}
 const sh=U.sheet?(U.sheet.type==='redeem'?sheetRedeem():sheetShare()):'';
 return `<div class="stage-wrap"><div class="screen phone" id="guest">${inner}${sh}</div><p class="note">มุมมองแขก · LINE LIFF บนมือถือ · ข้อมูลทั้งหมดเป็นตัวอย่าง</p></div>`;}

/* ---------- staff ---------- */
function coItem(c){const m=c.mid?memberById(c.mid):null;const isMember=c.id==='c0'?me().active:!!m;const ota=!c.mid&&c.id!=='c0';return Object.assign({},c,{isMember,ota,m});}
function frontHTML(){const list=S.checkouts.map(coItem),sel=list.find(x=>x.id===U.f.sel)||list[0];
 const row=x=>{const ch=`<span class="ch ${x.ota?'o':'d'}">${x.ch}</span>`;const st=x.done?'<span class="st ok">เช็คเอาท์แล้ว</span>':(x.isMember?'<span class="st">Islander</span>':'<span class="st no">ไม่ใช่สมาชิก</span>');return `<li class="${x.id===sel.id?'on':''}${x.done?' dn':''}"><button data-act="fsel" data-id="${x.id}" aria-pressed="${x.id===sel.id}"><div><p class="v">${esc(x.name)}</p><p class="s mono">${x.ref} · ${x.nights} คืน</p></div>${ch}${st}</button></li>`;};
 const b=S.booking;let det;
 const head=`<button class="backlink" data-act="fback">${IC.back} รายการเช็คเอาท์</button>`;
 if(sel.done){det=`${head}<p class="k">${sel.ref} · จองผ่าน${sel.ch}</p><h2>${esc(sel.name)}</h2><div class="banner ok">${IC.check}<span><b>เช็คเอาท์แล้ว</b>${sel.isMember&&!sel.ota?` ให้ ${sel.nights} แต้มเรียบร้อย`:''}</span></div><div class="actions"><button class="btn primary" data-act="fnext">เลือกรายการถัดไป</button></div>`;}
 else if(sel.ota||(sel.id==='c0'&&!sel.isMember)){det=`${head}<p class="k">${sel.ref} · จองผ่าน${sel.ch}</p><h2>${esc(sel.name)}</h2><p class="s">ไม่ใช่สมาชิก · พัก 12-14 ธ.ค. 2569 · ${sel.nights} คืน</p><div class="banner warn">${IC.alert}<span><b>การจองนี้ไม่ได้แต้ม</b> ${sel.ota?'โปรแกรมสมาชิกใช้กับการจองตรงเท่านั้น':'แขกยังไม่ได้สมัครสมาชิก'}</span></div><div class="invite"><div class="qr sm">${qrSvg('https://example.invalid/islander-demo')}</div><div><p class="v">ชวนสมัคร Islander ก่อนกลับ</p><p class="s">ให้แขกสแกน QR นี้ ครั้งหน้าจองตรงจะได้แต้มทุกคืน</p><p class="s">Show this QR: join Islander and earn on your next direct stay.</p></div></div><div class="actions"><button class="btn primary" data-act="fcheck" data-id="${sel.id}">ยืนยันเช็คเอาท์</button>${sel.id==='c0'?'<button class="btn link" data-act="tojoin">เปิดหน้าสมัครมุมแขก (เดโม)</button>':''}</div>`;}
 else if(sel.id==='c0'&&b.status==='pending'){det=`${head}<p class="k">${sel.ref} · จองผ่านเว็บไซต์</p><h2>คุณ${esc(sel.name)}</h2><p class="s">Islander · ${me().phone} · พัก 12-14 ธ.ค. 2569 · ${sel.nights} คืน</p><div class="banner warn">${IC.alert}<span><b>การจองนี้ยังไม่ได้ชำระเงิน</b> ให้แขกชำระในแอปก่อน จึงจะเช็คเอาท์และให้แต้มได้</span></div><div class="actions"><button class="btn primary" data-act="topay">ไปหน้าชำระเงินมุมแขก (เดโม)</button></div>`;}
 else{const m=sel.m,after=m.pts+sel.nights,viaCode=sel.id==='c0'&&b.code;const nx=[3,5,7,10].find(x=>x>after);
  det=`${head}<p class="k">${sel.ref} · จองผ่าน${sel.ch}</p><h2>คุณ${esc(sel.name)}</h2><p class="s">Islander · ${m.phone} · พัก 12-14 ธ.ค. 2569 · ${sel.nights} คืน${sel.id!=='c0'?'<span class="sample">ตัวอย่าง</span>':''}</p><div class="give"><p class="k">แต้มจากการเข้าพักนี้</p><p class="big">+${sel.nights} <span class="unit">แต้ม</span></p><p class="s">คงเหลือหลังให้แต้ม ${after} แต้ม${nx?` · อีก ${nx-after} แต้มได้รางวัลถัดไป`:' · แลกพักฟรีได้แล้ว'}</p></div>${viaCode?`<div class="banner info"><b>การจองนี้ใช้โค้ดของ${esc(CODES[b.code].owner)} (${b.code})</b><span>ระบบให้ +${sel.nights} แต้มกับเจ้าของโค้ดพร้อมกัน ไม่ต้องจดมือ</span></div>`:''}<div class="actions"><button class="btn primary" data-act="fcheck" data-id="${sel.id}">ยืนยันเช็คเอาท์และให้ ${sel.nights} แต้ม</button><button class="btn link" data-act="fwrong">แต้มไม่ถูกต้อง?</button></div>`;}
 const pend=list.filter(x=>!x.done).length,q=(U.fq||'').trim().toLowerCase();
 const rows=list.filter(x=>!q||(x.name+x.ref+(x.m?x.m.phone:'')).toLowerCase().includes(q)).map(row).join('');
 return `<div class="stage-wrap"><div class="screen tablet" id="front"><header class="topbar"><div class="brand dark">KOH MUNNORK<small>FRONT DESK</small></div><div class="srch">${IC.search}<input data-f="fq" placeholder="ค้นชื่อ หรือเลขการจอง" aria-label="ค้นหา" value="${esc(U.fq)}"></div><span class="who">กะเช้า · ฟรอนต์บนเกาะ</span></header>
 <div class="split${U.f.detail?' show-detail':''}"><aside class="pane"><h3 class="sec">เช็คเอาท์วันนี้ <span class="cnt">${pend}</span><span class="sample">วันที่ตัวอย่าง</span></h3><ul class="dep">${rows||'<li><div class="empty"><b>ไม่พบรายการ</b><span>ลองค้นด้วยชื่อหรือเลขการจอง</span></div></li>'}</ul></aside><section class="detail" aria-live="polite">${det}</section></div></div><p class="note">มุมมองพนักงานฟรอนต์ · แท็บเล็ต · ข้อมูลทั้งหมดเป็นตัวอย่าง</p></div>`;}
function findCoupon(code){const k=String(code||'').trim().toUpperCase();return S.coupons.find(c=>c.id===k)||null;}
function cpScreen(c){return c.status==='used'?'used':c.kind==='night'?'night':'valid';}
function cashierHTML(){const c=U.c;let inner;const cp=findCoupon(c.code);
 const tip=p=>p.kind==='voucher'?`<b>คีย์ส่วนลด 100 บาทในบิลอาหารใน POS</b><span>เลือก "ลดบิลอาหาร" แล้วกรอกรหัสคูปอง ระบบบันทึกให้ ไม่ต้องถ่ายรูปคูปองแนบรายงาน</span>`:`<b>คีย์ใน POS เป็น Comp item</b><span>เลือกบัญชี CRM Reward แล้วคีย์ "${esc(p.choice||p.title)}" ไม่ต้องถ่ายรูปคูปองแนบรายงาน</span>`;
 switch(c.screen){
 case 'scan':inner=`${sbar(true)}<div class="cam">${appbar('สแกนคูปองสมาชิก')}<div class="viewfinder"><i></i><i></i><i></i><i></i></div><p class="camhint">ส่อง QR บนจอลูกค้าให้อยู่ในกรอบ</p><p class="camnote">เดโมไม่เปิดกล้องจริง กดปุ่มด้านล่างเพื่อจำลองการสแกนคูปองล่าสุดของแขก</p></div><div class="foot dark"><button class="btn primary" data-act="cdemoscan">จำลองการสแกนคูปองของแขก</button><button class="btn secondary inv" data-act="cmanual">พิมพ์รหัสคูปองแทน</button></div>`;break;
 case 'manual':inner=`${sbar()}${appbar('พิมพ์รหัสคูปอง','back')}<div class="body scroll"><div class="field"><label for="f-ccode">รหัสคูปอง</label><input id="f-ccode" class="input mono${c.err?' err':''}" data-f="ccode" value="${esc(U.cinput)}" placeholder="KMN-R-48213" autocapitalize="characters" autocomplete="off">${c.err?`<p class="errmsg">${IC.alert}${c.err}</p>`:'<p class="help">รหัสอยู่ใต้ QR บนจอลูกค้า</p>'}</div></div><div class="foot"><button class="btn primary" data-act="ccheck">ตรวจคูปอง</button></div>`;break;
 case 'valid':inner=`${sbar()}${appbar('ตรวจคูปอง','close')}<div class="body scroll"><div class="verdict ok">${IC.check}<div><b>คูปองใช้ได้</b><span>${cp.id}</span></div></div><section class="card"><p class="k">รางวัล</p><p class="v xl">${esc(cp.choice||cp.title)}</p>${REWARDS[cp.ri].opts?`<p class="s">ลูกค้าเปลี่ยนตัวเลือกได้ที่เคาน์เตอร์</p><div class="chips" role="radiogroup">${REWARDS[cp.ri].opts.map(o=>`<button class="chip${cp.choice===o?' on':''}" role="radio" aria-checked="${cp.choice===o}" data-act="cchoice" data-v="${esc(o)}">${o}</button>`).join('')}</div>`:`<p class="s">ส่วนลดบิลอาหาร 100 บาท</p>`}</section><dl class="kv card"><dt>สมาชิก</dt><dd>ภัทรา ส.</dd><dt>ใช้ได้ถึง</dt><dd>${cp.expires}</dd></dl><div class="banner info">${tip(cp)}</div></div><div class="foot"><button class="btn primary" data-act="cconfirm">ยืนยันใช้สิทธิ์</button></div>`;break;
 case 'used':inner=`${sbar()}${appbar('ตรวจคูปอง','close')}<div class="body scroll"><div class="verdict bad">${IC.alert}<div><b>คูปองนี้ใช้ไปแล้ว</b><span>${cp.id}</span></div></div><section class="card"><p class="v">${esc(cp.choice||cp.title)}</p><p class="s">ใช้เมื่อ ${cp.usedAt} · แคชเชียร์บนเกาะ</p></section><p class="lead">ไม่ต้องคีย์ใน POS ถ้าลูกค้าบอกว่ายังไม่ได้ใช้ ให้แจ้งแผนกจองห้องพักตรวจสอบ</p><p class="fine">คูปองหมดอายุจะขึ้นหน้าแบบนี้เช่นกัน พร้อมวันหมดอายุ</p></div><div class="foot"><button class="btn primary" data-act="cscan">สแกนคูปองถัดไป</button></div>`;break;
 case 'night':inner=`${sbar()}${appbar('ตรวจคูปอง','close')}<div class="body scroll"><div class="verdict bad">${IC.alert}<div><b>โค้ดพักฟรีใช้ที่เคาน์เตอร์ไม่ได้</b><span>${cp.id}</span></div></div><p class="lead">โค้ดนี้ใช้ครั้งเดียวตอนจองบนเว็บไซต์ ให้ลูกค้ากรอกตอนจอง หรือแจ้งแอดมินใน LINE</p></div><div class="foot"><button class="btn primary" data-act="cscan">สแกนคูปองถัดไป</button></div>`;break;
 case 'nf':inner=`${sbar()}${appbar('ตรวจคูปอง','close')}<div class="body scroll"><div class="verdict bad">${IC.alert}<div><b>ไม่พบคูปองนี้</b><span>${esc(c.code||'—')}</span></div></div><p class="lead">${S.coupons.length?'ตรวจรหัสอีกครั้ง หรือให้ลูกค้าเปิดคูปองในแอป แล้วสแกนใหม่':'ยังไม่มีคูปองในระบบเดโม ให้ลองแลกรางวัลในมุมแขกก่อน'}</p></div><div class="foot"><button class="btn primary" data-act="${S.coupons.length?'cscan':'togcoupons'}">${S.coupons.length?'สแกนใหม่':'ไปแลกรางวัลมุมแขก (เดโม)'}</button></div>`;break;
 case 'saved':inner=`${sbar()}${appbar('บันทึกแล้ว','close')}<div class="body scroll"><section class="done"><div class="okmark">${IC.check}</div><h2>บันทึกการใช้สิทธิ์แล้ว</h2><p class="v">${esc(cp.choice||cp.title)}</p><p class="s mono">${cp.id}</p></section><div class="banner info">${tip(cp)}</div></div><div class="foot"><button class="btn primary" data-act="cscan">สแกนคูปองถัดไป</button></div>`;break;}
 return `<div class="stage-wrap"><div class="screen phone${c.screen==='scan'?' dk':''}" id="cashier">${inner}</div><p class="note">มุมมองแคชเชียร์บนเกาะ · มือถือหรือแท็บเล็ต · ข้อมูลทั้งหมดเป็นตัวอย่าง</p></div>`;}
function staffHTML(){return `<div class="stage-wrap"><div class="sub" role="tablist" aria-label="หน้างาน"><button role="tab" aria-selected="${U.staff==='front'}" data-act="stab" data-v="front">ฟรอนต์ (เช็คเอาท์)</button><button role="tab" aria-selected="${U.staff==='cash'}" data-act="stab" data-v="cash">แคชเชียร์ (สแกนคูปอง)</button></div>${U.staff==='front'?frontHTML():cashierHTML()}</div>`;}

/* ---------- back office ---------- */
function side(act){const it=[['list','สมาชิก'],['cpn','คูปอง'],['ref','โค้ดเพื่อนแนะนำ'],['setup','ตั้งค่ารางวัล']];const a=act==='profile'?'list':act;return `<aside class="side"><div class="brand dark">KOH MUNNORK<small>ISLANDER CRM</small></div><nav aria-label="หลังบ้าน">${it.map(x=>`<a role="button" tabindex="0" class="${x[0]===a?'on':''}" data-act="anav" data-v="${x[0]}">${x[1]}</a>`).join('')}</nav><p class="me">แผนกจองห้องพัก</p></aside>`;}
const visibleMembers=()=>S.members.filter(m=>m.id!=='m0'||m.active);
function filterMembers(){const a=U.a,q=a.q.trim().toLowerCase();return visibleMembers().filter(m=>{if(q&&!(m.name+m.phone+m.code).toLowerCase().includes(q))return false;if(a.filter==='near')return m.pts>=7;if(a.filter==='mkt')return m.consent;if(a.filter==='never')return m.nights===0;return true;});}
const tbl=(head,rows,empty)=>`<div class="tblw"><table class="tbl"><thead><tr>${head}</tr></thead><tbody>${rows||`<tr><td colspan="9"><div class="empty"><b>${empty||'ไม่พบรายการ'}</b><span>ลองล้างตัวกรอง หรือค้นด้วยคำอื่น</span></div></td></tr>`}</tbody></table></div>`;
function profileHTML(){const a=U.a,m=memberById(a.mid)||S.members[1];let bal=0;const asc=m.ledger.slice().reverse().map(l=>{bal+=l.a;return Object.assign({bal},l);}).reverse();
 const used=codeUses(m.code),rows=S.refLog.filter(r=>r.code===m.code);
 const tabs=[['pts','ความเคลื่อนไหวแต้ม'],['stay','การเข้าพัก'],['cpn','คูปอง'],['ref',`โค้ดแนะนำ ${m.code}`],['con','ข้อมูลและความยินยอม']];let tb='';
 if(a.tab==='pts')tb=m.ledger.length?tbl('<th>วันที่</th><th>รายการ</th><th>อ้างอิง</th><th>ทำโดย</th><th class="num">แต้ม</th><th class="num">คงเหลือ</th>',asc.map(l=>`<tr><td>${l.d}</td><td>${esc(l.t)}</td><td class="mono">${l.ref||'—'}</td><td>${esc(l.by||'ระบบ')}</td><td class="num" style="font-weight:600;color:var(${l.a<0?'--neg':'--pos'})">${l.a>0?'+':'−'}${Math.abs(l.a)}</td><td class="num">${l.bal}</td></tr>`).join(''))+'<p class="fine">การปรับแต้มด้วยมือต้องใส่เหตุผลเสมอ และขึ้นในตารางนี้พร้อมชื่อคนปรับ</p>':`<div class="empty"><b>ยังไม่มีความเคลื่อนไหว</b><span>แต้มจะขึ้นหลังเช็คเอาท์ครั้งแรก</span></div>`;
 if(a.tab==='stay'){const st=m.ledger.filter(l=>/พัก/.test(l.t)&&l.a>0);tb=st.length?tbl('<th>วันที่</th><th>รายการ</th><th>เลขการจอง</th>',st.map(l=>`<tr><td>${l.d}</td><td>${esc(l.t)}</td><td class="mono">${l.ref}</td></tr>`).join('')):`<div class="empty"><b>ยังไม่เคยเข้าพัก</b></div>`;}
 if(a.tab==='cpn'){const cc=m.id==='m0'?S.coupons:[];tb=cc.length?tbl('<th>รหัส</th><th>รางวัล</th><th>แลกเมื่อ</th><th>สถานะ</th>',cc.map(c=>`<tr><td class="mono">${c.id}</td><td>${esc(c.choice||c.title)}</td><td>${c.issued}</td><td><span class="cs ${c.status==='ready'?'y':'n'}">${c.status==='ready'?'ยังไม่ใช้':'ใช้แล้ว'}</span></td></tr>`).join('')):`<div class="empty"><b>ยังไม่มีคูปอง</b><span>${m.id==='m0'?'ลองแลกรางวัลในมุมแขก แล้วกลับมาดูที่นี่':'สมาชิกคนนี้ยังไม่ได้แลกรางวัล (ข้อมูลตัวอย่าง)'}</span></div>`;}
 if(a.tab==='ref')tb=`<p class="s">ใช้ไปแล้ว ${used} จาก 5 ครั้ง</p>${rows.length?tbl('<th>วันที่จอง</th><th>ผู้ใช้โค้ด</th><th>การจอง</th><th class="num">คืน</th><th>สถานะ</th>',rows.map(r=>`<tr><td>${r.d}</td><td>${esc(r.user)}</td><td class="mono">${r.b}</td><td class="num">${r.n}</td><td><span class="cs ${r.st}">${r.lb}</span></td></tr>`).join('')):`<div class="empty"><b>ยังไม่มีคนใช้โค้ดนี้</b></div>`}<button class="btn secondary" style="width:auto;align-self:flex-start" data-act="anav" data-v="ref">เปิดบันทึกโค้ดเพื่อนแนะนำทั้งหมด</button>`;
 if(a.tab==='con')tb=`<dl class="kv card" style="max-width:520px"><dt>รับข่าวสารการตลาด</dt><dd>${m.consent?'ยินยอม':'ไม่ยินยอม'}</dd><dt>ยอมรับเงื่อนไขสมาชิก</dt><dd>${m.since}</dd><dt>เบอร์โทร</dt><dd class="mono">${m.phone}</dd><dt>สมัครผ่าน</dt><dd>${m.src}</dd></dl><p class="fine">ข้อมูลส่วนตัวแสดงเท่าที่จำเป็นต่อการให้บริการ ข้อมูลในเดโมเป็นตัวอย่างทั้งหมด</p>`;
 return `<button class="crumb" data-act="anav" data-v="list">${IC.back} สมาชิก</button><div class="mh"><div><h2>${esc(m.name)}</h2><p class="s">Islander ตั้งแต่ ${m.since} · สมัครผ่าน ${m.src} · ${m.phone}<span class="sample">ตัวอย่าง</span></p></div><button class="btn secondary" data-act="adjopen">ปรับแต้มด้วยมือ</button></div>
 <div class="stats"><div><p class="k">แต้มคงเหลือ</p><p class="big">${m.pts}</p></div><div><p class="k">คืนที่พักทั้งหมด</p><p class="big">${m.nights}</p></div><div><p class="k">ใช้โค้ดแนะนำไปแล้ว</p><p class="big">${used}/5</p></div><div><p class="k">คูปองที่ยังไม่ใช้</p><p class="big">${m.id==='m0'?S.coupons.filter(c=>c.status==='ready').length:0}</p></div></div>
 <div class="tabs" role="tablist">${tabs.map(t=>`<button role="tab" aria-selected="${a.tab===t[0]}" class="${a.tab===t[0]?'on':''}" data-act="atab" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>${tb}`;}
function backHTML(){const a=U.a;let main;
 if(a.screen==='list'){const L=filterMembers();const chip=(k,t)=>`<button class="fchip${a.filter===k?' on':''}" data-act="afilter" data-v="${k}" aria-pressed="${a.filter===k}">${t}</button>`;
  main=`<div class="mh"><div><h2>สมาชิก Islander</h2><p class="s">ข้อมูลตัวอย่าง ${visibleMembers().length} คน</p></div><button class="btn secondary" data-act="csv" data-v="members">ส่งออก CSV</button></div><div class="filters"><div class="srch wide">${IC.search}<input data-f="aq" value="${esc(a.q)}" placeholder="ค้นชื่อ เบอร์โทร หรือโค้ดแนะนำ" aria-label="ค้นหาสมาชิก"></div>${chip('all','ทั้งหมด')}${chip('near','ใกล้ครบ 10 แต้ม (7 ขึ้นไป)')}${chip('mkt','ยินยอมรับข่าวสาร')}${chip('never','ยังไม่เคยพัก')}</div>
  ${tbl('<th>สมาชิก</th><th>เบอร์โทร</th><th>สมัครผ่าน</th><th class="num">คืนที่พักทั้งหมด</th><th class="num">แต้มคงเหลือ</th><th>พักล่าสุด</th><th>รับข่าวสาร</th>',L.map(m=>`<tr class="row" tabindex="0" role="link" data-act="aopen" data-id="${m.id}"><td><b>${esc(m.name)}</b></td><td class="mono">${m.phone}</td><td>${m.src}</td><td class="num">${m.nights}</td><td class="num"><b>${m.pts}</b></td><td>${m.last}</td><td><span class="cs ${m.consent?'y':'n'}">${m.consent?'ยินยอม':'ไม่ยินยอม'}</span></td></tr>`).join(''),'ไม่พบสมาชิกที่ตรงเงื่อนไข')}<p class="fine">เบอร์โทรถูกปิดบางส่วนเสมอในรายการ${me().active?'':' · สมาชิกที่สมัครในมุมแขกจะขึ้นในรายการนี้ทันที'}</p>`;}
 else if(a.screen==='profile')main=profileHTML();
 else if(a.screen==='ref'){const q=a.rq.trim().toLowerCase();const rows=S.refLog.filter(r=>{if(q&&!(r.code+r.owner+r.user+r.b).toLowerCase().includes(q))return false;if(a.rfilter==='wait')return r.st==='wait';if(a.rfilter==='full')return codeUses(r.code)>=5;return true;});const chip=(k,t)=>`<button class="fchip${a.rfilter===k?' on':''}" data-act="rfilter" data-v="${k}" aria-pressed="${a.rfilter===k}">${t}</button>`;
  main=`<div class="mh"><div><h2>โค้ดเพื่อนแนะนำ</h2><p class="s">ใครใช้โค้ดของใคร วันไหน การจองไหน</p></div><button class="btn primary" data-act="csv" data-v="ref">ส่งออก CSV</button></div>
  ${a.rErr?`<div class="banner warn wide" role="alert">${IC.alert}<span><b>ดึงการจองล่าสุดไม่สำเร็จ</b> ข้อมูลอัปเดตล่าสุดวันนี้ 10:15 แต้มที่ให้ไปแล้วไม่หาย</span><button class="btn sm secondary" data-act="retry" ${a.rBusy?'disabled':''}>${a.rBusy?'กำลังลอง...':'ลองอีกครั้ง'}</button></div>`:''}
  <div class="filters"><div class="srch wide">${IC.search}<input data-f="rq" value="${esc(a.rq)}" placeholder="ค้นโค้ด ชื่อ หรือเลขการจอง" aria-label="ค้นหาโค้ด"></div>${chip('all','ทั้งหมด')}${chip('wait','รอเช็คเอาท์')}${chip('full','โค้ดใช้ครบ 5 ครั้งแล้ว')}</div>
  ${tbl('<th>วันที่จอง</th><th>โค้ด</th><th>เจ้าของโค้ด</th><th>ผู้ใช้โค้ด</th><th>การจอง</th><th class="num">คืน</th><th>สถานะแต้ม</th>',rows.map(r=>`<tr><td>${r.d}</td><td class="mono"><b>${r.code}</b></td><td>${esc(r.owner)}</td><td>${esc(r.user)}</td><td class="mono">${r.b}</td><td class="num">${r.n}</td><td><span class="cs ${r.st}">${r.lb}</span></td></tr>`).join(''))}`;}
 else if(a.screen==='cpn'){const rows=S.coupons.map(c=>({id:c.id,member:'ภัทรา ส.',title:c.choice||c.title,issued:c.issued,status:c.status,usedAt:c.usedAt})).concat(S.seedCoupons);
  main=`<div class="mh"><div><h2>คูปองที่แลกแล้ว</h2><p class="s">คูปองจากการแลกแต้ม และสถานะการใช้ที่เคาน์เตอร์</p></div></div>${tbl('<th>รหัส</th><th>สมาชิก</th><th>รางวัล</th><th>แลกเมื่อ</th><th>สถานะ</th><th>ใช้เมื่อ</th>',rows.map(c=>`<tr><td class="mono">${c.id}</td><td>${c.member}</td><td>${esc(c.title)}</td><td>${c.issued}</td><td><span class="cs ${c.status==='ready'?'y':'n'}">${c.status==='ready'?'ยังไม่ใช้':'ใช้แล้ว'}</span></td><td>${c.usedAt||'—'}</td></tr>`).join(''))}`;}
 else main=`<div class="mh"><div><h2>ตั้งค่ารางวัล</h2><p class="s">ขั้นรางวัลที่ใช้ในแอปสมาชิก</p></div></div><div class="banner info"><b>ดูอย่างเดียวในเดโม</b><span>แต้มของแต่ละรางวัลเป็นสมมติฐานจากเด็ค LINE Reward Card รอยืนยันกับเกาะ</span></div>${tbl('<th class="num">แต้ม</th><th>รางวัล</th><th>ตัวเลือก</th><th>อายุคูปอง</th>',REWARDS.map(r=>`<tr><td class="num"><b>${r.cost}</b></td><td>${r.title}</td><td>${r.opts?r.opts.join(' / '):'—'}</td><td>6 เดือน${r.kind==='night'?' · ใช้ครั้งเดียว':''}</td></tr>`).join(''))}`;
 return `<div class="stage-wrap"><div class="screen desktop" id="back">${side(a.screen)}<main class="main">${main}</main></div><p class="note">มุมมองหลังบ้าน · แผนกจองห้องพักและการตลาด · ข้อมูลทั้งหมดเป็นตัวอย่าง</p></div>`;}
function modalHTML(){if(!U.modal)return '';const m=U.modal;
 if(m.type==='adjust'){const A=S.adjust,mem=memberById(U.a.mid);return `<div class="modalbg"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><h2 id="mt">ปรับแต้มด้วยมือ</h2><p class="s">${esc(mem.name)} · ตอนนี้ ${mem.pts} แต้ม</p><div class="field"><label for="f-amt">จำนวนแต้ม (ใส่ - เพื่อลด)</label><input id="f-amt" class="input${A.err&&A.err.amt?' err':''}" data-f="adjamt" inputmode="numeric" value="${esc(A.amt)}" placeholder="เช่น 1 หรือ -1">${A.err&&A.err.amt?`<p class="errmsg">${IC.alert}${A.err.amt}</p>`:''}</div><div class="field"><label for="f-rsn">เหตุผล</label><textarea id="f-rsn" class="input${A.err&&A.err.reason?' err':''}" data-f="adjrsn" placeholder="เช่น ลืมให้แต้มตอนเช็คเอาท์ 12 ธ.ค.">${esc(A.reason)}</textarea>${A.err&&A.err.reason?`<p class="errmsg">${IC.alert}${A.err.reason}</p>`:''}</div><button class="btn primary" data-act="adjsave">บันทึกการปรับแต้ม</button><button class="btn link" data-act="modalclose">ยกเลิก</button></div></div>`;}
 if(m.type==='wrong')return `<div class="modalbg"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><h2 id="mt">แต้มไม่ถูกต้อง?</h2><p class="s">ฟรอนต์แก้แต้มเองไม่ได้ ให้แจ้งแผนกจองห้องพัก หรือเปิดหลังบ้านเพื่อปรับแต้มด้วยมือ โดยต้องใส่เหตุผลทุกครั้ง</p><button class="btn primary" data-act="towrong">เปิดหลังบ้าน โปรไฟล์สมาชิก (เดโม)</button><button class="btn link" data-act="modalclose">ปิด</button></div></div>`;
 return '';}

/* ---------- hint + flows ---------- */
function hint(){const g=U.g.screen,b=S.booking;
 const H=(t,l,a,v)=>`<span>${t}</span>${l?`<button data-act="${a}" ${v?`data-v="${v}"`:''}>${l}</button>`:''}`;
 if(U.role==='guest'){
  if(g==='G01')return H('ลองกดสมัครสมาชิก ในหน้าถัดไปลองเว้นเบอร์โทรไว้เพื่อดูข้อความ error');
  if(g==='G02')return H('ลองกด "สมัครสมาชิก" โดยยังไม่กรอกเบอร์โทร แล้วค่อยกรอกให้ครบ');
  if(g==='HOME'&&b.status==='pending')return H('ขั้นต่อไป: ชำระการจอง และลองใส่โค้ดเพื่อนแนะนำ','ไปหน้าจอง','gotab','BOOK');
  if(g==='G15')return H('จองแล้ว ขั้นต่อไป: ให้ฟรอนต์ยืนยันเช็คเอาท์เพื่อรับแต้ม','ไปมุมฟรอนต์','torole','staff');
  if(g==='G09'){const c=S.coupons.find(x=>x.id===U.g.p.id);if(c&&c.status==='ready'&&c.kind!=='night')return H('ขั้นต่อไป: ให้แคชเชียร์สแกนคูปองนี้','ไปมุมแคชเชียร์','tocash');}
  if(g==='G07'&&me().pts===0)return H('ยังไม่มีแต้ม ให้ฟรอนต์ยืนยันเช็คเอาท์ก่อน หรือดูเดโมสมาชิกที่มี 7 แต้ม','ไปมุมฟรอนต์','torole','staff');
  return '';}
 if(U.role==='staff'){
  if(U.staff==='front'){if(S.checkouts[0].done&&me().active)return H('ให้แต้มแล้ว ขั้นต่อไป: ดูแต้มที่เพิ่มขึ้นในมุมแขก','ไปมุมแขก','torole','guest');return '';}
  if(U.c.screen==='saved')return H('บันทึกแล้ว ขั้นต่อไป: ดูคูปองที่ใช้แล้วในมุมแขก','ดูในมุมแขก','tocoupon');return '';}
 if(U.a.screen==='list')return H('คลิกแถวสมาชิกเพื่อเปิดโปรไฟล์ แล้วไปแท็บโค้ดแนะนำ หรือเมนูโค้ดเพื่อนแนะนำ');
 return '';}
function flowsHTML(){const F=[['สมัครสมาชิก','join'],['จองและใช้โค้ดเพื่อน','book'],['ได้แต้มที่เคาน์เตอร์','front'],['แลกรางวัลและให้แคชเชียร์สแกน','redeem'],['หลังบ้าน: สมาชิกและโค้ดแนะนำ','back']];return `<b>ลองเส้นทาง:</b>${F.map(f=>`<button data-act="flow" data-v="${f[1]}">${f[0]}</button>`).join('')}`;}

/* ---------- render ---------- */
function render(keepScroll){
 const st=$('#stage');const sc=st.querySelector('.body,.detail,.main');const top=sc?sc.scrollTop:0;
 document.querySelectorAll('.roles button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.role===U.role)));
 const vs=$('#viewswitch');if(vs)vs.innerHTML=viewSwitchHTML();
 st.innerHTML=(U.role==='guest'?(U.wview==='web'?websiteHTML():guestHTML()):U.role==='staff'?staffHTML():backHTML());
 $('#modal').innerHTML=modalHTML();$('#hint').innerHTML=hint();$('#flows').innerHTML=flowsHTML();
 if(keepScroll){const n=st.querySelector('.body,.detail,.main');if(n)n.scrollTop=top;}
 paintToast();
}
const gGo=(s,p)=>{U.g.stack.push({screen:U.g.screen,p:U.g.p});U.g.screen=s;U.g.p=p||{};U.sheet=null;};
const gTab=s=>{U.g.stack=[];U.g.screen=s;U.g.p={};U.sheet=null;U.bright=false;};

/* ---------- actions ---------- */
function validateJoin(){const f=S.form,e={};if(!f.name.trim())e.name='กรอกชื่อ-นามสกุล';if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))e.email='อีเมลไม่ถูกต้อง เช่น name@gmail.com';
 const ph=f.phone.replace(/[\s-]/g,'');if(!/^0\d{9}$/.test(ph))e.phone=/^\d+$/.test(ph)&&ph.length!==10?`เบอร์โทรต้องมี 10 หลัก เช่น 081 234 5678 (ตอนนี้ ${ph.length} หลัก)`:'เบอร์โทรต้องมี 10 หลัก เช่น 081 234 5678';
 const bm=f.bday.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);if(!bm||+bm[1]<1||+bm[1]>31||+bm[2]<1||+bm[2]>12||+bm[3]<2440||+bm[3]>2569)e.bday='กรอกวันเกิดเป็น วว/ดด/ปปปป (พ.ศ.) เช่น 14/02/2535';
 if(!f.terms)e.terms='ต้องยอมรับเงื่อนไขก่อนสมัคร';return e;}
const Act={
 go(el){gGo(el.dataset.go,el.dataset.id?{id:el.dataset.id}:{});},
 back(){const p=U.g.stack.pop();if(p){U.g.screen=p.screen;U.g.p=p.p;}else gTab(me().active?'HOME':'G01');U.sheet=null;},
 tab(el){gTab(el.dataset.tab);},
 vet(){S=seed(true);const keep=U.role;U=freshUI();U.role=keep;gTab('HOME');toast('เปิดเดโมสมาชิกที่มี 7 แต้ม (ข้อมูลตัวอย่าง)');},
 opt(){S.form.open=!S.form.open;},
 mkt(){S.form.mkt=!S.form.mkt;me().consent=S.form.mkt;},
 terms(){S.form.terms=!S.form.terms;if(S.form.errors)delete S.form.errors.terms;},
 who(el){S.form.who=S.form.who===el.dataset.v?null:el.dataset.v;},
 int(el){const v=el.dataset.v,a=S.form.interests,i=a.indexOf(v);i>=0?a.splice(i,1):a.push(v);},
 join(){const e=validateJoin();S.form.errors=Object.keys(e).length?e:null;if(S.form.errors){render();const b=$('#guest .body');if(b)b.scrollTop=0;return 'norender';}
  const m=me();m.active=true;m.phone=mask(S.form.phone);m.name=S.form.name.trim();m.consent=S.form.mkt;m.since=TODAY;
  U.g.stack=[];U.g.screen='LOAD';U.sheet=null;setTimeout(()=>{if(U.g.screen==='LOAD'){U.g.screen='HOME';render();}},900);},
 rsel(el){const i=+el.dataset.i,r=REWARDS[i];U.sheet={type:'redeem',i,choice:r.opts?r.opts[0]:null};},
 rchoice(el){U.sheet.choice=el.dataset.v;},sheetclose(){U.sheet=null;},
 redeem(){const s=U.sheet,r=REWARDS[s.i],m=me();if(m.pts<r.cost){U.sheet=null;return;}
  S.cseq++;const id='KMN-R-'+(48212+S.cseq);m.pts-=r.cost;m.ledger.unshift({d:TODAY,t:'แลก '+(s.choice||r.title),ref:id,by:'ระบบ',a:-r.cost});
  S.coupons.unshift({id,ri:s.i,kind:r.kind,title:r.title,choice:s.choice,cost:r.cost,status:'ready',issued:TODAY,expires:'14 มิ.ย. 2570'});U.sheet=null;U.bright=false;gGo('G09',{id});},
 bright(){U.bright=!U.bright;},
 trycode(el){S.booking.input=el.dataset.v;Act.applycode(null,el.dataset.v);},
 applycode(_,forced){const b=S.booking,inp=$('#f-code'),v=((forced||(inp?inp.value:b.input)||'')).trim().toUpperCase();b.input=v;
  if(!v){b.cs={err:'กรอกโค้ดก่อน หรือจองต่อโดยไม่ใช้โค้ดก็ได้'};return;}
  if(v===me().code){b.cs={err:'ใช้โค้ดของตัวเองไม่ได้ ลองโค้ดของเพื่อน'};return;}
  const c=CODES[v];if(!c){b.cs={err:'ไม่พบโค้ดนี้ ตรวจตัวสะกดอีกครั้ง'};return;}
  if(codeUses(v)>=5){b.cs={err:'โค้ดนี้ถูกใช้ครบ 5 ครั้งแล้ว ลองโค้ดอื่น หรือจองต่อโดยไม่ใช้โค้ดก็ได้'};return;}
  b.cs={ok:true,code:v,owner:c.owner};},
 rmcode(){S.booking.cs=null;S.booking.input='';},
 pay(){if(U.paying)return 'norender';U.paying=true;render();setTimeout(()=>{U.paying=false;const b=S.booking;b.status='paid';const cs=b.cs;
   if(cs&&cs.ok){b.code=cs.code;S.refLog.unshift({d:TODAY,code:cs.code,owner:cs.owner,user:'ภัทรา ส.',b:b.ref,n:b.nights,st:'wait',lb:'รอเช็คเอาท์'});}
   U.g.stack=[];U.g.screen='G15';U.g.p={};render();},900);return 'norender';},
 copy(){const t=me().code;try{if(navigator.clipboard)navigator.clipboard.writeText(t).catch(()=>{});}catch(e){}U.copied=true;setTimeout(()=>{U.copied=false;if(U.role==='guest'&&U.g.screen==='G13')render(true);},2000);},
 share(){U.sheet={type:'share'};},
 gotab(el){gTab(el.dataset.v);},
 torole(el){U.role=el.dataset.v;if(U.role==='guest'&&me().active&&['G15','BOOK','G01','G02'].includes(U.g.screen))gTab('HOME');},
 tocash(){U.role='staff';U.staff='cash';},
 tocoupon(){U.role='guest';const c=S.coupons[0];if(c){U.g.stack=[];U.g.screen='G09';U.g.p={id:c.id};}},
 stab(el){U.staff=el.dataset.v;},
 fsel(el){U.f.sel=el.dataset.id;U.f.detail=true;},fback(){U.f.detail=false;},
 fnext(){const n=S.checkouts.find(c=>!c.done);if(n)U.f.sel=n.id;else toast('เช็คเอาท์ครบทุกรายการแล้ว');},
 fwrong(){U.modal={type:'wrong'};},
 towrong(){U.modal=null;U.role='back';U.a.screen='profile';U.a.mid=me().active?'m0':'m1';U.a.tab='pts';},
 tojoin(){U.role='guest';U.g.stack=[];U.g.screen='G01';},
 topay(){U.role='guest';gTab('BOOK');},
 fcheck(el){const c=S.checkouts.find(x=>x.id===el.dataset.id),m=c.mid?memberById(c.mid):null;const snap=JSON.stringify(S);
  const isMember=c.id==='c0'?(me().active&&S.booking.status==='paid'):!!m;
  c.done=true;let msg=`เช็คเอาท์ ${c.name} แล้ว`;
  if(c.id==='c0')S.booking.status='done';
  if(m&&isMember){m.pts+=c.nights;m.nights+=c.nights;if(m.id==='m0')m.own+=c.nights;m.last=TODAY;m.ledger.unshift({d:TODAY,t:`พักเอง ${c.nights} คืน`,ref:c.ref,by:'ระบบ (เช็คเอาท์)',a:c.nights});msg=`ให้ ${c.nights} แต้มกับ${c.name}แล้ว`;
   if(c.id==='c0'&&S.booking.code){const code=S.booking.code,o=memberById(CODES[code].mid);o.pts+=c.nights;o.ledger.unshift({d:TODAY,t:`เพื่อนพัก · ภัทรา ส. ${c.nights} คืน`,ref:c.ref,by:'ระบบ (เช็คเอาท์)',a:c.nights});const r=S.refLog.find(x=>x.b===c.ref&&x.code===code);if(r){r.st='ok';r.lb='ให้แต้มแล้ว';}msg+=` และ +${c.nights} แต้มกับ${o.name.split(' ')[0]}`;}}
  toast(msg,()=>JSON.parse(snap));},
 cscan(){U.c={screen:'scan',code:''};U.cinput='';},cmanual(){U.c={screen:'manual',code:'',err:null};},
 cdemoscan(){const c=S.coupons[0];U.c=c?{screen:cpScreen(c),code:c.id}:{screen:'nf',code:''};},
 ccheck(){const v=($('#f-ccode')||{}).value||U.cinput;U.cinput=v;if(!v.trim()){U.c={screen:'manual',code:'',err:'กรอกรหัสคูปองก่อน'};return;}const c=findCoupon(v);U.c=c?{screen:cpScreen(c),code:c.id}:{screen:'nf',code:v.trim().toUpperCase()};},
 cchoice(el){const c=findCoupon(U.c.code);if(c)c.choice=el.dataset.v;},
 cconfirm(){const c=findCoupon(U.c.code);if(!c)return;c.status='used';c.usedAt=TODAY+' เวลา 18:42';U.c.screen='saved';toast('บันทึกการใช้คูปองแล้ว');},
 togcoupons(){U.role='guest';gTab('G07');},
 anav(el){U.a.screen=el.dataset.v;U.a.tab='pts';},
 aopen(el){U.a.screen='profile';U.a.mid=el.dataset.id;U.a.tab='pts';},atab(el){U.a.tab=el.dataset.v;},
 afilter(el){U.a.filter=el.dataset.v;},rfilter(el){U.a.rfilter=el.dataset.v;},
 retry(){U.a.rBusy=true;render();setTimeout(()=>{U.a.rBusy=false;U.a.rErr=false;toast('อัปเดตรายการล่าสุดแล้ว');render();},900);return 'norender';},
 adjopen(){S.adjust={amt:'',reason:'',err:null};U.modal={type:'adjust'};},modalclose(){U.modal=null;},
 adjsave(){const A=S.adjust,e={};const n=parseInt(String(A.amt).replace('−','-'),10);if(!A.amt.trim()||isNaN(n)||n===0)e.amt='ใส่จำนวนแต้มที่ไม่ใช่ 0 เช่น 1 หรือ -1';if(!A.reason.trim())e.reason='ต้องใส่เหตุผลทุกครั้ง';
  const m=memberById(U.a.mid);if(!e.amt&&m.pts+n<0)e.amt='แต้มคงเหลือต้องไม่ติดลบ';
  if(Object.keys(e).length){A.err=e;return;}m.pts+=n;m.ledger.unshift({d:TODAY,t:'ปรับแต้มด้วยมือ · '+A.reason.trim(),ref:'—',by:'แผนกจองห้องพัก',a:n});U.modal=null;toast(`ปรับแต้ม ${n>0?'+':''}${n} ให้ ${m.name.split(' ')[0]} แล้ว`);},
 wgohome(){U.wscreen='W01';U.wstack=[];S.webForm.errors=null;},
 wgosignin(){if(S.webAuth.user){U.wscreen='W01';}else{U.wstack.push(U.wscreen);U.wscreen='W-LOGIN';}S.webForm=Object.assign({},S.webForm,{errors:null,password:'',showPw:false});},
 wgosignup(){U.wstack.push(U.wscreen);U.wscreen='W-SIGNUP';S.webForm=Object.assign({},S.webForm,{errors:null,password:'',showPw:false,terms:false});},
 wgologin(){U.wscreen='W-LOGIN';S.webForm=Object.assign({},S.webForm,{errors:null,password:'',showPw:false});},
 wgoforgot(){U.wscreen='W-FORGOT';S.webForm=Object.assign({},S.webForm,{errors:null,forgotEmail:S.webForm.email||''});},
 wgoreset(){U.wscreen='W-RESET';S.webForm=Object.assign({},S.webForm,{errors:null,newPassword:'',showPw:false});},
 wtogpw(){S.webForm.showPw=!S.webForm.showPw;},
 wterms(){S.webForm.terms=!S.webForm.terms;if(S.webForm.errors)delete S.webForm.errors.terms;},
 wsignupsubmit(){const e=validateWebSignup();S.webForm.errors=Object.keys(e).length?e:null;if(S.webForm.errors)return;S.webAuth.user={name:S.webForm.name.trim(),email:S.webForm.email.trim(),pts:0,nights:0,since:TODAY};U.wscreen='W01';U.wstack=[];toast('สมัครสมาชิกสำเร็จ ยินดีต้อนรับคุณ '+S.webForm.name.trim().split(' ')[0]);},
 wloginsubmit(){const f=S.webForm,e={};if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((f.email||'').trim()))e.email='อีเมลไม่ถูกต้อง';if(!f.password)e.password='กรอกรหัสผ่าน';else if(f.password.length<8)e.password='รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร';if(Object.keys(e).length){S.webForm.errors=e;return;}S.webAuth.user={name:'นริน กิตติวงศ์',email:f.email.trim(),pts:8,nights:9,since:'2 ก.พ. 2568'};U.wscreen='W01';U.wstack=[];S.webForm.errors=null;toast('เข้าสู่ระบบสำเร็จ');},
 wsendreset(){U.wscreen='W-FORGOT-SENT';S.webForm.errors=null;},
 wresetsubmit(){const f=S.webForm;if(!f.newPassword||f.newPassword.length<8){S.webForm.errors={newPassword:'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร'};return;}U.wscreen='W-LOGIN';S.webForm=Object.assign({},S.webForm,{errors:null,showPw:false,newPassword:''});toast('ตั้งรหัสผ่านใหม่สำเร็จ กรุณาเข้าสู่ระบบ');},
 wlinelogin(){const em=(S.webForm.email||'').trim().toLowerCase();if(em==='pattra.sample@example.com'){U.wscreen='W-MERGE';S.webForm=Object.assign({},S.webForm,{errors:null,mergePw:''});return;}S.webAuth.user={name:'ภัทรา สุขเจริญ',email:em||'pattra.line@example.com',pts:7,nights:7,since:'15 มี.ค. 2569'};U.wscreen='W01';U.wstack=[];S.webForm.errors=null;toast('เข้าสู่ระบบด้วย LINE สำเร็จ');},
 wmergesubmit(){const f=S.webForm;if(!f.mergePw||f.mergePw.length<8){S.webForm.errors={mergePw:'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร'};return;}S.webAuth.user={name:'ภัทรา สุขเจริญ',email:'pattra.sample@example.com',pts:7,nights:7,since:'15 มี.ค. 2569'};U.wscreen='W01';U.wstack=[];S.webForm=Object.assign({},S.webForm,{errors:null,showPw:false,mergePw:''});toast('เชื่อมบัญชี LINE สำเร็จ');},
 wsignout(){S.webAuth.user=null;U.wscreen='W01';U.wstack=[];S.webForm.errors=null;},
 wbook(){toast('BOOK NOW · เดโมนี้เปิดหน้าจองผ่าน LINE LIFF ด้านล่าง');},
 csv(el){const t=el.dataset.v;let rows;if(t==='members')rows=[['ชื่อ','เบอร์โทร','สมัครผ่าน','คืนที่พักทั้งหมด','แต้มคงเหลือ','พักล่าสุด','รับข่าวสาร']].concat(filterMembers().map(m=>[m.name,m.phone,m.src,m.nights,m.pts,m.last,m.consent?'ยินยอม':'ไม่ยินยอม']));
  else rows=[['วันที่จอง','โค้ด','เจ้าของโค้ด','ผู้ใช้โค้ด','การจอง','คืน','สถานะแต้ม']].concat(S.refLog.map(r=>[r.d,r.code,r.owner,r.user,r.b,r.n,r.lb]));
  const csv='\ufeff'+rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(',')).join('\r\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=t==='members'?'islander-members-sample.csv':'referral-log-sample.csv';document.body.appendChild(a);a.click();a.remove();toast('ดาวน์โหลดไฟล์ CSV ตัวอย่างแล้ว');},
 flow(el){const v=el.dataset.v;U.modal=null;U.sheet=null;
  if(v==='join'){S=seed(false);const keep=U.f;U=freshUI();U.role='guest';}
  if(v==='book'){U.role='guest';if(!me().active)Act.vet();U.role='guest';U.g.stack=[];U.g.screen='BOOK';U.g.p={};if(S.booking.status!=='pending')toast('การจองตัวอย่างชำระไปแล้ว กด เริ่มใหม่ เพื่อทดลองใส่โค้ดอีกครั้ง');}
  if(v==='front'){U.role='staff';U.staff='front';U.f.sel='c0';U.f.detail=true;}
  if(v==='redeem'){if(!me().active||me().pts<2){Act.vet();}U.role='guest';gTab('G07');}
  if(v==='back'){U.role='back';U.a.screen='list';}}
};
document.addEventListener('click',e=>{
 const vw=e.target.closest('[data-view]');if(vw){U.wview=vw.dataset.view;render();return;}
 const r=e.target.closest('[data-role]');if(r){U.role=r.dataset.role;U.modal=null;render();return;}
 if(e.target.closest('#reset')){S=seed(false);U=freshUI();render();toast('เริ่มใหม่แล้ว');return;}
 if(e.target.classList&&e.target.classList.contains('modalbg')){U.modal=null;render();return;}
 const el=e.target.closest('[data-act],[data-go],[data-tab]');if(!el)return;
 let res;
 if(el.dataset.act==='undo'){const f=U.undo;if(f)S=f();U.toast=null;U.undo=null;render();return;}
 if(el.dataset.act){const fn=Act[el.dataset.act];res=fn&&fn(el);}
 else if(el.dataset.go)res=Act.go(el);else res=Act.tab(el);
 if(res!=='norender')render();});
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.matches('[data-f="code"]')){e.preventDefault();Act.applycode();render();}
 else if(e.key==='Enter'&&e.target.matches('[data-f="ccode"]')){e.preventDefault();Act.ccheck();render();}
 else if((e.key==='Enter'||e.key===' ')&&e.target.matches('tr.row,[role=button][data-act]')){e.preventDefault();e.target.click();}
 else if(e.key==='Escape'&&(U.modal||U.sheet)){U.modal=null;U.sheet=null;render();}});
function refocus(sel,pos){const n=$(sel);if(n){n.focus();try{n.setSelectionRange(pos,pos);}catch(e){}}}
document.addEventListener('input',e=>{const t=e.target,k=t.dataset&&t.dataset.f;if(!k)return;let v=t.value;
 if(k==='bday'){const d=v.replace(/\D/g,'').slice(0,8);v=d.length>4?`${d.slice(0,2)}/${d.slice(2,4)}/${d.slice(4)}`:d.length>2?`${d.slice(0,2)}/${d.slice(2)}`:d;t.value=v;S.form.bday=v;return;}
 if(k==='code'){S.booking.input=v.toUpperCase();t.value=S.booking.input;return;}
 if(k==='ccode'){U.cinput=v.toUpperCase();t.value=U.cinput;return;}
 if(k==='fq'){U.fq=v;const p=t.selectionStart;render();refocus('[data-f="fq"]',p);return;}
 if(k==='aq'){U.a.q=v;const p=t.selectionStart;render();refocus('[data-f="aq"]',p);return;}
 if(k==='rq'){U.a.rq=v;const p=t.selectionStart;render();refocus('[data-f="rq"]',p);return;}
 if(k==='adjamt'){S.adjust.amt=v;return;}if(k==='adjrsn'){S.adjust.reason=v;return;}
 if(k==='wfname'){S.webForm.name=v;return;}
 if(k==='wfemail'){S.webForm.email=v;return;}
 if(k==='wfpassword'){S.webForm.password=v;if(S.webForm.errors)delete S.webForm.errors.password;return;}
 if(k==='wfloginpw'){S.webForm.password=v;if(S.webForm.errors)delete S.webForm.errors.password;return;}
 if(k==='wffamily'){S.webForm.familyStatus=v;return;}
 if(k==='wfforgotemail'){S.webForm.forgotEmail=v;return;}
 if(k==='wfnewpw'){S.webForm.newPassword=v;return;}
 if(k==='wfmergepw'){S.webForm.mergePw=v;return;}
 if(k in S.form)S.form[k]=v;});
render();
})();
