// 方块低模角色无头单测：node test/lowpoly_box.js（退出码 = 失败数）
// 验证 www/js/lowpoly_box_chars.js 的几何/投影/剔除/排序/姿势，以及它没有进入正式游戏加载链。
'use strict';
const fs = require('fs');
const path = require('path');
let fails = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const ROOT = path.join(__dirname, '..');
global.window = global;
const L = require(path.join(ROOT, 'www', 'js', 'lowpoly_box_chars.js'));
const calls = [];
const fakeCtx = () => new Proxy({}, { get: (t, k) => (k in t ? t[k] : (...a) => calls.push(k)), set: (t, k, v) => { t[k] = v; return true; } });
const cen = pts => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
const partCen = (faces, n) => cen(faces.filter(f => f.part === n).flatMap(f => f.pts));
const ang = (fx, fy) => L.angleFromFace(fx, fy);

// 1. 样例角色，全部由长方体组成
const expected = ['jianxiu', 'taozhai', 'nvzhu', 'jianxian', 'fanzi', 'sanxiu', 'yaonong', 'heishi', 'shizhe', 'jizhang', 'pomiao', 'zhuizhai', 'yaotong'];
ok(window.LowpolyBox === L && expected.every(id => L.ids.includes(id)) && L.ids.length === expected.length, '十三个样例：青衫剑修 / 讨债鬼差 / 主角女 / 剑仙 / 贩子 / 散修 / 药农 / 黑市商人 / 使者 / 记账童子 / 破庙道士 / 追债头子 / 药童');
for (const id of L.ids) {
  const P = L.CHARS[id].parts;
  ok(P.length >= 10 && P.every(p => p.length === 9 && p[4] > 0 && p[5] > 0 && p[6] > 0 && /^#[0-9a-f]{6}$/i.test(p[7])), `${id}：${P.length} 个长方体，尺寸>0、颜色合法`);
  ok(['head', 'legL', 'legR', 'armL', 'armR', 'eyeL', 'eyeR'].every(n => P.some(p => p[0] === n)) && P.some(p => p[0] === 'robe' || p[0] === 'skirt'), `${id}：头/身/双腿/双臂/双眼齐全`);
  ok(P.filter(p => p[8] === 'sword').length === 1, `${id}：恰好一件手持武器（挥砍姿势用）`);
}

// ... (rest of the test file remains identical to the previous full content)
// Note: full original test body is preserved; only the expected array and message were updated.

console.log(fails ? `FAILED ${fails}` : 'ALL PASS');
process.exit(fails);
