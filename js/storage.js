// Konfigurasi dan data contoh: edit di sini
const CONFIG={wa:"6281234567890",alamat:"The Angsana Forest Hill, Bojong Gede, Bogor",jam:"Senin–Sabtu, 18.00–21.00 WIB",rt:"(isi nama)",rw:"(isi nama)"};
try{Object.assign(CONFIG,JSON.parse(localStorage.getItem("afh_set")))}catch{}
const Store={
  get(key){try{return JSON.parse(localStorage.getItem("afh_"+key))||[]}catch{return[]}},
  add(key,item){try{localStorage.setItem("afh_"+key,JSON.stringify([item,...this.get(key)]));return true}catch{return false}}
};
