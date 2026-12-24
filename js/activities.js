
(()=>{
if(!$("#upcoming")&&!$("#calendar"))return;
let EVENTS=[],d=new Date();d.setDate(1);
const tanggal=(t,o)=>new Date(t+"T00:00").toLocaleDateString("id-ID",o);
function daftar(){
 const now=new Date().toLocaleDateString("sv-SE");
 fill("upcoming",EVENTS.filter(e=>e.tanggal>=now).map(e=>card(`<small>${tanggal(e.tanggal,{dateStyle:"full"})}</small><h3>${esc(e.judul)}</h3><p>${esc(e.keterangan)}</p>`)).join("")||"<p>Belum ada agenda.</p>");
}
function cal(){
 if(!$("#calendar"))return;
 $("#month").textContent=d.toLocaleDateString("id-ID",{month:"long",year:"numeric"});
 let h=["Min","Sen","Sel","Rab","Kam","Jum","Sab"].map(x=>`<b>${x}</b>`).join("")+"<span></span>".repeat(d.getDay());
 const last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
 for(let i=1;i<=last;i++){
  const key=new Date(d.getFullYear(),d.getMonth(),i).toLocaleDateString("sv-SE");
  h+=EVENTS.some(e=>e.tanggal===key)?`<button data-ev="${key}">${i}</button>`:`<span>${i}</span>`;
 }
 fill("calendar",h);
}
if($("#calendar")){
 $("#prev").onclick=()=>{d.setMonth(d.getMonth()-1);cal()};
 $("#next").onclick=()=>{d.setMonth(d.getMonth()+1);cal()};
 $("#calendar").onclick=e=>{
  const key=e.target.dataset.ev;
  if(key)modal(`<h3>${tanggal(key,{dateStyle:"full"})}</h3>`+EVENTS.filter(x=>x.tanggal===key).map(x=>`<p><b>${esc(x.judul)}</b><br>${esc(x.keterangan)}</p>`).join(""));
 };
 cal();
}
SB.call("agenda?select=tanggal,judul,keterangan&order=tanggal")
 .then(rows=>{EVENTS=rows;daftar();cal()})
 .catch(()=>fill("upcoming","<p>Agenda belum bisa dimuat.</p>"));
})();
