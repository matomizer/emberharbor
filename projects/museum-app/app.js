'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CONDS=['Mint','Excellent','Good','Fair','Poor','Unknown'], STATUS=['In collection','For sale','Sold'];
const PRIV=['cost_amount','cost_note','acquired_source','acquired_date'];
const FIELDS=['id','legacy_id','title','description','category','subcategory','section_raw','year','condition','condition_source','quantity','location','photos','acquired_date','cost_amount','cost_note','acquired_source','status','price','for_sale','sku'];
let DB,items=[],cats={},admin=false,shown=60,cshown=40;
// ---- IndexedDB ----
function idb(){return new Promise((ok,no)=>{const r=indexedDB.open('bsa-museum',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('items',{keyPath:'id'});d.createObjectStore('photos',{keyPath:'key'});d.createObjectStore('meta')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
const tx=(st,m='readonly')=>DB.transaction(st,m).objectStore(st);
const P=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function putItems(arr){await new Promise((ok,no)=>{const t=DB.transaction('items','readwrite');const s=t.objectStore('items');arr.forEach(i=>s.put(i));t.oncomplete=ok;t.onerror=()=>no(t.error)})}
const getMeta=k=>P(tx('meta').get(k)), setMeta=(k,v)=>P(tx('meta','readwrite').put(v,k));
async function seed(merge){const r=await fetch('data/inventory_public.json',{cache:'no-cache'});const j=await r.json();cats=j.categories;await setMeta('cats',cats);
  const cur=new Map((await P(tx('items').getAll())).map(i=>[i.id,i]));
  const arr=j.items.map(i=>{const o=cur.get(i.id);return o&&merge?o:Object.assign({},o||{},i,o?{photos:o.photos}:{})});await putItems(arr);await setMeta('seeded',1)}
async function load(){items=await P(tx('items').getAll());cats=(await getMeta('cats'))||cats}
// ---- UI ----
const toast=m=>{const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2500)};
function fillFilters(){const fc=$('#fCat'),fy=$('#fYear'),fd=$('#fCond');
  fc.length=1;Object.entries(cats).forEach(([k,v])=>fc.add(new Option(`${v} (${items.filter(i=>i.category===k).length})`,k)));
  fy.length=1;const dec=[...new Set(items.map(i=>decade(i.year)).filter(Boolean))].sort();dec.forEach(d=>fy.add(new Option(d+'s',d)));fy.add(new Option('No year','none'));
  if(fd.length===1)CONDS.forEach(c=>fd.add(new Option(c,c)))}
const decade=y=>{const m=String(y||'').match(/(1[89]|20)\d\d/);return m?m[0].slice(0,3)+'0':''};
const hay=i=>(i._h||(i._h=[i.id,i.legacy_id,i.title,i.description,i.subcategory,i.year].join(' ').toLowerCase()));
function filtered(){const q=$('#search').value.trim().toLowerCase().split(/\s+/).filter(Boolean),c=$('#fCat').value,y=$('#fYear').value,d=$('#fCond').value,s=$('#sort').value;
  let r=items.filter(i=>(!c||i.category===c)&&(!d||i.condition===d)&&(!y||(y==='none'?!decade(i.year):decade(i.year)===y))&&q.every(w=>hay(i).includes(w)));
  const key={id:i=>[i.category,i.id],title:i=>String(i.title||'').toLowerCase(),year:i=>decade(i.year)?String(i.year).match(/\d{4}/)[0]:'9999','-year':i=>decade(i.year)?String(i.year).match(/\d{4}/)[0]:'0000','-updated':i=>i.updated||''}[s];
  r.sort((a,b)=>{const x=key(a),z=key(b);return (x>z?1:x<z?-1:0)*(s[0]==='-'?-1:1)||a.id.localeCompare(b.id)});return r}
const urls=new Map();
async function photoURL(key){if(urls.has(key))return urls.get(key);const p=await P(tx('photos').get(key));if(!p)return '';const u=URL.createObjectURL(p.thumb||p.blob);urls.set(key,u);return u}
const photoKeys=i=>String(i.photos||'').split(';').filter(Boolean);
function thumbHTML(i){const k=photoKeys(i)[0];return k?`<img class="thumb" data-k="${esc(k)}" alt="">`:`<span class="thumb ph">${esc(i.category)}</span>`}
async function hydrate(root){for(const im of root.querySelectorAll('img[data-k]')){im.src=await photoURL(im.dataset.k)}}
function renderList(){const r=filtered();$('#count').textContent=`${r.length} of ${items.length} items`;
  $('#list').innerHTML=r.slice(0,shown).map(i=>`<li class="item" data-id="${esc(i.id)}">${thumbHTML(i)}<div class="meta"><div class="title">${esc(i.title)}</div><div class="sub">${esc(i.id)}${i.year?' • '+esc(i.year):''} • ${esc(cats[i.category]||i.category)}</div><div class="badges"><span class="badge cond">${esc(i.condition)}</span>${+i.quantity>1?`<span class="badge">×${esc(i.quantity)}</span>`:''}${i.status!=='In collection'?`<span class="badge sale">${esc(i.status)}</span>`:''}</div></div></li>`).join('');
  $('#more').hidden=r.length<=shown;hydrate($('#list'))}
function renderCatalog(){const q=$('#csearch').value.trim().toLowerCase().split(/\s+/).filter(Boolean),so=$('#saleOnly').checked;
  const r=items.filter(i=>i.status!=='Sold'&&(!so||isSale(i))&&q.every(w=>hay(i).includes(w)));$('#ccount').textContent=`${r.length} catalog items`;
  $('#catalog').innerHTML=r.slice(0,cshown).map(i=>`<div class="card" data-id="${esc(i.id)}">${thumbHTML(i)}<div class="title">${esc(i.title)}</div><div class="sub">${esc(i.id)}${i.year?' • '+esc(i.year):''} • ${esc(i.condition)}</div>${isSale(i)&&i.price?`<div class="price">$${(+i.price).toFixed(2)}</div>`:''}</div>`).join('');
  $('#cmore').hidden=r.length<=cshown;hydrate($('#catalog'))}
const isSale=i=>i.for_sale===true||i.for_sale==='true'||i.status==='For sale';
function publicView(i){return{id:i.id,title:i.title,description:i.description,category:cats[i.category]||i.category,year:i.year,condition:i.condition,photos:i.photos,price:isSale(i)?i.price:''}}
function openSheet(t,html){$('#stitle').textContent=t;$('#sbody').innerHTML=html;$('#sheet').hidden=false;$('#sbody').scrollTop=0;document.body.classList.add('noscroll');history.pushState({s:1},'')}
function closeSheet(){if($('#sheet').hidden)return;$('#sheet').hidden=true;document.body.classList.remove('noscroll')}
function detail(id,pub){const i=items.find(x=>x.id===id);if(!i)return;const row=(k,v)=>v!==''&&v!=null?`<dt>${k}</dt><dd>${esc(v)}</dd>`:'';
  const ph=photoKeys(i).map(k=>`<img data-k="${esc(k)}" alt="">`).join('');
  openSheet(i.id,`<h3>${esc(i.title)}</h3><div class="photos">${ph||'<p class="count">No photos yet</p>'}</div><dl class="fields">${row('Description',i.description)}${row('Category',cats[i.category]||i.category)}${pub?'':row('Subcategory',i.subcategory)}${row('Year',i.year)}${row('Condition',i.condition+(i.condition_source==='auto'&&!pub?' (auto-detected)':''))}${pub?'':row('Quantity',i.quantity)+row('Status',i.status)+row('Location',i.location)+row('Legacy ID',i.legacy_id)+row('Original heading',i.section_raw)+row('SKU',i.sku)}${isSale(i)?row('Price',i.price?'$'+(+i.price).toFixed(2):'—'):''}</dl>
  ${pub||!admin?'':`<div class="private"><dl class="fields">${row('Cost',i.cost_amount!==''&&i.cost_amount!=null?'$'+(+i.cost_amount).toFixed(2):'')}${row('Cost note',i.cost_note)}${row('Source',i.acquired_source)}${row('Acquired',i.acquired_date)}</dl>${PRIV.some(k=>i[k]!==''&&i[k]!=null)?'':'<p class="count">No private data on this device. Import the private file in Tools.</p>'}</div>
  <div class="btnrow"><button class="btn primary" id="edit">Edit</button></div>`}`);hydrate($('#sbody'));if(!pub)$('#edit').onclick=()=>edit(id)}
function nextId(cat){let n=0;const re=new RegExp('^'+cat+'-(\\d+)$');items.forEach(i=>{const m=i.id.match(re);if(m)n=Math.max(n,+m[1])});return Math.max(n,0)}
async function edit(id){const i=id?items.find(x=>x.id===id):{id:'',category:'MISC',condition:'Unknown',quantity:1,status:'In collection',for_sale:false,photos:''};
  const sel=(n,opts,v)=>`<select name="${n}">${opts.map(o=>Array.isArray(o)?o:[o,o]).map(([k,l])=>`<option value="${esc(k)}"${k==v?' selected':''}>${esc(l)}</option>`).join('')}</select>`;
  const inp=(n,l,t='text',x='')=>`<label>${l}<input name="${n}" type="${t}" value="${esc(i[n]??'')}" ${x}></label>`;
  openSheet(id?'Edit '+id:'New item',`<form class="edit" id="ef">
  ${inp('title','Title','text','required')}<label>Description<textarea name="description" rows="4">${esc(i.description||'')}</textarea></label>
  <div class="row2"><label>Category${sel('category',Object.entries(cats),i.category)}</label>${inp('year','Year')}</div>
  <div class="row2"><label>Condition${sel('condition',CONDS,i.condition)}</label>${inp('quantity','Quantity','number','min="0" inputmode="numeric"')}</div>
  <div class="row2"><label>Status${sel('status',STATUS,i.status)}</label>${inp('price','Price ($)','number','step="0.01" min="0" inputmode="decimal"')}</div>
  ${inp('subcategory','Subcategory')}${inp('location','Location (shelf/box)')}
  <label class="toggle"><input type="checkbox" name="for_sale" ${isSale(i)?'checked':''}><span>List for sale</span></label>
  <div class="photos" id="ephotos"></div><label class="btn addphoto">📷 Add photo<input type="file" accept="image/*" id="pf" hidden multiple></label>
  ${admin?'':'<!--'}<div class="private"><div class="row2">${inp('cost_amount','Cost ($)','number','step="0.01" inputmode="decimal"')}${inp('acquired_date','Acquired date','date')}</div>${inp('cost_note','Cost note')}${inp('acquired_source','Source (eBay # etc.)')}</div>${admin?'':'-->'}
  <div class="btnrow"><button class="btn primary" type="submit">Save</button>${id?'<button class="btn danger" type="button" id="del">Delete</button>':''}</div></form>`);
  let keys=photoKeys(i);const drawP=()=>{$('#ephotos').innerHTML=keys.map(k=>`<div class="pwrap"><img data-k="${esc(k)}" alt=""><button type="button" class="btn ghost" data-rm="${esc(k)}" aria-label="Remove photo">✕</button></div>`).join('');hydrate($('#ephotos'))};drawP();
  $('#ephotos').onclick=e=>{const k=e.target.dataset.rm;if(k){keys=keys.filter(x=>x!==k);drawP()}};
  $('#pf').onchange=async e=>{for(const f of e.target.files){const key=(i.id||'new')+'-'+Date.now()+'-'+Math.random().toString(36).slice(2,6);
      const blob=await shrink(f,1600,.82),thumb=await shrink(f,240,.7);await P(tx('photos','readwrite').put({key,blob,thumb}));keys.push(key)}drawP();toast('Photo added')};
  if(id)$('#del').onclick=async()=>{if(!confirm('Delete '+id+'? Its ID will not be reused.'))return;for(const k of photoKeys(i))await P(tx('photos','readwrite').delete(k));await P(tx('items','readwrite').delete(id));await setMeta('deleted',[...((await getMeta('deleted'))||[]),id]);items=items.filter(x=>x.id!==id);closeSheet();history.back();renderAll();toast('Deleted')};
  $('#ef').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),o=Object.assign({},i);
    ['title','description','category','year','condition','quantity','status','price','subcategory','location','cost_amount','acquired_date','cost_note','acquired_source'].forEach(k=>{if(f.has(k))o[k]=String(f.get(k)).trim()});
    if(!admin&&id)PRIV.forEach(k=>o[k]=i[k]??'');
    o.for_sale=f.has('for_sale')||o.status==='For sale';if(o.status==='Sold')o.for_sale=false;o.quantity=o.quantity===''?1:+o.quantity;o.photos=keys.join(';');
    if(id&&o.condition!==i.condition)o.condition_source='manual';
    if(!id){const del=(await getMeta('deleted'))||[];let n=nextId(o.category);del.forEach(d=>{const m=d.match(new RegExp('^'+o.category+'-(\\d+)$'));if(m)n=Math.max(n,+m[1])});o.id=`${o.category}-${String(n+1).padStart(4,'0')}`;o.sku=o.id;o.condition_source='manual'}
    o.updated=new Date().toISOString();delete o._h;await putItems([o]);const ix=items.findIndex(x=>x.id===o.id);if(ix>=0)items[ix]=o;else items.push(o);
    closeSheet();history.back();renderAll();toast('Saved '+o.id)}}
function shrink(file,max,q){return new Promise(ok=>{const img=new Image();img.onload=()=>{const s=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);c.toBlob(b=>{URL.revokeObjectURL(img.src);ok(b)},'image/jpeg',q)};img.onerror=()=>ok(file);img.src=URL.createObjectURL(file)})}
// ---- export / import ----
const strip=i=>{const o={};FIELDS.forEach(k=>o[k]=i[k]??'');if(!admin)PRIV.forEach(k=>delete o[k]);return o};
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
const csvCell=v=>{v=String(v??'');return /[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
const toCSV=rows=>{const h=Object.keys(rows[0]||{});return [h.join(','),...rows.map(r=>h.map(k=>csvCell(r[k])).join(','))].join('\r\n')};
function parseCSV(t){const rows=[];let r=[],v='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){v+='"';i++}else q=false}else v+=c}else if(c==='"')q=true;else if(c===','){r.push(v);v=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;r.push(v);rows.push(r);r=[];v=''}else v+=c}if(v||r.length){r.push(v);rows.push(r)}
  const h=rows.shift()||[];return rows.filter(x=>x.some(Boolean)).map(x=>Object.fromEntries(h.map((k,j)=>[k.trim(),x[j]??''])))}
const stamp=()=>new Date().toISOString().slice(0,10);
async function doImport(file){const t=await file.text();let arr;if(!admin&&/private|full/i.test(file.name)&&!confirm('Private mode is off, so cost/source columns will be ignored. Continue?'))return;
  if(/\.json$/i.test(file.name)||t.trim()[0]==='{'||t.trim()[0]==='['){const j=JSON.parse(t);
    if(Array.isArray(j))arr=j;else if(j.items)arr=j.items;else arr=Object.entries(j).map(([id,v])=>Object.assign({id},v))}
  else arr=parseCSV(t);
  const m=new Map(items.map(i=>[i.id,i]));let up=0,add=0;const out=[];
  for(const r of arr){if(!r.id)continue;const o=m.get(r.id);const keep=o?{photos:o.photos}:{};if(!admin)PRIV.forEach(k=>delete r[k]);if(o)Object.keys(r).forEach(k=>{if(r[k]===''&&o[k]!==''&&o[k]!=null)delete r[k]});const n=Object.assign({},o||{},r);if(o&&!r.photos)n.photos=keep.photos;
    if(n.for_sale==='true'||n.for_sale==='TRUE')n.for_sale=true;else if(n.for_sale==='false'||n.for_sale==='')n.for_sale=false;
    delete n._h;delete n.flags;out.push(n);o?up++:add++}
  await putItems(out);await load();renderAll();toast(`Imported: ${up} updated, ${add} added`);
  if(out.some(o=>PRIV.some(k=>o[k])))await setMeta('hasPrivate',1)}
function renderAll(){items.forEach(i=>delete i._h);fillFilters();renderList();renderCatalog();
  $('#stats').textContent=`${items.length} items stored on this device • ${items.filter(i=>i.cost_amount!==''&&i.cost_amount!=null).length} with private cost data`}
// ---- wiring ----
async function main(){DB=await idb();if(!(await getMeta('seeded')))await seed(false);else seed(true).then(load).then(renderAll).catch(()=>{});await load();renderAll();
  let deb;$('#search').oninput=()=>{clearTimeout(deb);deb=setTimeout(()=>{shown=60;renderList()},120)};
  ['#fCat','#fYear','#fCond','#sort'].forEach(s=>$(s).onchange=()=>{shown=60;renderList()});
  $('#csearch').oninput=()=>{cshown=40;renderCatalog()};$('#saleOnly').onchange=renderCatalog;
  $('#more').onclick=()=>{shown+=60;renderList()};$('#cmore').onclick=()=>{cshown+=40;renderCatalog()};
  $('#list').onclick=e=>{const li=e.target.closest('li.item');if(li)detail(li.dataset.id,false)};
  $('#catalog').onclick=e=>{const c=e.target.closest('.card');if(c)detail(c.dataset.id,true)};
  document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===b));['inv','cat','tools'].forEach(v=>$('#v-'+v).hidden=v!==b.dataset.v);$('#add').hidden=b.dataset.v!=='inv'});
  $('#admin').onchange=e=>{admin=e.target.checked;document.body.classList.toggle('admin-off',!admin);renderAll()};
  $('#add').onclick=()=>edit(null);$('#back').onclick=()=>history.back();window.onpopstate=closeSheet;
  $('#exJson').onclick=()=>download(`bsa-inventory-${admin?'full':'public'}-${stamp()}.json`,JSON.stringify({categories:cats,items:items.map(strip)},null,1),'application/json');
  $('#exCsv').onclick=()=>download(`bsa-inventory-${admin?'full':'public'}-${stamp()}.csv`,toCSV(items.map(strip)),'text/csv');
  $('#exPub').onclick=()=>download(`bsa-catalog-${stamp()}.csv`,toCSV(items.filter(i=>i.status!=='Sold').map(publicView)),'text/csv');
  $('#imp').onchange=e=>{const f=e.target.files[0];if(f)doImport(f).catch(err=>toast('Import failed: '+err.message));e.target.value=''};
  $('#reset').onclick=async()=>{if(confirm('Restore the original title/description/category/year/condition for all seeded items? Your private cost data, photos and newly added items are kept. Export first!')){await seed(false);await load();renderAll();toast('Reloaded seed')}};
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js')}
main();if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
