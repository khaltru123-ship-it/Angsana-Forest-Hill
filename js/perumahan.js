// EDIT: nomor satpam, iuran, jadwal, dan dagangan warga (semua contoh)
(()=>{
let SATPAM=CONFIG.satpam||"6281234567890", IURAN=+CONFIG.iuran||75000;
const buka=(no,t)=>window.open(`https://wa.me/${no}?text=${encodeURIComponent(t)}`,"_blank");
const jam=new Date().getHours();
if($("#salam"))$("#salam").textContent="Selamat "+(jam<11?"pagi":jam<15?"siang":jam<18?"sore":"malam");
// "Warga kita" dan "Hari ini" diisi dari dashboard admin
function tampilWarga(){
 fill("stats",[["people","warga","Warga"],["house","kk","Kepala keluarga"],["grid","blok","Blok"]].map(([i,k,l])=>card(`<i class="bi bi-${i}"></i><b class="big">${esc(CONFIG[k]||"-")}</b>${l}`)).join(""));
 fill("hariini",`<h3>Hari ini</h3><p>🗑️ Sampah: ${esc(CONFIG.sampah||"belum diisi pengurus")}<br>🛡️ Ronda: ${esc(CONFIG.ronda||"belum diisi pengurus")}</p>${CONFIG.info?`<p>📌 ${esc(CONFIG.info)}</p>`:""}`);
}
tampilWarga();
fill("sos",[["112","exclamation-triangle-fill","Darurat 112"],["110","shield-fill","Polisi"],["113","fire","Damkar"],["119","heart-pulse-fill","Ambulans"],["+"+SATPAM,"person-fill-lock","Satpam"]].map(([n,i,t])=>`<a href="tel:${n}"><i class="bi bi-${i}"></i>${t}</a>`).join(""));
const tamu=$("#tamuForm");
if(tamu)tamu.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(tamu));buka(SATPAM,`IZIN TAMU\nNama: ${d.tamu}\nTujuan: ${d.rumah}\nTanggal: ${d.tgl}\nPlat: ${d.plat||"-"}`)};
const iu=$("#iuranForm");
if(iu){var hitung=()=>{$("#bln").textContent=iu.n.value;$("#total").textContent=rp(iu.n.value*IURAN)};iu.oninput=hitung;hitung();
iu.onsubmit=e=>{e.preventDefault();buka(CONFIG.wa,`Halo Bendahara, saya mau membayar iuran ${iu.n.value} bulan (${rp(iu.n.value*IURAN)}).`)}}
fill("toko",[["🍱","Dapur Bu Rina","Nasi box dan katering rumahan"],["🧺","Laundry Blok B","Antar jemput cucian"],["🔧","Jasa Pak Joko","Servis listrik dan air"]].map(([e,n,k])=>card(`<h3>${e} ${n}</h3><p>${k} (contoh)</p><a class="btn" target="_blank" rel="noopener" href="${wa("Halo, saya mau pesan: "+n)}">Pesan</a>`)).join(""));
// ambil pengaturan terbaru yang diisi admin
SB.call("pengaturan?select=kunci,nilai").then(rows=>{
 const set=Object.fromEntries(rows.filter(r=>r.nilai).map(r=>[r.kunci,r.nilai]));
 try{localStorage.setItem("afh_set",JSON.stringify(set))}catch{}
 Object.assign(CONFIG,set);
 if(set.satpam)SATPAM=set.satpam.replace(/\D/g,"");
 if(set.iuran)IURAN=+set.iuran;
 fill("iuranTeks",rp(IURAN));
 if(iu)hitung();
 ["warga","kk","blok","sampah","ronda","info"].forEach(k=>CONFIG[k]=set[k]);
 tampilWarga();
}).catch(()=>{});
if(location.hash)setTimeout(()=>$(location.hash)?.scrollIntoView(),300);
// petunjuk pasang di iPhone
let tutup;try{tutup=localStorage.getItem("afh_ios")}catch{}
if(/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone&&!tutup){
 const b=document.createElement("button");b.className="ios";b.textContent="Pasang di iPhone: ketuk tombol Bagikan, lalu “Tambah ke Layar Utama”. ✕";
 b.onclick=()=>{b.remove();try{localStorage.setItem("afh_ios","1")}catch{}};document.body.append(b);
}
})();
