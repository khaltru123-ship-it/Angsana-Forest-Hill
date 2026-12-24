(()=>{
let NEWS=[],cat="Semua",pesan="Memuat…";

const item=(n,i)=>card(`<small>${n[2]} · ${new Date(n[1]).toLocaleDateString("id-ID",{dateStyle:"long"})}</small><h3>${n[0]}</h3><button class="btn alt" data-news="${i}">Baca detail</button>`);

function render(){
  const q=($("#search")?.value||"").toLowerCase();
  const hasil=NEWS.map((n,i)=>(cat==="Semua"||n[2]===cat)&&(n[0]+n[3]).toLowerCase().includes(q)?item(n,i):"").join("");
  fill("news",hasil||`<p>${pesan}</p>`);
}

function draw(){
  cat="Semua";
  chips("filters",["Semua",...new Set(NEWS.map(n=>n[2]))],c=>{cat=c;render()});
  render();
  fill("latest",NEWS.slice(0,3).map(item).join("")||`<p>${pesan}</p>`);
}

if($("#search"))$("#search").oninput=render;
draw();

SB.call("pengumuman?select=judul,tanggal,kategori,isi&order=tanggal.desc")
  .then(rows=>{
    NEWS=rows.map(r=>[r.judul,r.tanggal,r.kategori,r.isi].map(esc));
    pesan="Belum ada pengumuman.";
    draw();
  })
  .catch(err=>{
    console.error(err);
    pesan="Pengumuman gagal dimuat: "+esc(err.message);
    draw();
  });

document.addEventListener("click",e=>{
  const b=e.target.closest("[data-news]");
  if(b){
    const n=NEWS[b.dataset.news];
    modal(`<small>${n[2]}</small><h2>${n[0]}</h2><p>${n[3]}</p>`);
  }
});
})();
