'use strict';
/* Cert Prep: plain JS, no build step. Data comes from content/*.json (see README.md). */
const KEY='certprep.v1';
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const QS=new URLSearchParams(location.search);
/* ---------- dates (America/New_York) ---------- */
const todayISO=()=>QS.get('today')||new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York'}).format(new Date());
const dt=i=>new Date(i+'T12:00:00Z'),isoOf=d=>d.toISOString().slice(0,10);
const addDays=(i,n)=>{const d=dt(i);d.setUTCDate(d.getUTCDate()+n);return isoOf(d)};
const dow=i=>dt(i).getUTCDay(),diff=(a,b)=>Math.round((dt(b)-dt(a))/864e5);
const fmt=(i,o)=>dt(i).toLocaleDateString('en-US',Object.assign({timeZone:'UTC',weekday:'short',month:'short',day:'numeric'},o));
const hrs=m=>m>=90?(m/60).toFixed(1).replace('.0','')+' h':m+' min';
/* ---------- state ---------- */
let S,STAGES=[],RULES={},CONTENT={},cleanup=null;
const blank=()=>({v:1,theme:'auto',sunday:false,budget:180,dates:{},passed:{},done:{},mocks:{},leitner:{},stats:{},mockRun:null});
function load(){try{S=Object.assign(blank(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=blank()}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
/* ---------- gate (set on first use; only a salted hash is stored) ---------- */
const GATE_KEY='certprep.gate',SESSION_KEY='certprep.session';
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const rndSalt=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join('');
function gateInit(){
  localStorage.removeItem('certprep.unlock');
  let g=null;try{g=JSON.parse(localStorage.getItem(GATE_KEY)||'null')}catch(e){}
  if(g&&g.hash&&sessionStorage.getItem(SESSION_KEY)===g.hash){start();return}
  showGate(g&&g.hash?'unlock':'create');
}
function showGate(mode){
  const f=$('#gateForm'),create=mode==='create';
  $('#gate').hidden=false;
  f.innerHTML=`<h1>Cert Prep</h1><p>${create?'Create your passcode for this phone':'Private study app'}</p>
  <input id="gateInput" type="password" autocomplete="${create?'new-password':'current-password'}" placeholder="${create?'New passcode (4 or more characters)':'Passcode'}" autocapitalize="off" autocorrect="off">
  ${create?'<input id="gateInput2" type="password" autocomplete="new-password" placeholder="Enter it again" autocapitalize="off" autocorrect="off">':''}
  <button class="btn primary" style="width:100%">${create?'Save passcode':'Unlock'}</button><p id="gateMsg" class="muted"></p>
  ${create?'':'<p><a href="#" id="gateForgot" class="muted small">Forgot passcode</a></p>'}`;
  const msg=t=>{$('#gateMsg').textContent=t};
  f.onsubmit=async e=>{e.preventDefault();const v=$('#gateInput').value.trim();
    if(create){
      if(v.length<4){msg('Use at least 4 characters.');return}
      if(v!==$('#gateInput2').value.trim()){msg('The two entries do not match.');return}
      const salt=rndSalt(),hash=await sha(salt+v);localStorage.setItem(GATE_KEY,JSON.stringify({salt,hash}));
      sessionStorage.setItem(SESSION_KEY,hash);$('#gate').hidden=true;start();
    }else{
      const g=JSON.parse(localStorage.getItem(GATE_KEY)),h=await sha(g.salt+v);
      if(h===g.hash){sessionStorage.setItem(SESSION_KEY,h);$('#gate').hidden=true;start()}else msg('Wrong passcode.');
    }};
  const fg=$('#gateForgot');
  if(fg)fg.onclick=e=>{e.preventDefault();if(confirm('Reset the passcode? Your progress stays on this phone. You will create a new passcode now.')){localStorage.removeItem(GATE_KEY);sessionStorage.removeItem(SESSION_KEY);showGate('create')}};
}
/* ---------- boot ---------- */
async function start(){
  load();applyTheme();
  try{
    const st=await (await fetch('content/stages.json')).json();STAGES=st.stages;RULES=st.rules;
    if(!S.budgetSet)S.budget=RULES.defaultDailyMinutes;
    for(const s of STAGES){if(s.content){try{CONTENT[s.id]=await (await fetch(s.content)).json()}catch(e){console.error('content',s.id,e)}}}
  }catch(e){$('#view').innerHTML='<div class="card red">Could not load content. Check your connection and reload.</div>';$('#app').hidden=false;return}
  $('#app').hidden=false;
  addEventListener('hashchange',route);route();
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
function applyTheme(){document.documentElement.dataset.theme=S.theme||'auto'}
/* ---------- stage helpers ---------- */
const stageById=id=>STAGES.find(s=>s.id===id);
const examDate=s=>S.dates[s.id]!==undefined?S.dates[s.id]:s.exam.date;
const mocksPassedRaw=id=>(S.mocks[id]||[]).filter(m=>m.kind!=='mini'&&m.pct>=RULES.unlockPct).length;
const mocksPassed=id=>mocksPassedRaw(id);
const isUnlocked=i=>i===0||S.passed[STAGES[i-1].id]||mocksPassed(STAGES[i-1].id)>=RULES.unlockMocks;
const wt=w=>w[0]===w[1]?`~${w[0]}%`:`${w[0]}-${w[1]}%`;
const hasContent=s=>!!CONTENT[s.id];
function stageItems(s){
  const c=CONTENT[s.id],items=[];
  if(c){
    const byTask=c.quizBy==='task';
    c.domains.forEach(d=>{
      c.modules.filter(m=>m.domain===d.id).forEach(m=>items.push({id:`${s.id}:mod:${m.id}`,title:'Study: '+m.title,minutes:m.minutes,kind:'study',link:`#/stage/${s.id}/study/${m.id}`}));
      if(byTask&&d.tasks)d.tasks.forEach(t=>items.push({id:`${s.id}:quiz:T:${t.id}`,title:`Task quiz ${t.id}: ${t.name}`,minutes:12,kind:'quiz',link:`#/stage/${s.id}/practice?d=T:${t.id}&n=10`}));
      else items.push({id:`${s.id}:quiz:${d.id}`,title:'Practice quiz: '+d.name,minutes:12,kind:'quiz',link:`#/stage/${s.id}/practice?d=${d.id}&n=10`});
    });
    items.push({id:`${s.id}:quiz:mixed`,title:'Mixed practice quiz (20)',minutes:24,kind:'quiz',link:`#/stage/${s.id}/practice?d=mixed&n=20`});
    if(c.quickReview)items.push({id:`${s.id}:quick`,title:'Quick review: cheat sheets and rapid drill',minutes:25,kind:'quick',link:`#/stage/${s.id}/quick`});
    if(c.mini)for(let k=1;k<=(c.mini.planCount||1);k++)items.push({id:`${s.id}:mini:${k}`,title:`Mini mock ${k} (${c.mini.questions} questions)`,minutes:c.mini.minutes+15,kind:'mock',link:`#/stage/${s.id}/mock`});
    for(let k=1;k<=(c.mock.planCount||RULES.unlockMocks);k++)items.push({id:`${s.id}:mock:${k}`,title:`Timed mock exam ${k}`,minutes:c.mock.minutes+15,kind:'mock',link:`#/stage/${s.id}/mock`});
  }else if(s.placeholder){
    const b=s.placeholder.blocks,n=Math.ceil(b.minutes/b.size);
    for(let k=1;k<=n;k++)items.push({id:`${s.id}:blk:${k}`,title:`${s.short}: ${b.label} ${k} of ${n}`,minutes:b.size,kind:'est',est:true,link:`#/stage/${s.id}`});
    s.placeholder.mocks.forEach((m,k)=>items.push({id:`${s.id}:pmock:${k+1}`,title:`${s.short}: timed mock ${k+1}`,minutes:m,kind:'est',est:true,link:`#/stage/${s.id}`}));
  }
  return items.map(i=>Object.assign({stage:s.id},i));
}
const isDone=it=>!!S.done[it.id];
function setDone(id,on=true){
  if(!on){delete S.done[id];save();return}
  if(S.done[id])return;
  const s=stageById(id.split(':')[0]);const it=s&&stageItems(s).find(x=>x.id===id);
  S.done[id]={date:todayISO(),minutes:it?it.minutes:0};save();
}
/* ---------- scheduler ---------- */
function cap(i){const d=dow(i),b=S.budget;if(d===6)return 0;if(d===0)return S.sunday?b:0;if(d===5)return Math.min(b,RULES.fridayMaxMinutes);return b}
const extraCap=(s,i)=>(!S.passed[s.id]&&s.extraDays&&s.extraDays[i])||0;
const dayCap=i=>Math.max(cap(i),...STAGES.map(s=>extraCap(s,i)));
function limitDate(s){return examDate(s)||s.exam.windowEnd||null}
function schedule(){
  const t=todayISO(),days={},proj={},used={};let cursor=t;
  used[t]=Object.values(S.done).filter(d=>d.date===t).reduce((a,d)=>a+d.minutes,0);
  const anyCap=[0,1,2,3,4,5,6].some(k=>dayCap(addDays(t,k))>0);
  STAGES.forEach(s=>{
    const items=stageItems(s).filter(i=>!isDone(i));
    const total=items.reduce((a,i)=>a+i.minutes,0);
    if(S.passed[s.id]||!items.length){proj[s.id]={done:true,remaining:0};return}
    if(!anyCap){proj[s.id]={remaining:total};return}
    const exam=examDate(s);let first=null,last=null;
    for(const it of items){let rem=it.minutes,g=0;
      while(rem>0&&g++<2000){
        const roomAt=d=>Math.max(cap(d),extraCap(s,d))-(used[d]||0);
        let n=0;while((roomAt(cursor)<=0||(exam&&cursor===exam))&&n++<800)cursor=addDays(cursor,1);
        const room=roomAt(cursor),take=Math.min(room,rem);
        (days[cursor]=days[cursor]||[]).push({item:it,minutes:take,part:take<it.minutes});
        used[cursor]=(used[cursor]||0)+take;rem-=take;first=first||cursor;last=cursor;
      }}
    const lim=limitDate(s),late=!!(lim&&last>lim);
    let suggest=null;
    if(late){
      if(s.backups){const b=s.backups.find(x=>x>last);suggest=b?`Backup date: ${fmt(b)}`:'Past every backup date. Add Sunday study or more daily minutes.'}
      else{let d=addDays(last,1);if(dow(d)===6)d=addDays(d,1);suggest=`Suggest moving the exam to ${fmt(d)} or later`}
    }
    proj[s.id]={first,ready:last,remaining:total,late,suggest,lim};
  });
  return{days,proj};
}
/* ---------- progress / leitner ---------- */
const INT=[0,0,1,3,7,14];
function lt(sid){return S.leitner[sid]=S.leitner[sid]||{}}
function recordAnswer(sid,q,ok){
  const st=S.stats[sid]=S.stats[sid]||{};const r=st[q.id]=st[q.id]||{r:0,w:0};ok?r.r++:r.w++;r.last=ok;
  const L=lt(sid),t=todayISO();
  if(!ok)L[q.id]={box:1,due:t};
  else if(L[q.id]){if(L[q.id].box>=5)delete L[q.id];else{L[q.id].box++;L[q.id].due=addDays(t,INT[L[q.id].box])}}
}
const dueCards=sid=>{const t=todayISO(),L=lt(sid);return Object.keys(L).filter(k=>L[k].due<=t)};
const domainPct=(sid,d)=>{const c=CONTENT[sid],qs=c.questions.filter(q=>q.domain===d.id),st=S.stats[sid]||{};return qs.length?Math.round(100*qs.filter(q=>st[q.id]&&st[q.id].last).length/qs.length):0};
/* ---------- small UI parts ---------- */
const ring=(pct,label,color='var(--acc)')=>{const r=30,c=2*Math.PI*r;return `<div class="ring"><svg width="76" height="76" viewBox="0 0 76 76"><circle cx="38" cy="38" r="${r}" fill="none" stroke="var(--card2)" stroke-width="8"/><circle cx="38" cy="38" r="${r}" fill="none" stroke="${color}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(c*pct/100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 38 38)"/><text x="38" y="43" text-anchor="middle" fill="currentColor" font-size="16" font-weight="800">${pct}%</text></svg>${esc(label)}</div>`};
function confetti(){const d=document.createElement('div');d.className='confetti';d.innerHTML=Array.from({length:36},()=>`<i style="left:${Math.random()*100}%;animation-delay:${Math.random()*.8}s">${['🎉','⭐','✨','🏆'][Math.floor(Math.random()*4)]}</i>`).join('');document.body.appendChild(d);setTimeout(()=>d.remove(),3800)}
function mediaHtml(ms){if(!ms||!ms.length)return '';return ms.map(x=>{const t=esc(x.title||'');
  if(x.type==='video')return `<div class="card"><video controls playsinline preload="none" style="width:100%;border-radius:10px" ${x.poster?`poster="${esc(x.poster)}"`:''} src="${esc(x.src)}"></video><div class="muted small">${t}</div></div>`;
  if(x.type==='image')return `<div class="card"><img src="${esc(x.src)}" alt="${t}" style="width:100%;border-radius:10px"><div class="muted small">${t}</div></div>`;
  return ''}).join('')}
function blocks(bl){return bl.map(b=>{
  if(b.type==='h')return `<h3>${md(b.text)}</h3>`;
  if(b.type==='p')return `<p>${md(b.text)}</p>`;
  if(b.type==='ul')return `<ul>${b.items.map(i=>`<li>${md(i)}</li>`).join('')}</ul>`;
  if(b.type==='callout')return `<div class="callout">${md(b.text)}</div>`;
  if(b.type==='table')return `<div style="overflow-x:auto"><table class="tbl"><thead><tr>${b.head.map(x=>`<th>${md(x)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map(x=>`<td>${md(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if(b.type==='svg')return `<div class="card dgw">${b.svg}${b.caption?`<div class="muted small">${md(b.caption)}</div>`:''}</div>`;
  if(b.type==='flow')return `<div class="flow">${b.steps.map((s,i)=>(i?'<em>&rarr;</em>':'')+`<span>${md(s)}</span>`).join('')}</div>`;
  return ''}).join('')}
/* ---------- deadlines strip ---------- */
function deadlines(sch){
  $('#deadlines').innerHTML=STAGES.map((s,i)=>{
    const p=sch.proj[s.id]||{},d=examDate(s),un=isUnlocked(i);
    let when,sub='';
    if(S.passed[s.id]){return `<a class="chip" href="#/stages"><b>${esc(s.short)} passed ✓</b>${d?fmt(d):''}</a>`}
    if(d){const n=diff(todayISO(),d);when=fmt(d);sub=n<0?'date passed':n===0?'exam today':`in ${n} day${n>1?'s':''}`}
    else{when='Set a date';sub=s.exam.windowNote||''}
    if(s.backups)sub+=` · backups ${s.backups.map(b=>fmt(b,{weekday:undefined})).join(', ')}`;
    return `<a class="chip ${p.late?'red':''} ${un?'':'lock'}" href="${d?'#/plan':'#/settings'}"><b>${un?'':'🔒 '}${esc(s.short)} ${when}</b>${esc(sub)}${p.late?' · behind':''}</a>`}).join('');
}
/* ---------- router ---------- */
function route(){
  if(cleanup){cleanup();cleanup=null}
  const [path,q]=(location.hash.slice(1)||'/').split('?');const params=new URLSearchParams(q||'');
  const p=path.split('/').filter(Boolean);
  const sch=schedule();deadlines(sch);
  const tab=!p.length?'today':p[0]==='plan'?'plan':p[0]==='settings'?'settings':'stages';
  document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t===tab));
  const v=$('#view');let h='';
  try{
    if(!p.length)h=viewToday(sch);
    else if(p[0]==='plan')h=viewPlan(sch);
    else if(p[0]==='stages')h=viewStages(sch);
    else if(p[0]==='settings')h=viewSettings();
    else if(p[0]==='stage'){
      const s=stageById(p[1]);if(!s){location.hash='#/stages';return}
      const i=STAGES.indexOf(s);const mode=p[2];
      if(!mode)h=viewStage(s,sch);
      else if(!isUnlocked(i)||!hasContent(s)){location.hash=`#/stage/${s.id}`;return}
      else if(mode==='study')h=p[3]?viewModule(s,p[3]):viewStudy(s);
      else if(mode==='practice')h=viewPractice(s,params);
      else if(mode==='mock')h=viewMock(s);
      else if(mode==='review')h=viewReview(s);
      else if(mode==='quick')h=viewQuick(s,params);
      else if(mode==='cards')h=viewCards(s);
    }
  }catch(e){console.error(e);h=`<div class="card red">Something went wrong: ${esc(e.message)}</div>`}
  if(h!==null){v.innerHTML=h;scrollTo(0,0)}
}
const rerender=()=>route();
/* ---------- click delegation ---------- */
const ACT={};
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(el&&ACT[el.dataset.act])ACT[el.dataset.act](el.dataset,el,e)});
document.addEventListener('change',e=>{const el=e.target.closest('[data-chg]');if(el&&ACT[el.dataset.chg])ACT[el.dataset.chg](el.dataset,el,e)});
/* ---------- TODAY ---------- */
function itemRow(it,minutes,part,stageLock){
  const dn=isDone(it);
  return `<div class="item ${dn?'done':''}"><button class="chk ${dn?'on':''}" data-act="toggle" data-id="${esc(it.id)}" aria-label="Mark done">${dn?'✓':''}</button><div class="t"><a href="${it.link}">${stageLock?'🔒 ':''}${esc(it.title)}</a>${part?'<span class="tag">continues</span>':''}${it.est?'<span class="tag">estimate</span>':''}<div class="muted small">${minutes} min · ${esc(stageById(it.stage).short)}</div></div></div>`}
ACT.toggle=(d)=>{setDone(d.id,!S.done[d.id]);rerender()};
function viewToday(sch){
  const t=todayISO(),c=dayCap(t),list=sch.days[t]||[];
  const doneToday=Object.entries(S.done).filter(([k,v])=>v.date===t);
  let h=`<h1>Today</h1><p class="muted">${fmt(t,{weekday:'long',month:'long',day:'numeric'})} · study window 9 AM to 2 PM ET</p>`;
  STAGES.forEach(s=>{if(examDate(s)===t&&!S.passed[s.id])h+=`<div class="card"><b>Exam day: ${esc(s.name)}</b><div class="muted">${esc(s.exam.time||'')} · no new study planned. Good luck.</div></div>`});
  const quickStage=STAGES.find((s,i)=>hasContent(s)&&CONTENT[s.id].quickReview&&isUnlocked(i)&&!S.passed[s.id]&&examDate(s)&&diff(t,examDate(s))>=0&&diff(t,examDate(s))<=3);
  if(quickStage)h+=`<a class="btn primary block" href="#/stage/${quickStage.id}/quick">⚡ ${esc(quickStage.short)} Quick Review (exam in ${diff(t,examDate(quickStage))} days)</a>`;
  if(c===0){
    const why=dow(t)===6?'Saturday is off (Sabbath).':dow(t)===0?'Sunday study is off. Turn it on in More if you want to study today.':'No study minutes are set for today.';
    h+=`<div class="card"><b>Off today</b><div class="muted">${why}</div></div>`;
  }else{
    const planned=list.reduce((a,x)=>a+x.minutes,0),doneM=doneToday.reduce((a,[,v])=>a+v.minutes,0);
    h+=`<div class="card"><div class="row sp"><b>Today's plan</b><span class="muted">${doneM} of ${planned+doneM} min done</span></div><div class="bar" style="margin:8px 0"><i style="width:${planned+doneM?Math.round(100*doneM/(planned+doneM)):0}%"></i></div>`;
    doneToday.forEach(([id])=>{const s=stageById(id.split(':')[0]);const it=s&&stageItems(s).find(x=>x.id===id);if(it)h+=itemRow(it,S.done[id].minutes,false,false)});
    list.forEach(x=>{h+=itemRow(x.item,x.minutes,x.part,!isUnlocked(STAGES.findIndex(s=>s.id===x.item.stage)))});
    if(!list.length&&!doneToday.length)h+='<p class="muted">Nothing left to schedule. Nice work.</p>';
    else if(!list.length)h+='<p class="ok">Done for today. Next items are pulled forward automatically if you keep going.</p>';
    h+='</div>';
  }
  // missed review
  STAGES.forEach((s,i)=>{if(hasContent(s)&&isUnlocked(i)){const n=dueCards(s.id).length;
    h+=`<div class="card row sp"><div><b>Missed-question review</b><div class="muted small">${esc(s.short)} · ${n} due · about ${Math.ceil(n*.75)} min</div></div>${n?`<a class="btn sm primary" href="#/stage/${s.id}/review">Review</a>`:'<span class="ok">All clear</span>'}</div>`}});
  if(c===0||!list.length){const nd=Object.keys(sch.days).sort().find(d=>d>t);if(nd)h+=`<h2>Next study day: ${fmt(nd)}</h2><div class="card">${sch.days[nd].map(x=>`<div class="item"><div class="t"><a href="${x.item.link}">${esc(x.item.title)}</a><div class="muted small">${x.minutes} min · ${esc(stageById(x.item.stage).short)}</div></div></div>`).join('')}</div>`}
  h+=`<h2>Pace</h2>`+paceCards(sch);
  return h;
}
function paceCards(sch){
  return STAGES.map(s=>{const p=sch.proj[s.id]||{},d=examDate(s);
    if(S.passed[s.id])return `<div class="card"><b>${esc(s.short)}</b> <span class="ok">passed ✓</span></div>`;
    if(p.done)return `<div class="card"><b>${esc(s.short)}</b> <span class="ok">all planned work done</span><div class="muted small">Take the real exam, then tap "I passed the real exam" on its page.</div></div>`;
    const ready=p.ready?fmt(p.ready):'no study days available';
    return `<div class="card ${p.late?'':''}"><div class="row sp"><b>${esc(s.short)}</b><span class="muted small">${hrs(p.remaining)} left</span></div><div class="${p.late?'red':'ok'}">Projected ready: ${ready}${d?` · exam ${fmt(d)}`:` · ${esc(s.exam.windowNote||'set a date')}`}</div>${p.late?`<div class="red small">Behind: ${esc(p.suggest||'')}</div>`:''}${p.late&&!S.sunday?`<button class="btn sm" data-act="sundayOn" style="margin-top:8px">Include Sundays</button>`:''}</div>`}).join('');
}
ACT.sundayOn=()=>{S.sunday=true;save();rerender()};
/* ---------- PLAN ---------- */
function timeline(sch){
  const t=todayISO();let end=addDays(t,70);
  STAGES.forEach(s=>{[examDate(s),sch.proj[s.id]&&sch.proj[s.id].ready,...(s.backups||[])].forEach(d=>{if(d&&d>end)end=d});});
  end=addDays(end,3);const tot=diff(t,end),pos=d=>Math.max(0,Math.min(100,100*diff(t,d)/tot)).toFixed(1);
  let h='<div class="tl">';
  STAGES.forEach(s=>{const p=sch.proj[s.id]||{},d=examDate(s)||s.exam.windowEnd;
    h+=`<div class="tlrow"><span class="lbl">${esc(s.short)}${p.late?' · projected after exam':''}</span><div class="track"></div>`;
    if(p.first&&p.ready)h+=`<div class="seg ${p.late?'red':''}" style="left:${pos(p.first)}%;width:${Math.max(1.5,pos(p.ready)-pos(p.first))}%"></div>`;
    if(S.passed[s.id]||p.done)h+=`<div class="seg done" style="left:0;width:${pos(t)||1}%"></div>`;
    (s.backups||[]).forEach(b=>h+=`<div class="bk" style="left:${pos(b)}%"></div>`);
    if(d)h+=`<div class="ex" style="left:${pos(d)}%"></div>`;
    h+='</div>'});
  h+=`<div class="tlaxis"><span>${fmt(t,{weekday:undefined})}</span><span>${fmt(addDays(t,Math.round(tot/2)),{weekday:undefined})}</span><span>${fmt(end,{weekday:undefined})}</span></div><div class="muted small">Blue = planned study. Amber bar = exam date. Grey tick = backup date. Red = projected after the exam.</div></div>`;
  return h;
}
function viewPlan(sch){
  const t=todayISO();let h='<h1>Plan</h1>'+`<div class="card"><b>Timeline</b>${timeline(sch)}</div>`;
  h+=`<div class="card"><div class="row sp"><span><b>${S.budget} min</b> per study day</span><span class="muted">Sunday: ${S.sunday?'on':'off'}</span></div><div class="muted small">Weekdays 9 AM to 2 PM ET, Friday morning only, Saturday off. Change in More.</div></div>`;
  h+='<h2>Projected readiness</h2>'+paceCards(sch);
  h+='<h2>Next 14 days</h2>';
  for(let k=0;k<14;k++){const d=addDays(t,k),L=sch.days[d]||[],c=dayCap(d);
    const ex=STAGES.filter(s=>examDate(s)===d).map(s=>`<b class="amb"> Exam: ${esc(s.short)}</b>`).join('');
    const bk=STAGES.filter(s=>(s.backups||[]).includes(d)).map(s=>`<span class="muted"> Backup: ${esc(s.short)}</span>`).join('');
    h+=`<div class="card"><div class="row sp"><b>${fmt(d)}</b><span class="muted small">${c?L.reduce((a,x)=>a+x.minutes,0)+' / '+c+' min':'off'}</span></div>${ex}${bk}${STAGES.some(z=>extraCap(z,d)>cap(d))?'<div class="small amb">Extra study day for '+STAGES.filter(z=>extraCap(z,d)>cap(d)).map(z=>esc(z.short)).join(', ')+' only</div>':''}`;
    if(L.length)h+=L.map(x=>`<div class="item"><div class="t"><a href="${x.item.link}">${esc(x.item.title)}</a>${x.item.est?'<span class="tag">estimate</span>':''}<div class="muted small">${x.minutes} min · ${esc(stageById(x.item.stage).short)}</div></div></div>`).join('');
    else if(!c)h+='<div class="muted small">Rest day</div>';
    h+='</div>'}
  return h;
}
/* ---------- STAGES ---------- */
function viewStages(sch){
  let h='<h1>Your certs</h1>'+`<div class="card"><b>Roadmap</b>${timeline(sch)}</div>`;
  STAGES.forEach((s,i)=>{const un=isUnlocked(i),d=examDate(s),p=sch.proj[s.id]||{};
    const mp=mocksPassed(s.id),c=hasContent(s);
    let st=S.passed[s.id]?'<span class="ok">Passed ✓</span>':!un?'🔒 Locked':c?'Unlocked':'Unlocked · coming soon';
    h+=`<a class="card" style="display:block;text-decoration:none;color:inherit" href="#/stage/${s.id}"><div class="row sp"><b>${i+1}. ${esc(s.name)}</b><span class="small">${st}</span></div><div class="muted small">${d?'Exam '+fmt(d)+(s.exam.time?' · '+s.exam.time:''):'Exam date not set'}${s.backups?' · backups '+s.backups.map(b=>fmt(b)).join(', '):''}</div>${c?`<div class="muted small">${mp} of ${RULES.unlockMocks} mocks at ${RULES.unlockPct}%+ · ${CONTENT[s.id].questions.length} questions</div>`:`<div class="muted small">${c?'':'Coming soon. Plan uses an estimate of '+hrs(p.remaining||0)+'.'}</div>`}</a>`});
  return h;
}
function viewStage(s,sch){
  const i=STAGES.indexOf(s),un=isUnlocked(i),c=CONTENT[s.id],d=examDate(s),p=sch.proj[s.id]||{};
  let h=`<a class="back" href="#/stages">&larr; All certs</a><h1>${esc(s.name)}</h1><p class="muted">${esc(s.vendor)} · ${d?'Exam '+fmt(d)+(s.exam.time?' at '+s.exam.time:''):'Exam date not set'}${s.backups?' · backups '+s.backups.map(b=>fmt(b)).join(', '):''}</p>`;
  if(!un){const pv=STAGES[i-1];
    h+=`<div class="card"><b>🔒 Locked</b><p>Unlocks when you score ${RULES.unlockPct}% or higher on ${RULES.unlockMocks} mock exams for ${esc(pv.short)} (now ${mocksPassed(pv.id)} of ${RULES.unlockMocks}), or when you mark the real ${esc(pv.short)} exam as passed.</p></div>`;
    if(p.remaining)h+=`<div class="card muted">Planned work: about ${hrs(p.remaining)}${c?'':' (estimate)'}.</div>`;
    return h+examDateEditor(s);
  }
  if(!c){h+=`<div class="card"><b>Coming soon</b><p class="muted">Content for this cert is not built yet. The plan holds an estimate of ${hrs(p.remaining||0)} (study blocks and ${s.placeholder?s.placeholder.mocks.length:0} mocks) so your daily pacing is realistic.</p></div>`}
  else{
    const f=c.examFacts;
    if(c.intro)h+=`<div class="card">${blocks(c.intro)}</div>`;
    h+=`<div class="card"><b>Exam facts (official)</b><div class="small">${f.durationMinutes} minutes${f.questionCount?`, ${f.questionCount} questions`:f.questionText?`, ${esc(f.questionText)}`:''}. ${esc(f.passScore||'')}</div><div class="muted small">${esc(f.questionCountNote||'')}</div>${(f.notes||[]).map(n=>`<div class="muted small" style="margin-top:4px">${md(n)}</div>`).join('')}<div class="muted small">${esc(f.updated||'')}</div><div class="small">${f.sources.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener" style="color:var(--acc2)">Source</a>`).join(' · ')}</div></div>`;
    h+=`<div class="card"><b>Mastery by domain</b><div class="muted small">Share of questions whose latest answer was right</div><div class="rings" style="margin-top:8px">${c.domains.map(dm=>ring(domainPct(s.id,dm),(dm.short||dm.name.split(' ').slice(0,3).join(' '))+` ${wt(dm.weight)}`)).join('')}</div></div>`;
    const due=dueCards(s.id).length,base=`#/stage/${s.id}`;
    h+=`<div class="grid2"><a class="btn block" href="${base}/study">📖 Study notes</a><a class="btn block" href="${base}/practice">✏️ Practice quiz</a><a class="btn block primary" href="${base}/mock">⏱ Timed mock</a><a class="btn block" href="${base}/review">🔁 Missed review (${due})</a>${c.quickReview?`<a class="btn block" href="${base}/quick">⚡ Quick review</a>`:''}${c.flashcards?`<a class="btn block" href="${base}/cards">🃏 Flashcards</a>`:''}</div>`;
    const ms=S.mocks[s.id]||[];
    h+=`<div class="card"><b>Mock exams</b> <span class="muted small">${Math.min(mocksPassed(s.id),RULES.unlockMocks)} of ${RULES.unlockMocks} at ${RULES.unlockPct}%+ (unlocks the next cert)</span>${ms.length?ms.slice().reverse().slice(0,8).map(m=>`<div class="row sp small" style="margin-top:6px"><span>${fmt(m.date)}${m.kind==='mini'?' (mini)':''}</span><span class="${m.pct>=RULES.unlockPct?'ok':'amb'}"><b>${m.pct}%</b> (${m.correct}/${m.total})</span></div>`).join(''):'<div class="muted small">None yet.</div>'}</div>`;
  }
  if(p.remaining&&!S.passed[s.id]&&c)h+=`<div class="card"><b>Pace</b><div class="${p.late?'red':'ok'}">Projected ready: ${p.ready?fmt(p.ready):'n/a'} (${hrs(p.remaining)} left)</div>${p.late?`<div class="red small">${esc(p.suggest||'')}</div>`:''}</div>`;
  h+=S.passed[s.id]?`<button class="btn block" data-act="unpass" data-id="${s.id}">Undo "passed"</button>`:`<button class="btn block" data-act="pass" data-id="${s.id}">I passed the real exam</button>`;
  h+=examDateEditor(s);
  return h;
}
ACT.pass=d=>{const s=stageById(d.id);if(confirm(`Mark the real ${s.name} exam as passed? This unlocks the next cert. You can undo it.`)){S.passed[d.id]=true;save();confetti();rerender()}};
ACT.unpass=d=>{delete S.passed[d.id];save();rerender()};
function examDateEditor(s){const d=examDate(s);
  return `<div class="card"><b>Exam date</b><input type="date" value="${d||''}" data-chg="setDate" data-id="${s.id}"><div class="row"><button class="btn sm" data-act="resetDate" data-id="${s.id}">Reset to default</button><span class="muted small">Default: ${s.exam.date?fmt(s.exam.date):'not set'}</span></div></div>`}
ACT.setDate=(d,el)=>{S.dates[d.id]=el.value||null;save();rerender()};
ACT.resetDate=d=>{delete S.dates[d.id];save();rerender()};
/* ---------- STUDY ---------- */
function viewStudy(s){const c=CONTENT[s.id];
  let h=`<a class="back" href="#/stage/${s.id}">&larr; ${esc(s.short)}</a><h1>Study notes</h1><div class="muted small">${esc(c.disclaimer||'')}</div>`;
  c.domains.forEach(dm=>{h+=`<h2>${esc(dm.name)} <span class="tag">${wt(dm.weight)}</span></h2><div class="card">`+c.modules.filter(m=>m.domain===dm.id).map(m=>`<div class="item ${S.done[`${s.id}:mod:${m.id}`]?'done':''}"><button class="chk ${S.done[`${s.id}:mod:${m.id}`]?'on':''}" data-act="toggle" data-id="${s.id}:mod:${m.id}">${S.done[`${s.id}:mod:${m.id}`]?'✓':''}</button><div class="t"><a href="#/stage/${s.id}/study/${m.id}">${esc(m.title)}</a><div class="muted small">${m.minutes} min${m.task?` · ECO ${esc(m.task)}`:''}</div></div></div>`).join('')+'</div>'});
  return h;
}
function viewModule(s,mid){const c=CONTENT[s.id],i=c.modules.findIndex(m=>m.id===mid),m=c.modules[i];if(!m)return viewStudy(s);
  const nx=c.modules[i+1],dn=!!S.done[`${s.id}:mod:${m.id}`];
  return `<a class="back" href="#/stage/${s.id}/study">&larr; All notes</a><h1>${esc(m.title)}</h1><div class="muted small">${m.minutes} min · ${esc(c.domains.find(d=>d.id===m.domain).name)}${m.task?` · ECO task ${esc(m.task)}`:''}</div>${mediaHtml(m.media)}${blocks(m.blocks)}
  <button class="btn block ${dn?'':'primary'}" data-act="modDone" data-id="${s.id}:mod:${m.id}" data-next="${nx?nx.id:''}" data-s="${s.id}">${dn?'Marked done. Tap to undo':'Mark done'+(nx?' and go to next':'')}</button>
  ${nx?`<a class="btn block" href="#/stage/${s.id}/study/${nx.id}">Next: ${esc(nx.title)}</a>`:''}`}
ACT.modDone=d=>{if(S.done[d.id]){setDone(d.id,false);rerender();return}setDone(d.id);location.hash=d.next?`#/stage/${d.s}/study/${d.next}`:`#/stage/${d.s}/study`;if(!d.next)rerender()};
/* ---------- QUIZ ENGINE (practice, review, drill) ---------- */
const sameSet=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
/* question kinds: plain choice (no type), 'match' (tap-to-pair, codes = left*100+right) and 'hotspot' (tap regions of an SVG). All score all-or-nothing through sameSet. */
let MSEL=-1;
const needsCheck=q=>q.type==='match'||q.type==='hotspot'||q.answer.length>1;
const qHint=q=>q.type==='match'?'Tap an item, then tap its match. Tap a matched item to change it. All pairs must be right.':q.type==='hotspot'?(q.answer.length>1?`Tap ${q.answer.length} areas in the diagram, then check.`:'Tap the correct area in the diagram, then check.'):(q.answer.length>1?`Select ${q.answer.length}`:'');
function qTap(q,picked,ds){
  if(ds.ml!==undefined){const i=+ds.ml;MSEL=MSEL===i?-1:i;return picked}
  if(ds.mr!==undefined){if(MSEL<0)return picked;const k=+ds.mr;const n=picked.filter(c=>Math.floor(c/100)!==MSEL&&c%100!==k);n.push(MSEL*100+k);MSEL=-1;return n}
  const k=+ds.k;
  if(q.type!=='hotspot'&&q.answer.length===1)return [k];
  if(q.type==='hotspot'&&q.answer.length===1)return [k];
  return picked.includes(k)?picked.filter(x=>x!==k):[...picked,k]}
const ansText=q=>q.type==='match'?q.answer.slice().sort((a,b)=>a-b).map(c=>md(q.left[Math.floor(c/100)])+' = '+md(q.options[c%100])).join('; '):q.answer.map(k=>md(q.options[k])).join('; ');
function qUI(q,order,picked,locked){
  if(q.type==='match'){
    const pr={},an={};picked.forEach(c=>pr[Math.floor(c/100)]=c%100);q.answer.forEach(c=>an[Math.floor(c/100)]=c%100);
    const used=Object.values(pr);let h='<div class="mtc">';
    q.left.forEach((l,i)=>{const r=pr[i];let cl='opt mrow';if(locked)cl+=r===an[i]?' good':' bad';else if(MSEL===i)cl+=' sel';
      h+=`<button class="${cl}" data-ml="${i}" ${locked?'disabled':''}><span>${md(l)}</span><span class="mv">${r!==undefined?md(q.options[r]):(locked?'No match chosen':'Tap to match')}</span>${locked&&r!==an[i]?`<span class="ok small">Correct: ${md(q.options[an[i]])}</span>`:''}</button>`;
      if(!locked&&MSEL===i)h+='<div class="mchips">'+q.options.map((t,k)=>`<button class="opt mch ${used.includes(k)?'used':''}" data-mr="${k}">${md(t)}</button>`).join('')+'</div>'});
    return h+'</div>'}
  if(q.type==='hotspot'){
    const svg=q.svg.replace(/class="hs" data-region="(\d+)"/g,(m,k)=>{k=+k;let cl='hs';if(locked){if(q.answer.includes(k))cl+=' good';else if(picked.includes(k))cl+=' bad'}else if(picked.includes(k))cl+=' sel';return `class="${cl}" data-hs="1" data-k="${k}" role="button" tabindex="0" aria-label="${esc(q.options[k])}"`});
    return `<div class="dgw hsw">${svg}</div>`+(picked.length&&!locked?`<div class="muted small">Selected: ${picked.map(k=>esc(q.options[k])).join(', ')}</div>`:'')+(locked?`<div class="small ok">Correct: ${q.answer.map(k=>esc(q.options[k])).join(', ')}</div>`:'')}
  return order.map(k=>{let cl='opt';if(locked){if(q.answer.includes(k))cl+=' good';else if(picked.includes(k))cl+=' bad'}else if(picked.includes(k))cl+=' sel';
    return `<button class="${cl}" data-k="${k}" ${locked?'disabled':''}>${md(q.options[k])}</button>`}).join('')}
function prio(sid,q){const r=(S.stats[sid]||{})[q.id];return !r?0:r.last?2:1}
function pickPractice(s,dom,n){const c=CONTENT[s.id];let pool=c.questions.filter(q=>dom==='mixed'||(dom.startsWith('T:')?q.task===dom.slice(2):q.domain===dom));
  pool=shuffle(pool).sort((a,b)=>prio(s.id,a)-prio(s.id,b));return shuffle(pool.slice(0,n))}
let setup={d:'mixed',n:10};
function viewPractice(s,params){const c=CONTENT[s.id];
  if(params.get('d')){setup={d:params.get('d'),n:+params.get('n')||10};history.replaceState(null,'',`#/stage/${s.id}/practice`);return runQuiz({s,title:'Practice quiz',kind:'practice',qs:pickPractice(s,setup.d,setup.n),dom:setup.d})}
  let h=`<a class="back" href="#/stage/${s.id}">&larr; ${esc(s.short)}</a><h1>Practice quiz</h1><p class="muted">Explanation after every answer. Questions you have not seen or missed come first.</p><h3>Domain</h3><div class="row wrap">`;
  h+=[['mixed','Mixed']].concat(c.domains.map(d=>[d.id,d.short||d.name])).map(([id,n])=>`<button class="btn sm ${setup.d===id?'primary':''}" data-act="pd" data-v="${id}" data-s="${s.id}">${esc(n)}</button>`).join('')+'</div>'+(c.domains.some(d=>d.tasks)?`<h3>ECO task</h3><div class="row wrap">${c.domains.flatMap(d=>d.tasks||[]).map(t=>`<button class="btn sm ${setup.d==='T:'+t.id?'primary':''}" data-act="pd" data-v="T:${t.id}" data-s="${s.id}" title="${esc(t.name)}">${t.id}</button>`).join('')}</div>${/^T:/.test(setup.d)?`<div class="muted small">${esc(c.domains.flatMap(d=>d.tasks||[]).find(t=>'T:'+t.id===setup.d).name)}</div>`:''}`:'')+'<h3>Length</h3><div class="row">'+[10,20].map(n=>`<button class="btn sm ${setup.n===n?'primary':''}" data-act="pn" data-v="${n}" data-s="${s.id}">${n} questions</button>`).join('')+`</div><button class="btn primary block" data-act="pstart" data-s="${s.id}" style="margin-top:16px">Start</button>`;
  return h}
ACT.pd=d=>{setup.d=d.v;location.hash=location.hash;rerender()};ACT.pn=d=>{setup.n=+d.v;rerender()};
ACT.pstart=d=>{const s=stageById(d.s);$('#view').innerHTML=runQuiz({s,title:'Practice quiz',kind:'practice',qs:pickPractice(s,setup.d,setup.n),dom:setup.d})};
function runQuiz(o){
  const {s}=o,sid=s.id;let i=0,res=[],picked=[],locked=false;
  if(!o.qs.length)return `<a class="back" href="#/stage/${sid}">&larr; ${esc(s.short)}</a><div class="card"><b>${o.kind==='review'?'Nothing due':'No questions'}</b><p class="muted">${o.kind==='review'?'No missed questions are due. Missed questions land here after any quiz or mock.':''}</p></div>`;
  MSEL=-1;const P=o.qs.map(q=>({q,order:shuffle(q.options.map((_,k)=>k))}));
  const el=document.createElement('div');
  const draw=()=>{
    const {q,order}=P[i];
    let h=`<a class="back" href="#/stage/${sid}">&larr; Exit</a><div class="row sp"><b>${esc(o.title)}</b><span class="muted">${i+1} / ${P.length}</span></div><div class="bar" style="margin:8px 0"><i style="width:${100*i/P.length}%"></i></div>`;
    h+=`<div class="stem">${md(q.stem)}</div>${qHint(q)?`<div class="muted small">${qHint(q)}</div>`:''}`;
    h+=qUI(q,order,picked,locked);
    if(!locked&&needsCheck(q))h+=`<button class="btn primary block" data-check="1" ${picked.length?'':'disabled'}>Check answer</button>`;
    if(locked){const ok=res[res.length-1].ok;h+=`<div class="expl"><b class="${ok?'ok':'red'}">${ok?'Correct':'Not quite'}</b><div>${md(q.explanation)}</div>${q.whyOthers?`<div class="small" style="margin-top:8px"><b>Why the others are wrong:</b> ${md(q.whyOthers)}</div>`:''}</div><button class="btn primary block" data-next="1">${i+1<P.length?'Next':'See results'}</button>`}
    el.innerHTML=h;
  };
  const answer=()=>{const {q}=P[i];const ok=sameSet(picked,q.answer);locked=true;res.push({q,picked:picked.slice(),ok});recordAnswer(sid,q,ok);save();draw()};
  el.onclick=e=>{
    const b=e.target.closest('button,[data-hs]');if(!b)return;const {q}=P[i];
    if((b.dataset.k!==undefined||b.dataset.ml!==undefined||b.dataset.mr!==undefined)&&!locked){picked=qTap(q,picked,b.dataset);if(needsCheck(q))draw();else answer()}
    else if(b.dataset.check)answer();
    else if(b.dataset.next){MSEL=-1;if(i+1<P.length){i++;picked=[];locked=false;draw()}else finish()}};
  const finish=()=>{
    const ok=res.filter(r=>r.ok).length,pct=Math.round(100*ok/res.length);
    if(o.kind==='practice'&&res.length>=Math.min(10,P.length)){setDone(`${sid}:quiz:${o.dom==='mixed'?'mixed':o.dom}`)}
    if(o.kind==='drill')setDone(`${sid}:quick`);
    save();
    const miss=res.filter(r=>!r.ok);
    el.innerHTML=`<a class="back" href="#/stage/${sid}">&larr; ${esc(s.short)}</a><h1>${esc(o.title)} done</h1><div class="card" style="text-align:center"><div style="font-size:44px;font-weight:800" class="${pct>=85?'ok':pct>=60?'amb':'red'}">${pct}%</div><div class="muted">${ok} of ${res.length} correct</div></div>${pct>=85?'<div class="card ok"><b>Strong score.</b></div>':''}${miss.length?`<h2>Missed (${miss.length}), added to review</h2>`+miss.map(r=>`<div class="card"><div class="stem" style="font-size:16px">${md(r.q.stem)}</div><div class="ok small">Answer: ${ansText(r.q)}</div><div class="muted small">${md(r.q.explanation)}</div></div>`).join(''):'<div class="card">No misses. </div>'}<a class="btn primary block" href="#/stage/${sid}">Done</a>`;
    if(pct>=85&&res.length>=10)confetti();
  };
  draw();setTimeout(()=>{},0);
  // return a placeholder that mounts el
  const holder=`<div id="quizmount"></div>`;
  queueMicrotask(()=>{const m=$('#quizmount');if(m)m.replaceWith(el)});
  return holder;
}
function viewReview(s){const c=CONTENT[s.id],L=lt(s.id);
  const due=dueCards(s.id),t=todayISO(),all=Object.keys(L);
  const byId=Object.fromEntries(c.questions.map(q=>[q.id,q]));
  if(QS.get('all')==='1'){}
  const box=[1,2,3,4,5].map(b=>`<div class="ring"><b style="font-size:22px">${all.filter(k=>L[k].box===b).length}</b><div>Box ${b}</div></div>`).join('');
  if(location.hash.includes('go=')){}
  const go=due.length?`<a class="btn primary block" data-act="rvstart" data-s="${s.id}" data-all="0">Review ${Math.min(20,due.length)} due now</a>`:'<div class="card muted">Nothing due today.</div>';
  return `<a class="back" href="#/stage/${s.id}">&larr; ${esc(s.short)}</a><h1>Missed-question review</h1><p class="muted">Leitner boxes: a wrong answer goes to box 1. Right answers move it up and space it out (box 2: 1 day, 3: 3 days, 4: 7 days, 5: 14 days). Right in box 5 retires it.</p><div class="card"><div class="rings">${box}</div></div>${go}${all.length>due.length?`<button class="btn block" data-act="rvstart" data-s="${s.id}" data-all="1">Review all ${Math.min(20,all.length)} missed anyway</button>`:''}`}
ACT.rvstart=d=>{const s=stageById(d.s),c=CONTENT[s.id],L=lt(s.id),byId=Object.fromEntries(c.questions.map(q=>[q.id,q]));
  const ids=d.all==='1'?Object.keys(L):dueCards(s.id);
  $('#view').innerHTML=runQuiz({s,title:'Missed review',kind:'review',qs:shuffle(ids).slice(0,20).map(k=>byId[k]).filter(Boolean)})};
/* ---------- QUICK REVIEW ---------- */
let qtab=0;
function viewQuick(s,params){const c=CONTENT[s.id];
  let h=`<a class="back" href="#/stage/${s.id}">&larr; ${esc(s.short)}</a><h1>⚡ Quick Review</h1><div class="row wrap">`+c.quickReview.map((q,i)=>`<button class="btn sm ${qtab===i?'primary':''}" data-act="qtab" data-i="${i}">${esc((c.domains.find(d=>d.id===q.domain).short||'Domain'))}</button>`).join('')+'</div>';
  const q=c.quickReview[qtab]||c.quickReview[0];
  h+=`<div class="card cheat"><b>${esc(q.title)}</b><ul>${q.points.map(p=>`<li>${md(p)}</li>`).join('')}</ul></div>`;
  h+=`<button class="btn primary block" data-act="drill" data-s="${s.id}">Rapid drill: 20 questions</button><a class="btn block" href="#/stage/${s.id}/cards">🃏 Flashcards</a>`;
  return h}
ACT.qtab=d=>{qtab=+d.i;rerender()};
ACT.drill=d=>{const s=stageById(d.s),c=CONTENT[s.id];$('#view').innerHTML=runQuiz({s,title:'Rapid drill',kind:'drill',qs:pickPractice(s,'mixed',20)})};
/* ---------- FLASHCARDS ---------- */
function viewCards(s){const c=CONTENT[s.id];let deck=shuffle(c.flashcards),i=0,flip=false,known=0;
  const el=document.createElement('div');
  const draw=()=>{if(!deck.length){el.innerHTML=`<a class="back" href="#/stage/${s.id}">&larr; ${esc(s.short)}</a><div class="card" style="text-align:center"><h1>Deck complete</h1><div class="muted">${known} cards known.</div></div><button class="btn primary block" data-r="1">Go again</button>`;return}
    const cd=deck[0];el.innerHTML=`<a class="back" href="#/stage/${s.id}">&larr; ${esc(s.short)}</a><div class="row sp"><b>Flashcards</b><span class="muted">${deck.length} left</span></div><div class="card flash" data-f="1">${flip?`<div><div class="muted small">${esc(c.domains.find(d=>d.id===cd.domain).name)}</div>${md(cd.back)}</div>`:esc(cd.front)}</div><div class="muted small" style="text-align:center">Tap the card to flip</div>${flip?`<div class="grid2"><button class="btn block" data-a="again">Again</button><button class="btn block primary" data-a="know">Got it</button></div>`:''}`};
  el.onclick=e=>{const b=e.target.closest('[data-f],[data-a],[data-r]');if(!b)return;
    if(b.dataset.f){flip=!flip}
    else if(b.dataset.a){const cd=deck.shift();if(b.dataset.a==='again')deck.push(cd);else known++;flip=false}
    else if(b.dataset.r){deck=shuffle(c.flashcards);known=0;flip=false}
    draw()};
  draw();queueMicrotask(()=>{const m=$('#quizmount');if(m)m.replaceWith(el)});return '<div id="quizmount"></div>'}
/* ---------- MOCK EXAM ---------- */
function mockCounts(c,n){const mid=c.domains.map(d=>(d.weight[0]+d.weight[1])/2),tot=mid.reduce((a,b)=>a+b,0);
  const raw=mid.map(m=>n*m/tot),cnt=raw.map(Math.floor);let left=n-cnt.reduce((a,b)=>a+b,0);
  raw.map((r,i)=>[r-Math.floor(r),i]).sort((a,b)=>b[0]-a[0]).forEach(([,i])=>{if(left>0){cnt[i]++;left--}});
  return cnt.map((k,i)=>Math.min(k,c.questions.filter(q=>q.domain===c.domains[i].id).length))}
const MSCALE=parseFloat(QS.get('mockscale'))||1; /* test hook: ?mockscale=0.01 shrinks mock and break time */
function viewMock(s){const c=CONTENT[s.id];
  if(S.mockRun&&S.mockRun.stageId===s.id)return mockRun(s);
  const card=(kind,m)=>{const cnt=mockCounts(c,m.questions),total=cnt.reduce((a,b)=>a+b,0),br=m.breaks;
    return `<div class="card"><b>${kind==='mini'?'Mini mock':(c.mini?'Full mock':'Timed mock exam')}: ${total} questions in ${m.minutes} minutes${m.approx?' (approx)':''}</b><p class="muted small">${esc(c.examFacts.questionCountNote||'')} Questions follow the official domain weights: ${c.domains.map((d,i)=>`${cnt[i]} from ${esc(d.short||d.name)}`).join(', ')}.</p><ul class="small"><li>Countdown timer. It keeps running if you leave the screen.</li>${br?`<li>You are offered a ${br.minutes}-minute break after question ${br.after.join(' and ')}. The exam clock pauses during a break. Once you end a section you cannot go back to it.</li>`:''}<li>Flag questions to come back to, then submit. The test submits itself at zero.</li><li>You get your score overall and by domain${c.domains.some(d=>d.tasks)?' and ECO task':''}, and a review of every question.</li><li>${kind==='mini'?'A mini mock is practice only. It does not count toward unlocking the next cert.':`${RULES.unlockPct}% or higher counts toward unlocking the next cert (${Math.min(mocksPassed(s.id),RULES.unlockMocks)} of ${RULES.unlockMocks} so far).`}</li></ul><button class="btn ${kind==='mini'?'':'primary'} block" data-act="mockStart" data-s="${s.id}" data-k="${kind}">Start the ${kind==='mini'?'mini mock':'mock'}</button></div>`};
  return `<a class="back" href="#/stage/${s.id}">&larr; ${esc(s.short)}</a><h1>Timed mock exam</h1>${card('full',c.mock)}${c.mini?card('mini',c.mini):''}`}
ACT.mockStart=d=>{const s=stageById(d.s),c=CONTENT[s.id],kind=d.k==='mini'?'mini':'full',m=kind==='mini'?c.mini:c.mock,cnt=mockCounts(c,m.questions);let qs=[];
  S.mockSeen=S.mockSeen||{};const seen=S.mockSeen[s.id]=S.mockSeen[s.id]||{};
  c.domains.forEach((dm,i)=>{qs=qs.concat(shuffle(c.questions.filter(q=>q.domain===dm.id)).sort((a,b)=>(seen[a.id]||0)-(seen[b.id]||0)).slice(0,cnt[i]))});qs.forEach(q=>{seen[q.id]=(seen[q.id]||0)+1});qs=shuffle(qs);
  const tot=m.minutes*60000*MSCALE;
  S.mockRun={stageId:s.id,kind,qids:qs.map(q=>q.id),orders:qs.map(q=>shuffle(q.options.map((_,k)=>k))),answers:qs.map(()=>[]),flags:qs.map(()=>false),idx:0,lo:0,totalMs:tot,remMs:tot,tickAt:Date.now(),brk:null,after:(m.breaks?m.breaks.after:[]),breakMs:m.breaks?m.breaks.minutes*60000*MSCALE:0,startedAt:Date.now()};save();rerender()};
function mockRun(s){
  const c=CONTENT[s.id],R=S.mockRun,byId=Object.fromEntries(c.questions.map(q=>[q.id,q])),Q=R.qids.map(k=>byId[k]);
  if(R.remMs===undefined){R.remMs=Math.max(0,(R.endAt||Date.now())-Date.now());R.totalMs=R.remMs;R.tickAt=Date.now();R.after=[];R.lo=0;R.brk=null;R.breakMs=0;R.kind=R.kind||'full'}
  const el=document.createElement('div');let tick;
  const left=()=>R.tickAt?Math.max(0,R.remMs-(Date.now()-R.tickAt)):R.remMs;
  const secs=ms=>Math.max(0,Math.ceil(ms/1000));
  const tfmt=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  const hi=()=>{const b=R.after.filter(x=>x>R.lo)[0];return b?b-1:Q.length-1};
  const secNo=()=>R.after.filter(x=>x<=R.lo).length+1;
  const resume=()=>{R.brk=null;R.tickAt=Date.now();save();draw()};
  const draw=()=>{
    if(R.brk){
      const off=!R.brk.until;
      el.innerHTML=`<h1>Section ${secNo()-1} complete</h1><div class="card" style="text-align:center">${off?`<p>You answered ${Math.min(R.lo,Q.length)} of ${Q.length} questions so far. You can take a ${Math.round(R.breakMs/60000/MSCALE)}-minute break. The exam clock is paused and stays paused during the break. You cannot return to the questions you just finished.</p>`:`<div class="muted">Break time left</div><div class="timer" id="bk" style="font-size:44px">${tfmt(secs(R.brk.until-Date.now()))}</div><p class="muted small">Exam time left: <b>${tfmt(secs(R.remMs))}</b> (paused)</p>`}</div>${off?`<button class="btn primary block" data-brk="start">Start the break</button><button class="btn block" data-brk="skip">Skip the break and continue</button>`:`<button class="btn primary block" data-brk="skip">End the break and continue</button>`}`;return}
    const i=R.idx,q=Q[i],t=secs(left()),h2=hi(),inner=R.after.length>0;
    let h=`<div class="row sp" style="position:sticky;top:46px;background:var(--bg);padding:6px 0;z-index:4"><span class="muted">Q ${i+1} of ${Q.length}${inner?` · Part ${secNo()}`:''}</span><span class="timer ${t<300*MSCALE?'low':''}" id="tm">${tfmt(t)}</span><button class="btn sm" data-fl="1">${R.flags[i]?'⚑ Flagged':'⚐ Flag'}</button></div>`;
    h+=`<div class="stem">${md(q.stem)}</div>${qHint(q)?`<div class="muted small">${qHint(q)}</div>`:''}`;
    h+=qUI(q,R.orders[i],R.answers[i],false);
    const endSec=i===h2&&h2<Q.length-1;
    h+=`<div class="grid2"><button class="btn block" data-go="${i-1}" ${i>R.lo?'':'disabled'}>Previous</button>${endSec?`<button class="btn block primary" data-sec="1">End this part</button>`:`<button class="btn block" data-go="${i+1}" ${i<h2?'':'disabled'}>Next</button>`}</div>`;
    h+=`<div class="qnav">${Q.map((_,k)=>k>=R.lo&&k<=h2?`<button data-go="${k}" class="${R.answers[k].length?'ans':''} ${R.flags[k]?'fl':''} ${k===i?'cur':''}">${k+1}</button>`:'').join('')}</div><div class="muted small">Filled = answered. Amber outline = flagged.${inner?` Questions ${R.lo+1} to ${h2+1} are open now.`:''}</div><button class="btn primary block" data-sub="1">Submit exam</button>`;
    el.innerHTML=h};
  const submit=(auto)=>{clearInterval(tick);cleanup=null;
    const dm={},tk={};c.domains.forEach(d=>dm[d.id]={name:d.name,c:0,t:0});let correct=0;
    const rows=Q.map((q,i)=>{const ok=sameSet(R.answers[i],q.answer);if(ok)correct++;dm[q.domain].t++;if(ok)dm[q.domain].c++;if(q.task){tk[q.task]=tk[q.task]||{c:0,t:0};tk[q.task].t++;if(ok)tk[q.task].c++}recordAnswer(s.id,q,ok);return{q,i,ok,picked:R.answers[i],flag:R.flags[i]}});
    const pct=Math.round(100*correct/Q.length),used=Math.round((R.totalMs-left())/1000/MSCALE),mini=R.kind==='mini';
    const rec={ts:Date.now(),date:todayISO(),pct,correct,total:Q.length,kind:R.kind||'full',byDomain:Object.fromEntries(Object.entries(dm).map(([k,v])=>[k,{c:v.c,t:v.t}])),byTask:tk,usedSec:used};
    (S.mocks[s.id]=S.mocks[s.id]||[]).push(rec);
    if(mini){if(c.mini)for(let k=1;k<=(c.mini.planCount||1);k++)if(S.mocks[s.id].filter(m=>m.kind==='mini').length>=k)setDone(`${s.id}:mini:${k}`)}
    else for(let k=1;k<=(c.mock.planCount||RULES.unlockMocks);k++)if(S.mocks[s.id].filter(m=>m.kind!=='mini').length>=k)setDone(`${s.id}:mock:${k}`);
    S.mockRun=null;save();
    const mp=mocksPassed(s.id),idx=STAGES.indexOf(s),nx=STAGES[idx+1];
    const tasksHtml=Object.keys(tk).length?`<h2>By ECO task</h2><div class="card small">${c.domains.flatMap(d=>d.tasks||[]).filter(t=>tk[t.id]).map(t=>{const v=tk[t.id],p=Math.round(100*v.c/v.t);return `<div class="row sp" style="margin:4px 0"><span>${t.id} ${esc(t.name)}</span><b class="${p>=RULES.unlockPct?'ok':p>=70?'amb':'red'}">${p}% (${v.c}/${v.t})</b></div>`}).join('')}</div>`:'';
    el.innerHTML=`<a class="back" href="#/stage/${s.id}">&larr; ${esc(s.short)}</a><h1>${mini?'Mini mock':'Mock'} result${auto?' (time up)':''}</h1><div class="card" style="text-align:center"><div style="font-size:48px;font-weight:800" class="${pct>=RULES.unlockPct?'ok':pct>=70?'amb':'red'}">${pct}%</div><div class="muted">${correct} of ${Q.length} · ${Math.floor(used/60)} min ${used%60} s</div>${mini?'<p class="muted">Mini mocks are practice and do not count toward the unlock.</p>':pct>=RULES.unlockPct?`<p class="ok"><b>${RULES.unlockPct}%+ achieved. Counts toward unlock (${Math.min(mp,RULES.unlockMocks)} of ${RULES.unlockMocks}).</b></p>`:`<p class="muted">Need ${RULES.unlockPct}% to count toward unlock (${Math.min(mp,RULES.unlockMocks)} of ${RULES.unlockMocks} so far).</p>`}${!mini&&mp>=RULES.unlockMocks&&nx?`<p class="ok"><b>${esc(nx.short)} is unlocked.</b></p>`:''}</div>
    <h2>By domain</h2>${c.domains.map(d=>{const v=dm[d.id],p=v.t?Math.round(100*v.c/v.t):0;return `<div class="card"><div class="row sp"><span>${esc(d.name)}</span><b class="${p>=RULES.unlockPct?'ok':p>=70?'amb':'red'}">${p}% (${v.c}/${v.t})</b></div><div class="bar" style="margin-top:6px"><i style="width:${p}%"></i></div></div>`}).join('')}${tasksHtml}
    <h2>Review every question</h2>${rows.map(r=>`<details class="card"><summary>${r.ok?'✅':'❌'} ${r.i+1}. ${esc(r.q.stem.length>90?r.q.stem.slice(0,90)+'...':r.q.stem)}${r.flag?' ⚑':''}</summary><div class="stem" style="font-size:16px">${md(r.q.stem)}</div>${r.q.type?qUI(r.q,[],r.picked,true):r.q.options.map((o,k)=>`<div class="opt ${r.q.answer.includes(k)?'good':r.picked.includes(k)?'bad':''}" style="padding:8px">${md(o)}${r.picked.includes(k)?' <span class="muted small">(your answer)</span>':''}</div>`).join('')}${r.picked.length?'':'<div class="amb small">Unanswered</div>'}<div class="expl">${md(r.q.explanation)}${r.q.whyOthers?`<div class="small" style="margin-top:8px"><b>Why the others are wrong:</b> ${md(r.q.whyOthers)}</div>`:''}</div></details>`).join('')}
    <a class="btn primary block" href="#/stage/${s.id}">Done</a>`;
    if(!mini&&pct>=RULES.unlockPct)confetti();deadlines(schedule());scrollTo(0,0)};
  el.onclick=e=>{const b=e.target.closest('button,[data-hs]');if(!b)return;const i=R.idx,q=Q[i];
    if(b.dataset.brk){if(b.dataset.brk==='start'){R.brk.until=Date.now()+R.breakMs;save();draw()}else resume();return}
    if(R.brk)return;
    if(b.dataset.k!==undefined||b.dataset.ml!==undefined||b.dataset.mr!==undefined){R.answers[i]=qTap(q,R.answers[i],b.dataset);save();draw()}
    else if(b.dataset.fl){R.flags[i]=!R.flags[i];save();draw()}
    else if(b.dataset.go!==undefined){const g=+b.dataset.go;if(g>=R.lo&&g<=hi()){MSEL=-1;R.idx=g;save();draw();scrollTo(0,0)}}
    else if(b.dataset.sec){const un=R.answers.slice(R.lo,hi()+1).filter(a=>!a.length).length;
      if(confirm(`End this part? ${un} unanswered. You cannot come back to it.`)){R.remMs=left();R.tickAt=null;R.lo=hi()+1;R.idx=R.lo;R.brk={until:null};save();draw();scrollTo(0,0)}}
    else if(b.dataset.sub){const un=R.answers.filter(a=>!a.length).length,fl=R.flags.filter(Boolean).length;
      if(confirm(`Submit now? ${un} unanswered, ${fl} flagged for review.`)){if(R.brk){R.remMs=left()}submit(false)}}};
  draw();
  tick=setInterval(()=>{
    if(R.brk){if(R.brk.until){const r=R.brk.until-Date.now(),bk=$('#bk');if(r<=0)resume();else if(bk)bk.textContent=tfmt(secs(r))}return}
    const t=secs(left()),tm=$('#tm');if(tm){tm.textContent=tfmt(t);tm.classList.toggle('low',t<300*MSCALE)}if(left()<=0){clearInterval(tick);submit(true)}},500);
  cleanup=()=>clearInterval(tick);
  queueMicrotask(()=>{const m=$('#quizmount');if(m)m.replaceWith(el)});return '<div id="quizmount"></div>'}
/* ---------- SETTINGS / BACKUP ---------- */
function viewSettings(){
  return `<h1>More</h1>
  <div class="card"><b>Study pacing</b><label class="row sp" style="margin:10px 0"><span>Include Sundays</span><input type="checkbox" ${S.sunday?'checked':''} data-chg="sunday"></label>
  <label class="muted small">Minutes per study day (60 to 300). PMP needs about 180.</label><input type="number" min="60" max="300" step="15" value="${S.budget}" data-chg="budget">
  <div class="muted small">Study windows: weekdays 9 AM to 2 PM ET. Friday is morning only (capped at ${RULES.fridayMaxMinutes} min). Saturday is always off.</div></div>
  <div class="card"><b>Exam dates</b>${STAGES.map(s=>`<div style="margin-top:8px"><div class="small">${esc(s.name)}</div><input type="date" value="${examDate(s)||''}" data-chg="setDate" data-id="${s.id}"></div>`).join('')}<div class="muted small">PMP backups are Jan 3 and Jan 4, 2027 only.</div></div>
  <div class="card"><b>Theme</b><select data-chg="theme"><option value="auto" ${S.theme==='auto'?'selected':''}>Match phone</option><option value="dark" ${S.theme==='dark'?'selected':''}>Dark</option><option value="light" ${S.theme==='light'?'selected':''}>Light</option></select></div>
  <div class="card"><b>Backup</b><p class="muted small">All progress lives only on this phone. Export a backup file now and then.</p><button class="btn block" data-act="export">Export progress (JSON)</button><label class="btn block">Import progress<input type="file" accept="application/json,.json" data-chg="import" hidden></label></div>
  <div class="card"><button class="btn block" data-act="lock">Lock the app</button><button class="btn danger block" data-act="wipe">Erase all progress</button></div>`}
ACT.sunday=(d,el)=>{S.sunday=el.checked;save();rerender()};
ACT.budget=(d,el)=>{S.budget=Math.max(60,Math.min(300,+el.value||180));S.budgetSet=true;save();rerender()};
ACT.theme=(d,el)=>{S.theme=el.value;save();applyTheme()};
ACT.export=()=>{const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`cert-prep-backup-${todayISO()}.json`;document.body.appendChild(a);a.click();a.remove()};
ACT.import=(d,el)=>{const f=el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o||o.v!==1)throw new Error('Not a Cert Prep backup');if(confirm('Replace all progress on this phone with the backup?')){S=Object.assign(blank(),o);save();applyTheme();rerender();alert('Progress imported.')}}catch(e){alert('Import failed: '+e.message)}};r.readAsText(f)};
ACT.lock=()=>{sessionStorage.removeItem(SESSION_KEY);location.reload()};
ACT.wipe=()=>{if(confirm('Erase ALL progress on this phone? Export a backup first if unsure.')){localStorage.removeItem(KEY);load();rerender()}};
/* test hook */
window.__cp={get S(){return S},STAGES:()=>STAGES,CONTENT:()=>CONTENT,schedule,mockCounts};
gateInit();
