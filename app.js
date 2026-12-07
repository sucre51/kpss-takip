const $=id=>document.getElementById(id);
let k=localStorage.getItem("aktif");
const al=()=>JSON.parse(localStorage.getItem("u_"+k)||"null");
function goster(e){["giris","profil","liste"].forEach(x=>$(x).classList.add("gizli"));$(e).classList.remove("gizli")}
function kayitOl(){const a=$("kAdi").value,s=$("sifre").value;if(!a||!s)return alert("Boş bırakmayın");if(localStorage.getItem("u_"+a))return alert("Bu ad alınmış");localStorage.setItem("u_"+a,JSON.stringify({s}));alert("Kayıt tamam, şimdi giriş yapın")}
function girisYap(){const a=$("kAdi").value,u=JSON.parse(localStorage.getItem("u_"+a)||"null");if(!u||u.s!==$("sifre").value)return alert("Hatalı bilgi");localStorage.setItem("aktif",a);k=a;u.tur?listele():goster("profil")}
function profilKaydet(){const u=al();["tur","puan","yas","ehliyet"].forEach(x=>u[x]=$(x).value);localStorage.setItem("u_"+k,JSON.stringify(u));listele()}
function profilAc(){const u=al();["tur","puan","yas","ehliyet"].forEach(x=>{if(u[x])$(x).value=u[x]});goster("profil")}
function cikis(){localStorage.removeItem("aktif");k=null;goster("giris")}
async function listele(){goster("liste");const u=al();
const d=await(await fetch("ilanlar.json?"+Date.now())).json();
$("ilanlar").innerHTML=d.map(i=>{let r=[];
if(!i.turler.includes(u.tur))r.push("Puan türü uymuyor");
if(+u.puan<i.minPuan)r.push("Puanınız düşük");
if(+u.yas>i.maxYas)r.push("Yaş sınırı aşılıyor");
if(i.ehliyet&&u.ehliyet=="Yok")r.push(i.ehliyet+" ehliyet gerekli");
return`<div class="ilan"><h3>${i.kurum}</h3><small>${i.tarih}</small><p>${i.aciklama}</p><a href="${i.link}" target="_blank" style="color:#8fc9a3">Resmi ilana git</a><div class="${r.length?"degil":"uygun"}">${r.length?"❌ "+r.join(", "):"✅ Uygunsunuz"}</div></div>`}).join("")}
if(k){const u=al();u?(u.tur?listele():goster("profil")):cikis()}
