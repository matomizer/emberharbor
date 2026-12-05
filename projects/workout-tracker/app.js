const DAYS=[
{id:'mon',name:'Mon',title:'Back & Biceps',warm:['Arm circles 30s','Band pull-aparts x15','Band scap retractions x12','Light face pulls x15'],ex:[
['Chest-supported row','Pulling move: keep left bicep relaxed, pull with elbows.'],
['Lat pulldown (neutral grip)','Pulling move: moderate load; no chin-ups for now (left bicep).'],
['Single-arm DB row',''],
['Straight-arm cable pulldown','Minimal bicep load, good lat option.'],
['Face pull','Shoulder health.'],
['Light hammer curl','LEFT bicep healing: light, neutral grip, 12-20 reps, no pain. No heavy barbell curls.'],
['Cable curl (light)','LEFT bicep: high reps, slow, stop at any tendon pain.']]},
{id:'tue',name:'Tue',title:'Chest & Triceps',warm:['Arm circles 30s','Band pull-aparts x15','Band external rotations x12/side','Scap push-ups x10','Light face pulls x15'],ex:[
['Incline DB press (15-30°)','RIGHT shoulder: start ~15-30° (EMG upper-pec peak ~30°; ≥45° mostly adds front delt and shoulder stress), adjust by feel; neutral/semi-neutral grip, elbows ~45° not flared, controlled 2-3s lowering. Stop if it flares. Do the extra ramp first.'],
['Flat DB press (neutral grip)','Sternal pec. Shoulder-friendly grip.'],
['Low-to-high cable crossover','Upper chest/clavicular line; finish hands together at chin height.'],
['Cable fly (mid, squeeze)','Full adduction + 1-2s squeeze. RIGHT shoulder: limit the deep stretch at the back. "Inner chest" can\'t be isolated, but full adduction helps.'],
['Landmine press','Shoulder-friendly upper-chest pressing.'],
['Triceps rope pushdown','No dips (right shoulder).'],
['Overhead cable triceps ext.','Stop if shoulder pinches.']]},
{id:'wed',name:'Wed',title:'Legs (quads)',warm:['Bike 5 min','Bodyweight squats x10','Leg swings x10/side','Goblet squat (light) x8'],ex:[
['Back squat / hack squat',''],['Leg press',''],['Bulgarian split squat','Hold DBs light; straps if grip strains left arm.'],['Leg extension',''],['Walking lunge',''],['Standing calf raise','']]},
{id:'thu',name:'Thu',title:'Shoulders',warm:['Arm circles 30s','Band pull-aparts x15','Band external rotations x12/side','Scap push-ups x10','Light face pulls x15'],ex:[
['Seated DB shoulder press (neutral)','RIGHT shoulder: optional — swap for landmine if Tue incline flared it. Neutral grip, partial range OK; no behind-neck press. Stop if pain.'],
['Landmine press (1-arm)','Shoulder-friendly; also hits upper chest.'],
['Cable lateral raise',''],['Reverse pec deck',''],['Face pull',''],
['Low-to-high cable fly','Chest emphasis: upper-chest finisher, light, squeeze at top.']]},
{id:'fri',name:'Fri',title:'Legs (posterior)',warm:['Bike 5 min','Glute bridges x12','Hip hinge drill x10','Leg swings x10/side'],ex:[
['Romanian deadlift','Use straps to spare left arm.'],['Hip thrust',''],['Lying/seated leg curl',''],['Back extension (45°)',''],['Cable pull-through',''],['Seated calf raise','']]}];
const KEY='wt.v1';let db={};try{db=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){db={}}let wOpen=false;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){alert('Could not save — export a backup')}};
function isoWeek(d=new Date()){d=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const n=d.getUTCDay()||7;d.setUTCDate(d.getUTCDate()+4-n);const y=new Date(Date.UTC(d.getUTCFullYear(),0,1));return d.getUTCFullYear()+'-W'+String(Math.ceil(((d-y)/864e5+1)/7)).padStart(2,'0')}
function prevWeek(w){const[y,n]=w.split('-W').map(Number);const d=new Date(Date.UTC(y,0,4+(n-1)*7-7));return isoWeek(new Date(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()))}
let week=isoWeek(),day=['mon','tue','wed','thu','fri'][Math.min(Math.max((new Date().getDay()||1)-1,0),4)],view='log';
const ent=(w,d,i)=>(((db[w]||{})[d]||{}).ex||{})[i]||{done:false,sets:3,reps:10,w:0};
function setEnt(d,i,k,v){db[week]??={};db[week][d]??={ex:{},warm:{}};db[week][d].ex[i]={...ent(week,d,i),...db[week][d].ex[i],[k]:v};save()}
function setWarm(d,i,v){db[week]??={};db[week][d]??={ex:{},warm:{}};db[week][d].warm[i]=v;save()}
const vol=e=>e.done?e.sets*e.reps*e.w:0;
const r5=x=>Math.round(x/5)*5;
function render(){const D=DAYS.find(x=>x.id===day);document.getElementById('tabs').innerHTML=DAYS.map(x=>`<button class="${x.id===day?'on':''}" onclick="day='${x.id}';render()">${x.name}</button>`).join('');
document.getElementById('wk').textContent=week;document.getElementById('vt').textContent=view==='log'?'Compare':'Log';
document.body.dataset.day=day;const m=document.getElementById('main');if(view==='cmp'){m.innerHTML=cmp(D);return}
const wd=((db[week]||{})[day]||{}).warm||{};const first=ent(week,day,0);const ww=first.w||0;
let h=`<div class="hero">${window.HERO?HERO(day):''}</div><h2>${D.title}</h2><details class="card warm" ${wOpen?"open":""} ontoggle="wOpen=this.open"><summary>Warm-up (${Object.values(wd).filter(Boolean).length}/${D.warm.length+3})</summary>`;
D.warm.forEach((t,i)=>h+=`<label class="wi"><input type="checkbox" ${wd['m'+i]?'checked':''} onchange="setWarm(day,'m${i}',this.checked);render()">${t}</label>`);
h+=`<div class="ramp">Ramp before ${D.ex[0][0]}${day==='tue'?' — at your chosen angle, after mobility':''}:</div>`;
[[.4,8],[.6,5],[.8,3]].forEach(([p,r],i)=>h+=`<label class="wi"><input type="checkbox" ${wd['r'+i]?'checked':''} onchange="setWarm(day,'r${i}',this.checked);render()">${Math.round(p*100)}% × ${r} ${ww?'→ '+r5(ww*p)+' lb':'(log working weight)'}</label>`);
h+='</details>';
D.ex.forEach(([n,note],i)=>{const e=ent(week,day,i);h+=`<div class="card ${e.done?'done':''}"><div class="row"><b>${n}</b><button class="tog" onclick="setEnt(day,${i},'done',${!e.done});render()">${e.done?'✓ Done':'Not yet'}</button></div>${note?`<div class="note">⚠ ${note}</div>`:''}<div class="steps">${st(i,'sets',e.sets,1,'sets')}${st(i,'reps',e.reps,1,'reps')}${st(i,'w',e.w,5,'lb')}</div></div>`});
m.innerHTML=h}
function st(i,k,v,s,l){return `<div class="st"><button onclick="setEnt(day,${i},'${k}',Math.max(0,${v}-${s}));render()">−</button><div><span>${v}</span><small>${l}</small></div><button onclick="setEnt(day,${i},'${k}',${v}+${s});render()">+</button></div>`}
function cmp(D){const pw=prevWeek(week);let h=`<h2>${D.title}: ${pw} → ${week}</h2>`;let T=[0,0];
D.ex.forEach(([n],i)=>{const a=ent(pw,day,i),b=ent(week,day,i);const va=vol(a),vb=vol(b);T[0]+=va;T[1]+=vb;const mx=Math.max(va,vb,1);const pc=va&&vb?Math.round((vb-va)/va*100):null;
h+=`<div class="card"><b>${n}</b><div class="bar"><i style="width:${va/mx*100}%;background:#556"></i></div><div class="bar"><i style="width:${vb/mx*100}%"></i></div><div class="cm">Volume ${va||'—'} → ${vb||'—'} lb ${pc===null?(va||vb?'<em>no data for one week</em>':''):`<em class="${pc>=0?'up':'dn'}">${pc>=0?'▲':'▼'} ${Math.abs(pc)}%</em>`} · Top wt ${a.done?a.w:0} → ${b.done?b.w:0} lb</div></div>`});
const pc=T[0]?Math.round((T[1]-T[0])/T[0]*100):0;return `<div class="card tot">Day volume: ${T[0]} → ${T[1]} lb (${pc>=0?'+':''}${pc}%)<br><small>Only exercises marked Done count · warm-ups excluded</small></div>`+h}
function shift(n){if(n<0)week=prevWeek(week);else{const[y,k]=week.split('-W').map(Number);const d=new Date(Date.UTC(y,0,4+(k-1)*7+7));week=isoWeek(new Date(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()))}render()}
function exp(){const f=new File([JSON.stringify(db)],'workouts-'+isoWeek()+'.json',{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]});return}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download='workouts-'+isoWeek()+'.json';a.click()}
function imp(f){f.text().then(t=>{let d;try{d=JSON.parse(t)}catch(e){return alert('Not a valid backup')}if(typeof d!=='object'||!Object.keys(d).every(k=>/^\d{4}-W\d\d$/.test(k)))return alert('Not a Lift Log backup');if(!confirm('Replace all data with this backup?'))return;db=d;save();render()})}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');render();
