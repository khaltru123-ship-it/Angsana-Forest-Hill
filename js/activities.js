(()=>{const EVENTS=[["2026-12-27","Kerja bakti","Kumpul 07.00 di pos ronda."],["2026-12-31","Kegiatan sosial: malam tahun baru","Lapangan, 19.00."],["2027-01-02","Rapat warga","Balai warga, 19.30."],["2027-01-13","Posyandu","Pos Melati, 08.00."]];
const show=e=>modal(`<h3>${e[1]}</h3><p>${e[0]}. ${e[2]}</p>`);
const now=new Date().toLocaleDateString("sv-SE");
fill("upcoming",EVENTS.filter(e=>e[0]>=now).map(e=>card(`<small>${new Date(e[0]).toLocaleDateString("id-ID",{dateStyle:"full"})}</small><h3>${e[1]}</h3><p>${e[2]}</p>`)).join("")||"<p>Belum ada agenda baru.</p>");
if(!$("#calendar"))return;
let d=new Date();d.setDate(1);
function cal(){$("#month").textContent=d.toLocaleDateString("id-ID",{month:"long",year:"numeric"});
let h=["Min","Sen","Sel","Rab","Kam","Jum","Sab"].map(x=>`<b>${x}</b>`).join("")+"<span></span>".repeat(d.getDay());
const last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
for(let i=1;i<=last;i++){const key=new Date(d.getFullYear(),d.getMonth(),i).toLocaleDateString("sv-SE"),k=EVENTS.findIndex(e=>e[0]===key);h+=k<0?`<span>${i}</span>`:`<button data-ev="${k}">${i}</button>`}
fill("calendar",h)}
$("#prev").onclick=()=>{d.setMonth(d.getMonth()-1);cal()};$("#next").onclick=()=>{d.setMonth(d.getMonth()+1);cal()};
$("#calendar").onclick=e=>{if(e.target.dataset.ev)show(EVENTS[e.target.dataset.ev])};cal();
})();
