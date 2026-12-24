(async()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const db=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const msg=t=>$("#msg").textContent=t;
const input=(n,l,t="text")=>t==="area"?`<textarea name="${n}" placeholder="${l}" rows="3" required></textarea>`:`<input name="${n}" type="${t}" placeholder="${l}" aria-label="${l}" required>`;
const TAB={
 laporan:{judul:"📢 Laporan",urut:"dibuat",status:["Diterima","Diproses","Selesai","Ditolak"],isi:r=>`<b>${esc(r.kategori)}</b> · ${esc(r.lokasi)}<p>${esc(r.deskripsi)}</p>${r.foto?`<button data-foto="${esc(r.foto)}">Lihat foto</button>`:""}`},
 pengajuan:{judul:"📄 Surat",urut:"dibuat",status:["Diterima","Diproses","Selesai","Ditolak"],isi:r=>`<b>${esc(r.layanan)}</b><p>${esc(r.nama)}, ${esc(r.blok)}\n${esc(r.keperluan)}</p>`},
 profiles:{judul:"👥 Warga",urut:"dibuat",status:["disetujui","menunggu","ditolak"],tetap:true,isi:r=>`<b>${esc(r.nama)}</b><p>${esc(r.blok)}</p>`},
 pengumuman:{judul:"📰 Informasi",urut:"tanggal",isi:r=>`<b>${esc(r.judul)}</b> · ${esc(r.kategori)}<p>${esc(r.isi)}</p>`,
  form:input("judul","Judul")+input("kategori","Kategori, mis. Keamanan")+input("tanggal","Tanggal","date")+input("isi","Isi pengumuman","area")},
 transaksi:{judul:"💰 Kas",urut:"tanggal",isi:r=>`<b>${esc(r.uraian)}</b><p>${r.jenis==="masuk"?"➕":"➖"} Rp${Number(r.jumlah).toLocaleString("id-ID")}</p>`,
  form:`<select name="jenis"><option value="masuk">Pemasukan</option><option value="keluar">Pengeluaran</option></select>`+input("uraian","Uraian (tanpa nama warga)")+input("jumlah","Jumlah (Rp)","number")+input("tanggal","Tanggal","date")},
 agenda:{judul:"📅 Agenda",urut:"tanggal",isi:r=>`<b>${esc(r.judul)}</b><p>${esc(r.keterangan)}</p>`,
  form:input("judul","Nama kegiatan")+input("tanggal","Tanggal","date")+input("keterangan","Jam dan tempat","area")},
 pengaturan:{judul:"⚙️ Pengaturan"}
};
const SET=[["warga","Warga kita: jumlah warga"],["kk","Warga kita: jumlah kepala keluarga"],["blok","Warga kita: jumlah blok"],["sampah","Hari ini: info sampah"],["ronda","Hari ini: info ronda"],["iuran","Iuran per bulan (angka saja)"],["wa","WhatsApp pengurus (62…)"],["satpam","WhatsApp satpam (62…)"],["info","Hari ini: info tambahan"]];
let tab="laporan";
const gagal=e=>msg("Gagal: "+e.message);
async function buka(k){
 tab=k;msg("Memuat…");$("#list").innerHTML="";
 document.querySelectorAll("nav button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
 const T=TAB[k],f=$("#tambah");
 f.hidden=!T.form&&k!=="pengaturan";
 if(k==="pengaturan"){
  const {data,error}=await db.from("pengaturan").select("*");
  if(error)return gagal(error);
  const v=Object.fromEntries(data.map(r=>[r.kunci,r.nilai]));
  f.innerHTML=SET.map(([n,l])=>`<label>${l}<br><input name="${n}" value="${esc(v[n])}" style="width:100%"></label>`).join("")+'<button class="utama">Simpan</button>';
  return msg("");
 }
 if(T.form)f.innerHTML=T.form+'<button class="utama">Tambah</button>';
 const {data,error}=await db.from(k).select("*").order(T.urut,{ascending:false}).limit(200);
 if(error)return gagal(error);
 if(k!==tab)return;
 msg(data.length+" data");
 $("#list").innerHTML=data.map(r=>`<article><small>${esc(r.tanggal||new Date(r.dibuat).toLocaleString("id-ID"))} ${k==="laporan"||k==="pengajuan"?"· "+esc(r.id):""}</small><br>${T.isi(r)}<br>${T.status?`<select data-id="${esc(r.id)}" aria-label="Status">${T.status.map(s=>`<option ${s===r.status?"selected":""}>${s}</option>`).join("")}</select> `:""}${T.tetap?"":`<button data-hapus="${esc(r.id)}">Hapus</button>`}</article>`).join("");
}
$("#tambah").onsubmit=async e=>{
 e.preventDefault();
 const d=Object.fromEntries(new FormData(e.target));
 const {error}=tab==="pengaturan"
  ?await db.from("pengaturan").upsert(Object.entries(d).map(([kunci,nilai])=>({kunci,nilai:nilai.trim()})))
  :await db.from(tab).insert(d);
 if(error)return gagal(error);
 if(tab!=="pengaturan")await buka(tab);
 msg("Tersimpan ✅");
};
$("#list").onchange=async e=>{
 const s=e.target;if(!s.dataset.id)return;
 const {error}=await db.from(tab).update({status:s.value}).eq("id",s.dataset.id);
 error?gagal(error):msg("Status diperbarui ✅");
};
$("#list").onclick=async e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.foto){
  const {data,error}=await db.storage.from("foto-laporan").createSignedUrl(b.dataset.foto,300);
  if(error)return gagal(error);
  const img=new Image();img.src=data.signedUrl;img.alt="Foto laporan";b.replaceWith(img);
 }else if(b.dataset.hapus){
  if(b.textContent==="Hapus"){b.textContent="Ketuk lagi untuk menghapus";return}
  const {error}=await db.from(tab).delete().eq("id",b.dataset.hapus);
  error?gagal(error):buka(tab);
 }
};
async function mulai(){
 const {data:{session}}=await db.auth.getSession();
 $("#login").hidden=!!session;$("#keluar").hidden=!session;$("#app").hidden=true;
 if(!session)return msg("Silakan masuk sebagai admin.");
 const {data,error}=await db.rpc("is_admin");
 if(error)return gagal(error);
 if(!data)return msg("Akun ini bukan admin.");
 $("#app").hidden=false;buka(tab);
}
$("nav").innerHTML=Object.entries(TAB).map(([k,t])=>`<button data-k="${k}">${t.judul}</button>`).join("");
$("nav").onclick=e=>{if(e.target.dataset.k)buka(e.target.dataset.k)};
$("#login").onsubmit=async e=>{e.preventDefault();const {error}=await db.auth.signInWithPassword(Object.fromEntries(new FormData(e.target)));error?msg("Email atau password salah."):mulai()};
$("#keluar").onclick=async()=>{await db.auth.signOut();mulai()};
mulai();
})();
