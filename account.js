// Nadaku account: sign-in and progress sync between devices.
// The app keeps working without an account and without a network; an account only adds a copy on the server
// (server/worker.js) that every signed-in device merges with.
const ACCOUNT_API = "https://nadaku-sync.juwenmondial.workers.dev";
const ACCOUNT_KEY = "nadaku.account";
const ACCOUNT_ROUNDS = 600000;
const ACCOUNT_SYNC_DELAY = 4000;
const ACCOUNT_SYNC_MIN_GAP = 30000;
const ACCOUNT_NAME_PATTERN = /^[a-z0-9][a-z0-9._@+-]{2,63}$/;
const ACCOUNT_PASSWORD_MIN = 8;
const ACCOUNT_LOG_MAX = 20000;
const ACCOUNT_TONE_LOG_MAX = 3000;
const ACCOUNT_ATTEMPTS_MAX = 20;

const ACCOUNT_STRINGS = {
  id: {
    title: "Akun",
    guestLead: "Masuk agar progres tersimpan dan sama di ponsel dan komputer. Tanpa akun, Nadaku tetap berjalan dan progres hanya ada di perangkat ini.",
    signIn: "Masuk", signUp: "Daftar", haveAccount: "Sudah punya akun? Masuk",
    name: "Nama pengguna atau email", password: "Kata sandi", newPassword: "Kata sandi baru", currentPassword: "Kata sandi sekarang",
    showPassword: "Tampilkan kata sandi", forgot: "Lupa kata sandi?", back: "Kembali",
    nameHint: "3 sampai 64 karakter: huruf, angka, titik, garis, @",
    passwordHint: "Minimal 8 karakter. Email tidak dikirim, jadi simpan kode pemulihan yang muncul setelah mendaftar.",
    recoveryCode: "Kode pemulihan", resetPassword: "Atur ulang kata sandi",
    recoveryTitle: "Simpan kode pemulihan ini",
    recoveryBody: "Hanya kode ini yang bisa mengatur ulang kata sandi kalau kamu lupa. Kode tidak akan ditampilkan lagi.",
    copy: "Salin", copied: "Tersalin", saved: "Sudah saya simpan",
    linkDevice: "Masuk di perangkat lain", useCode: "Masuk dengan kode", linkCode: "Kode 6 angka",
    linkTitle: "Kode untuk perangkat lain",
    linkBody: "Di perangkat lain buka Profil, pilih Masuk dengan kode, lalu ketik nama pengguna {name} dan kode ini. Berlaku 10 menit dan hanya sekali pakai. Kata sandi tidak diperlukan.",
    linkLead: "Di perangkat yang sudah masuk, buka Profil dan pilih Masuk di perangkat lain. Ketik kode yang muncul di sana. Kata sandi tidak diperlukan.",
    signedInAs: "Masuk sebagai", syncNow: "Sinkronkan sekarang", signOut: "Keluar",
    changePassword: "Ganti kata sandi", deleteAccount: "Hapus akun", save: "Simpan",
    deleteLead: "Akun dan salinan progres di server dihapus. Progres di perangkat ini tetap ada. Ketik kata sandi untuk melanjutkan.",
    signOutNote: "Progres tetap ada di perangkat ini setelah keluar.",
    syncedAt: "Tersinkron", neverSynced: "Belum tersinkron", syncing: "Menyinkronkan", waiting: "Menunggu koneksi", devices: "perangkat masuk",
    working: "Sebentar",
    errName: "Nama pengguna harus 3 sampai 64 karakter: huruf, angka, titik, garis atau @.",
    errPassword: "Kata sandi minimal 8 karakter.",
    errPasswordIsName: "Kata sandi tidak boleh sama dengan nama pengguna.",
    errTaken: "Nama itu sudah dipakai. Pilih nama lain atau masuk.",
    errLogin: "Nama pengguna atau kata sandi salah.",
    errRecovery: "Nama pengguna atau kode pemulihan salah.",
    errCode: "Nama pengguna atau kode salah, atau kodenya sudah tidak berlaku.",
    errCodeFormat: "Kodenya 6 angka.",
    errLimited: "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.",
    errOffline: "Tidak ada koneksi ke server. Coba lagi saat online.",
    errServer: "Server sedang bermasalah. Coba lagi nanti.",
    errTooLarge: "Progres terlalu besar untuk disinkronkan.",
    errExpired: "Sesi berakhir. Masuk lagi untuk melanjutkan sinkronisasi.",
    okSignedIn: "Berhasil masuk. Progres disinkronkan.", okSignedOut: "Kamu sudah keluar.", okPassword: "Kata sandi diganti. Perangkat lain dikeluarkan.",
    okDeleted: "Akun dihapus.", okSynced: "Progres tersinkron.",
    otherOwner: "Progres di perangkat ini milik akun {owner}. Ganti dengan progres akun {name}?",
    privacy: "Yang disimpan di server: nama pengguna dan progres belajarmu. Kata sandi tidak pernah dikirim dalam bentuk asli.",
  },
  en: {
    title: "Account",
    guestLead: "Sign in to keep your progress and have the same progress on your phone and computer. Without an account Nadaku still works and progress stays on this device only.",
    signIn: "Sign in", signUp: "Create account", haveAccount: "Already have an account? Sign in",
    name: "Username or email", password: "Password", newPassword: "New password", currentPassword: "Current password",
    showPassword: "Show password", forgot: "Forgot password?", back: "Back",
    nameHint: "3 to 64 characters: letters, digits, dot, dash, @",
    passwordHint: "At least 8 characters. No email is sent, so keep the recovery code shown after you create the account.",
    recoveryCode: "Recovery code", resetPassword: "Reset password",
    recoveryTitle: "Keep this recovery code",
    recoveryBody: "Only this code can reset your password if you forget it. It will not be shown again.",
    copy: "Copy", copied: "Copied", saved: "I have saved it",
    linkDevice: "Sign in on another device", useCode: "Sign in with a code", linkCode: "6-digit code",
    linkTitle: "Code for your other device",
    linkBody: "On the other device open Profile, choose Sign in with a code, then type the username {name} and this code. It works for 10 minutes and only once. No password is needed.",
    linkLead: "On a device that is already signed in, open Profile and choose Sign in on another device. Type the code shown there. No password is needed.",
    signedInAs: "Signed in as", syncNow: "Sync now", signOut: "Sign out",
    changePassword: "Change password", deleteAccount: "Delete account", save: "Save",
    deleteLead: "The account and the server copy of your progress are deleted. Progress on this device stays. Type your password to continue.",
    signOutNote: "Progress stays on this device after you sign out.",
    syncedAt: "Synced", neverSynced: "Not synced yet", syncing: "Syncing", waiting: "Waiting for a connection", devices: "devices signed in",
    working: "One moment",
    errName: "The username must be 3 to 64 characters: letters, digits, dot, dash or @.",
    errPassword: "The password must be at least 8 characters.",
    errPasswordIsName: "The password cannot be the same as the username.",
    errTaken: "That name is taken. Pick another one or sign in.",
    errLogin: "Wrong username or password.",
    errRecovery: "Wrong username or recovery code.",
    errCode: "Wrong username or code, or the code is no longer valid.",
    errCodeFormat: "The code has 6 digits.",
    errLimited: "Too many tries. Try again in a few minutes.",
    errOffline: "No connection to the server. Try again when you are online.",
    errServer: "The server has a problem. Try again later.",
    errTooLarge: "Progress is too large to sync.",
    errExpired: "The session ended. Sign in again to keep syncing.",
    okSignedIn: "Signed in. Progress synced.", okSignedOut: "You are signed out.", okPassword: "Password changed. Other devices were signed out.",
    okDeleted: "Account deleted.", okSynced: "Progress synced.",
    otherOwner: "The progress on this device belongs to the account {owner}. Replace it with the progress of {name}?",
    privacy: "Stored on the server: your username and your study progress. Your password is never sent in its original form.",
  },
};

function at(key) {
  return (ACCOUNT_STRINGS[state.lang] || ACCOUNT_STRINGS.id)[key] ?? key;
}

// ---------- the signed-in record (kept apart from the progress, so exports never carry a session) ----------
// This is the page's first read of saved data (app.js reads second). It is timed: a kept start says when it was
// asked for and how long the answer took. Measured in the Windows app on 2026-12-09: two slow starts recorded a
// read of 0 seconds, because only the second read was timed.
const FIRST_READ_BEGAN = performance.now();
let account = accountLoad();
const FIRST_READ_MS = performance.now() - FIRST_READ_BEGAN;
let accountView = { mode: "signin", busy: false, error: "", recoveryCode: "", panel: "" };
let accountSyncing = false;
let accountSyncAgain = false;
let accountTimer = null;
let accountLastSync = 0;
// Tests replace this with a fake server.
let accountFetch = (url, options) => fetch(url, options);

function accountLoad() {
  try {
    const saved = JSON.parse(localStorage.getItem(ACCOUNT_KEY) || "null");
    return saved && saved.username && saved.token ? saved : null;
  } catch (error) {
    return null;
  }
}

function accountStore() {
  try {
    if (account) {
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
    } else {
      localStorage.removeItem(ACCOUNT_KEY);
    }
  } catch (error) {
    /* storage unavailable: the session lasts until the page closes */
  }
}

function accountApiBase() {
  const local = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  return (local && localStorage.getItem("nadaku.api")) || ACCOUNT_API;
}

// ---------- password and transport ----------
function accountBase64Url(bytes) {
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// The password never leaves the device: only this derived key is sent.
async function accountDeriveKey(username, password, rounds = ACCOUNT_ROUNDS) {
  const encoder = new TextEncoder();
  const material = await crypto.subtle.importKey("raw", encoder.encode(password.normalize("NFKC")), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode("nadaku:v1:" + username), iterations: rounds },
    material,
    256
  );
  return accountBase64Url(new Uint8Array(bits));
}

async function accountRequest(method, path, body, token) {
  const headers = {};
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers.Authorization = "Bearer " + token;
  }
  let response;
  try {
    response = await accountFetch(accountApiBase() + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  } catch (error) {
    return { status: 0, data: { error: "offline" } };
  }
  let data = {};
  try {
    data = await response.json();
  } catch (error) {
    data = {};
  }
  return { status: response.status, data };
}

function accountErrorText(answer) {
  const byCode = {
    offline: "errOffline", name_taken: "errTaken", invalid_login: "errLogin", invalid_recovery: "errRecovery",
    rate_limited: "errLimited", bad_username: "errName", too_large: "errTooLarge", unauthorized: "errExpired", invalid_code: "errCode",
  };
  return at(byCode[answer.data && answer.data.error] || "errServer");
}

async function accountEncode(value) {
  const json = JSON.stringify(value);
  if (typeof CompressionStream !== "function") {
    return { enc: "json", blob: json };
  }
  const stream = new Blob([json]).stream().pipeThrough(new CompressionStream("gzip"));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 32768) {
    binary += String.fromCharCode.apply(null, bytes.subarray(offset, offset + 32768));
  }
  return { enc: "gzip-b64", blob: btoa(binary) };
}

async function accountDecode(enc, blob) {
  if (enc === "json") {
    return JSON.parse(blob);
  }
  const bytes = Uint8Array.from(atob(blob), (char) => char.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return JSON.parse(await new Response(stream).text());
}

// ---------- merging two copies of the progress ----------
function accountStable(value) {
  if (Array.isArray(value)) {
    return "[" + value.map(accountStable).join(",") + "]";
  }
  if (value && typeof value === "object") {
    return "{" + Object.keys(value).sort().map((key) => JSON.stringify(key) + ":" + accountStable(value[key])).join(",") + "}";
  }
  return JSON.stringify(value === undefined ? null : value);
}

function accountMaxMap(left = {}, right = {}) {
  const merged = { ...left };
  for (const [key, value] of Object.entries(right || {})) {
    merged[key] = Math.max(Number(merged[key]) || 0, Number(value) || 0);
  }
  return merged;
}

// Rows that start with a time stamp (review log, tone log): keep every different row once, oldest first.
function accountMergeRows(left = [], right = [], limit) {
  const seen = new Map();
  for (const row of [...(left || []), ...(right || [])]) {
    seen.set(JSON.stringify(row), row);
  }
  return [...seen.values()].sort((a, b) => a[0] - b[0]).slice(-limit);
}

function accountMergeAttempts(left = [], right = []) {
  const seen = new Map();
  for (const attempt of [...(left || []), ...(right || [])]) {
    seen.set(`${attempt.date}:${attempt.level}:${attempt.total}`, attempt);
  }
  const sorted = [...seen.values()].sort((a, b) => a.date - b.date);
  // The exam page keeps its last full mocks next to the last 20 attempts; the merge keeps the same ones.
  return typeof keepExamAttempts === "function" ? keepExamAttempts(sorted) : sorted.slice(-ACCOUNT_ATTEMPTS_MAX);
}

// The 3.0 course: per lesson the better mark, and the later run as the last one.
function accountMergeCourse3(left = {}, right = {}) {
  const merged = {};
  for (const level of new Set([...Object.keys(left || {}), ...Object.keys(right || {})])) {
    merged[level] = { ...((left || {})[level] || {}) };
    for (const [id, mark] of Object.entries((right || {})[level] || {})) {
      const mine = merged[level][id];
      merged[level][id] = !mine ? mark : {
        ...((mark.at || 0) >= (mine.at || 0) ? mark : mine),
        n: Math.max(mine.n || 0, mark.n || 0), best: Math.max(mine.best || 0, mark.best || 0),
      };
    }
  }
  return merged;
}

// Per word, the copy that was reviewed last is the true one.
function accountMergeCards(left = {}, right = {}) {
  const merged = { ...left };
  for (const [hanzi, card] of Object.entries(right || {})) {
    const mine = merged[hanzi];
    if (!mine || (card.last || 0) > (mine.last || 0) || ((card.last || 0) === (mine.last || 0) && (card.reps || 0) > (mine.reps || 0))) {
      merged[hanzi] = card;
    }
  }
  return merged;
}

function accountMergeTallies(left = {}, right = {}) {
  const merged = {};
  for (const key of new Set([...Object.keys(left || {}), ...Object.keys(right || {})])) {
    const a = (left || {})[key] || [0, 0];
    const b = (right || {})[key] || [0, 0];
    merged[key] = b[0] + b[1] > a[0] + a[1] ? b : a;
  }
  return merged;
}

// Merges the progress of two devices. Running it twice, or in either order, gives the same result.
// - A reset on one device (higher epoch) replaces the other copy completely.
// - Study records are combined: latest review per word, every log row once, best scores, most XP per day.
// - Settings and the place in a course come from the copy that was changed last.
// - XP is a running count. With `base` (the XP this device had at its last sync) the XP earned here since then
//   is added on top of the other copy; without it the larger count per day is kept, which never counts twice.
// The mistake notebook: per question, the entry touched last wins (a cleared entry is an entry too).
function accountMergeMistakes(a, b) {
  const merged = { ...(a || {}) };
  for (const [id, entry] of Object.entries(b || {})) {
    if (!merged[id] || (entry.at || 0) > (merged[id].at || 0)) {
      merged[id] = entry;
    }
  }
  return merged;
}

// The history of answered exam questions ({ level: { question: [minute, right] } }): per question the later answer
// wins; of two answers in the same minute the wrong one stays, so the question comes back sooner rather than later.
function accountMergeSeen(a, b) {
  const merged = {};
  for (const level of new Set([...Object.keys(a || {}), ...Object.keys(b || {})])) {
    merged[level] = { ...((a || {})[level] || {}) };
    for (const [id, record] of Object.entries((b || {})[level] || {})) {
      const mine = merged[level][id];
      if (!mine || record[0] > mine[0] || (record[0] === mine[0] && record[1] < mine[1])) {
        merged[level][id] = record;
      }
    }
  }
  return merged;
}

function mergeStates(local, remote, base = null) {
  const localEpoch = local.epoch || 0;
  const remoteEpoch = remote.epoch || 0;
  if (localEpoch !== remoteEpoch) {
    return localEpoch > remoteEpoch ? local : remote;
  }
  const remoteIsNewer = (remote.touched || 0) > (local.touched || 0);
  const newer = remoteIsNewer ? remote : local;
  const older = remoteIsNewer ? local : remote;
  const merged = { ...older, ...newer };

  merged.cards = accountMergeCards(local.cards, remote.cards);
  merged.log = accountMergeRows(local.log, remote.log, ACCOUNT_LOG_MAX);
  merged.toneLog = accountMergeRows(local.toneLog, remote.toneLog, ACCOUNT_TONE_LOG_MAX);
  merged.days = accountMaxMap(local.days, remote.days);
  let earnedHere = 0;
  if (base) {
    for (const [day, value] of Object.entries(local.days || {})) {
      const gain = (Number(value) || 0) - (Number((base.days || {})[day]) || 0);
      if (gain > 0) {
        merged.days[day] = Math.max(merged.days[day], (Number((remote.days || {})[day]) || 0) + gain);
      }
    }
    earnedHere = Math.max(0, (local.xp || 0) - (base.xp || 0));
  }
  const dayTotal = Object.values(merged.days).reduce((sum, value) => sum + value, 0);
  merged.xp = Math.max(local.xp || 0, (remote.xp || 0) + earnedHere, dayTotal);
  merged.tones = accountMergeTallies(local.tones, remote.tones);
  merged.mirror = accountMergeTallies(local.mirror, remote.mirror);
  merged.talkBest = accountMaxMap(local.talkBest, remote.talkBest);
  merged.examBest = accountMaxMap(local.examBest, remote.examBest);
  merged.quizBest = accountMaxMap(local.quizBest, remote.quizBest);
  merged.examAttempts = accountMergeAttempts(local.examAttempts, remote.examAttempts);
  if (local.mistakes || remote.mistakes) {
    merged.mistakes = accountMergeMistakes(local.mistakes, remote.mistakes);
  }
  if (local.examSeen || remote.examSeen) {
    merged.examSeen = accountMergeSeen(local.examSeen, remote.examSeen);
  }
  merged.hskkAttempts = accountMergeAttempts(local.hskkAttempts, remote.hskkAttempts);
  merged.badges = [...new Set([...(older.badges || []), ...(newer.badges || [])].map((badge) => JSON.stringify(badge)))].map((badge) => JSON.parse(badge));
  merged.activity = { ...(older.activity || {}), ...(newer.activity || {}) };
  if (older.course || newer.course) {
    merged.course = { ...(older.course || {}), ...(newer.course || {}) };
    merged.course.best = accountMaxMap((older.course || {}).best, (newer.course || {}).best);
    if ((older.course || {}).gen || (newer.course || {}).gen) {
      merged.course.gen = accountMaxMap((older.course || {}).gen, (newer.course || {}).gen);
    }
    merged.course.texts = { ...((older.course || {}).texts || {}), ...((newer.course || {}).texts || {}) };
  }
  if (local.course3 || remote.course3) {
    merged.course3 = accountMergeCourse3(local.course3, remote.course3);
  }
  // The speaking course: the same shape of marks (level, part, mark), and when each speaking item was last practised.
  if (local.hskkCourse || remote.hskkCourse) {
    merged.hskkCourse = accountMergeCourse3(local.hskkCourse, remote.hskkCourse);
  }
  if (local.hskkSeen || remote.hskkSeen) {
    merged.hskkSeen = accountMaxMap(local.hskkSeen, remote.hskkSeen);
  }
  // The marks of the syllabus flashcards, { level: { known, unknown } }: per level, the copy changed last wins,
  // so the marks of a level that only the other device has studied are kept.
  if (older.syl || newer.syl) {
    merged.syl = { ...(older.syl || {}), ...(newer.syl || {}) };
  }
  // Grammar practice, { point: [last answer, times asked] }: per point, the copy changed last wins.
  if (older.gram6 || newer.gram6) {
    merged.gram6 = { ...(older.gram6 || {}), ...(newer.gram6 || {}) };
  }
  // The official sample papers: the results of both devices (the copy changed last when both hold the same one), and per
  // level the answer sheet changed last. A sheet that was finished on one device does not come back from the other.
  if (local.officialRuns || remote.officialRuns) {
    const runs = new Map();
    for (const run of [...(older.officialRuns || []), ...(newer.officialRuns || [])]) {
      const id = `${run.level}|${run.date}`;
      if (!runs.has(id) || (run.saved || 0) >= (runs.get(id).saved || 0)) {
        runs.set(id, run);
      }
    }
    merged.officialRuns = [...runs.values()].sort((a, b) => a.date - b.date).slice(-12);
  }
  if (local.officialDrafts || remote.officialDrafts) {
    merged.officialDrafts = {};
    for (const level of new Set([...Object.keys(older.officialDrafts || {}), ...Object.keys(newer.officialDrafts || {})])) {
      const mine = (newer.officialDrafts || {})[level];
      const theirs = (older.officialDrafts || {})[level];
      const pick = !mine ? theirs : !theirs ? mine : (theirs.saved || 0) > (mine.saved || 0) ? theirs : mine;
      if (!(merged.officialRuns || []).some((run) => run.level === level && run.started === pick.at)) {
        merged.officialDrafts[level] = pick;
      }
    }
  }
  merged.onboarded = Boolean(local.onboarded || remote.onboarded);
  merged.touched = Math.max(local.touched || 0, remote.touched || 0);
  if (localEpoch) {
    merged.epoch = localEpoch;
  } else {
    delete merged.epoch;
  }
  if (!merged.examAttempts.length && !local.examAttempts && !remote.examAttempts) {
    delete merged.examAttempts;
  }
  if (!merged.hskkAttempts.length && !local.hskkAttempts && !remote.hskkAttempts) {
    delete merged.hskkAttempts;
  }
  if (!merged.toneLog.length && !local.toneLog && !remote.toneLog) {
    delete merged.toneLog;
  }
  if (!Object.keys(merged.quizBest).length && !local.quizBest && !remote.quizBest) {
    delete merged.quizBest;
  }
  if (!Object.keys(merged.activity).length && !local.activity && !remote.activity) {
    delete merged.activity;
  }
  return merged;
}

// Puts a merged copy in place without counting as a new change.
function accountApplyState(merged) {
  for (const key of Object.keys(state)) {
    delete state[key];
  }
  Object.assign(state, defaultState(), merged);
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch (error) {
    /* storage unavailable */
  }
}

// ---------- sync ----------
// options.adopt: first sync after signing in, the account's settings win over this device's.
// options.replace: this device's progress belongs to someone else and is dropped.
async function accountSync(options = {}) {
  if (!account) {
    return "signed-out";
  }
  if (accountSyncing) {
    accountSyncAgain = true;
    return "busy";
  }
  accountSyncing = true;
  accountRefreshStatus();
  let outcome = "offline";
  try {
    for (let attempt = 0; attempt < 3 && account; attempt += 1) {
      const got = await accountRequest("GET", "/v1/state", undefined, account.token);
      if (got.status === 401) {
        account = null;
        accountStore();
        outcome = "expired";
        break;
      }
      if (got.status !== 200) {
        outcome = got.status === 0 ? "offline" : "error";
        break;
      }
      const remote = got.data.blob ? await accountDecode(got.data.enc, got.data.blob) : null;
      const before = accountStable(state);
      let merged = { ...state };
      if (remote && options.replace) {
        merged = { ...remote };
      } else if (remote) {
        // Progress made before signing in joins the account whatever resets the account has seen.
        const mine = options.adopt ? { ...state, touched: 0, epoch: state.owner ? state.epoch : remote.epoch } : state;
        // Guest progress is all new to the account, so its XP is added. Progress that already carries this
        // account's name (signing in again on the same device) has no known base and is never added twice.
        const base = options.adopt && attempt === 0 ? (state.owner ? null : { days: {}, xp: 0 }) : account.base || null;
        merged = { ...mergeStates(mine, remote, base) };
        merged.touched = Math.max(merged.touched || 0, state.touched || 0, remote.touched || 0);
      }
      merged.owner = account.username;
      if (accountStable(merged) !== before) {
        accountApplyState(merged);
        outcome = "changed";
      } else {
        outcome = "same";
      }
      if (remote) {
        // From here on this device holds everything the server copy had, so XP is counted from that copy.
        account.base = { days: { ...(remote.days || {}) }, xp: remote.xp || 0 };
        accountStore();
      }
      let version = got.data.version;
      // What is about to be sent. Study can continue while the upload runs, and those changes wait for the next sync.
      const sentTouched = state.touched || 0;
      if (!remote || accountStable(state) !== accountStable(remote)) {
        const sentBase = { days: { ...(state.days || {}) }, xp: state.xp || 0 };
        const packed = await accountEncode(state);
        const put = await accountRequest("PUT", "/v1/state", { baseVersion: got.data.version, enc: packed.enc, blob: packed.blob }, account.token);
        if (put.status === 409) {
          continue;
        }
        if (put.status !== 200) {
          outcome = put.status === 0 ? "offline" : put.status === 413 ? "too-large" : "error";
          break;
        }
        if (!account) {
          break;
        }
        version = put.data.version;
        account.base = sentBase;
      }
      account.version = version;
      account.syncedAt = Date.now();
      account.dirty = (state.touched || 0) !== sentTouched;
      accountStore();
      break;
    }
  } finally {
    accountSyncing = false;
    accountLastSync = Date.now();
  }
  accountRefreshStatus();
  if (accountSyncAgain && account) {
    accountSyncAgain = false;
    accountSchedule();
  }
  return outcome;
}

function accountSchedule(delay = ACCOUNT_SYNC_DELAY) {
  clearTimeout(accountTimer);
  accountTimer = setTimeout(() => {
    accountSyncInBackground();
  }, delay);
}

// Screens where fresh progress can be shown at once without interrupting a drill.
function accountCanRerender() {
  const name = (location.hash.slice(1) || "home").split("/")[0];
  return ["home", "me", "stats"].includes(name) && !document.querySelector("#account-card input:focus");
}

async function accountSyncInBackground() {
  let outcome = "error";
  try {
    outcome = await accountSync();
  } catch (error) {
    /* a damaged server copy or a browser without gzip support: keep studying, try again on the next change */
  }
  if (outcome === "changed" || outcome === "expired") {
    if (accountCanRerender()) {
      route();
    } else {
      updateTopbar();
    }
  }
  if (outcome === "expired") {
    toast(at("errExpired"));
  }
}

// Called by saveState() in app.js after every change.
function accountNoteChange() {
  if (!account || accountTestMode()) {
    return;
  }
  account.dirty = true;
  accountSchedule();
}

function accountTestMode() {
  return new URLSearchParams(location.search).has("test");
}

function accountInit() {
  if (accountTestMode()) {
    return;
  }
  const wake = () => {
    if (account && navigator.onLine !== false && Date.now() - accountLastSync > ACCOUNT_SYNC_MIN_GAP) {
      accountSyncInBackground();
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      wake();
    } else if (account && account.dirty) {
      accountSyncInBackground();
    }
  });
  window.addEventListener("online", wake);
  wake();
}

// ---------- screens (a card at the top of Settings) ----------
function accountDeviceName() {
  const agent = navigator.userAgent;
  const system = /Android/.test(agent) ? "Android" : /iPhone|iPad/.test(agent) ? "iOS" : /Windows/.test(agent) ? "Windows" : /Mac/.test(agent) ? "Mac" : "Web";
  const browser = /Edg\//.test(agent) ? "Edge" : /Chrome\//.test(agent) ? "Chrome" : /Firefox\//.test(agent) ? "Firefox" : /Safari\//.test(agent) ? "Safari" : "Browser";
  return `${system} ${browser}`;
}

function accountStatusText() {
  if (accountSyncing) {
    return at("syncing");
  }
  if (navigator.onLine === false) {
    return at("waiting");
  }
  if (!account || !account.syncedAt) {
    return at("neverSynced");
  }
  const when = new Date(account.syncedAt);
  const time = `${String(when.getHours()).padStart(2, "0")}:${String(when.getMinutes()).padStart(2, "0")}`;
  return `${at("syncedAt")} ${dateKey(account.syncedAt) === dateKey(Date.now()) ? time : dateKey(account.syncedAt) + " " + time}`;
}

function accountRefreshStatus() {
  const status = document.getElementById("account-status");
  if (status) {
    status.textContent = accountStatusText();
  }
}

function accountField(id, label, type, autocomplete, hint = "", inputmode = "") {
  return `
    <label class="ac-field" for="${id}"><span>${label}</span>
      <input id="${id}" type="${type}" autocomplete="${autocomplete}" autocapitalize="none" autocorrect="off" spellcheck="false" ${inputmode ? `inputmode="${inputmode}"` : ""} ${hint ? `aria-describedby="${id}-hint"` : ""}>
    </label>
    ${hint ? `<p class="sub small-text" id="${id}-hint">${hint}</p>` : ""}`;
}

function accountShowToggle() {
  return `<label class="ac-show"><input type="checkbox" id="ac-show"> ${at("showPassword")}</label>`;
}

function accountErrorHtml() {
  return `<p class="ac-error" id="ac-error" role="alert" ${accountView.error ? "" : "hidden"}>${esc(accountView.error)}</p>`;
}

function accountSubmitLabel(label) {
  return accountView.busy ? at("working") : label;
}

function accountCardHtml() {
  if (accountView.recoveryCode) {
    return `
      <div class="card ac-card" id="account-card">
        <h2>${at("recoveryTitle")}</h2>
        <p class="sub">${at("recoveryBody")}</p>
        <p class="ac-code" id="ac-code">${esc(accountView.recoveryCode)}</p>
        <div class="row">
          <button class="btn ghost small" id="ac-copy">${at("copy")}</button>
          <button class="btn small" id="ac-saved">${at("saved")}</button>
        </div>
      </div>`;
  }
  if (account) {
    const panels = {
      password: `
        <form id="ac-form" class="ac-form" data-action="password">
          ${accountField("ac-current", at("currentPassword"), "password", "current-password")}
          ${accountField("ac-new", at("newPassword"), "password", "new-password")}
          ${accountShowToggle()}
          ${accountErrorHtml()}
          <div class="row"><button class="btn small" type="submit" ${accountView.busy ? "disabled" : ""}>${accountSubmitLabel(at("save"))}</button>
          <button class="btn ghost small" type="button" data-ac-panel="">${at("back")}</button></div>
        </form>`,
      delete: `
        <form id="ac-form" class="ac-form" data-action="delete">
          <p class="sub">${at("deleteLead")}</p>
          ${accountField("ac-current", at("currentPassword"), "password", "current-password")}
          ${accountErrorHtml()}
          <div class="row"><button class="btn small" type="submit" ${accountView.busy ? "disabled" : ""}>${accountSubmitLabel(at("deleteAccount"))}</button>
          <button class="btn ghost small" type="button" data-ac-panel="">${at("back")}</button></div>
        </form>`,
      link: `
        <p class="ac-who"><b>${at("linkTitle")}</b></p>
        <p class="sub">${esc(at("linkBody").replace("{name}", account.username))}</p>
        <p class="ac-code" id="ac-link-code">${esc(accountView.linkCode || "")}</p>
        <div class="row"><button class="btn ghost small" type="button" data-ac-panel="">${at("back")}</button></div>`,
    };
    return `
      <div class="card ac-card" id="account-card">
        <h2>${at("title")}</h2>
        <p class="ac-who">${at("signedInAs")} <b>${esc(account.username)}</b></p>
        <p class="sub small-text" id="account-status" role="status">${accountStatusText()}</p>
        ${panels[accountView.panel] || `
          <div class="row">
            <button class="btn small" id="ac-sync">${at("syncNow")}</button>
            <button class="btn ghost small" id="ac-signout">${at("signOut")}</button>
          </div>
          <p class="sub small-text">${at("signOutNote")}</p>
          <div class="row">
            <button class="ac-link" type="button" id="ac-link-device">${at("linkDevice")}</button>
            <button class="ac-link" type="button" data-ac-panel="password">${at("changePassword")}</button>
            <button class="ac-link" type="button" data-ac-panel="delete">${at("deleteAccount")}</button>
          </div>`}
      </div>`;
  }
  const mode = accountView.mode;
  const submit = { signin: at("signIn"), signup: at("signUp"), recover: at("resetPassword"), link: at("useCode") }[mode];
  const withPassword = mode !== "link";
  return `
    <div class="card ac-card" id="account-card">
      <h2>${at("title")}</h2>
      <p class="sub">${at(withPassword ? "guestLead" : "linkLead")}</p>
      ${mode === "recover" || mode === "link" ? "" : `
        <div class="ac-tabs" role="group" aria-label="${at("title")}">
          <button type="button" class="btn small ${mode === "signin" ? "" : "ghost"}" data-ac-mode="signin" aria-pressed="${mode === "signin"}">${at("signIn")}</button>
          <button type="button" class="btn small ${mode === "signup" ? "" : "ghost"}" data-ac-mode="signup" aria-pressed="${mode === "signup"}">${at("signUp")}</button>
        </div>`}
      <form id="ac-form" class="ac-form" data-action="${mode}">
        ${accountField("ac-name", at("name"), "text", "username", mode === "signup" ? at("nameHint") : "")}
        ${mode === "recover" ? accountField("ac-recovery", at("recoveryCode"), "text", "off") : ""}
        ${withPassword ? "" : accountField("ac-link-input", at("linkCode"), "text", "one-time-code", "", "numeric")}
        ${withPassword ? accountField("ac-password", mode === "recover" ? at("newPassword") : at("password"), "password", mode === "signin" ? "current-password" : "new-password", mode === "signup" ? at("passwordHint") : "") : ""}
        ${withPassword ? accountShowToggle() : ""}
        ${accountErrorHtml()}
        <button class="btn block" type="submit" ${accountView.busy ? "disabled" : ""}>${accountSubmitLabel(submit)}</button>
      </form>
      <div class="row">
        ${mode === "signin" ? `<button class="ac-link" type="button" data-ac-mode="link">${at("useCode")}</button>` : ""}
        ${mode === "signin" ? `<button class="ac-link" type="button" data-ac-mode="recover">${at("forgot")}</button>` : ""}
        ${mode === "recover" || mode === "link" ? `<button class="ac-link" type="button" data-ac-mode="signin">${at("back")}</button>` : ""}
      </div>
      <p class="sub small-text">${at("privacy")}</p>
    </div>`;
}

function accountRedraw(keepName = "") {
  const card = document.getElementById("account-card");
  if (!card) {
    return;
  }
  card.outerHTML = accountCardHtml();
  accountBindCard();
  if (typeof syncNoteRefresh === "function") {
    syncNoteRefresh();
  }
  const name = document.getElementById("ac-name");
  if (name && keepName) {
    name.value = keepName;
  }
}

function accountFail(message, keepName) {
  accountView.busy = false;
  accountView.error = message;
  accountRedraw(keepName);
}

function accountCheckInputs(username, password, needsStrongPassword) {
  if (!ACCOUNT_NAME_PATTERN.test(username)) {
    return at("errName");
  }
  if (needsStrongPassword && password.length < ACCOUNT_PASSWORD_MIN) {
    return at("errPassword");
  }
  if (needsStrongPassword && password.toLowerCase() === username) {
    return at("errPasswordIsName");
  }
  return password ? "" : at("errPassword");
}

async function accountSubmit(action, fields) {
  try {
    await accountSubmitUnguarded(action, fields);
  } catch (error) {
    // For example a browser without Web Crypto (a page opened from a file instead of https).
    accountFail(at("errServer"), fields.name);
  }
}

async function accountSubmitUnguarded(action, fields) {
  const username = (fields.name || (account && account.username) || "").trim().toLowerCase();
  const strong = action !== "signin" && action !== "delete";
  const linkCode = (fields.code || "").replace(/\D/g, "");
  let problem = accountCheckInputs(username, action === "password" ? fields.next : fields.password, strong);
  if (action === "link") {
    problem = ACCOUNT_NAME_PATTERN.test(username) ? (linkCode.length === 6 ? "" : at("errCodeFormat")) : at("errName");
  }
  if (problem) {
    accountFail(problem, username);
    return;
  }
  const entering = action === "signin" || action === "signup" || action === "recover" || action === "link";
  // Progress of another account on this device is replaced, never mixed in. Ask before anything is sent.
  const replace = Boolean(entering && state.owner && state.owner !== username);
  if (replace && !confirm(at("otherOwner").replace("{owner}", state.owner).replace("{name}", username))) {
    return;
  }
  accountView.busy = true;
  accountView.error = "";
  accountRedraw(username);

  if (entering) {
    const body = { username, device: accountDeviceName() };
    if (action === "link") {
      body.code = linkCode;
    } else if (action === "recover") {
      body.recoveryCode = fields.recovery;
      body.newAuthKey = await accountDeriveKey(username, fields.password);
    } else {
      body.authKey = await accountDeriveKey(username, fields.password);
    }
    const answer = await accountRequest("POST", { signin: "/v1/login", signup: "/v1/signup", recover: "/v1/recover", link: "/v1/link/redeem" }[action], body);
    if (answer.status !== 200 && answer.status !== 201) {
      accountFail(accountErrorText(answer), username);
      return;
    }
    account = { username, token: answer.data.token, version: 0, syncedAt: 0, dirty: true };
    accountStore();
    accountView = { mode: "signin", busy: false, error: "", recoveryCode: answer.data.recoveryCode || "", panel: "" };
    const outcome = await accountSync({ adopt: action !== "signup", replace });
    toast(outcome === "offline" || outcome === "error" ? at("errOffline") : at("okSignedIn"));
    route();
    return;
  }

  const currentKey = await accountDeriveKey(username, fields.password);
  if (action === "password") {
    const answer = await accountRequest("POST", "/v1/password", { authKey: currentKey, newAuthKey: await accountDeriveKey(username, fields.next) }, account.token);
    if (answer.status !== 200) {
      accountFail(accountErrorText(answer));
      return;
    }
    accountView = { mode: "signin", busy: false, error: "", recoveryCode: "", panel: "" };
    toast(at("okPassword"));
    accountRedraw();
    return;
  }
  const answer = await accountRequest("DELETE", "/v1/account", { authKey: currentKey }, account.token);
  if (answer.status !== 200) {
    accountFail(accountErrorText(answer));
    return;
  }
  account = null;
  accountStore();
  delete state.owner;
  saveState();
  accountView = { mode: "signin", busy: false, error: "", recoveryCode: "", panel: "" };
  toast(at("okDeleted"));
  accountRedraw();
}

async function accountSignOut() {
  await accountSync();
  if (account) {
    await accountRequest("POST", "/v1/logout", {}, account.token);
  }
  account = null;
  accountStore();
  clearTimeout(accountTimer);
  accountView = { mode: "signin", busy: false, error: "", recoveryCode: "", panel: "" };
  toast(at("okSignedOut"));
  accountRedraw();
}

// Asks the server for a code that signs one more device in, and shows it.
async function accountShowLinkCode() {
  const answer = await accountRequest("POST", "/v1/link", {}, account.token);
  if (answer.status !== 200 || !/^\d{6}$/.test(answer.data.code || "")) {
    toast(accountErrorText(answer));
    return;
  }
  accountView = { ...accountView, panel: "link", linkCode: answer.data.code.slice(0, 3) + " " + answer.data.code.slice(3), error: "" };
  accountRedraw();
}

function accountBindCard() {
  const card = document.getElementById("account-card");
  if (!card) {
    return;
  }
  card.querySelectorAll("[data-ac-mode]").forEach((button) => {
    button.onclick = () => {
      const name = document.getElementById("ac-name");
      accountView = { ...accountView, mode: button.dataset.acMode, error: "" };
      accountRedraw(name ? name.value : "");
    };
  });
  card.querySelectorAll("[data-ac-panel]").forEach((button) => {
    button.onclick = () => {
      accountView = { ...accountView, panel: button.dataset.acPanel, error: "" };
      accountRedraw();
    };
  });
  const show = document.getElementById("ac-show");
  if (show) {
    show.onchange = () => {
      card.querySelectorAll("#ac-password, #ac-current, #ac-new").forEach((input) => {
        input.type = show.checked ? "text" : "password";
      });
    };
  }
  const form = document.getElementById("ac-form");
  if (form) {
    form.onsubmit = (event) => {
      event.preventDefault();
      if (accountView.busy) {
        return;
      }
      const value = (id) => (document.getElementById(id) ? document.getElementById(id).value : "");
      accountSubmit(form.dataset.action, {
        name: value("ac-name"),
        password: value("ac-password") || value("ac-current"),
        next: value("ac-new"),
        recovery: value("ac-recovery"),
        code: value("ac-link-input"),
      });
    };
  }
  const copy = document.getElementById("ac-copy");
  if (copy) {
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(accountView.recoveryCode);
        copy.textContent = at("copied");
      } catch (error) {
        const range = document.createRange();
        range.selectNodeContents(document.getElementById("ac-code"));
        getSelection().removeAllRanges();
        getSelection().addRange(range);
      }
    };
    document.getElementById("ac-saved").onclick = () => {
      accountView.recoveryCode = "";
      accountRedraw();
    };
  }
  const sync = document.getElementById("ac-sync");
  if (sync) {
    sync.onclick = async () => {
      const outcome = await accountSync();
      const failed = { offline: "errOffline", error: "errServer", "too-large": "errTooLarge", expired: "errExpired" }[outcome];
      toast(at(failed || "okSynced"));
      route();
    };
    document.getElementById("ac-signout").onclick = accountSignOut;
  }
  const linkDevice = document.getElementById("ac-link-device");
  if (linkDevice) {
    linkDevice.onclick = accountShowLinkCode;
  }
}
