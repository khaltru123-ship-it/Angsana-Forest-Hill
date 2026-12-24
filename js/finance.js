
(()=>{
if(!$("#summary"))return;
function tampil(tx){
 const total=(j,list=tx)=>list.filter(t=>t.jenis===j).reduce((a,t)=>a+Number(t.jumlah),0);
 fill("summary",[["Total pemasukan",total("masuk")],["Total pengeluaran",total("keluar")],["Saldo kas",total("masuk")-total("keluar")]].map(([l,v])=>card(`${l}<b class="big">${rp(v)}</b>`)).join(""));
 const bulan=[...new Set(tx.map(t=>t.tanggal.slice(0,7)))].sort().slice(-4);
 const nilai=bulan.map(b=>total("masuk",tx.filter(t=>t.tanggal.startsWith(b))));
 fill("chart",bulan.map((b,i)=>`<div><small>${rp(nilai[i])}</small><span style="height:${nilai[i]/Math.max(1,...nilai)*75}%"></span>${new Date(b+"-01").toLocaleDateString("id-ID",{month:"short"})}</div>`).join(""));
 fill("tx",tx.map(t=>`<tr><td>${esc(t.tanggal)}</td><td>${esc(t.uraian)}</td><td>${t.jenis==="masuk"?rp(Number(t.jumlah)):"-"}</td><td>${t.jenis==="keluar"?rp(Number(t.jumlah)):"-"}</td></tr>`).join("")||'<tr><td colspan="4">Belum ada transaksi.</td></tr>');
}
SB.call("transaksi?select=tanggal,uraian,jenis,jumlah&order=tanggal.desc").then(tampil).catch(()=>fill("tx",'<tr><td colspan="4">Data kas belum bisa dimuat.</td></tr>'));
})();
