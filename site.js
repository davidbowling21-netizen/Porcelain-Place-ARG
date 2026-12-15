function ph(s){var a=0xdeadbeef,b=0x41c6ce57,i,c;for(i=0;i<s.length;i++){c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);
return (4294967296*(2097151&b)+(a>>>0)).toString(36)}
function norm(s){return s.toLowerCase().replace(/\.(jpe?g|png|gif|webp)$/,'').replace(/[^a-z0-9]/g,'')}
function check(){
 var v=document.getElementById('ans').value,m=document.getElementById('msg'),b=document.body;
 if(!norm(v)){m.innerHTML='Please enter a search term.';return false}
 if((','+b.getAttribute('data-hash')+',').indexOf(','+ph(norm(v))+',')>-1){
  m.innerHTML='<b style="color:#080">Listing found! Relisting item... please wait.</b>';
  setTimeout(function(){location.href=b.getAttribute('data-next')},1200);
 }else{m.innerHTML='No items found matching <b>'+v.replace(/</g,'&lt;')+'</b>. Check your spelling or try a more general term.'}
 return false}

/* Contact-seller form: each .cf input has data-h (accepted hashes). Send unlocks when all match. */
function openContact(){var f=document.getElementById('cform');f.style.display='block';document.getElementById('copen').style.display='none';f.scrollIntoView&&f.scrollIntoView(false)}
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
 setTimeout(function(){location.href=document.body.getAttribute('data-next')},1200);return false}

/* Remember what was typed in the search box (#ans) so it survives navigation. */
(function(){
 function init(){var el=document.getElementById('ans');if(!el)return;
  try{var v=localStorage.getItem('ppAns');if(v)el.value=v}catch(e){}
  el.addEventListener('input',function(){try{localStorage.setItem('ppAns',el.value)}catch(e){}})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();
