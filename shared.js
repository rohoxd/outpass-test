// Demo storage: browser localStorage. Replace db.get/db.set with API calls for production.
const KEY='outpass_requests',SKEY='outpass_student',WKEY='outpass_warden';
const ACTIVE=['pending','approved','still_out'];
const $=s=>document.querySelector(s);
const ses={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const db={get(){return ses.get(KEY)||[]},set(v){ses.set(KEY,v)}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function update(id,fn){const a=db.get();const r=a.find(x=>x.id===id);if(r){fn(r);db.set(a)}}
function card(r,o={}){
  const c={confirmed:'green',rejected:'red'}[r.status]||'yellow';
  const rows=[...(o.full?[['Name',r.name],['Email',r.email],['Room',r.room+', '+r.hostel],['Parent',r.parentEmail+' | '+r.parentPhone]]:[]),
    ['Out Date',r.outDate],['Out Time',r.outTime],['In Date',r.inDate],['In Time',r.inTime],['Reason',r.reason],['Status',r.status]];
  const h=r.handledBy?`<div class="handled"><b>Handled on:</b> ${esc(new Date(r.handledOn).toLocaleString('en-US'))}<br><b>Handled by:</b> ${esc(r.handledBy)}</div>`:'';
  return `<div class="card ${c}"><span class="badge">${esc(r.status.toUpperCase())}</span><h3>${esc(o.title||'Booking Details')}</h3>${rows.map(([k,v])=>`<p><b>${k}:</b> ${esc(v)}</p>`).join('')}${h}${o.actions||''}</div>`;
}
function header(title,u,label){
  return `<header class="top"><div class="brand"><span class="logo">SRM</span>${title}</div><div class="who">${u?`<span>${esc(u[label])}</span><button id="logout">Logout</button>`:''}</div></header>`;
}
