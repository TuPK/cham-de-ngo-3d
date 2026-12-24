const CACHE_NAME = 'cham-de-ngo-3d-v33';
const ASSETS = [
  './',
  './index.html',
  './tinh-thuc.html',
  './css/styles.css',
  './css/sutra-reader.css',
  './css/tinh-thuc.css',
  './css/chibi-ui.css',
  './css/spatial-ui.css',
  './js/tinh-thuc-data.js',
  './js/tinh-thuc-db.js',
  './js/tinh-thuc-format.js',
  './js/tinh-thuc.js',
  './assets/icon.svg',
  './assets/art/bg_a_tu_la.jpg',
  './assets/art/bg_dia_nguc.jpg',
  './assets/art/bg_nam_thiem_bo_chau.jpg',
  './assets/art/bg_nga_quy.jpg',
  './assets/art/bg_suc_sinh.jpg',
  './assets/art/bg_thien_cuc_lac.jpg',
  './assets/art/bg_tinh_luu_ly.jpg',
  './assets/art/bg_vo_sac_bodhi.jpg',
  './assets/art/char_amitabha.png',
  './assets/art/char_asura.png',
  './assets/art/char_deva.png',
  './assets/art/char_diatang.png',
  './assets/art/char_elephant_deer.png',
  './assets/art/char_guanyin.png',
  './assets/art/char_medicine_buddha.png',
  './assets/art/char_shakyamuni.png',
  './audio/atlasaudio-calm-meditation-635573.mp3',
  './audio/narration/vu-tru-tong-quan.mp3',
  './audio/narration/dia-nguc.mp3',
  './audio/narration/nga-quy.mp3',
  './audio/narration/suc-sinh.mp3',
  './audio/narration/a-tu-la.mp3',
  './audio/narration/nam-thiem-bo-chau.mp3',
  './audio/narration/dong-thang-than-chau.mp3',
  './audio/narration/tay-nguu-hoa-chau.mp3',
  './audio/narration/bac-cau-lo-chau.mp3',
  './audio/narration/luc-duc-thien.mp3',
  './audio/narration/sac-gioi.mp3',
  './audio/narration/vo-sac-gioi.mp3',
  './audio/narration/anh-sang-bo-de.mp3',
  './audio/narration/tinh-do-cuc-lac.mp3',
  './audio/narration/tinh-luu-ly.mp3',
  './js/audio.js',
  './js/state.js',
  './js/data.js',
  './js/sutra-commentaries.js',
  './js/sutra-reader.js',
  './js/spatial-ui.js',
  './js/three-utils.js',
  './js/sculpt-3d.js',
  './js/scenes/hub-3d.js',
  './js/scenes/ban-do-kinh-3d.js',
  './js/scenes/banh-xe-luan-hoi-3d.js',
  './js/scenes/realms-lower.js',
  './js/scenes/realms-human.js',
  './js/scenes/realms-celestial.js',
  './js/scenes/coi-the-gioi-3d.js',
  './js/scenes/choi-de-ngo-3d.js',
  './js/scenes/canh-buom-3d.js',
  './js/scenes/cat-vo-thuong-3d.js',
  './js/scenes/man-hinh-hon-loan-3d.js',
  './js/scenes/chua-ti-hon-3d.js',
  './js/scenes/tieu-thua-3d.js',
  './js/scenes/dai-thua-tri-tue-3d.js',
  './js/scenes/dai-thua-hanh-nguyen-3d.js',
  './js/scenes/tieu-thua-mo-rong-1-3d.js',
  './js/scenes/tieu-thua-mo-rong-2-3d.js',
  './js/scenes/dai-thua-mo-rong-1-3d.js',
  './js/scenes/dai-thua-mo-rong-2-3d.js',
  './js/app.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE_NAME).then(function (cache) { return cache.addAll(ASSETS); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).then(function (resp) {
      if (resp && resp.status === 200) {
        var clone = resp.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, clone); });
      }
      return resp;
    }).catch(function () {
      return caches.match(event.request);
    })
  );
});
