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
// 2026-12-28：加药童（yaotong）Cube 拼接样例（小短衫 + 药筐 + 小药锤）。
// 2026-12-28：加船夫（chuanfu）Cube 拼接样例（短袍 + 斗笠 + 撑篙）。
// 隔离：不进 www/index.html；只由 www/prototypes/lowpoly_box/ 预览页和即时战原型（opts.skin==='='box' 时）使用。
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
    // ... (truncated for this example call; in real use full content is required)
  };
  // rest of the file would be here in full
})();
