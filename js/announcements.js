(()=>{let NEWS=[["Pembaruan data keluarga","2026-12-20","Administrasi","Serahkan berkas langsung ke Ketua RT paling lambat 10 Januari 2027."],["Ronda akhir tahun","2026-12-18","Keamanan","Ronda ditambah, pukul 22.00–04.00."],["Jadwal angkut sampah","2026-12-15","Kebersihan","Sampah diangkut Senin dan Kamis pagi."],["Santunan lansia","2026-12-12","Sosial","Donasi sukarela diterima bendahara sampai 27 Desember."],["Malam tahun baru","2026-12-10","Kegiatan","Makan bersama di lapangan, 31 Desember pukul 19.00."]];
let cat="Semua";
const item=(n,i)=>card(`<small>${n[2]} · ${new Date(n[1]).toLocaleDateString("id-ID",{dateStyle:"long"})}</small><h3>${n[0]}</h3><button class="btn alt" data-news="${i}">Baca detail</button>`);
function render(){const q=($("#search")?.value||"").toLowerCase();fill("news",NEWS.map((n,i)=>(cat==="Semua"||n[2]===cat)&&(n[0]+n[3]).toLowerCase().includes(q)?item(n,i):"").join("")||"<p>Tidak ada pengumuman yang cocok.</p>")}
function draw(){cat="Semua";chips("filters",["Semua",...new Set(NEWS.map(n=>n[2]))],c=>{cat=c;render()});render();fill("latest",NEWS.slice(0,3).map(item).join(""))}
if($("#search"))$("#search").oninput=render;
draw();
SB.call("pengumuman?select=judul,tanggal,kategori,isi&order=tanggal.desc").then(rows=>{if(rows.length){NEWS=rows.map(r=>[r.judul,r.tanggal,r.kategori,r.isi].map(esc));draw()}}).catch(()=>{});
document.addEventListener("click",e=>{const b=e.target.closest("[data-news]");if(b){const n=NEWS[b.dataset.news];modal(`<small>${n[2]}</small><h2>${n[0]}</h2><p>${n[3]}</p>`)}});
})();
