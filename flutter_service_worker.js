'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "47c29eed76aa276f467bb0b72a0e89ab",
"assets/AssetManifest.bin.json": "26110ed55d5d0b5c4124317902d90901",
"assets/AssetManifest.json": "a123e2a81c19a0da686d47084a6f672d",
"assets/assets/fonts/MontserratAlternates-Bold.ttf": "dec15f4454da4c3dcdba85a36c9f9a37",
"assets/assets/fonts/MontserratAlternates-ExtraBold.ttf": "bb1218e7fc385a9bff7b79b2b096ab09",
"assets/assets/fonts/MontserratAlternates-Medium.ttf": "4c61e408402414f36f5c3a06ecc5915b",
"assets/assets/fonts/MontserratAlternates-Regular.ttf": "aed416691ba9afb1590d9ddf220f5996",
"assets/assets/fonts/MontserratAlternates-SemiBold.ttf": "049fdc5014564a1f21293fe11e108bcc",
"assets/assets/img_prod/combishort.jpg": "dcdc35b5806fc35f454af127c42a149b",
"assets/assets/img_prod/ensemble_jupe_top_sans_la_ceinture.jpg": "e3b2861afb06428469dd00dde29ab742",
"assets/assets/img_prod/ensemble_pantalon_chemisier-bleu.jpg": "74f59496924cb1e1fb567f7ae53a5290",
"assets/assets/img_prod/ensemble_pantalon_chemisier-rouge.jpg": "8b57b62c228777e134842054d6fa92f1",
"assets/assets/img_prod/ensemble_pantalon_top-rouge.jpg": "9f4d77ac4c28d324be5006fb840a9ff9",
"assets/assets/img_prod/ensemble_pantalon_top_noir.jpg": "f43fc0eaaa9c37f608a3448016694efc",
"assets/assets/img_prod/ensemble_pantalon_veston.jpg": "08533263a874e5af6b86e440ebddf1c6",
"assets/assets/img_prod/ensemble_patalon_top.jpg": "310ed03b9df0252589cce58726487b23",
"assets/assets/img_prod/ensemble_patalon_top_bleue.jpg": "9972317fc96a8b14f9412cc44a741e57",
"assets/assets/img_prod/ensemble_stretch.jpg": "593e6a08e067dc519bd0887f7bf203e5",
"assets/assets/img_prod/jupe_droite_en_jean.jpg": "9be6f90abdcc6ef708c3a52004fabb21",
"assets/assets/img_prod/jupe_gris_lourde.jpg": "121714e9b24d9dfc806af00ec4aa1bb9",
"assets/assets/img_prod/jupe_marron.jpg": "774907751027416233413d5f4bf38e35",
"assets/assets/img_prod/jupe_violette.jpg": "04245a7070b26c019eff5db342a7c8ad",
"assets/assets/img_prod/pantalon_bleu.jpg": "f62d84945f45ba95da91c418547b3f64",
"assets/assets/img_prod/pantalon_bleu_fonc%25C3%25A9.jpg": "eaeb99761aa9687302d15f2868b38221",
"assets/assets/img_prod/pantalon_bleu_nuit.jpg": "f9603b63fd6f6daa0081e5d8945e1721",
"assets/assets/img_prod/pantalon_gris_clair.jpg": "ccd0f0735230eddd1d25ae9e9e590a75",
"assets/assets/img_prod/pantalon_marron.jpg": "dec3bc7c90b919dac4e82aaea09ccf7e",
"assets/assets/img_prod/pantalon_noir.jpg": "677f662f03a18b42da05bbd2fee9c1b0",
"assets/assets/img_prod/pantalon_noir_a_rayure_blanche.jpg": "b63ef779ef957ce04f7621a6aa5dade7",
"assets/assets/img_prod/pantalon_rouge.jpg": "3d35d20df71bc6468a6261fbd659eb28",
"assets/assets/img_prod/pantalon_vert.jpg": "3185eeb08873923f53995548b0e80255",
"assets/assets/img_prod/pantalo_marron_fonc%25C3%25A9.jpg": "f3c99080d184df13eae88e894f6d9f9c",
"assets/assets/img_prod/patalon_bleu_clair.jpg": "f46f251e0e21cec3682552d37c14d739",
"assets/assets/img_prod/robe_a_design_a_carreaux.jpg": "956a66ff3abc04a2793907675666b7b7",
"assets/assets/img_prod/robe_bustier_blanc.jpg": "94d2bb53ec14d9b22f3a9a6cc723db55",
"assets/assets/img_prod/robe_cache_coeur_bleu.jpg": "653ccfe33e9f7dbc8bd99168bdd5bbad",
"assets/assets/img_prod/robe_chic_cache_coeur_bleu_nuit.jpg": "59c622395f04ea792328e3f944d30d07",
"assets/assets/img_prod/robe_coton_glac%25C3%25A9-rouge.jpg": "c74c1f58bf11063840258ca3bf7f1ed2",
"assets/assets/img_prod/robe_coton_stretch_rouge.jpg": "6814d17b6da9983cd1d32adef9670f5f",
"assets/assets/img_prod/robe_courte.jpg": "175122e2b57cbd4688ae6b8d07e1b395",
"assets/assets/img_prod/robe_crayon_noire.jpg": "0127a18370a5710d5104efd458384710",
"assets/assets/img_prod/robe_dentelle.jpg": "c764de1c77360ed2345a15343e8037ea",
"assets/assets/img_prod/robe_droite_bleue.jpg": "2f253a79b16d629f899b11b1abcbbedc",
"assets/assets/img_prod/robe_droite_stretch_rouge.jpg": "cb06e6c828b215e651b9b05b58d92d53",
"assets/assets/img_prod/robe_ens_soie_bleu.jpg": "760319e2a43e081bb010a1c7e6b1d049",
"assets/assets/img_prod/robe_en_a_motif.jpg": "434f3940f4f95c9fc3931aadc47e9815",
"assets/assets/img_prod/robe_en_lin_carrel%25C3%25A9e-bleu.jpg": "97dbefc2df806c64e236d568bdaab689",
"assets/assets/img_prod/robe_en_lin_rouge.jpg": "826dd9463f90298abba7c48c060fcf48",
"assets/assets/img_prod/robe_en_lin_verte.jpg": "fc3c52a2093e31ccd93b3275090132af",
"assets/assets/img_prod/robe_en_soie_a_noeud.jpg": "af7dece391610e87dac8a69d5c011f71",
"assets/assets/img_prod/robe_en_soie_fleurie.jpg": "5748e4d95c3a806853cc55b729ea9513",
"assets/assets/img_prod/robe_en_soie_full_rouge.jpg": "f3a57059b17d4ec0b8f541a9d2200d2e",
"assets/assets/img_prod/robe_en_soie_grise.jpg": "f0f806316351416d1eb7bcb260dcd96c",
"assets/assets/img_prod/robe_en_soie_marron.jpg": "01aae56d67c491ca751b2a8075450c30",
"assets/assets/img_prod/robe_en_soie_rouge.jpg": "d70053aea104a1e20cf0bf35a920653d",
"assets/assets/img_prod/robe_en_soie_rouge_fleurie.jpg": "4cbc350ca2a68f4fb6d55ed5307027da",
"assets/assets/img_prod/robe_en_soie_sans_ceinture-rouge.jpg": "74865100d3eae55a72dc2133a68e827f",
"assets/assets/img_prod/robe_escalier_bleue.jpg": "8c6ec035e7782871585a60ccbea85314",
"assets/assets/img_prod/robe_escalier_soie_bleue.jpg": "7a993c4f89459153e13309c3ba8ea72f",
"assets/assets/img_prod/robe_fluide.jpg": "25fd29c615cc95941b83b2e3e57764d0",
"assets/assets/img_prod/robe_fluide_bleue.jpg": "9e6ad9679fed8fee4ed09b2eb8a12ab0",
"assets/assets/img_prod/robe_fluide_rouge-noire.jpg": "d42d2c7efa45a8ed38ea11c85d9e51d1",
"assets/assets/img_prod/robe_fluide_stretch.jpg": "b10a04466b76cb409a58dfa78c6c908f",
"assets/assets/img_prod/robe_moulante.jpg": "b7b51bc23a643dde67cff4dc2bbf05be",
"assets/assets/img_prod/robe_tailleur_rouge.jpg": "1f0988ae4f893b1e34e50e6620fbb4e3",
"assets/assets/img_prod/robe_veste.jpg": "b098c3bc9e6a9ea189b985542455a9e2",
"assets/assets/img_prod/robe_volante_a-pois.jpg": "dd0f004c933bd25601c2eec76c5cb8ab",
"assets/assets/img_prod/robe_volante_bleu-gris.jpg": "80bcc6b7b1f757c86038d4649c5d73e9",
"assets/assets/img_prod/robe_volante_fleuri.jpg": "81ec07191b322e30cd57c383012a5cf1",
"assets/assets/img_prod/robe_volante_stretch-bleu-nuit.jpg": "af48b7ea75dd6b6dd0313e33a43e03b0",
"assets/assets/img_prod/robe_volante_stretch_noir-rouge.jpg": "83230de6657a29964c53b4e39ef72d90",
"assets/assets/img_utils/logo_modafripe.jpg": "2a9b05da15b2328ebdf7ef46d97abd9f",
"assets/FontManifest.json": "19636a771caedce7260df1e2cab6c9b5",
"assets/fonts/MaterialIcons-Regular.otf": "e7069dfd19b331be16bed984668fe080",
"assets/NOTICES": "0343f1df463c5aa176b5119b76a88ac6",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "b93248a553f9e8bc17f1065929d5934b",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b",
"favicon.png": "c2322f7d6f84c06ca015d016596b243e",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"flutter_bootstrap.js": "b52564f24e5d064ae5fff6f2b36a10f0",
"icons/Icon-192.png": "f4fa72ef3a167af2849314b36dab396b",
"icons/Icon-512.png": "0aba733a15dc17cc18e0141affc36815",
"icons/Icon-maskable-192.png": "f4fa72ef3a167af2849314b36dab396b",
"icons/Icon-maskable-512.png": "0aba733a15dc17cc18e0141affc36815",
"index.html": "a6c7060434781d8dbe9bd3ed9beca25a",
"/": "a6c7060434781d8dbe9bd3ed9beca25a",
"main.dart.js": "31c0a6721f5d6179d08d062b68dc7872",
"main.dart.mjs": "18e5abcd530adcda648bea1fd29ae970",
"main.dart.wasm": "a9eeff60268c673a868253106a9fe21e",
"manifest.json": "1022ee0f1f3b5bb8d49b5160245c9d28",
"version.json": "9a4b51865537dac3714b1f42728672b4",
"_redirects": "c62c109df475b368db5e075d5e2f0052"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"main.dart.wasm",
"main.dart.mjs",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
