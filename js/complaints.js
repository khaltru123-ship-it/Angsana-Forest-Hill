(()=>{const form=$("#complaintForm");if(!form)return;
function render(){fill("complaints",Store.get("complaints").map(c=>card(`<small>${esc(c.id)} · Status: ${esc(c.status)}</small><h3>${esc(c.kategori)}</h3><p>${esc(c.lokasi)}: ${esc(c.deskripsi)}</p>${c.img?`<img src="${esc(c.img)}" alt="Foto laporan">`:""}<a class="btn" target="_blank" rel="noopener" href="${esc(wa(`Laporan ${c.id}: ${c.kategori}\n${c.lokasi}\n${c.deskripsi}`))}">Kirim via WhatsApp</a> <button class="btn alt" data-cek="${esc(c.id)}">Cek status</button>`)).join("")||"<p>Belum ada laporan.</p>")}
const shrink=async file=>{const b=await createImageBitmap(file),s=Math.min(1,640/b.width),c=document.createElement("canvas");c.width=b.width*s;c.height=b.height*s;c.getContext("2d").drawImage(b,0,0,c.width,c.height);return c.toDataURL("image/jpeg",.7)};
form.onsubmit=async e=>{e.preventDefault();const d=new FormData(form),lokasi=d.get("lokasi").trim(),deskripsi=d.get("deskripsi").trim();
if(!lokasi||deskripsi.length<10)return toast("Isi lokasi dan deskripsi minimal 10 karakter.");
let img="";try{if(d.get("foto").size)img=await shrink(d.get("foto"))}catch{return toast("Foto tidak bisa dibaca.")}
const id=SB.ticket("SW"),kategori=d.get("kategori");
let foto=null;if(img)try{const{error}=await supabase.createClient(SB_URL,SB_KEY).storage.from("foto-laporan").upload(id+".jpg",await(await fetch(img)).blob(),{contentType:"image/jpeg"});if(error)throw error;foto=id+".jpg"}catch{return toast("Foto gagal dikirim. Coba lagi atau kirim tanpa foto.")}
try{await SB.call("laporan",{id,kategori,lokasi,deskripsi,...(foto&&{foto})})}catch{return toast("Gagal mengirim. Periksa koneksi lalu coba lagi.")}
if(!Store.add("complaints",{id,kategori,lokasi,deskripsi,img,status:"Terkirim"}))toast("Terkirim, tetapi catat tiketnya: "+id);
form.reset();render();toast("Tiket "+id+" dibuat.")};
render();
if($(".note"))$(".note").textContent="Laporan dan foto dikirim ke pengurus. Riwayat tiket tersimpan di perangkat ini.";
document.addEventListener("click",async e=>{const b=e.target.closest("[data-cek]");if(!b)return;try{const s=await SB.call("rpc/cek_status",{tiket:b.dataset.cek});toast(s?"Status: "+s:"Tiket tidak ada di server.")}catch{toast("Status belum bisa dicek.")}});
})();
