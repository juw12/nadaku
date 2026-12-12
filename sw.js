// Offline-first service worker. Core files are precached; audio and stroke files are cached the first time they are used.
// No step waits for the browser's cache without a limit. Measured in the Windows app on 2026-12-09: the cache stopped
// answering, the page waited for it, and the window stayed blank for 5.5 minutes while the network had every file in 3 seconds.
const CORE = "nadaku-core-v58";
const MEDIA = "nadaku-media-v2";
const CORE_FILES = [
  "./", "index.html", "styles.css", "app.js", "sprint.js", "skills.js", "words.js", "data.js", "sentences.js", "syllables.js", "indo.js", "tatoeba.js", "exam_ui.js", "exam_bank.js", "exam_guide.js", "exam_course3.js", "exam_answers.js", "hskk_ui.js", "guide.js", "course.js", "course_gen.js", "course_ui.js", "account.js", "exam.js", "exam_b.js", "exam_h3.js", "exam_h3_low.js", "exam_h3_high.js", "exam_h3_more.js", "hskk.js", "hskk3.js", "hskk_course.js", "exam_resources.js", "syllabus_data.js", "exam_syllabus.js", "exam_level.js", "exam_official.js", "exam_grammar.js", "dictation.js", "pictures.js", "manifest.json", "versions.json",
  "syllabus/hsk1.js", "syllabus/hsk2.js", "syllabus/hsk3.js", "syllabus/hsk4.js", "syllabus/hsk5.js", "syllabus/hsk6.js", "syllabus/hsk7-9.js",
  "icons/icon-192.png", "icons/icon-512.png",
  "fonts/source-sans-3-latin-400-normal.woff2", "fonts/source-sans-3-latin-600-normal.woff2", "fonts/source-sans-3-latin-ext-400-normal.woff2", "fonts/source-sans-3-latin-ext-600-normal.woff2", "fonts/source-serif-4-latin-600-normal.woff2", "fonts/source-serif-4-latin-ext-600-normal.woff2",
];
const CORE_URLS = new Set(CORE_FILES.map((file) => new URL(file, location.href).href));
const CACHE_WAIT_MS = 2000; // a look-up with no answer by then goes to the network
const CACHE_WAIT_AGAIN_MS = 200; // the wait while the cache is known to be slow, so one page load pays the long wait once
const SLOW_MEMORY_MS = 60000;
const INSTALL_WAIT_MS = 120000; // a cache that never answers must not hold a new version back for ever
const ACTIVATE_WAIT_MS = 3000;
const LATE = { late: true };
let cacheSlowUntil = 0;

// The promise's own answer, or LATE when it has none after `ms`.
function within(promise, ms) {
  return Promise.race([promise, new Promise((resolve) => setTimeout(() => resolve(LATE), ms))]);
}

self.addEventListener("install", (event) => {
  // cache: "reload" skips the browser's own copy (GitHub Pages lets it live 10 minutes), so a new cache never holds old files.
  const filled = caches.open(CORE)
    .then((cache) => cache.addAll(CORE_FILES.map((file) => new Request(file, { cache: "reload" }))));
  // A failed download still fails the install (the old version stays). Only a cache with no answer is not waited for.
  event.waitUntil(within(filled, INSTALL_WAIT_MS).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  const cleaned = caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CORE && k !== MEDIA).map((k) => caches.delete(k))));
  event.waitUntil(within(cleaned, ACTIVATE_WAIT_MS).then(() => self.clients.claim()));
});

// Cache first. A cache that is slow to answer loses to the network; with no network the cache is waited for after all.
function answer(request, cacheName, keep) {
  const lookup = caches.open(cacheName).then((cache) => cache.match(request));
  const fromNetwork = (store) => fetch(request).then((response) => {
    if (store && response.ok) {
      const copy = response.clone();
      caches.open(cacheName).then((cache) => cache.put(request, copy)).catch(() => {});
    }
    return response;
  });
  const wait = Date.now() < cacheSlowUntil ? CACHE_WAIT_AGAIN_MS : CACHE_WAIT_MS;
  return within(lookup.catch(() => undefined), wait).then((hit) => {
    if (hit === LATE) {
      cacheSlowUntil = Date.now() + SLOW_MEMORY_MS;
      return fromNetwork(false).catch((error) => lookup.then((late) => late || Promise.reject(error)));
    }
    return hit || fromNetwork(keep);
  });
}

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== location.origin) {
    return;
  }
  // Query parameters select client-side views; the HTML shell is always the same.
  if (event.request.mode === "navigate" && url.search) {
    url.search = "";
    url.hash = "";
    if (url.href === new URL("./", location.href).href || url.href === new URL("index.html", location.href).href) {
      event.respondWith(answer(new Request(url.href), CORE, true));
      return;
    }
  }
  const isMedia = url.pathname.includes("/audio/") || url.pathname.includes("/strokes/");
  // Media is kept the first time it is used. A core file missing from the cache (an install cut short) is kept too.
  event.respondWith(answer(event.request, isMedia ? MEDIA : CORE, isMedia || CORE_URLS.has(url.href)));
});
