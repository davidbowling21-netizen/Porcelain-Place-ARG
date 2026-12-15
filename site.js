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
