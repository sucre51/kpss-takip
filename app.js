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
let D=[];
async function listele(){goster("liste");const u=al();
D=await(await fetch("ilanlar.json?"+Date.now())).json();
$("ilanlar").innerHTML=D.map((i,n)=>{const ok=i.turler.includes(u.tur);
return`<div class="ilan" onclick="ac(${n})" style="cursor:pointer"><h3>${i.kurum}</h3><small>${i.tarih} · ${i.turler.join(", ")}</small><p>${i.aciklama}</p><div class="${ok?"uygun":"degil"}">${ok?"👉 Şartları görmek için tıklayın":"❌ Puan türünüz uymuyor"}</div></div>`}).join("")}
function ac(n){const i=D[n],m=document.createElement("div");m.id="pen";
m.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:15px";
m.innerHTML=`<div class="kutu" style="max-height:90vh;overflow:auto"><h2>${i.kurum}</h2><p>Bu şartları karşılıyor musunuz?</p>${(i.sartlar||[]).map(s=>`<label><input type="checkbox" class="s" style="width:auto"> ${s}</label>`).join("")}<div id="son"></div><button onclick="sonuc()">Sonucu Gör</button><button onclick="$('pen').remove()" style="background:#c9b98f">Kapat</button><p class="link"><a href="${i.link}" target="_blank" style="color:#8fc9a3">Resmi ilana git</a></p></div>`;
document.body.appendChild(m)}
function sonuc(){const e=[...document.querySelectorAll(".s")].filter(x=>!x.checked).length;
$("son").innerHTML=`<div class="${e?"degil":"uygun"}">${e?"❌ "+e+" şartı karşılamıyorsunuz":"✅ Tüm şartları karşılıyorsunuz"}</div>`}

