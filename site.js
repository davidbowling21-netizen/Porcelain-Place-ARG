/* Soft navigation: swap pages without a full reload so the background music keeps playing. Falls back to normal navigation on any problem. */
/* Who is this? Pages for one friend carry <body data-item="NNNNN">. The id is remembered per tab (sessionStorage) so two people testing in one browser don't mix, with the last id as a fallback. */
function ppSetId(){var v=document.body&&document.body.getAttribute('data-item');if(!v)return;try{sessionStorage.setItem('ppId',v)}catch(e){}try{localStorage.setItem('ppLastId',v)}catch(e){}}
function ppId(){var s='',k,m;try{s=sessionStorage.getItem('ppId')||''}catch(e){}if(!s){try{s=localStorage.getItem('ppLastId')||''}catch(e){}}
 if(!s){try{for(k in localStorage){m=/(?:home-|ppNote:|stage2-.?:|ppIn:home-)(\d{5})/.exec(k);if(m){s=m[1];break}}if(!s){m=/(\d{5})/.exec(localStorage.getItem('ppItem')||'');if(m)s=m[1]}}catch(e){}}return s}
function ppHome(){var i=ppId();return i?'home-'+i+'.html':'index.html'}
window.ppInits=[ppSetId];
function ppGo(url,noPush){
 var u;try{u=new URL(url,location.href)}catch(e){location.href=url;return}
 if(u.origin!==location.origin||location.protocol==='file:'||!window.fetch){location.href=u.href;return}
 fetch(u.href,{credentials:'same-origin'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){
  var d=new DOMParser().parseFromString(t,'text/html');
  if(window.ppUnload){try{window.ppUnload()}catch(e){}window.ppUnload=null}
  if(!noPush)history.pushState({},'',u.href);ppSwap(d);window.scrollTo(0,0)}).catch(function(){location.href=u.href})}
function ppSwap(d){
 var i,o=document.head.querySelectorAll('style[data-pj]');for(i=0;i<o.length;i++)o[i].parentNode.removeChild(o[i]);
 var st=d.head.querySelectorAll('style');for(i=0;i<st.length;i++){var s=document.createElement('style');s.setAttribute('data-pj','1');s.textContent=st[i].textContent;document.head.appendChild(s)}
 document.title=d.title;var b=document.body,at=b.attributes;while(at.length)b.removeAttribute(at[0].name);
 for(i=0;i<d.body.attributes.length;i++)b.setAttribute(d.body.attributes[i].name,d.body.attributes[i].value);
 ppSetId();b.innerHTML=d.body.innerHTML;
 var ss=b.querySelectorAll('script');for(i=0;i<ss.length;i++){var n=document.createElement('script'),old=ss[i],src=old.getAttribute('src');
  if(src&&/site\.js/.test(src)){old.parentNode.removeChild(old);continue}
  if(src){n.src=src;n.async=false}else n.text=old.text;old.parentNode.replaceChild(n,old)}
 window.ppInits.forEach(function(f){try{f()}catch(e){}})}
window.addEventListener('popstate',function(){if(location.protocol!=='file:')ppGo(location.href,true)});

function ph(s){var a=0xdeadbeef,b=0x41c6ce57,i,c;for(i=0;i<s.length;i++){c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);
return (4294967296*(2097151&b)+(a>>>0)).toString(36)}
function norm(s){return s.toLowerCase().replace(/\.(jpe?g|png|gif|webp)$/,'').replace(/[^a-z0-9]/g,'')}
function check(){
 var v=document.getElementById('ans').value,m=document.getElementById('msg'),b=document.body;
 if(!norm(v)){m.innerHTML='Please enter a search term.';return false}
 if((','+b.getAttribute('data-hash')+',').indexOf(','+ph(norm(v))+',')>-1){
  m.innerHTML='<b style="color:#080">Listing found! Relisting item... please wait.</b>';
  setTimeout(function(){ppGo(b.getAttribute('data-next'))},1200);
 }else{m.innerHTML='No items found matching <b>'+v.replace(/</g,'&lt;')+'</b>. Check your spelling or try a more general term.'}
 return false}

/* Contact-seller form: each .cf input has data-h (accepted hashes). Send unlocks when all match. */
function openContact(q){var f=document.getElementById('cform');if(!f)return;f.style.display='block';document.getElementById('copen').style.display='none';if(!q&&f.scrollIntoView)f.scrollIntoView(false)}
function cfCheck(){
 var f=document.getElementsByClassName('cf'),all=true,i,el,n,ok,s;
 for(i=0;i<f.length;i++){el=f[i];n=norm(el.value);
  ok=n&&(','+el.getAttribute('data-h')+',').indexOf(','+ph(n)+',')>-1;
  s=document.getElementById(el.id+'s');
  s.innerHTML=!n?'':ok?'<span style="color:#080">&#10003; verified</span>':'<span style="color:#c00">not verified</span>';
  if(!ok)all=false}
 document.getElementById('csend').disabled=!all}
function cfSend(){if(document.getElementById('csend').disabled)return false;
 document.getElementById('cmsg').innerHTML='<b style="color:#080">Message sent! Redirecting to security check...</b>';
 setTimeout(function(){ppGo(document.body.getAttribute('data-next'))},1200);return false}

/* Remember what was typed in any text box (search boxes, contact form, item number) so it survives navigation. */
(function(){
 function init(){
  var page=location.pathname.split('/').pop(),els=document.querySelectorAll('input[type=text]'),any=false;
  [].forEach.call(els,function(el){if(!el.id)return;var K='ppIn:'+page+':'+el.id;
   try{var v=localStorage.getItem(K);if(v){el.value=v;if(/(^| )cf( |$)/.test(el.className))any=true}}catch(e){}
   el.addEventListener('input',function(){try{localStorage.setItem(K,el.value)}catch(e){}})});
  if(any&&window.openContact){openContact(true);cfCheck()}}
 window.ppInits.push(init);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();

/* Easter egg: clicking the "Apply now! Porcelain Place Visa" ad opens a scammy popup that does nothing. */
(function(){
 function mk(){
  if(document.getElementById('scam'))return;
  var st=document.createElement('style');
  st.textContent='#scam{position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(0,0,0,.6);z-index:99999;display:flex;align-items:center;justify-content:center;padding:8px;box-sizing:border-box}'+
  '#scam .box{background:#ff0;border:5px ridge #f0f;max-width:340px;width:100%;max-height:96%;overflow:auto;text-align:center;font-family:Arial,sans-serif;padding:8px;box-sizing:border-box}'+
  '#scam .x{float:right;background:#c00;color:#fff;border:2px outset #f66;font:bold 14px Arial;padding:0 7px;cursor:pointer}'+
  '#scam h2{margin:4px 0;font:bold 26px Impact,Arial Black,Arial,sans-serif;color:#e00;text-transform:uppercase;animation:scf .5s steps(1,end) infinite}'+
  '@keyframes scf{50%{color:#00f;background:#0f0}}'+
  '#scam .big{font:bold 20px Arial;color:#000}#scam .tm{font:bold 28px "Courier New",monospace;color:#c00;background:#000;display:inline-block;padding:2px 10px;margin:4px}'+
  '#scam .claim{display:block;margin:8px auto;background:#0c0;color:#fff;border:4px outset #6f6;font:bold 22px Arial;padding:10px 14px;cursor:pointer;animation:scp .6s ease-in-out infinite alternate}'+
  '@keyframes scp{to{transform:scale(1.08)}}'+
  '#scam .ad2{border:2px dashed #00f;background:#fff;margin-top:8px;padding:6px;font:13px Arial}#scam .ad2 b{color:#c00;font-size:15px}'+
  '#scam .tiny{font:9px Arial;color:#555;margin-top:6px}'+
  '@media (prefers-reduced-motion:reduce){#scam h2,#scam .claim{animation:none}}'+
  '.shk{animation:shk .3s linear}@keyframes shk{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}';
  document.head.appendChild(st);
  var d=document.createElement('div');d.id='scam';
  d.innerHTML='<div class="box"><button type="button" class="x" id="scx">X</button>'+
  '<h2>&#9733; CONGRATULATIONS!!! &#9733;</h2>'+
  '<div class="big">You\'re the <span style="color:#e00">1,000,000th</span> visitor!</div>'+
  '<div style="font-size:15px;margin:6px 0">You have been selected to receive a <b>FREE</b> Porcelain Place Platinum Gold Throne&reg; Card with <b>$1,000 CASH BONUS</b>!!!</div>'+
  '<div>Offer expires in:</div><div class="tm" id="sct">04:59</div>'+
  '<button type="button" class="claim" id="scc">CLICK HERE TO CLAIM NOW!!!</button>'+
  '<div style="font-size:12px">Only <b>3</b> prizes left! No purchase necessary*</div>'+
  '<div class="ad2"><b>Is your toilet running SLOW?</b><br>Local plumbers HATE this one weird trick!<br><span style="color:#00f;text-decoration:underline">Click here to flush your problems away</span></div>'+
  '<div class="tiny">*Not valid in any location. Winner is not guaranteed to be you. By closing this window you forfeit nothing.</div></div>';
  document.body.appendChild(d);
  var s=299,t=document.getElementById('sct'),iv=setInterval(function(){s=s>0?s-1:299;var m=Math.floor(s/60),x=s%60;t.textContent=(m<10?'0':'')+m+':'+(x<10?'0':'')+x},1000);
  function close(){clearInterval(iv);d.parentNode.removeChild(d)}
  document.getElementById('scx').onclick=close;
  document.getElementById('scc').onclick=function(){var b=d.firstChild;b.className='box shk';setTimeout(function(){b.className='box'},350)}}
 function init(){var a=document.getElementsByClassName('ad'),i;for(i=0;i<a.length;i++){a[i].style.cursor='pointer';a[i].onclick=mk}}
 window.ppInits.push(init);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();

/* Mouse-click sound on every click/tap anywhere on the page. */
(function(){
 var SRC='sounds/mouse-click.mp3',base=null;
 try{base=new Audio(SRC);base.preload='auto'}catch(e){return}
 document.addEventListener('click',function(){
  try{if(localStorage.getItem('ppSnd')==='0')return;var a=base.cloneNode();a.volume=0.6;var p=a.play();if(p&&p.catch)p.catch(function(){})}catch(e){}
 },true)})();

/* Let the click sound finish before following a link (otherwise navigation cuts it off, esp. on phones). */
document.addEventListener('click',function(e){
 if(e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var a=e.target;while(a&&a.nodeName!=='A')a=a.parentNode;
 if(!a)return;var h=a.getAttribute('href');
 if(!h||h.charAt(0)==='#'||a.target==='_blank'||/^(mailto|tel|javascript):/i.test(h)||a.hasAttribute('download'))return;
 if(a.origin!==location.origin||!/(\.html|\/)$/.test(a.pathname)||(a.pathname===location.pathname&&a.hash))return;e.preventDefault();ppGo(a.href)},false);

/* Header sound toggle: looping background music (and click sound) on/off. Choice and playback position persist across pages. */
(function(){
 var KEY='ppSnd',TK='ppMusicT',m=null,playing=false,armed=false,booted=false;
 function on(){try{return localStorage.getItem(KEY)!=='0'}catch(e){return true}}
 function label(b){var o=on();b.title=o?'Sound on (click to mute)':'Sound off (click to turn on)';b.setAttribute('aria-label',b.title);b.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" shape-rendering="crispEdges" style="vertical-align:middle"><path d="M2 8h5v8H2z" fill="#000"/><path d="M7 8l6-5v18l-6-5z" fill="#000"/><path d="M3 9h3v6H3z" fill="#888"/>'+(o?'<path d="M16 9h2v6h-2zM19 6h2v12h-2z" fill="#000"/>':'<path d="M3 2L22 21" stroke="#fff" stroke-width="5"/><path d="M3 2L22 21" stroke="#e00" stroke-width="3"/>')+'</svg>'}
 function make(){
  if(m)return;m=new Audio('sounds/bg-music.mp3');m.loop=true;m.volume=0.25;m.preload='auto';
  m.addEventListener('loadedmetadata',function(){try{var t=parseFloat(localStorage.getItem(TK)||'0');if(t>0&&t<m.duration-1)m.currentTime=t}catch(e){}});
  setInterval(save,1500)}
 function save(){try{if(m&&!m.paused)localStorage.setItem(TK,String(m.currentTime))}catch(e){}}
 function start(){if(!on())return;make();var p=m.play();playing=true;
  if(p&&p.catch)p.catch(function(){playing=false;arm()})}
 function arm(){if(armed)return;armed=true;
  var go=function(){if(!on()){return}make();var p=m.play();if(p&&p.then)p.then(function(){playing=true;un()},function(){});else{playing=true;un()}};
  function un(){armed=false;['click','touchend','keydown'].forEach(function(t){document.removeEventListener(t,go,true)})}
  ['click','touchend','keydown'].forEach(function(t){document.addEventListener(t,go,true)})}
 function init(){
  var top=document.querySelector('.top');
  if(!top){var w=document.getElementById('wrap')||document.body;top=document.createElement('div');top.className='top';w.insertBefore(top,w.firstChild)}
  var b=document.createElement('a');b.href='#';b.id='snd';b.style.cssText='display:inline-block;vertical-align:middle;line-height:0';label(b);
  top.appendChild(document.createTextNode(' | '));top.appendChild(b);
  b.addEventListener('click',function(e){e.preventDefault();
   if(on()){try{localStorage.setItem(KEY,'0')}catch(x){}if(m)m.pause();playing=false}
   else{try{localStorage.setItem(KEY,'1')}catch(x){}start()}
   label(b)});
  if(!booted){booted=true;start()}}
 window.addEventListener('pagehide',save);
 window.ppInits.push(init);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();

/* Sticky note: once the confirmation page has been seen, the seller's note stays available from every other page. */
(function(){
 function css(){if(document.getElementById('pnstyle'))return;var s=document.createElement('style');s.id='pnstyle';
  s.textContent='#pnote{position:fixed;right:0;top:38%;z-index:9000;font-family:"Comic Sans MS","Chalkboard SE",cursive}'+
  '#pnote .tab{display:block;text-decoration:none;width:64px;padding:8px 4px 10px;background:#fff59d;color:#000;border:1px solid #d4c200;border-right:0;box-shadow:-3px 3px 0 rgba(0,0,0,.3);font-size:12px;line-height:1.15;text-align:center;cursor:pointer;transform:rotate(-3deg);transform-origin:right center}'+
  '#pnote .pin{display:block;width:12px;height:12px;border-radius:50%;background:#e8282b;border:1px solid #900;margin:0 auto 3px;box-shadow:1px 1px 0 rgba(0,0,0,.4)}'+
  '#pnote .pad{display:none;width:270px;max-width:86vw;background:#fff59d;border:1px solid #d4c200;box-shadow:-4px 4px 0 rgba(0,0,0,.3);padding:12px 12px 10px;font-size:15px;line-height:1.35;color:#000;transform:rotate(1deg)}'+
  '#pnote.open .pad{display:block}#pnote.open .tab{display:none}'+
  '#pnote .cl{float:right;background:none;border:0;font:bold 16px Arial;cursor:pointer;padding:0 4px}';
  document.head.appendChild(s)}
 function init(){
  var old=document.getElementById('pnote');if(old)old.parentNode.removeChild(old);
  var n=null;try{n=localStorage.getItem('ppNote:'+ppId())}catch(e){}
  if(!n||/confirm-[ab]\.html$/.test(location.pathname))return;
  css();var d=document.createElement('div');d.id='pnote';
  d.innerHTML='<a href="#" class="tab" title="Open the seller\'s note"><span class="pin"></span>Seller\'s note</a><div class="pad"><button type="button" class="cl" title="Close">X</button>'+n+'</div>';
  document.body.appendChild(d);
  d.querySelector('.tab').onclick=function(e){e.preventDefault();d.className='open'};
  d.querySelector('.cl').onclick=function(){d.className=''}}
 window.ppInits.push(init);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();
