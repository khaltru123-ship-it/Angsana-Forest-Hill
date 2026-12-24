(async()=>{
const root=document.body.dataset.root;
const page=location.pathname.split("/").pop().replace(".html","");
// hilangkan .html dari alamat
if(location.protocol.startsWith("http"))
 history.replaceState(null,"",location.pathname.replace(/index\.html$|\.html$/,"")+location.search+location.hash);
// tandai menu halaman yang sedang dibuka
const bersih=p=>p.replace(/index\.html$|\.html$/,"");
document.querySelectorAll("#menu a").forEach(a=>{if(bersih(a.pathname)===location.pathname)a.setAttribute("aria-current","page")});
const locked=["layanan","pengaduan"].includes(page),main=$("main");
const say=t=>{if($("#authMsg"))$("#authMsg").textContent=t};
const link=document.createElement("a");
link.href=root+"pages/login.html";
link.textContent="Masuk";
$("#menu")?.append(link);
if(locked)main.hidden=true;
if(!window.supabase){
 if(locked)location.replace(root+"pages/login.html");
 return say("Layanan login tidak termuat. Periksa koneksi internet.");
}
const db=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const statusOf=async id=>(await db.from("profiles").select("status").eq("id",id).maybeSingle()).data?.status;
const {data:{session}}=await db.auth.getSession();
const status=session&&await statusOf(session.user.id);
if(session){
 if($("#ajak"))$("#ajak").hidden=true;
 link.textContent="Keluar";
 link.href="#";
 link.onclick=async e=>{e.preventDefault();await db.auth.signOut();location.href=root+"index.html"};
}
if(locked){
 if(status==="disetujui")main.hidden=false;
 else location.replace(root+"pages/login.html");
}
if(session&&page==="login")say(status==="disetujui"?"Anda sudah masuk.":"Akun Anda tidak aktif. Hubungi pengurus.");
const login=$("#loginForm"),daftar=$("#daftarForm");
const submit=(form,fn)=>{
 if(form)form.onsubmit=async e=>{
  e.preventDefault();
  const b=form.querySelector("button");
  b.disabled=true;
  say("Memproses…");
  try{await fn(Object.fromEntries(new FormData(form)))}catch{say("Terjadi gangguan. Coba lagi.")}
  b.disabled=false;
 };
};
submit(login,async d=>{
 const {data,error}=await db.auth.signInWithPassword({email:d.email,password:d.password});
 if(error)return say(error.code==="email_not_confirmed"?"Konfirmasi email Anda terlebih dahulu.":"Gagal masuk. Periksa email dan password.");
 if(await statusOf(data.user.id)==="disetujui")location.href=root+"pages/layanan.html";
 else{await db.auth.signOut();say("Akun Anda tidak aktif. Hubungi pengurus.")}
});
submit(daftar,async d=>{
 const options={data:{nama:d.nama.trim(),blok:d.blok.trim()}};
 const {data,error}=await db.auth.signUp({email:d.email,password:d.password,options});
 if(error)return say("Pendaftaran gagal: "+error.message);
 if(data.session)location.href=root+"pages/layanan.html";
 else say("Cek email Anda untuk konfirmasi, lalu masuk.");
});
})();
