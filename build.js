// Vercel build: writes public/index.html, public/admin.html (+ font, assets).
// Git deploys copy index.html; direct uploads may send a gzip+base64 page.b64 instead.
const fs = require('fs'), zlib = require('zlib');
fs.mkdirSync('public', { recursive: true });
const html = (fs.existsSync('page.b64')
  ? zlib.gunzipSync(Buffer.from(fs.readFileSync('page.b64', 'utf8').trim(), 'base64'))
  : fs.readFileSync('index.html')).toString('utf8');
require('./test.js')(html);  // stops the build when the 식순/상장 text logic breaks
fs.writeFileSync('public/index.html', html);

// admin-only page made from the same source: only the admin panel shows. The sign-up parts stay in the DOM
// (hidden) because the shared script binds to their elements; 대리 등록 happens on the sign-up page instead.
const ADMIN = [
  ['<title>PARTNERS DAY 2027 사전 접수</title>', '<title>PARTNERS DAY 2027 관리자</title>'],
  ['<div class="seatbar">', '<div class="seatbar" hidden>'],
  ['<header class="hero band">', '<header class="hero band" hidden>'],
  ['<main class="main band" id="apply">', '<main class="main band" id="apply" hidden>'],
  ['<h2>운영진 접수 현황 <span class="help">(관리자에게만 보입니다)</span></h2>', '<h2>PARTNERS DAY 2027 관리자</h2>'],
  ['이 상태에서 위 신청서를 쓰면 기간 · 정원과 관계없이 대리 등록됩니다.', '대리 등록은 사전 접수 페이지에서 이 계정으로 로그인한 채 신청서를 쓰면 됩니다 (기간 · 정원과 관계없이 등록).'],
  ['.anav{position:sticky;top:46px', '.anav{position:sticky;top:0'],
  ["const wantAdmin=new URLSearchParams(location.search).has('admin');", 'const wantAdmin=true;'],
  ["location.href=location.pathname+'?admin'", 'location.reload()'],
];
let admin = html;
for (const [from, to] of ADMIN) {
  // fail the build instead of shipping a half-converted admin page when index.html changes
  if (admin.split(from).length !== 2) throw new Error('admin build: expected exactly one "' + from + '"');
  admin = admin.replace(from, () => to);
}
fs.writeFileSync('public/admin.html', admin);

fs.copyFileSync('PretendardVariable.woff2', 'public/PretendardVariable.woff2');
if (fs.existsSync('assets')) fs.cpSync('assets', 'public/assets', { recursive: true });
