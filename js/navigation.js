(()=>{const root=document.body.dataset.root;
const links=[["index.html","Beranda"],["pages/menu.html","Menu Warga"],...["profil","informasi","layanan","pengaduan","kegiatan","keuangan","kontak"].map(n=>[`pages/${n}.html`,n[0].toUpperCase()+n.slice(1)])];
const here=location.pathname.endsWith("/")?"index.html":location.pathname.split("/").pop();
const html=links.map(([u,l])=>`<a href="${root+u}" ${u.split("/").pop()===here?'aria-current="page"':""}>${l}</a>`).join("");
fill("nav",`<nav class="c"><a class="logo" href="${root}index.html"><img src="${root}assets/images/logo.png" alt="">Warga Angsana Forest Hill</a><button id="burger" aria-label="Menu" aria-expanded="false"><i class="bi bi-list"></i></button><div id="menu">${html}</div></nav>`);
fill("footer",`<div class="c"><h3>Warga Angsana Forest Hill</h3><p>Lebih Dekat, Lebih Terhubung, Lebih Peduli.</p>${html}<p>© ${new Date().getFullYear()} Warga Angsana Forest Hill</p></div>`);
$("#burger").onclick=()=>$("#burger").setAttribute("aria-expanded",$("#menu").classList.toggle("open"));
const top=document.createElement("button");top.id="top";top.className="btn";top.textContent="↑";top.setAttribute("aria-label","Ke atas");top.hidden=true;top.onclick=()=>scrollTo({top:0});document.body.append(top);
addEventListener("scroll",()=>top.hidden=scrollY<500);
if("IntersectionObserver"in window){document.documentElement.classList.add("js");const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")));document.querySelectorAll(".rv").forEach(x=>io.observe(x))}
})();
