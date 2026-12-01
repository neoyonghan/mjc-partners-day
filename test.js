// Build-time checks for the text logic behind the 식순지 and 상장. build.js runs this; a failure stops the deploy.
// The functions are taken from the page itself (top-level `const name=` declarations), so the test always checks what ships.
const assert = require('assert');

module.exports = html => {
  const names = ['esc', 'isSt', 'AK', 'kindOf', 'rowsText', 'parseRows', 'fillT', 'glyphs', 'whoHtml'];
  const src = names.map(n => {
    const m = html.match(new RegExp('^const ' + n + '=.*(\\r?\\n[ \\t].*)*', 'm'));
    if (!m) throw new Error('test: const ' + n + ' not found in index.html');
    return m[0];
  }).join('\n');
  const f = new Function(src + ';return{' + names.join(',') + '}')();
  const eq = assert.deepStrictEqual;

  // 식순: "시간 | 순서 | 설명", leading * = highlighted; text -> rows -> text keeps everything
  const rows = [['09:30', '등록', 'QR 확인', false], ['10:10', '총장 특강 「터널형 인간」', '권두승 총장', true], ['10:00', '개회', '', false]];
  eq(f.parseRows(f.rowsText(rows)), rows);
  eq(f.parseRows('* 14:00 | 폐회'), [['14:00', '폐회', '', true]]);
  eq(f.parseRows('중식'), [['', '중식', '', false]]);
  eq(f.parseRows('12:20 | 시상 | 우수교원 | 기념 촬영'), [['12:20', '시상', '우수교원 | 기념 촬영', false]]);
  eq(f.parseRows('\n  \n'), []);

  // award kind: explicit kind wins; rows marked before kinds existed fall back by track
  eq(f.kindOf({ award: true, awardKind: 'growth', type: 'etc' }), 'growth');
  eq(f.kindOf({ award: true, type: 'faculty' }), 'faculty');
  eq(f.kindOf({ award: true, type: 'premium' }), 'industry');
  eq(f.kindOf({ award: false, awardKind: 'faculty', type: 'faculty' }), '');

  // 상장 placeholders: empty 직위 leaves no stray space; unknown placeholders stay as typed
  const c = { kinds: { industry: { name: '산학협력 우수기업상' } } };
  const p = { org: '㈜디에이블', name: '소지영', position: '', rep: true, dept: '' };
  eq(f.fillT('{기관}\n{직위} {성명}', p, 'industry', c), '㈜디에이블\n소지영');
  eq(f.fillT('{상} {없는칸}', p, 'industry', c), '산학협력 우수기업상 {없는칸}');

  // 수상자 표기: one-word line spreads letter by letter, "(주)" stays whole, the name is marked larger, markup is escaped
  const spans = h => (h.match(/<span[^>]*>.*?<\/span>/g) || []);
  eq(spans(f.whoHtml('명지전문대학')).length, 6);
  eq(spans(f.whoHtml('새한항업(주)')).map(x => x.replace(/<[^>]+>/g, '')), ['새', '한', '항', '업', '(주)']);
  const who = f.whoHtml(f.fillT('대표 {성명}', { ...p, name: '김여일, 김기윤' }, 'industry', c, true));
  assert.ok(who.includes('<span class="nm">김여일, 김기윤</span>'), who);
  assert.ok(!f.whoHtml('<b>x</b>').includes('<b>'), 'whoHtml must escape');
};
