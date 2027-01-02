/* shared by the customer page and the master app; every text is written L(urdu, english) */
var DIG='۰۱۲۳۴۵۶۷۸۹',CAT=[['all','سب','All'],['new','نئی آمد','New arrivals'],['ear','بالیاں','Earrings'],['ring','انگوٹھیاں','Rings'],['bangle','چوڑیاں اور کڑے','Bangles'],['neck','ہار اور لاکٹ','Necklaces'],['suit','سوٹ','Suits'],['women','خواتین کے کپڑے','Women'],['men','مردانہ کپڑے','Men'],['kids','بچوں کے کپڑے','Kids'],['bag','بیگ','Bags'],['plant','پودے','Plants'],['hand','ہاتھ کا کام','Handmade'],['food','بیکنگ','Bakery'],['home','سجاوٹ','Home decor'],['other','دوسری چیزیں','Other']],STA=[['نیا','New'],['تصدیق شدہ','Confirmed'],['تیار','Ready'],['روانہ','On the way'],['مل گیا','Delivered'],['منسوخ','Cancelled']],PAYS=[['ڈیلیوری پر نقد','Cash on delivery'],['ایڈوانس ادائیگی','Advance payment']];
var ICO={back:'<path d="M15 6l-6 6 6 6"/>',bag:'<path d="M5 8h14l1 12H4L5 8z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',box:'<path d="M4 8l8-4 8 4v8l-8 4-8-4V8z"/><path d="M4 8l8 4 8-4M12 12v8"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',find:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',cash:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/>',send:'<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>',phone:'<path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>',chat:'<path d="M4 20l1.3-4A8 8 0 1 1 8.2 18.900L4 20z"/><path d="M9 11h6M9 14h4"/>',card:'<rect x="6" y="3" width="12" height="18" rx="2.5"/><path d="M10.5 18h3"/>',ok:'<path d="M5 12.500l4.5 4.500L19 7.5"/>',sync:'<path d="M20 11a8 8 0 1 0-2 6M20 5v6h-6"/>',tag:'<path d="M4 4h8l8 8-8 8-8-8V4z"/><circle cx="8.5" cy="8.5" r="1.3"/>',calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7.500h7M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',due:'<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h6M9 16h4"/>',gear:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',pin:'<path d="M12 21c-4-5-6-8-6-11a6 6 0 0 1 12 0c0 3-2 6-6 11z"/><circle cx="12" cy="10" r="2.2"/>',cam:'<path d="M4 8h4l1.5-2.500h5L16 8h4v11H4z"/><circle cx="12" cy="13" r="3.3"/>',pen:'<path d="M5 19l1-4L16 5l3 3L9 18l-4 1z"/>',home:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',spark:'<path d="M12 3l2 6.500L20.500 12 14 14.500 12 21l-2-6.500L3.500 12 10 9.500z"/>',swap:'<path d="M5 9h13l-3.500-3.500M19 15H6l3.500 3.500"/>',eye:'<path d="M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.6"/>',bin:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5"/>',link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>'};
var PIC={},view=null,T=0,LG=get('lg',/^ur/i.test(navigator.language||'')?'ur':'en');
function I(n){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+ICO[n]+'</svg>'}
function L(u,e){return LG==='en'?e:u}
function lang(){var h=document.documentElement;h.lang=LG;h.dir=LG==='en'?'ltr':'rtl'}
function swap(){LG=LG==='en'?'ur':'en';put('lg',LG);lang();if(window.shut)shut();if(view){var y=$('#pg').scrollTop;view();$('#pg').scrollTop=y}}
function lgb(){return '<button class="lgb" data-lg lang="'+L('en','ur')+'">'+L('English','اردو')+'</button>'}
document.addEventListener('click',function(e){if(e.target.closest('[data-lg]'))swap()});lang();
function $(s){return document.querySelector(s)}
function ur(n){return LG==='en'?String(n):String(n).replace(/\d/g,function(d){return DIG[+d]})}
function rs(n){var s=String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,',');return L(ur(s)+' روپے','Rs '+s)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function lat(s){return String(s).replace(/[۰-۹]/g,function(d){return DIG.indexOf(d)}).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)})}
function num(s){return +lat(s).replace(/[^\d.]/g,'')||0}
function nm(x){return LG==='en'&&x.ne||x.n}
function ds(x){return LG==='en'&&x.de||x.d||''}
function cn(c){return L(c[1],c[2])}
function st(i){return L(STA[i][0],STA[i][1])}
function pay(i){return L(PAYS[i][0],PAYS[i][1])}
function get(k,d){try{var v=localStorage.getItem('duk.'+k);return v===null?d:JSON.parse(v)}catch(e){return d}}
/* photos may fill the phone's small store; the cart, the orders and the login always come first */
function put(k,v){var t=JSON.stringify(v);try{localStorage.setItem('duk.'+k,t)}catch(e){if(k.indexOf('p.')===0)return;try{Object.keys(localStorage).forEach(function(x){if(x.indexOf('duk.p.')===0)localStorage.removeItem(x)});localStorage.setItem('duk.'+k,t)}catch(z){/* storage off */}}}
function rid(n){var a=new Uint8Array(n),o='';crypto.getRandomValues(a);for(var i=0;i<n;i++)o+='abcdefghijklmnopqrstuvwxyz234567'[a[i]&31];return o}
function theme(n){var h=document.documentElement,m=$('meta[name=theme-color]');h.setAttribute('data-th',n||window.DUKAN_TH||1);if(m)m.content=getComputedStyle(h).getPropertyValue('--bg').trim()||'#fff'}
/* the wallet number inside the payment line, for the copy button */
function wno(s){var m=/(\+?\d[\d -]{8,}\d)/.exec(lat(s||''));return m?m[1].replace(/[ -]/g,''):''}
function copy(t,m){var x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();var k=false;try{k=document.execCommand('copy')}catch(e){/* shown below */}x.remove();toast(k?m:t)}
function wa(n){n=lat(n).replace(/\D/g,'');return n[0]==='0'&&n[1]!=='0'?'92'+n.slice(1):n.replace(/^00/,'')}
function wal(n,t){return 'https://wa.me/'+(n?wa(n):'')+(t?'?text='+encodeURIComponent(t):'')}
function toast(m){var t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(T);T=setTimeout(function(){t.hidden=true},3200)}
function api(o){if(!window.DUKAN_API)return Promise.reject(new Error(L('دکان جلد کھل رہی ہے، تھوڑے دن بعد دوبارہ دیکھیں','The shop opens soon. Please look again in a few days.')));if(!o.l)o.l=LG;var c=new AbortController(),t=setTimeout(function(){c.abort()},40000);return fetch(window.DUKAN_API,{method:'POST',body:JSON.stringify(o),signal:c.signal}).then(function(r){return r.json()}).then(function(r){clearTimeout(t);if(!r.ok){var e=new Error(r.err);e.auth=r.auth;e.gate=r.gate;e.say=1;throw e}return r},function(){clearTimeout(t);throw new Error(L('انٹرنیٹ نہیں مل رہا، دوبارہ کوشش کریں','No internet. Please try again.'))})}
function face(x,c){var p=PIC[x.id];return '<div class="ph'+(c?' '+c:'')+'" data-face="'+x.id+'">'+(p?'<img alt="" src="'+p.d+'">':I('bag'))+'</div>'}
/* pictures come after the list, twelve at a time, only for what is on the screen or near it, and stay on the phone until they change */
var PQ={w:{},ask:null,run:0,bad:0,t:0};
function pics(items,ask){var kp={};items.forEach(function(x){kp['duk.p.'+x.id]=1});try{Object.keys(localStorage).forEach(function(k){if(k.indexOf('duk.p.')===0&&!kp[k])localStorage.removeItem(k)})}catch(e){/* storage off */}PQ.w={};PQ.ask=ask;PQ.bad=0;items.forEach(function(x){if(!x.v)return;var p=PIC[x.id]||get('p.'+x.id,null);if(p&&p.v===x.v)PIC[x.id]=p;else PQ.w[x.id]=1});faces()}
function near(){var o=[],h=window.innerHeight,w=window.innerWidth;[].some.call(document.querySelectorAll('[data-face]'),function(d){var id=d.dataset.face,r;if(!PQ.w[id]||o.indexOf(id)>=0)return false;r=d.getBoundingClientRect();if(r.width&&r.bottom>-300&&r.top<h+900&&r.right>-200&&r.left<w+500)o.push(id);return o.length>11});return o}
function more(){clearTimeout(PQ.t);PQ.t=setTimeout(function(){if(PQ.run||!PQ.ask)return;var l=near();if(!l.length)return;PQ.run=1;api(PQ.ask(l)).then(function(r){PQ.run=0;PQ.bad=0;l.forEach(function(k){delete PQ.w[k]});Object.keys(r.pics).forEach(function(k){PIC[k]=r.pics[k];put('p.'+k,r.pics[k])});faces()},function(){PQ.run=0;if(++PQ.bad<4)setTimeout(more,4000*PQ.bad)})},120)}
document.addEventListener('scroll',more,true);window.addEventListener('resize',more);
function faces(){[].forEach.call(document.querySelectorAll('[data-face]'),function(d){var p=PIC[d.dataset.face],i=d.querySelector('img');if(p&&(!i||i.getAttribute('src')!==p.d))d.innerHTML='<img alt="" src="'+p.d+'">'});more()}
/* the same sum as in the script; the script has the last word */
function chg(s,g){if(!s.kg||!s.del)return{kg:0,c:s.del};var k=Math.max(1,Math.ceil(g/1000));return{kg:k,c:Math.max(s.dmin||0,k*s.del)}}
function dlv(o){return L('ڈیلیوری','Delivery')+(o.kg?L(' ('+ur(o.kg)+' کلو)',' ('+o.kg+' kg)'):'')}
function tot(o){return o.it.reduce(function(a,i){return a+i.p*i.q},0)+o.del}
/* the same rounding as in the script */
function ret(s,x){return Math.max(x.p,x.r||(s.rp?Math.ceil(x.p*(100+s.rp)/1000)*10:x.p))}
function items(o){return o.it.map(function(i){return esc(nm(i))+' × '+ur(i.q)}).join(L('، ',', '))}
function lines(o){return o.it.map(function(i,k){return ur(k+1)+'. '+nm(i)+' × '+ur(i.q)+' = '+rs(i.p*i.q)}).join('\n')+'\n'+dlv(o)+' = '+(o.del?rs(o.del):L('مفت','Free'))+'\n*'+L('کل','Total')+' '+rs(tot(o))+'*'}
function trk(o){return o.s===5?'':'<div class="trk">'+STA.slice(0,5).map(function(s,i){return '<i class="'+(i<=o.s?'on':'')+'">'+st(i)+'</i>'}).join('')+'</div>'}
function when(t){var d=new Date(t);return ur(d.getDate()+'/'+(d.getMonth()+1))}
/* pages over the list; the phone's back button closes them */
function page(h,b,fn){var p=$('#pg'),was=!p.hidden;p.innerHTML='<div class="ptop"><button data-back aria-label="'+L('واپس','Back')+'">'+I('back')+'</button><h2>'+h+'</h2></div><div class="pin">'+b+'</div>';p.classList.toggle('low',/class="(bbar|comp)"/.test(b));p.hidden=false;p.scrollTop=0;view=fn||null;if(!was)history.pushState({p:1},'');faces()}
function close(){if(!$('#pg').hidden)history.back()}
window.addEventListener('popstate',function(){$('#pg').hidden=true;view=null;if(window.shut)shut()});
/* one chat, the same on both sides: me is 0 for the customer and 1 for the shop */
function clock(t){var d=new Date(t),n=new Date(),h=d.getHours(),m=d.getMinutes();return(d.toDateString()===n.toDateString()?'':when(t)+' ')+ur((h%12||12)+':'+(m<10?'0':'')+m)+' '+(h<12?L('صبح','am'):L('شام','pm'))}
function talk(l,me,find){return l.map(function(m){var p=m.i&&find(m.i);return '<div class="msg'+(m.w===me?' me':'')+(m.wait?' wait':'')+'">'+(p?'<div class="mi">'+face(p)+'<b>'+esc(nm(p))+'</b></div>':'')+'<p dir="auto">'+esc(m.m)+'</p><small>'+(m.wait?L('بھیجا جا رہا ہے…','Sending…'):clock(m.t))+'</small></div>'}).join('')}
function comp(k){return '<div class="comp"><textarea id="ct" rows="1" maxlength="500" dir="auto" placeholder="'+L('پیغام لکھیں','Write a message')+'" aria-label="'+L('پیغام','Message')+'"></textarea><button data-'+k+' aria-label="'+L('بھیجیں','Send')+'">'+I('send')+'</button></div>'}
function low(){var p=$('#pg');p.scrollTop=p.scrollHeight}
function busy(b,on){if(!b)return;b.disabled=on;if(on){b.dataset.t=b.innerHTML;b.textContent=L('ٹھہریں…','Please wait…')}else if(b.dataset.t)b.innerHTML=b.dataset.t}
