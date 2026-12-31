/* Barış Öğretmen · Google'dan gelenler sayacı (31 Ara 2026)
   Sayfa Google aramasından açıldıysa o günün sayısını bir artırır (istatistik/<gün>.googleArama).
   Aynı cihaz günde bir kez sayılır. Yalnız sayı tutulur: ad, IP, konum, aranan kelime yok.
   Hata olursa sessizce vazgeçer, sayfayı etkilemez. */
(function(){'use strict';try{
 if(window.top!==window)return;
 var h='';try{h=new URL(document.referrer).hostname.toLowerCase()}catch(e){return}
 var ref=document.referrer;
 /* google.com, google.com.tr, google.de… ve telefondaki Google uygulaması. Gmail, Classroom, Drive, Çeviri sayılmaz. */
 var arama=/^https?:/.test(ref)&&/^(www\.|m\.|images\.)?google\.(com|[a-z]{2})(\.[a-z]{2})?$/.test(h);
 var uygulama=/^android-app:\/\/com\.google\.android\.googlequicksearchbox(\/|$)/.test(ref);
 if(!arama&&!uygulama)return;
 if(/[?&]onizleme\b/.test(location.search))return;
 if(localStorage.getItem('bi_sahip_cihaz')==='1')return; /* Barış'ın kendi cihazı */
 var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 var gun=['year','month','day'].map(function(k){return p.find(function(x){return x.type===k}).value}).join('-');
 if(localStorage.getItem('bo_google_gun')===gun)return;
 localStorage.setItem('bo_google_gun',gun);
 var P='projects/shaped-totem-481514-c5/databases/(default)/documents';
 fetch('https://firestore.googleapis.com/v1/'+P+':commit?key=AIzaSyAqeO-yQyQPnLsOqKmSNvVH23WPvneIjaU',{method:'POST',keepalive:true,
  body:JSON.stringify({writes:[{transform:{document:P+'/istatistik/'+gun,fieldTransforms:[{fieldPath:'googleArama',increment:{integerValue:'1'}}]}}]})
 }).then(function(r){if(!r.ok)localStorage.removeItem('bo_google_gun')}).catch(function(){try{localStorage.removeItem('bo_google_gun')}catch(e){}});
}catch(e){}})();
