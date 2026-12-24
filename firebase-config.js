const firebaseConfig = {
  apiKey: "AIzaSyAqeO-yQyQPnLsOqKmSNvVH23WPvneIjaU",
  authDomain: "shaped-totem-481514-c5.firebaseapp.com",
  projectId: "shaped-totem-481514-c5",
  storageBucket: "shaped-totem-481514-c5.firebasestorage.app",
  messagingSenderId: "519295049418",
  appId: "1:519295049418:web:7d04e18c4ea36bc088de33",
  measurementId: "G-10ENZQDXX1"
};

// BU KISIM ÇOK ÖNEMLİ, MUTLAKA EKLE:
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

/* 🛡️ Güvenli liste (Barış, 23 Aralık 2026 · "o acil riski hemen kapat")
   Sitedeki kartlar artık veritabanından değil, yalnız GitHub'dan değiştirilebilen veri/icerik-yedek.json'dan okunur.
   Böylece veritabanına dışarıdan eklenen ya da değiştirilen kart sitede görünmez. Yalnız aşağıdaki 7 site koleksiyonu; başka hiçbir sistem etkilenmez.
   Yönetici paneli, hikâye yükleme ve tamir sayfası gerçek veritabanıyla çalışmaya devam eder. */
(function(){'use strict';
if(/\/(yonetici|hikaye-yukle|tamir)\.html$/.test(location.pathname)||!firebase.firestore)return;
var KOL={projeler:1,videolar:1,kitaplar:1,yazilar:1,kaynaklar:1,duyurular:1,tavsiyeler:1,dijital_kitaplar:1},ZAMAN=['tarih','guncellendi','olusturma','baslangic','bitis'],P=null,db;
try{db=firebase.firestore()}catch(e){return}
if(db.__guvenli)return;
function zaman(v){if(typeof v!=='string'||!/^\d{4}-\d\d-\d\dT/.test(v))return v;var ms=Date.parse(v);return {seconds:Math.floor(ms/1000),nanoseconds:0,toMillis:function(){return ms},toDate:function(){return new Date(ms)},valueOf:function(){return ms}}}
function liste(){return P=P||fetch('veri/icerik-yedek.json?k='+Math.floor(Date.now()/6e5),{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error('liste '+r.status);return r.json()}).catch(function(e){P=null;throw e})}
function belge(id,v){return {id:id,exists:!!v,data:function(){if(!v)return undefined;var o=Object.assign({},v);ZAMAN.forEach(function(k){if(o[k])o[k]=zaman(o[k])});return o},get:function(k){return this.data()[k]}}}
function sayi(v){var t=v&&typeof v==='object'&&v.toMillis?v.toMillis():v&&v instanceof Date?+v:zaman(v);return t&&t.toMillis?t.toMillis():t}
function sorgu(ad,asil,f){return {
 where:function(a,o,b){return sorgu(ad,asil,f.concat(function(L){return L.filter(function(d){var x=sayi((d.v||{})[a]),y=sayi(b),z=(d.v||{})[a];return x===undefined?false:o==='=='?x===y:o==='>'?x>y:o==='>='?x>=y:o==='<'?x<y:o==='<='?x<=y:o==='!='?x!==y:o==='array-contains'?Array.isArray(z)&&z.includes(b):o==='in'?b.includes(z):true})}))},
 orderBy:function(a,y){var s=y==='desc'?-1:1;return sorgu(ad,asil,f.concat(function(L){return L.filter(function(d){return d.v[a]!==undefined}).sort(function(p,q){var m=sayi(p.v[a]),n=sayi(q.v[a]);return (m>n?1:m<n?-1:0)*s})}))},
 limit:function(n){return sorgu(ad,asil,f.concat(function(L){return L.slice(0,n)}))},
 get:function(){return liste().then(function(d){var L=Object.keys(d[ad]||{}).filter(function(k){return k[0]!=='_'&&d[ad][k]&&typeof d[ad][k]==='object'}).map(function(k){return {id:k,v:d[ad][k]}});f.forEach(function(g){L=g(L)});var D=L.map(function(x){return belge(x.id,x.v)});return {docs:D,size:D.length,empty:!D.length,forEach:function(g){D.forEach(function(x){g(x)})},docChanges:function(){return D.map(function(x){return {type:'added',doc:x}})}}})},
 onSnapshot:function(a,h){var ok=typeof a==='function'?a:a&&a.next,hata=typeof a==='function'?h:a&&a.error,acik=true;this.get().then(function(s){if(acik&&ok)ok(s)},function(e){if(acik&&hata)hata(e)});return function(){acik=false}},
 add:function(x){return asil().add(x)},
 doc:function(id){var r=id?asil().doc(id):asil().doc();return {id:r.id,get:function(){return liste().then(function(d){return belge(r.id,(d[ad]||{})[r.id])})},onSnapshot:function(a,h){var self=this,acik=true;self.get().then(function(s){if(acik)(typeof a==='function'?a:a.next)(s)},function(e){if(acik&&h)h(e)});return function(){acik=false}},set:function(){return r.set.apply(r,arguments)},update:function(){return r.update.apply(r,arguments)},collection:function(c){return r.collection(c)}}}
}}
var _c=db.collection.bind(db);
/* Ana sayfa ayarları (duyuru, vitrin, haftanın oyunu, bağlantılar) da listeden; yalnız sayaç ve oturum kayıtları canlı kalır */
var CANLI={begeniler:1,populer:1,sadece_ben:1,bildirim_okundu:1,veli_paylasim:1,anaokulu_robotik:1};
function ayar(){var c=_c('site_ayarlari'),g=sorgu('site_ayarlari',function(){return _c('site_ayarlari')},[]);return new Proxy(c,{get:function(t,k){if(k==='doc')return function(id){return !id||CANLI[id]===1?t.doc(id):g.doc(id)};var v=t[k];return typeof v==='function'?v.bind(t):v}})}
db.collection=function(ad){return KOL[ad]===1?sorgu(ad,function(){return _c(ad)},[]):ad==='site_ayarlari'?ayar():_c(ad)};db.__guvenli=true;
window.boGuvenli=true;
})();
