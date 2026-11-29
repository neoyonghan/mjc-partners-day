// Vercel build: writes public/index.html (+ public/assets).
// Git deploys copy index.html; direct uploads may send a gzip+base64 page.b64 instead.
const fs = require('fs'), zlib = require('zlib');
fs.mkdirSync('public', { recursive: true });
const html = fs.existsSync('page.b64')
  ? zlib.gunzipSync(Buffer.from(fs.readFileSync('page.b64', 'utf8').trim(), 'base64'))
  : fs.readFileSync('index.html');
fs.writeFileSync('public/index.html', html);
if (fs.existsSync('assets')) fs.cpSync('assets', 'public/assets', { recursive: true });
