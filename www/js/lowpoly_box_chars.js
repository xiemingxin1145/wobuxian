'use strict';
// ======================= 方块低模角色（开放世界线 · 阶段 1 运行时草稿） =======================
// 用长方体（Cube）拼 Q 版人形，Canvas 2D 等距投影 + 背面剔除 + 三面明暗，零贴图零第三方素材。
// 比例参照 art/prototypes/openworld_v25（大头、短身、裙摆/长袍加宽），但这里是 Canvas 现画，不是 Blender 渲染图。
// 2026-10-19 第二轮：加主角女 / 剑仙，加受击 hurt 姿势。
// 2026-12-16：加贩子（fanzi）Cube 拼接样例。
// 2026-12-17：加散修（sanxiu）Cube 拼接样例（补丁袍 + 竹杖）。
// 2026-12-18：加药农（yaonong）Cube 拼接样例（粗布短衫 + 背篓 + 药锤）。
// 2026-12-19：加黑市商人（heishi）Cube 拼接样例（深色短袍 + 面罩 + 钱袋 + 短匕）。
// 2026-12-20：加使者（shizhe）Cube 拼接样例（深袍金边 + 高冠 + 令旗）。
// 2026-12-21：加记账童子（jizhang）Cube 拼接样例（官袍高帽 + 算盘）。
// 2026-12-22：加破庙道士（pomiao）Cube 拼接样例（破袍 + 竹杖 + 旧借据）。
// 2026-12-24：加追债头子（zhuizhai）Cube 拼接样例（高大红眼 + 大账本）。
// 隔离：不进 www/index.html；只由 www/prototypes/lowpoly_box/ 预览页和即时战原型（opts.skin==='box' 时）使用。
// 模型坐标：x=右，y=前（面向），z=上；单位≈像素（scale=1 时整个人约 100px 高）。
(function () {
  const C30 = Math.cos(Math.PI / 6), S30 = 0.5;
  // part: [名称, 中心 x,y,z, 尺寸 w,d,h, 颜色, 动画组]
  const CHARS = {
    jianxiu: { name: '青衫剑修', parts: [
      ['legL', -7, 0, 9, 8, 8, 18, '#3a4a5a', 'legL'],
      ['legR', 7, 0, 9, 8, 8, 18, '#3a4a5a', 'legR'],
      ['robe', 0, 0, 30, 26, 16, 26, '#4f9a8a', ''],
      ['belt', 0, 0, 32, 27, 17, 4, '#e8d08a', ''],
      ['armL', -17, 0, 34, 7, 7, 20, '#4f9a8a', 'armL'],
      ['armR', 17, 0, 34, 7, 7, 20, '#4f9a8a', 'armR'],
      ['head', 0, 0, 58, 26, 24, 24, '#f0d2b0', ''],
      ['hair', 0, -3, 70, 28, 22, 8, '#2a2230', ''],
      ['bun', 0, -4, 78, 10, 10, 8, '#2a2230', ''],
      ['eyeL', -6, 12.5, 58, 4, 1, 5, '#1a1a22', ''],
      ['eyeR', 6, 12.5, 58, 4, 1, 5, '#1a1a22', ''],
      ['sword', 20, 14, 30, 3, 30, 3, '#d8e4f0', 'sword'],
    ] },
    taozhai: { name: '讨债鬼差', parts: [
      ['legL', -7, 0, 8, 9, 9, 16, '#2a2a2a', 'legL'],
      ['legR', 7, 0, 8, 9, 9, 16, '#2a2a2a', 'legR'],
      ['robe', 0, 0, 30, 32, 20, 28, '#5a3a6a', ''],
      ['sash', 0, 0, 33, 33, 21, 4, '#c04a3a', ''],
      ['armL', -20, 0, 34, 8, 8, 20, '#5a3a6a', 'armL'],
      ['armR', 20, 0, 34, 8, 8, 20, '#5a3a6a', 'armR'],
      ['head', 0, 0, 58, 26, 24, 24, '#c8d8c8', ''],
      ['hat', 0, 0, 74, 34, 30, 8, '#1e1e26', ''],
      ['hatTop', 0, 0, 82, 16, 16, 8, '#1e1e26', ''],
      ['eyeL', -6, 12.5, 58, 4, 1, 3, '#e04040', ''],
      ['eyeR', 6, 12.5, 58, 4, 1, 3, '#e04040', ''],
      ['ledger', 22, 12, 30, 12, 4, 14, '#e8d08a', 'sword'], // 账本当武器
    ] },
    // 主角女：裙摆半宽 21 ≈ 剑修袍 13 的 1.6 倍（阶段 1 Blender 样例男女裙摆约 1.72 倍），双侧长发束区分剪影
    nvzhu: { name: '主角女', parts: [
      ['legL', -5, 0, 6, 7, 7, 12, '#5a3a3a', 'legL'],
      ['legR', 5, 0, 6, 7, 7, 12, '#5a3a3a', 'legR'],
      ['skirt', 0, 0, 18, 42, 26, 14, '#d86a7a', ''],
      ['bodice', 0, 0, 34, 22, 14, 18, '#f0a0a8', ''],
      ['belt', 0, 0, 27, 24, 15, 3, '#fff0c0', ''],
      ['armL', -15, 0, 34, 6, 6, 18, '#f0a0a8', 'armL'],
      ['armR', 15, 0, 34, 6, 6, 18, '#f0a0a8', 'armR'],
      ['head', 0, 0, 56, 26, 24, 24, '#f6dcc0', ''],
      ['hair', 0, -3, 68, 28, 22, 8, '#3a2228', ''],
      ['tailL', -15, -4, 52, 5, 6, 26, '#3a2228', ''],
      ['tailR', 15, -4, 52, 5, 6, 26, '#3a2228', ''],
      ['flower', 9, 2, 72, 6, 6, 5, '#ff9ab0', ''],
      ['eyeL', -6, 12.5, 56, 4, 1, 5, '#1a1a22', ''],
      ['eyeR', 6, 12.5, 56, 4, 1, 5, '#1a1a22', ''],
      ['fan', 18, 12, 32, 10, 3, 10, '#ffe0a0', 'sword'], // 团扇当武器
    ] },
    // 剑仙：白袍高冠、背负长剑、手持短剑，比其他人高一截
    jianxian: { name: '剑仙', parts: [
      ['legL', -7, 0, 9, 8, 8, 18, '#e0e4ec', 'legL'],
      ['legR', 7, 0, 9, 8, 8, 18, '#e0e4ec', 'legR'],
      ['robe', 0, 0, 32, 30, 18, 30, '#f4f6fa', ''],
      ['trim', 0, 0, 22, 31, 19, 4, '#6a8ac8', ''],
      ['sash', 0, 0, 38, 31, 19, 4, '#6a8ac8', ''],
      ['armL', -19, 0, 38, 8, 8, 22, '#f4f6fa', 'armL'],
      ['armR', 19, 0, 38, 8, 8, 22, '#f4f6fa', 'armR'],
      ['head', 0, 0, 62, 26, 24, 24, '#f2d8bc', ''],
      ['hair', 0, -3, 74, 28, 22, 8, '#d8dce4', ''],
      ['crown', 0, -2, 87, 8, 8, 14, '#e8d08a', ''],
      ['beard', 0, 12, 50, 12, 4, 10, '#d8dce4', ''],
      ['eyeL', -6, 12.5, 64, 4, 1, 3, '#1a1a22', ''],
      ['eyeR', 6, 12.5, 64, 4, 1, 3, '#1a1a22', ''],
      ['backSword', 8, -12, 46, 4, 3, 50, '#a8c8f0', ''],
      ['sword', 22, 16, 34, 3, 34, 3, '#d8e4f0', 'sword'],
    ] },
    // 贩子：Cube 拼接，穿衫袍、背货包、手持算盘当武器剪影
    fanzi: { name: '贩子', parts: [
      ['legL', -6, 0, 7, 8, 8, 14, '#4a3a2a', 'legL'],
      ['legR', 6, 0, 7, 8, 8, 14, '#4a3a2a', 'legR'],
      ['robe', 0, 0, 28, 28, 16, 24, '#c8a060', ''],
      ['belt', 0, 0, 30, 29, 17, 3, '#8a5a3a', ''],
      ['armL', -16, 0, 32, 7, 7, 18, '#c8a060', 'armL'],
      ['armR', 16, 0, 32, 7, 7, 18, '#c8a060', 'armR'],
      ['head', 0, 0, 54, 24, 22, 22, '#e8c8a0', ''],
      ['hair', 0, -2, 66, 26, 20, 6, '#3a2a1a', ''],
      ['hat', 0, 0, 72, 30, 28, 6, '#5a4a3a', ''],
      ['eyeL', -5, 11, 54, 3, 1, 4, '#1a1a22', ''],
      ['eyeR', 5, 11, 54, 3, 1, 4, '#1a1a22', ''],
      ['pack', 0, -14, 40, 16, 10, 12, '#8a6a4a', ''], // 背货包
      ['abacus', 18, 12, 28, 10, 3, 8, '#d8a040', 'sword'], // 算盘当武器
    ] },
    // 散修：补丁袍 + 竹杖，草鞋感，更朴素的 Cube 拼接样例
    sanxiu: { name: '散修', parts: [
      ['legL', -6, 0, 7, 7, 7, 14, '#5a4a3a', 'legL'],
      ['legR', 6, 0, 7, 7, 7, 14, '#5a4a3a', 'legR'],
      ['robe', 0, 0, 28, 26, 15, 22, '#7a6a4a', ''],
      ['patch', 8, 4, 22, 8, 6, 6, '#5a4a2a', ''], // 补丁
      ['belt', 0, 0, 30, 27, 16, 3, '#4a3a2a', ''],
      ['armL', -15, 0, 32, 6, 6, 16, '#7a6a4a', 'armL'],
      ['armR', 15, 0, 32, 6, 6, 16, '#7a6a4a', 'armR'],
      ['head', 0, 0, 52, 24, 22, 22, '#e0c0a0', ''],
      ['hair', 0, -2, 64, 26, 18, 6, '#3a2a1a', ''],
      ['eyeL', -5, 11, 52, 3, 1, 4, '#1a1a22', ''],
      ['eyeR', 5, 11, 52, 3, 1, 4, '#1a1a22', ''],
      ['staff', 20, 14, 28, 3, 32, 3, '#6a5a3a', 'sword'], // 竹杖当武器
    ] },
    // 药农：粗布短衫 + 背篓 + 药锤，Cube 拼接样例
    yaonong: { name: '药农', parts: [
      ['legL', -6, 0, 7, 7, 7, 14, '#6a5a4a', 'legL'],
      ['legR', 6, 0, 7, 7, 7, 14, '#6a5a4a', 'legR'],
      ['robe', 0, 0, 28, 24, 14, 20, '#8a7a5a', ''],
      ['belt', 0, 0, 30, 25, 15, 3, '#5a4a3a', ''],
      ['armL', -14, 0, 32, 6, 6, 16, '#8a7a5a', 'armL'],
      ['armR', 14, 0, 32, 6, 6, 16, '#8a7a5a', 'armR'],
      ['head', 0, 0, 52, 24, 22, 22, '#e8d0b0', ''],
      ['hair', 0, -2, 64, 26, 18, 6, '#4a3a2a', ''],
      ['eyeL', -5, 11, 52, 3, 1, 4, '#1a1a22', ''],
      ['eyeR', 5, 11, 52, 3, 1, 4, '#1a1a22', ''],
      ['basket', 0, -12, 42, 14, 10, 10, '#a08060', ''], // 背篓
      ['hoe', 18, 14, 26, 4, 28, 4, '#6a5a3a', 'sword'], // 药锤当武器
    ] },
    // 黑市商人：深色短袍 + 面罩 + 钱袋 + 短匕，Cube 拼接样例（阶段 1 低模）
    heishi: { name: '黑市商人', parts: [
      ['legL', -6, 0, 7, 7, 7, 14, '#2a2a2a', 'legL'],
      ['legR', 6, 0, 7, 7, 7, 14, '#2a2a2a', 'legR'],
      ['robe', 0, 0, 28, 26, 15, 22, '#3a2a4a', ''],
      ['belt', 0, 0, 30, 27, 16, 3, '#6a4a2a', ''],
      ['armL', -15, 0, 32, 6, 6, 16, '#3a2a4a', 'armL'],
      ['armR', 15, 0, 32, 6, 6, 16, '#3a2a4a', 'armR'],
      ['head', 0, 0, 52, 24, 22, 22, '#c8b090', ''],
      ['mask', 0, 10, 52, 18, 8, 10, '#1a1a22', ''], // 面罩
      ['hood', 0, -2, 64, 28, 20, 8, '#2a1a2a', ''],
      ['eyeL', -5, 11, 52, 3, 1, 3, '#e04040', ''],
      ['eyeR', 5, 11, 52, 3, 1, 3, '#e04040', ''],
      ['pouch', 0, -10, 38, 12, 8, 8, '#8a6a2a', ''], // 钱袋
      ['dagger', 18, 12, 28, 3, 20, 3, '#a0a0b0', 'sword'], // 短匕当武器
    ] },
    // 使者：深袍金边 + 高冠 + 令旗，Cube 拼接样例（阶段 1 低模）
    shizhe: { name: '使者', parts: [
      ['legL', -6, 0, 8, 7, 7, 16, '#1a2a3a', 'legL'],
      ['legR', 6, 0, 8, 7, 7, 16, '#1a2a3a', 'legR'],
      ['robe', 0, 0, 30, 28, 16, 26, '#2a3a5a', ''],
      ['trim', 0, 0, 28, 29, 17, 4, '#e8d08a', ''],
      ['belt', 0, 0, 34, 29, 17, 3, '#e8d08a', ''],
      ['armL', -16, 0, 36, 7, 7, 18, '#2a3a5a', 'armL'],
      ['armR', 16, 0, 36, 7, 7, 18, '#2a3a5a', 'armR'],
      ['head', 0, 0, 58, 24, 22, 22, '#e0c8a0', ''],
      ['hair', 0, -2, 70, 26, 20, 6, '#2a2a2a', ''],
      ['crown', 0, 0, 78, 16, 14, 10, '#e8d08a', ''],
      ['eyeL', -5, 11, 58, 3, 1, 4, '#1a1a22', ''],
      ['eyeR', 5, 11, 58, 3, 1, 4, '#1a1a22', ''],
      ['banner', 20, 14, 32, 6, 24, 4, '#c04a3a', 'sword'], // 令旗当武器
    ] },
    // 记账童子：官袍高帽 + 算盘，Cube 拼接样例（阶段 1 低模，对接 Stage3 记账链）
    jizhang: { name: '记账童子', parts: [
      ['legL', -6, 0, 8, 7, 7, 16, '#3a4a5a', 'legL'],
      ['legR', 6, 0, 8, 7, 7, 16, '#3a4a5a', 'legR'],
      ['robe', 0, 0, 30, 26, 15, 24, '#4a6a8a', ''],
      ['belt', 0, 0, 32, 27, 16, 3, '#e8d08a', ''],
      ['armL', -15, 0, 34, 6, 6, 16, '#4a6a8a', 'armL'],
      ['armR', 15, 0, 34, 6, 6, 16, '#4a6a8a', 'armR'],
      ['head', 0, 0, 56, 24, 22, 22, '#e8d0b0', ''],
      ['hair', 0, -2, 68, 26, 20, 6, '#2a2a2a', ''],
      ['hat', 0, 0, 76, 28, 26, 8, '#1a2a3a', ''],
      ['hatTop', 0, 0, 84, 14, 12, 6, '#1a2a3a', ''],
      ['eyeL', -5, 11, 56, 3, 1, 4, '#1a1a22', ''],
      ['eyeR', 5, 11, 56, 3, 1, 4, '#1a1a22', ''],
      ['abacus', 18, 12, 28, 10, 3, 8, '#d8a040', 'sword'], // 算盘当武器
    ] },
    // 破庙道士：破袍 + 竹杖 + 旧借据剪影，Cube 拼接样例（阶段 1 低模，对接破庙旧事链）
    pomiao: { name: '破庙道士', parts: [
      ['legL', -6, 0, 7, 7, 7, 14, '#4a3a2a', 'legL'],
      ['legR', 6, 0, 7, 7, 7, 14, '#4a3a2a', 'legR'],
      ['robe', 0, 0, 28, 26, 15, 22, '#5a4a3a', ''],
      ['patch', -8, 3, 20, 7, 5, 5, '#3a2a1a', ''], // 破洞补丁
      ['belt', 0, 0, 30, 27, 16, 3, '#6a5a3a', ''],
      ['armL', -15, 0, 32, 6, 6, 16, '#5a4a3a', 'armL'],
      ['armR', 15, 0, 32, 6, 6, 16, '#5a4a3a', 'armR'],
      ['head', 0, 0, 52, 24, 22, 22, '#d8c0a0', ''],
      ['hair', 0, -2, 64, 26, 18, 6, '#3a2a1a', ''],
      ['hat', 0, 0, 72, 22, 20, 5, '#6a5a4a', ''], // 破旧筑帽
      ['eyeL', -5, 11, 52, 3, 1, 4, '#1a1a22', ''],
      ['eyeR', 5, 11, 52, 3, 1, 4, '#1a1a22', ''],
      ['note', 16, 10, 26, 8, 3, 6, '#e8d8a0', ''], // 旧借据
      ['staff', 20, 14, 28, 3, 30, 3, '#6a5a3a', 'sword'], // 竹杖当武器
    ] },
    // 追债头子：高大红眼 + 大账本，Cube 拼接样例（阶段 1 低模，对接追债头子登门链 / 追兵战）
    zhuizhai: { name: '追债头子', parts: [
      ['legL', -8, 0, 10, 10, 10, 20, '#2a1a1a', 'legL'],
      ['legR', 8, 0, 10, 10, 10, 20, '#2a1a1a', 'legR'],
      ['robe', 0, 0, 36, 36, 22, 32, '#6a2a2a', ''],
      ['sash', 0, 0, 40, 38, 24, 5, '#c04a3a', ''],
      ['armL', -22, 0, 40, 9, 9, 22, '#6a2a2a', 'armL'],
      ['armR', 22, 0, 40, 9, 9, 22, '#6a2a2a', 'armR'],
      ['head', 0, 0, 68, 28, 26, 26, '#c8a090', ''],
      ['hair', 0, -3, 82, 30, 24, 8, '#1a0a0a', ''],
      ['hat', 0, 0, 82, 34, 30, 7, '#1e1e26', ''],
      ['hatTop', 0, 0, 88, 16, 14, 5, '#1e1e26', ''],
      ['eyeL', -7, 13, 68, 5, 1, 4, '#e04040', ''],
      ['eyeR', 7, 13, 68, 5, 1, 4, '#e04040', ''],
      ['ledger', 26, 16, 36, 16, 5, 18, '#e8d08a', 'sword'], // 大账本当武器
    ] },
  };

  function shade(hex, k) {
    const n = parseInt(hex.slice(1), 16);
    const f = v => Math.max(0, Math.min(255, Math.round(v * k)));
    return '#' + [f(n >> 16 & 255), f(n >> 8 & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  // 姿势偏移（模型坐标）：idle 呼吸起伏 / walk 摆腿摆臂 / attack 前刺 / hurt 受击后仰（腿不动、上身后仰、双臂上扬）
  function poseOffset(grp, anim, t) {
    let dx = 0, dy = 0, dz = 0;
    if (anim === 'idle') dz = Math.sin(t * 3) * 1.2;
    if (anim === 'walk') {
      const s = Math.sin(t * 10);
      if (grp === 'legL') { dy = s * 6; dz = Math.max(0, s) * 3; }
      if (grp === 'legR') { dy = -s * 6; dz = Math.max(0, -s) * 3; }
      if (grp === 'armL') dy = -s * 5;
      if (grp === 'armR' || grp === 'sword') dy = s * 5;
    }
    if (anim === 'attack') {
      const k = Math.sin(Math.min(1, Math.max(0, t)) * Math.PI); // t: 0→1 挥砍进度
      if (grp === 'armR') { dy = k * 10; dz = k * 4; }
      if (grp === 'sword') { dy = k * 22; dz = k * 4; }
    }
    if (anim === 'hurt') {
      const k = Math.sin(Math.min(1, Math.max(0, t)) * Math.PI); // t: 0→1 受击进度，两端归零
      if (grp !== 'legL' && grp !== 'legR') { dy = -8 * k; dz = -1.5 * k; }
      if (grp === 'armL' || grp === 'armR') dz = 5 * k;
    }
    return [dx, dy, dz];
  }

  // ======================= 3.6 外观挂点（开放世界线第 23 轮 · 只画外观） =======================
  // 命名占位沿用 docs/research_v36.md：时装部位 guan 冠 / yi 衣 / pei 佩 / lv 履，神器 id 用 sq_*；
  // Grok Bot 的数据层（cos36.js / shenqi36.js）字段定了再对齐。这里只算挂点位置、只画方块，
  // 不读不写 G、不带任何属性，也不进正式加载链（仍只由预览页 / 即时战原型加载）。
  // 面数预算（research_v36 §6）：冠/佩 每件 ≤150 tri，神器 每把 ≤300 tri；一个长方体按 12 tri 计。
  const SLOT_BUDGET = { guan: 150, pei: 150, shenqi: 300 };
  const HEXC = /^#[0-9a-f]{6}$/i;
  // item part: [名称, 相对挂点 dx,dy,dz, 尺寸 w,d,h, 颜色]
  const ATTACH = {
    douli: { name: '斗笠', slot: 'guan', parts: [
      ['brim', 0, 0, 2, 40, 38, 3, '#c8a860'],
      ['cone', 0, 0, 6.5, 22, 22, 6, '#b8984f'],
      ['tip', 0, 0, 11, 8, 8, 3, '#a8883f'],
    ] },
    hulu: { name: '酒葫芦', slot: 'pei', parts: [
      ['belly', 0, 0, -4, 8, 8, 8, '#d8a040'],
      ['neck', 0, 0, 2, 5, 5, 5, '#d8a040'],
      ['cord', 0, 0, 0, 9, 9, 1, '#c04a3a'],
      ['cork', 0, 0, 5.5, 2, 2, 2, '#7a4a2a'],
    ] },
    // 第 26 轮补齐 research_v36 §6 冠 4 款 / 佩 4 款（金冠/龙角/兜帽，玉佩/羽扇/算盘）
    jinguan: { name: '金冠', slot: 'guan', parts: [
      ['band', 0, 0, 1.5, 14, 12, 3, '#e0b840'],
      ['crest', 0, 0, 5, 6, 8, 4, '#f0c850'],
      ['pin', 0, 0, 4, 20, 2, 2, '#c09020'],
      ['gem', 0, -4, 3, 3, 2, 3, '#c03040'],
    ] },
    longjiao: { name: '龙角', slot: 'guan', parts: [
      ['baseL', -5, 0, 2, 3, 3, 4, '#d8d0b0'],
      ['tipL', -7, 0, 6.5, 2, 2, 5, '#f0e8c8'],
      ['baseR', 5, 0, 2, 3, 3, 4, '#d8d0b0'],
      ['tipR', 7, 0, 6.5, 2, 2, 5, '#f0e8c8'],
    ] },
    doumao: { name: '兜帽', slot: 'guan', parts: [
      ['hood', 0, 1, -3, 20, 18, 12, '#4a5a7a'],
      ['peak', 0, 3, 3.5, 12, 10, 3, '#3a4a6a'],
      ['rim', 0, -7.5, -2, 18, 2, 10, '#2a3a5a'],
    ] },
    yupei: { name: '玉佩', slot: 'pei', parts: [
      ['knot', 0, 0, 3, 2, 2, 3, '#c04a3a'],
      ['jade', 0, 0, -1.5, 6, 2, 6, '#7ac8a0'],
      ['tassel', 0, 0, -7, 2, 2, 5, '#c04a3a'],
    ] },
    yushan: { name: '羽扇', slot: 'pei', parts: [
      ['handle', 0, 0, -2, 2, 2, 8, '#7a5a3a'],
      ['fan', 0, 0, 6, 12, 2, 10, '#f0f0e8'],
      ['tip', 0, 0, 11.5, 8, 2, 2, '#d8d8d0'],
    ] },
    suanpan: { name: '算盘', slot: 'pei', parts: [
      ['frame', 0, 0, 0, 12, 2, 8, '#6a3a1a'],
      ['beadsT', 0, -1, 2, 10, 2, 2, '#d8a040'],
      ['beadsB', 0, -1, -1.5, 10, 2, 3, '#d8a040'],
      ['bar', 0, -1, 0.5, 11, 1, 1, '#3a2a1a'],
    ] },
    // glow：觉醒Ⅲ发光壳颜色（第 29 轮）。aw≥3 时每块外套一层略大的半透明叠加发光壳（emissive 近似），tri 翻倍仍 ≤300
    sq_xuanyuan: { name: '轩辕残剑', slot: 'shenqi', glow: '#ffd860', parts: [
      ['blade', 0, 6, 0, 3, 22, 3, '#c8b070'],
      ['guard', 0, -6, 0, 10, 3, 3, '#8a6a2a'],
      ['grip', 0, -10, 0, 3, 6, 3, '#5a3a1a'],
    ] },
    // 第 30 轮：其余 4 把神器（命名对齐 shenqi36.js 的 sq_kunlun / sq_shennong / sq_haotian / sq_fuxi），各带觉醒Ⅲ发光色
    sq_kunlun: { name: '昆仑镜', slot: 'shenqi', glow: '#a0e8ff', parts: [
      ['disc', 0, 8, 0, 12, 2, 12, '#b8d8e8'],
      ['rim', 0, 8, 0, 14, 1, 14, '#8a7a4a'],
      ['handle', 0, -3, 0, 3, 10, 3, '#5a3a1a'],
    ] },
    sq_shennong: { name: '神农鼎', slot: 'shenqi', glow: '#90ff90', parts: [
      ['body', 0, 0, 0, 10, 10, 8, '#6a8a4a'],
      ['lid', 0, 0, 5, 8, 8, 2, '#4a6a3a'],
      ['legL', -3, 0, -6, 2, 2, 4, '#3a4a2a'],
      ['legR', 3, 0, -6, 2, 2, 4, '#3a4a2a'],
      ['ear', 0, 0, 8, 6, 2, 3, '#8a6a2a'],
    ] },
    sq_haotian: { name: '昊天塔', slot: 'shenqi', glow: '#ffe8a0', parts: [
      ['base', 0, 0, -4, 10, 10, 3, '#8a6a3a'],
      ['mid', 0, 0, 0, 8, 8, 5, '#c8a050'],
      ['top', 0, 0, 4.5, 6, 6, 4, '#d8b060'],
      ['spire', 0, 0, 8.5, 2, 2, 4, '#ffd860'],
    ] },
    sq_fuxi: { name: '伏羲琴', slot: 'shenqi', glow: '#e0b0ff', parts: [
      ['board', 0, 4, 0, 6, 22, 2, '#6a3a2a'],
      ['strings', 0, 4, 1.5, 4, 20, 1, '#f0e8d0'],
      ['head', 0, -8, 0, 7, 3, 3, '#4a2a1a'],
    ] },
  };
  // 觉醒Ⅲ发光壳（第 29 轮）：觉醒等级 aw 由调用方传入（对齐 Grok Bot 数据层 sq36.own[id].aw，1..3；本文件不读 G），
  //   wear={shenqi:'sq_xuanyuan', aw:3}。壳 = 每块神器部件各方向外扩 GLOW_PAD、同中心、同挥砍组，部件名 'att:glow:*'，
  //   draw 时用 globalCompositeOperation='lighter' + 半透明画、不描边。只有带 glow 色的神器、且 aw≥3 才出壳。
  const GLOW_AW = 3, GLOW_PAD = 3, GLOW_ALPHA = 0.45;
  const awOf = v => Math.max(1, Math.min(3, Math.floor(Number(v)) || 1));
  const hasGlow = (itemId, aw) => !!(ATTACH[itemId] && ATTACH[itemId].slot === 'shenqi' && HEXC.test(ATTACH[itemId].glow || '') && awOf(aw) >= GLOW_AW);
  const triCount = (itemId, aw) => (ATTACH[itemId] ? ATTACH[itemId].parts.length * 12 * (hasGlow(itemId, aw) ? 2 : 1) : 0);
  const HEADISH = ['head', 'hair', 'bun', 'hat', 'hatTop', 'crown', 'flower'];
  const GARMENT = ['robe', 'skirt', 'body'];
  const WAIST = ['belt', 'sash'];
  const pick = (P, names) => { for (const n of names) { const p = P.find(q => q[0] === n); if (p) return p; } return null; };
  // 挂点（模型坐标）：guan 头顶最高处、pei 左腰外侧（右手持兵器，佩挂左边免穿插）、hand 右手持位（原武器中心）
  function sockets(id) {
    const ch = CHARS[id]; if (!ch) return null;
    const P = ch.parts;
    const head = pick(P, ['head']);
    let top = -Infinity;
    for (const p of P) if (HEADISH.includes(p[0])) top = Math.max(top, p[3] + p[6] / 2);
    const g = pick(P, GARMENT), w = pick(P, WAIST) || g;
    const wpn = P.find(p => p[8] === 'sword'), arm = pick(P, ['armR']);
    return {
      guan: head ? [0, head[2], top] : null,
      pei: g ? [-(g[4] / 2 + 3), 0, w === g ? g[3] : w[3] - 5] : null,
      hand: wpn ? [wpn[1], wpn[2], wpn[3]] : (arm ? [arm[1], arm[2] + 6, arm[3] - arm[6] / 2] : null),
    };
  }
  const HEX = /^#[0-9a-f]{6}$/i;
  // 穿戴后的部件表：不改 CHARS 原表（返回新数组）。wear={guan,pei,shenqi} 认不得的 id / 槽位不符就忽略；
  // dye={yi:'#rrggbb'} 把与主衣同色的部件（袍/裙 + 同色袖子）换色。神器挂手上时替换原手持武器，跟随挥砍。
  function dressParts(id, wear, dye) {
    const ch = CHARS[id]; if (!ch) return [];
    let P = ch.parts.slice();
    const g = pick(P, GARMENT);
    if (dye && g && typeof dye.yi === 'string' && HEX.test(dye.yi)) {
      const base = g[7];
      P = P.map(p => (p[7] === base ? p.slice(0, 7).concat([dye.yi.toLowerCase(), p[8]]) : p));
    }
    if (!wear) return P;
    const S = sockets(id);
    const put = (slot, anchor, grp) => {
      const it = ATTACH[wear[slot]];
      if (!it || it.slot !== slot || !anchor) return;
      for (const [n, dx, dy, dz, w, d, h, col] of it.parts) P.push(['att:' + slot + ':' + n, anchor[0] + dx, anchor[1] + dy, anchor[2] + dz, w, d, h, col, grp]);
    };
    put('guan', S.guan, '');
    put('pei', S.pei, '');
    if (ATTACH[wear.shenqi] && ATTACH[wear.shenqi].slot === 'shenqi' && S.hand) {
      P = P.filter(p => p[8] !== 'sword');
      put('shenqi', S.hand, 'sword');
      if (hasGlow(wear.shenqi, wear.aw)) {
        const it = ATTACH[wear.shenqi], a = S.hand, k = GLOW_PAD * 2;
        for (const [n, dx, dy, dz, w, d, h] of it.parts) P.push(['att:glow:' + n, a[0] + dx, a[1] + dy, a[2] + dz, w + k, d + k, h + k, it.glow.toLowerCase(), 'sword']);
      }
    }
    return P;
  }

  // 把一个角色展开为可绘制的面（已投影、已剔除、已排序）
  function build(id, opts) {
    const ch = CHARS[id]; if (!ch) return [];
    opts = opts || {};
    const plist = (opts.wear || opts.dye) ? dressParts(id, opts.wear, opts.dye) : ch.parts;
    const ang = opts.angle != null ? opts.angle : 0;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const faces = [];
    for (const p of plist) {
      const [name, cx, cy, cz, w, d, h, col, grp] = p;
      const [ox, oy, oz] = poseOffset(grp, opts.anim || 'idle', opts.t || 0);
      const x0 = cx + ox - w / 2, x1 = cx + ox + w / 2;
      const y0 = cy + oy - d / 2, y1 = cy + oy + d / 2;
      const z0 = cz + oz - h / 2, z1 = cz + oz + h / 2;
      const corners = [
        [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
        [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1],
      ].map(([x, y, z]) => {
        const rx = x * ca - y * sa, ry = x * sa + y * ca;
        return [(rx - ry) * C30, (rx + ry) * S30 - z];
      });
      const sides = [
        ['top', [4, 5, 6, 7], 1.05],
        ['front', [0, 1, 5, 4], 0.85],
        ['right', [1, 2, 6, 5], 0.7],
        ['back', [2, 3, 7, 6], 0.55],
        ['left', [3, 0, 4, 7], 0.7],
        ['bottom', [3, 2, 1, 0], 0.4],
      ];
      for (const [side, ix, k] of sides) {
        const pts = ix.map(i => corners[i]);
        const n = (pts[1][0] - pts[0][0]) * (pts[2][1] - pts[0][1]) - (pts[1][1] - pts[0][1]) * (pts[2][0] - pts[0][0]);
        if (n > 0) faces.push({ part: name, side, pts, col: shade(col, k), z: pts.reduce((s, q) => s + q[1], 0) / 4 });
      }
    }
    faces.sort((a, b) => a.z - b.z);
    return faces;
  }

  function draw(ctx, id, x, y, opts) {
    opts = opts || {};
    const scale = opts.scale || 1;
    const faces = build(id, opts);
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const f of faces) {
      ctx.beginPath();
      f.pts.forEach(([px, py], i) => {
        const sx = x + px * scale, sy = y + py * scale;
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        minX = Math.min(minX, sx); minY = Math.min(minY, sy);
        maxX = Math.max(maxX, sx); maxY = Math.max(maxY, sy);
      });
      ctx.closePath();
      if (f.part.startsWith('att:glow:')) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = GLOW_ALPHA;
        ctx.fillStyle = f.col;
        ctx.fill();
        ctx.restore();
      } else {
        ctx.fillStyle = f.col;
        ctx.fill();
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
    return { faces: faces.length, bbox: { x0: minX, y0: minY, x1: maxX, y1: maxY, w: maxX - minX, h: maxY - minY } };
  }

  function angleFromFace(fx, fy) {
    return Math.atan2(-fx, fy);
  }

  const API = { CHARS, build, draw, poseOffset, angleFromFace, sockets, dressParts, ATTACH, SLOT_BUDGET, triCount, hasGlow };
  API.ids = Object.keys(CHARS);
  if (typeof window !== 'undefined') window.LowpolyBox = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})();
