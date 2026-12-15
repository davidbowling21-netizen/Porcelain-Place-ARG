/* Captcha-style 5-letter word game. Word is in body[data-w] (base64). No dictionary: any 5 letters accepted. */
(function(){
var NEXT=document.body.getAttribute('data-next'),fresh=false,cd=null,W=atob(document.body.getAttribute('data-w')).toUpperCase(),KEY='ppW'+W,rows=[],cur='',won=false,lost=false;
try{rows=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){}
var g=document.getElementById('grid'),kb=document.getElementById('kb'),msg=document.getElementById('wmsg'),st={};
function save(){try{localStorage.setItem(KEY,JSON.stringify(rows))}catch(e){}}
function score(w){var r=['a','a','a','a','a'],u={},i;
 for(i=0;i<5;i++){if(w[i]==W[i])r[i]='c';else u[W[i]]=(u[W[i]]||0)+1}
 for(i=0;i<5;i++){if(r[i]=='a'&&u[w[i]]>0){r[i]='p';u[w[i]]--}}return r}
function jitter(){var t=g.getElementsByClassName('t'),i;for(i=0;i<t.length;i++){t[i].style.transform='rotate('+(Math.random()*14-7).toFixed(1)+'deg) translateY('+(Math.random()*6-3).toFixed(1)+'px)';t[i].style.fontSize=(30+Math.floor(Math.random()*8))+'px'}}
function build(){var r,c,d,row;g.innerHTML='';for(r=0;r<6;r++){row=document.createElement('div');row.className='row';for(c=0;c<5;c++){d=document.createElement('div');d.className='t';row.appendChild(d)}g.appendChild(row)}
 var L=['QWERTYUIOP','ASDFGHJKL','>ZXCVBNM<'],k,b,line;kb.innerHTML='';
 L.forEach(function(s){line=document.createElement('div');line.className='kr';s.split('').forEach(function(ch){b=document.createElement('button');b.type='button';b.className='k';b.setAttribute('data-k',ch);b.textContent=ch=='>'?'ENTER':ch=='<'?'DEL':ch;if(ch=='>'||ch=='<')b.className+=' w';b.onclick=function(){press(ch)};line.appendChild(b)});kb.appendChild(line)})}
function render(){var t=g.getElementsByClassName('t'),i,j,s,w;st={};
 for(i=0;i<6;i++){w=rows[i]||(i==rows.length?cur:'');s=rows[i]?score(rows[i]):null;
  for(j=0;j<5;j++){var e=t[i*5+j];e.textContent=w[j]||'';e.className='t'+(s?' '+s[j]:'')+(!s&&w[j]?' f':'');
   if(s){var o={a:0,p:1,c:2};if(st[w[j]]===undefined||o[s[j]]>o[st[w[j]]])st[w[j]]=s[j]}}}
 var ks=kb.getElementsByClassName('k'),n;for(n=0;n<ks.length;n++){var ch=ks[n].getAttribute('data-k');ks[n].className='k'+(ch=='>'||ch=='<'?' w':'')+(st[ch]?' '+st[ch]:'')}
 won=rows.length>0&&rows[rows.length-1]==W;lost=!won&&rows.length>=6;
 if(won){msg.innerHTML='<div class="ok"><b>Verification complete.</b><br>Thank you, human.<br><br>Your code word:<br><span class="code">'+W+'</span><br><br>'+(fresh&&NEXT?'This webpage will redirect in <b id="cd">12</b> seconds...':'<a href="'+NEXT+'">Continue to your order confirmation</a>')+'</div>';if(fresh&&NEXT&&!cd){var n=12;cd=setInterval(function(){n--;var e=document.getElementById('cd');if(e)e.textContent=n;if(n<=0){clearInterval(cd);(window.ppGo?ppGo(NEXT):location.href=NEXT)}},1000)}}
 else if(lost){msg.innerHTML='<div class="bad"><b>Verification failed.</b> Please try again.<br><button type="button" id="retry">Try again</button></div>';document.getElementById('retry').onclick=function(){rows=[];cur='';save();render()}}
 else msg.innerHTML='';
 jitter()}
function press(k){if(won||lost)return;
 if(k=='<'){cur=cur.slice(0,-1)}
 else if(k=='>'){if(cur.length<5){msg.innerHTML='<span style="color:#c00">Please enter all 5 characters.</span>';return}if(cur==W)fresh=true;rows.push(cur);cur='';save()}
 else if(cur.length<5)cur+=k;
 render()}
var kd=function(e){if(e.ctrlKey||e.metaKey||e.altKey)return;var k=e.key;
 if(k=='Enter'){press('>');e.preventDefault()}else if(k=='Backspace'){press('<');e.preventDefault()}else if(/^[a-zA-Z]$/.test(k))press(k.toUpperCase())};document.addEventListener('keydown',kd);
window.ppUnload=function(){document.removeEventListener('keydown',kd);if(cd)clearInterval(cd)};
document.getElementById('newimg').onclick=function(){jitter();return false};
build();render();
try{var s=localStorage.getItem('ppItem'),a=document.getElementsByClassName('back'),i;if(s)for(i=0;i<a.length;i++)a[i].href=s}catch(e){}
})();
