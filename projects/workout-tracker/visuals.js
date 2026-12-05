window.HERO=function(day){
var S={mon:'lats traps rdelt bi',tue:'upec mpec tri fdelt',wed:'quad calf',thu:'fdelt sdelt rdelt',fri:'glute ham calf lback'}[day]||'';
var on=function(k){return (' '+S+' ').indexOf(' '+k+' ')>-1};
var B='fill="#141925" stroke="#2b3248" stroke-width="1"';
function e(k,cx,d,y,rx,ry){var h=on(k),a=h?' class="h" style="fill:var(--acc)"':' fill="#222a3b"',o='';
 [-d,d].forEach(function(s){if(d===0&&s>0)return;o+='<ellipse'+a+' cx="'+(cx+s)+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"/>'});return o}
function body(c,lbl){
 var o='<circle '+B+' cx="'+c+'" cy="19" r="10"/><rect '+B+' x="'+(c-4)+'" y="27" width="8" height="12" rx="3"/>';
 o+='<g stroke="#2b3248" stroke-width="10.5" stroke-linecap="round">';
 [-1,1].forEach(function(s){o+='<line x1="'+(c+s*25)+'" y1="50" x2="'+(c+s*32)+'" y2="92"/><line x1="'+(c+s*10)+'" y1="112" x2="'+(c+s*11)+'" y2="190"/>'});
 o+='</g><g stroke="#141925" stroke-width="8.5" stroke-linecap="round">';
 [-1,1].forEach(function(s){o+='<line x1="'+(c+s*25)+'" y1="50" x2="'+(c+s*32)+'" y2="92"/><line x1="'+(c+s*10)+'" y1="112" x2="'+(c+s*11)+'" y2="190"/>'});
 o+='</g><path '+B+' d="M'+(c-21)+' 42Q'+c+' 35 '+(c+21)+' 42L'+(c+16)+' 106Q'+c+' 112 '+(c-16)+' 106Z"/>';
 return o+'<text x="'+c+'" y="214" fill="#6b738a" font-size="8" font-family="-apple-system,sans-serif" text-anchor="middle" letter-spacing="1.5">'+lbl+'</text>'}
var f=50,b=150,o='<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Targeted muscles">';
o+=body(f,'FRONT')+body(b,'BACK');
o+=e('fdelt',f,17,50,5,7)+e('sdelt',f,24,56,4,7)+e('upec',f,9,54,8,4.5)+e('mpec',f,9,63,8,5)+e('bi',f,27,72,4,10)+e('quad',f,9,128,7.5,21)+e('calf',f,10,172,5,13);
var tr=on('traps');
o+='<path'+(tr?' class="h" style="fill:var(--acc)"':' fill="#222a3b"')+' d="M'+b+' 36L'+(b-17)+' 45L'+(b-5)+' 62L'+b+' 72L'+(b+5)+' 62L'+(b+17)+' 45Z"/>';
o+=e('lats',b,11,82,6.5,12)+e('rdelt',b,18,50,5,7)+e('tri',b,27,72,4,10)+e('lback',b,0,98,9,7)+e('glute',b,8,116,8,8)+e('ham',b,9,146,7,17)+e('calf',b,10,174,5,13);
return o+'</svg>'};
