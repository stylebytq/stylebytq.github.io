/* Reads an exported WhatsApp chat on the phone itself: the zip, the messages, which photos belong to which text.
   Nothing of the chat leaves the phone except what the owner puts into the shop. Text from the chat is only ever shown as text. */
var BK=(function(){'use strict';
function u8(b,a,z){return new Promise(function(ok,no){var r=new FileReader();r.onload=function(){ok(new Uint8Array(r.result))};r.onerror=function(){no(Error('read'))};r.readAsArrayBuffer(a===undefined?b:b.slice(a,z))})}
function n2(d,i){return d[i]|d[i+1]<<8}
function n4(d,i){return(d[i]|d[i+1]<<8|d[i+2]<<16|d[i+3]<<24)>>>0}
function utf(d){return new TextDecoder('utf-8').decode(d)}
var CT=[];for(var i=0;i<256;i++){var c=i;for(var k=0;k<8;k++)c=c&1?0xEDB88320^c>>>1:c>>>1;CT[i]=c>>>0}
function crc(d){var c=0xFFFFFFFF;for(var i=0;i<d.length;i++)c=CT[(c^d[i])&255]^c>>>8;return(c^0xFFFFFFFF)>>>0}
/* the photo's own fingerprint: the same photo has the same one on every phone */
function pid(c,n){return 'b'+('0000000'+c.toString(16)).slice(-8)+n.toString(36)}
/* the list at the end of the zip; photos are unpacked one by one later */
function zip(f){return u8(f,Math.max(0,f.size-65557),f.size).then(function(d){var i=d.length-22;while(i>=0&&n4(d,i)!==0x06054b50)i--;if(i<0)throw Error('zip');var n=n2(d,i+10),z=n4(d,i+12),o=n4(d,i+16);if(o===0xFFFFFFFF||n>20000)throw Error('zip');return u8(f,o,o+z).then(function(c){var l=[],p=0;while(n--&&p+46<=c.length&&n4(c,p)===0x02014b50){var a=n2(c,p+28),b=n2(c,p+30),e=n2(c,p+32);l.push({name:utf(c.subarray(p+46,p+46+a)).split('/').pop(),m:n2(c,p+10),crc:n4(c,p+16),cs:n4(c,p+20),size:n4(c,p+24),off:n4(c,p+42),enc:n2(c,p+8)&1});p+=46+a+b+e}return l})})}
function out(f,e){if(e.enc||e.size>3e7||e.cs>3e7)return Promise.reject(Error('big'));return u8(f,e.off,e.off+30).then(function(h){if(n4(h,0)!==0x04034b50)throw Error('zip');var s=e.off+30+n2(h,26)+n2(h,28);return u8(f,s,s+e.cs)}).then(function(d){var r=e.m===0?d:e.m===8?inflate(d,e.size):null;if(!r||r.length!==e.size||crc(r)!==e.crc)throw Error('zip');return r})}
/* own unpacker: old phones have none built in */
var LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DX=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],CO=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
function tree(l){var m=0,i,n=[],c=0,x=[];for(i=0;i<16;i++)n[i]=0;for(i=0;i<l.length;i++){n[l[i]]++;if(l[i]>m)m=l[i]}n[0]=0;for(i=1;i<16;i++){c=c+n[i-1]<<1;x[i]=c}var t=new Uint16Array(1<<m);for(i=0;i<l.length;i++){var b=l[i];if(!b)continue;var v=x[b]++,r=0;for(var j=0;j<b;j++)r|=(v>>j&1)<<b-1-j;for(j=r;j<t.length;j+=1<<b)t[j]=i<<4|b}return{t:t,m:m}}
function inflate(d,size){var o=new Uint8Array(size),w=0,p=0,h=0,nb=0,fin=0;
 function need(n){while(nb<n){h|=(p<d.length?d[p]:0)<<nb;if(p++>d.length+8)throw Error('zip');nb+=8}}
 function bits(n){if(!n)return 0;need(n);var v=h&(1<<n)-1;h>>>=n;nb-=n;return v}
 function sym(t){need(t.m);var e=t.t[h&(1<<t.m)-1],b=e&15;if(!b)throw Error('zip');h>>>=b;nb-=b;return e>>4}
 while(!fin){fin=bits(1);var k=bits(2),l,i,L,D;
  if(k===0){h=0;p-=nb>>3;nb=0;l=n2(d,p);p+=4;if(w+l>size)throw Error('zip');o.set(d.subarray(p,p+l),w);w+=l;p+=l;continue}
  if(k===1){l=[];for(i=0;i<288;i++)l[i]=i<144?8:i<256?9:i<280?7:8;L=tree(l);l=[];for(i=0;i<30;i++)l[i]=5;D=tree(l)}
  else if(k===2){var a=bits(5)+257,b=bits(5)+1,c=bits(4)+4,q=[];for(i=0;i<19;i++)q[i]=0;for(i=0;i<c;i++)q[CO[i]]=bits(3);var T=tree(q);l=[];while(l.length<a+b){var s=sym(T),r,v=0;if(s<16){l.push(s);continue}if(s===16){v=l[l.length-1];r=3+bits(2)}else r=s===17?3+bits(3):11+bits(7);while(r--)l.push(v)}L=tree(l.slice(0,a));D=tree(l.slice(a,a+b))}
  else throw Error('zip');
  for(;;){var y=sym(L);if(y<256){if(w>=size)throw Error('zip');o[w++]=y;continue}if(y===256)break;y-=257;var n=LB[y]+bits(LX[y]),z=sym(D),f=DB[z]+bits(DX[z]);if(f>w||w+n>size)throw Error('zip');while(n--){o[w]=o[w-f];w++}}}
 return w===size?o:null}

/* ---------- messages ---------- */
var AND=/^[\u200e\u200f\u202a-\u202e]*(\d{1,4})[\/.\-](\d{1,2})[\/.\-](\d{1,4}),?\s+(\d{1,2})[:.](\d{2})(?:[:.]\d{2})?\s*([ap]\.?\s?m\.?)?\s+-\s(.*)$/i,IOS=/^[\u200e\u200f\u202a-\u202e]*\[(\d{1,4})[\/.\-](\d{1,2})[\/.\-](\d{1,4}),?\s+(\d{1,2})[:.](\d{2})(?:[:.]\d{2})?\s*([ap]\.?\s?m\.?)?\]\s(.*)$/i,IMG=/([^\s<>:"\/\\|?*][^<>:"\/\\|?*]*?\.(?:jpe?g|png|webp))/i,MED=/\.(?:jpe?g|png|webp|opus|mp4|3gp|m4a|aac|mp3|pdf|vcf|docx?|xlsx?|zip|apk)\b/i;
function parse(txt){var l=txt.replace(/^\ufeff/,'').split(/\r?\n/),M=[],mdy=null,us=/^en-US/i.test(typeof navigator==='undefined'?'':navigator.language||'');
 l.forEach(function(x){var m=AND.exec(x)||IOS.exec(x);if(m){var a=+m[1],b=+m[2];if(a<32){if(a>12)mdy=false;else if(b>12)mdy=true}var h=+m[4]%(m[6]?12:24);if(m[6]&&/p/i.test(m[6]))h+=12;M.push({a:a,b:b,y:+m[3],h:h,i:+m[5],x:m[7]})}else if(M.length)M[M.length-1].x+='\n'+x});
 if(mdy===null)mdy=us;
 return M.map(function(m){var y=m.a>31?m.a:m.y,mo=m.a>31?m.b:mdy?m.a:m.b,d=m.a>31?m.y:mdy?m.b:m.a,k=m.x.indexOf(': '),o={t:new Date(y<100?2000+y:y,mo-1,d,m.h,m.i).getTime()};if(k<0){if(/:$/.test(m.x)){o.k='x';o.x='';return o}o.k='s';return o}
  var s=m.x.slice(k+2).replace(/[\u200e\u200f\u202a-\u202e]/g,'').replace(/<This message was edited>/gi,'').trim(),f=s.split('\n')[0],im=IMG.exec(f);
  if(/^(STK-|sticker)/i.test(f)){o.k='s';return o}
  if(im&&(/\(.+\)\s*$/.test(f)||/^<.*:/.test(f)||im[1].length===f.length)){o.k='p';o.f=im[1].replace(/^attached: ?/i,'');o.x=s.split('\n').slice(1).join('\n').trim();return o}
  if(/^<[^>]+>$/.test(f)&&!MED.test(f)||/^(image|photo) omitted$/i.test(f)){o.k='p';o.x=s.split('\n').slice(1).join('\n').trim();return o}
  if(MED.test(f)&&/\(.+\)\s*$/.test(f)||/^(this message was deleted|you deleted this message|null)\.?$/i.test(f)||/^(video|audio|gif|document) omitted$/i.test(f)){o.k='s';return o}
  o.k='x';o.x=s;return o})}
function lt(s){return s.replace(/[۰-۹]/g,function(d){return d.charCodeAt(0)-1776}).replace(/[٠-٩]/g,function(d){return d.charCodeAt(0)-1632})}
var N='(\\d{1,3}(?:,\\d{3})+|\\d{2,6})(?![\\d.]*\\d)',P1=new RegExp('(?:\\brs\\b|\\bpkr\\b|\\bprice\\b|\\brate\\b|\\bonly\\b|\\brupees?\\b|قیمت)[^\\d\\n]{0,14}'+N,'i'),P2=new RegExp('(?:^|[^\\d.,])'+N+'\\s*(?:\\/[-=]|\\brs\\b|\\bpkr\\b|\\brupees\\b|\\beach\\b|\\bonly\\b|روپے|["\'”’`]+(?=\\s|$))','i'),P3=/^\D{0,3}(\d{3,5})\D{0,3}$/;
/* the price of a message, and the message without it */
function price(x){x=lt(x);var l=x.split('\n'),i,m,R=[P1,P2,P3];for(var r=0;r<3;r++)for(i=0;i<l.length;i++){m=R[r].exec(l[i]);if(!m)continue;var p=+m[1].replace(/,/g,'');if(p<50||p>200000)continue;l[i]=l[i].replace(m[0],' ').replace(/\b(each|only|price|pkr|rs|rate)\b\.?|\/[-=]|@/gi,' ');return{p:p,l:l}}return null}
var DULL=/^(new|arrivals?|premium|good|best|high|top|quality|imported|collection|available|beautiful|design|designs|original|full|stock|limited|in|restock|restocked|attractive|unique|stylish|article|dzn|a|the|with|and|for|dear|sale|offer)$/i;
function tidy(s){return s.replace(/https?:\S+|www\.\S+/gi,' ').replace(/\+?\d[\d -]{8,}\d/g,' ').replace(/[*_~`"“”]+/g,' ').replace(/[^\w\s\u0600-\u06ff&+.,()'\/%:\-]/g,' ').replace(/\.{2,}/g,' ').replace(/\s+/g,' ').replace(/^[\s\-.,:\/']+|[\s\-.,:\/'(]+$/g,'')}
function words(s){return s.split(' ').filter(function(w){return /[a-z\u0600-\u06ff]/i.test(w)})}
function name(l){var o=l.map(tidy).filter(function(s){return words(s).length}),k=-1,n='';for(var i=0;i<o.length;i++)if(words(o[i]).some(function(w){return !DULL.test(w)})&&!/^(size|colou?rs?|weight|pair)\b/i.test(o[i])){k=i;break}if(k<0)return{n:'',d:o.join(', ').slice(0,300)};n=o[k];var rest=o.slice(0,k),stop=false;o.slice(k+1).forEach(function(x){if(/^(size|colou?rs?|weight)\b/i.test(x))stop=true;if(!stop&&!words(x).every(function(w){return DULL.test(w)})&&(words(n).length<3||!cat(n)&&cat(x)&&n.length+x.length<46))n+=' '+x;else rest.push(x)});
 if(n===n.toUpperCase())n=n.toLowerCase();n=n.charAt(0).toUpperCase()+n.slice(1);if(n.length>52)n=n.slice(0,52).replace(/\s\S*$/,'');return{n:n,d:rest.join(', ').slice(0,300)}}
var KC=[['bag',/bags?\b|\btote\b|cross ?body|clutch|purse|wallet|pouch|crossbody|backpack|بیگ/i],['suit',/\bsuits?\b|\blawn\b|unstitch|\bstitch|kurti|dupatta|\b[23] ?p(cs?|ie?ce|es)\b.*(shirt|suit)|سوٹ/i],['kids',/\bkids?\b|\bbaby\b|بچ/i],['neck',/neck|locket|pendant|\bchain\b|choker|\bhaar\b|\bmala\b|combo set|ہار|لاکٹ/i],['ear',/ear ?rings?|\bstuds?\b|jhumk|\bbali|ear ?cuff|\btops\b|بالی/i],['bangle',/bangle|\bkara\b|\bkarra\b|bracelet|\bchur|kangan|چوڑی|کڑ/i],['ring',/\brings?\b|انگوٹھی/i],['men',/\bmen'?s?\b|gents|\bjeans\b|hood(ie|y)/i],['women',/ladies|women|\bfrock|shirt|trouser|abaya/i],['plant',/\bplants?\b/i],['food',/\bcakes?\b|brownie|cookie/i]];
function cat(s){for(var i=0;i<KC.length;i++)if(KC[i][1].test(s))return KC[i][0];return ''}
var UP=/👆|☝|⬆/,DN=/👇|⬇/;
/* is the text written below its photos or above them: count how the sittings begin and end */
function way(E){var v=0,a=null,b=null,t=0;function end(){if(a&&b&&a!==b)v+=a==='p'?1:-1;a=b=null}E.forEach(function(e,i){if(e.k==='s')return;if(t&&e.t-t>6e5)end();t=e.t;if(e.k==='p'){a=a||'p';b='p';return}if(!e.x){var q=E[i+1],r=E[i-1];if(r&&r.k==='x'&&r.x&&price(r.x)&&q&&q.k==='p')v+=.5;return}if(!price(e.x))return;var g=E[i-1],h=E[i+1];if(g&&h&&g.k==='p'&&h.k==='p'){var d1=e.t-g.t,d2=h.t-e.t;if(d1!==d2)v+=d1<d2?1:-1}if(UP.test(e.x))v+=.1;if(DN.test(e.x))v-=.1;a=a||'x';b='x'});end();return v<0?'dn':'up'}
function groups(E,dir,hint){var G=[],U=[],pen=[],cur=null,t=0,note='',nt=0,lc='';
 function put(g,l){l.forEach(function(e){if(e.f)g.ph.push(e.f);else g.miss++})}
 function fl(){if(cur&&cur.own&&pen.length&&pen[0].t-cur.t<=12e4)put(cur,pen);else pen.forEach(function(e){if(e.f)U.push({t:e.t,f:e.f})});pen=[]}
 function mk(x,t,own){var p=price(x),q=name(p.l),c;if(!q.n&&note&&t-nt<=18e4)q=name(note.split('\n'));note='';c=cat(q.n+' '+x)||lc||cat(hint||'')||'other';if(cat(q.n+' '+x))lc=c;var g={t:t,p:p.p,n:q.n,d:q.d,x:x,c:c,ph:[],miss:0,own:own};G.push(g);return g}
 E.forEach(function(e){if(e.k==='s')return;if(t&&e.t-t>36e5){fl();cur=null}t=e.t;
  if(e.k==='p'){if(e.x&&price(e.x)){var b=[];if(pen.length&&!(cur&&cur.own)&&e.t-pen[pen.length-1].t<=12e4){b=pen;pen=[]}else fl();cur=mk(e.x,e.t,true);put(cur,b.concat(e))}else if(cur&&!cur.own)put(cur,[e]);else pen.push(e);return}
  if(!e.x)return;if(!price(e.x)){note=e.x;nt=e.t;return}
  if(dir==='up'&&(pen.length||!DN.test(e.x))){if(pen.length){var l=pen;pen=[];cur=null;put(mk(e.x,e.t),l);cur=null}}else{fl();cur=mk(e.x,e.t)}});
 fl();return{G:G.filter(function(g){return g.ph.length||g.miss}),U:U}}
/* famous brand names: most of these goods are copies, so the owner is asked first */
var BR=/\b(ysl|saint laurent|coach|gucci|dior|chanel|louis vuitton|lv|prada|hermes|versace|burberry|michael kors|nike|adidas|puma|rolex|cartier|apple|zara|guess)\b/i;
return{brand:function(x){var m=BR.exec(x);return m?m[1]:''},u8:u8,zip:zip,out:out,inflate:inflate,crc:crc,pid:pid,utf:utf,parse:parse,price:price,name:name,cat:cat,way:way,groups:groups}})();
if(typeof module!=='undefined')module.exports=BK;
