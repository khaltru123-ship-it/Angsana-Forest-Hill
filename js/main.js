const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fill=(id,html)=>{const el=$("#"+id);if(el)el.innerHTML=html};
const card=h=>`<article class="card">${h}</article>`;
const wa=t=>`https://wa.me/${CONFIG.wa}?text=${encodeURIComponent(t)}`;
const rp=n=>"Rp"+n.toLocaleString("id-ID");
function toast(text){const t=document.createElement("div");t.className="toast";t.setAttribute("role","status");t.textContent=text;document.body.append(t);setTimeout(()=>t.remove(),3000)}
function modal(html){const d=document.createElement("dialog");d.innerHTML=html+'<form method="dialog"><button class="btn alt">Tutup</button></form>';document.body.append(d);d.onclose=()=>d.remove();d.showModal()}
function chips(id,list,pick){fill(id,list.map((c,i)=>`<button class="btn alt" aria-pressed="${!i}">${c}</button>`).join(""));const box=$("#"+id);if(box)box.onclick=e=>{if(!e.target.matches("button"))return;[...box.children].forEach(b=>b.setAttribute("aria-pressed",b===e.target));pick(e.target.textContent)}}

fill("stats",[["people","486","Warga"],["house","132","Kepala keluarga"],["grid","4","Blok"]].map(([i,n,l])=>card(`<i class="bi bi-${i}"></i><b class="big">${n}</b>${l}`)).join(""));
fill("officers",[["Ketua RW",CONFIG.rw],["Ketua RT",CONFIG.rt],["Sekretaris","Andi Wijaya"],["Bendahara","Dewi Lestari"]].map(([j,n])=>card(`<small>${j}</small><h3>${n}</h3>`)).join(""));

const SERVICES=["Surat pengantar RT/RW","Surat keterangan domisili","Surat keterangan usaha","Surat pengantar SKCK","Pengajuan administrasi","Bantuan sosial"];
const serviceCard=(s,href)=>card(`<i class="bi bi-file-earmark-text"></i><h3>${s}</h3><a class="btn alt" href="${href}" data-service="${s}">Ajukan</a>`);
fill("services",SERVICES.map(s=>serviceCard(s,"#serviceForm")).join(""));
fill("featured",SERVICES.slice(0,3).map(s=>serviceCard(s,"pages/layanan.html")).join(""));
document.addEventListener("click",e=>{const s=e.target.closest("[data-service]");if(s&&$("#serviceForm"))$("#serviceForm").layanan.value=s.dataset.service});

function showRequests(){fill("requests",Store.get("requests").map(r=>card(`<h3>${esc(r.layanan)}</h3><small>${esc(r.id)}</small><p>${esc(r.nama)}, ${esc(r.blok)}</p><a class="btn" target="_blank" rel="noopener" href="${esc(wa(`Pengajuan ${r.id}: ${r.layanan}\n${r.nama}, ${r.blok}\n${r.keperluan}`))}">Kirim via WhatsApp</a>`)).join(""))}
const sf=$("#serviceForm");
if(sf)sf.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(sf));if(Object.values(d).some(v=>!v.trim()))return toast("Lengkapi semua isian.");const id=SB.ticket("AJU");try{await SB.call("pengajuan",{id,...d})}catch{return toast("Gagal mengirim. Periksa koneksi lalu coba lagi.")}Store.add("requests",{...d,id});sf.reset();showRequests();toast("Pengajuan terkirim: "+id)};
showRequests();

fill("contacts",[["Ketua RT",CONFIG.rt],["Ketua RW",CONFIG.rw],["Alamat",CONFIG.alamat],["Jam pelayanan",CONFIG.jam]].map(([a,b])=>card(`<small>${a}</small><h3>${b}</h3>`)).join("")+card(`<small>WhatsApp</small><h3>+${CONFIG.wa}</h3><a class="btn" target="_blank" rel="noopener" href="${wa("Halo Pengurus")}">Chat pengurus</a>`));
if($("#map"))$("#map").src="https://maps.google.com/maps?output=embed&q="+encodeURIComponent(CONFIG.alamat);
