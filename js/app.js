(()=>{
const root=document.body.dataset.root;
const url=p=>new URL(root+p,location.href).href;
// animasi pembuka, sekali tiap aplikasi dibuka
let seen;try{seen=sessionStorage.getItem("splash-afh");sessionStorage.setItem("splash-afh","1")}catch{}
if(!seen){
 document.body.insertAdjacentHTML("afterbegin",`<div class="splash-afh" aria-hidden="true"><div class="foto" style="background-image:url(${url("assets/images/rumah.jpg")})"></div><i></i><i></i><i></i><img src="${url("assets/images/logo.png")}" alt=""><b>Warga Angsana Forest Hill</b><span>Portal Warga Perumahan</span><em></em></div>`);
 setTimeout(()=>document.querySelector(".splash")?.remove(),2800);
}
// navigasi bawah ala Android
const here=location.pathname.split("/").pop().replace(".html","")||"index";
const items=[["index.html","house-fill","Beranda"],["pages/menu.html","grid-fill","Menu"],["pages/pengaduan.html","plus-lg","Lapor"],["pages/layanan.html","file-earmark-text-fill","Layanan"],["pages/login.html","person-fill","Akun"]];
const nav=items.map(([p,i,t])=>`<a href="${url(p)}" ${p.split("/").pop().replace(".html","")===here?'aria-current="page"':""}><i class="bi bi-${i}"></i><span>${t}</span></a>`).join("");
document.body.insertAdjacentHTML("beforeend",`<nav class="tabbar" aria-label="Menu utama">${nav}</nav>`);
// tombol pasang aplikasi
addEventListener("beforeinstallprompt",e=>{
 e.preventDefault();
 const b=document.createElement("button");b.className="pasang";b.textContent="⬇ Pasang Aplikasi";
 b.onclick=()=>{e.prompt();b.remove()};document.body.append(b);
});
if("serviceWorker" in navigator)navigator.serviceWorker.register(url("sw.js")).catch(()=>{});
})();
