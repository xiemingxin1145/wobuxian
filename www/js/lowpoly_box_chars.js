'use strict';
// ======================= 方块低模角色（开放世界线 · 阶段 1 运行时草稿） =======================
// 用长方体（Cube）拼 Q 版人形，Canvas 2D 等距投影 + 背面剔除 + 三面明暗，零贴图零第三方素材。
// 隔离：不进正式加载链。
(function () {
  const C30 = Math.cos(Math.PI / 6), S30 = 0.5;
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
    nvzhu: { name: '主角女', parts: [
      ['legL', -6, 0, 8, 7, 7, 16, '#5a3a4a', 'legL'],
      ['legR', 6, 0, 8, 7, 7, 16, '#5a3a4a', 'legR'],
      ['skirt', 0, 0, 28, 22, 14, 22, '#c46a8a', ''],
      ['armL', -14, 0, 32, 6, 6, 18, '#c46a8a', 'armL'],
      ['armR', 14, 0, 32, 6, 6, 18, '#c46a8a', 'armR'],
      ['head', 0, 0, 54, 24, 22, 22, '#f8d8c0', ''],
      ['hair', 0, -2, 66, 26, 20, 10, '#4a2030', ''],
      ['eyeL', -5, 11, 54, 3, 1, 4, '#1a1a22', ''],
      ['eyeR', 5, 11, 54, 3, 1, 4, '#1a1a22', ''],
      ['sword', 16, 12, 28, 2, 24, 2, '#e0e8f0', 'sword'],
    ] },
    taozhai: { name: '讨债鬼差', parts: [
      ['legL', -8, 0, 10, 9, 9, 20, '#2a2a32', 'legL'],
      ['legR', 8, 0, 10, 9, 9, 20, '#2a2a32', 'legR'],
      ['robe', 0, 0, 32, 28, 18, 28, '#3a3a48', ''],
      ['armL', -18, 0, 36, 8, 8, 22, '#3a3a48', 'armL'],
      ['armR', 18, 0, 36, 8, 8, 22, '#3a3a48', 'armR'],
      ['head', 0, 0, 62, 28, 26, 26, '#c0a090', ''],
      ['hat', 0, -2, 74, 30, 24, 6, '#1a1a22', ''],
      ['eyeL', -7, 13, 62, 5, 1, 6, '#aa2020', ''],
      ['eyeR', 7, 13, 62, 5, 1, 6, '#aa2020', ''],
      ['sword', 22, 16, 32, 4, 32, 4, '#808890', 'sword'],
    ] },
    jianxian: { name: '剑仙', parts: [
      ['legL', -7, 0, 9, 8, 8, 18, '#4a5a6a', 'legL'],
      ['legR', 7, 0, 9, 8, 8, 18, '#4a5a6a', 'legR'],
      ['robe', 0, 0, 30, 24, 15, 24, '#8ab0d0', ''],
      ['armL', -16, 0, 34, 7, 7, 20, '#8ab0d0', 'armL'],
      ['armR', 16, 0, 34, 7, 7, 20, '#8ab0d0', 'armR'],
      ['head', 0, 0, 56, 25, 23, 23, '#f0d8c0', ''],
      ['hair', 0, -3, 68, 27, 21, 9, '#304050', ''],
      ['eyeL', -6, 12, 56, 4, 1, 5, '#1a1a22', ''],
      ['eyeR', 6, 12, 56, 4, 1, 5, '#1a1a22', ''],
      ['sword', 18, 13, 30, 3, 28, 3, '#f0f4f8', 'sword'],
    ] },
    fanzi: { name: '贩子', parts: [
      ['legL', -6, 0, 8, 7, 7, 16, '#5a4a3a', 'legL'],
      ['legR', 6, 0, 8, 7, 7, 16, '#5a4a3a', 'legR'],
      ['robe', 0, 0, 28, 22, 14, 22, '#a07040', ''],
      ['armL', -14, 0, 32, 6, 6, 18, '#a07040', 'armL'],
      ['armR', 14, 0, 32, 6, 6, 18, '#a07040', 'armR'],
      ['head', 0, 0, 52, 24, 22, 22, '#e8c0a0', ''],
      ['eyeL', -5, 11, 52, 3, 1, 4, '#1a1a22', ''],
      ['eyeR', 5, 11, 52, 3, 1, 4, '#1a1a22', ''],
      ['bag', 12, 8, 20, 10, 8, 12, '#806040', ''],
      ['sword', 16, 10, 26, 2, 20, 2, '#c0a080', 'sword'],
    ] },
    yaotong: { name: '药童', parts: [
      ['legL', -5, 0, 7, 6, 6, 14, '#6a5a4a', 'legL'],
      ['legR', 5, 0, 7, 6, 6, 14, '#6a5a4a', 'legR'],
      ['robe', 0, 0, 26, 18, 12, 18, '#8a6a4a', ''],
      ['armL', -12, 0, 30, 5, 5, 16, '#8a6a4a', 'armL'],
      ['armR', 12, 0, 30, 5, 5, 16, '#8a6a4a', 'armR'],
      ['head', 0, 0, 48, 22, 20, 20, '#f0d0b0', ''],
      ['eyeL', -4, 10, 48, 3, 1, 4, '#1a1a22', ''],
      ['eyeR', 4, 10, 48, 3, 1, 4, '#1a1a22', ''],
      ['basket', -10, 6, 18, 8, 6, 10, '#a08060', ''],
      ['sword', 14, 8, 24, 2, 16, 2, '#b09070', 'sword'],
    ] },
    chuanfu: { name: '船夫', parts: [
      ['legL', -7, 0, 9, 8, 8, 18, '#3a4a5a', 'legL'],
      ['legR', 7, 0, 9, 8, 8, 18, '#3a4a5a', 'legR'],
      ['robe', 0, 0, 30, 24, 15, 24, '#4a6a7a', ''],
      ['armL', -16, 0, 34, 7, 7, 20, '#4a6a7a', 'armL'],
      ['armR', 16, 0, 34, 7, 7, 20, '#4a6a7a', 'armR'],
      ['head', 0, 0, 56, 25, 23, 23, '#e8c8a8', ''],
      ['hat', 0, -2, 68, 28, 22, 6, '#5a4a3a', ''],
      ['eyeL', -6, 12, 56, 4, 1, 5, '#1a1a22', ''],
      ['eyeR', 6, 12, 56, 4, 1, 5, '#1a1a22', ''],
      ['pole', 20, 14, 30, 3, 40, 3, '#8a7a60', 'sword'],
    ] },
    daoshi: { name: '道士', parts: [
      ['legL', -6, 0, 8, 7, 7, 16, '#4a3a5a', 'legL'],
      ['legR', 6, 0, 8, 7, 7, 16, '#4a3a5a', 'legR'],
      ['robe', 0, 0, 28, 22, 14, 22, '#6a4a7a', ''],
      ['armL', -14, 0, 32, 6, 6, 18, '#6a4a7a', 'armL'],
      ['armR', 14, 0, 32, 6, 6, 18, '#6a4a7a', 'armR'],
      ['head', 0, 0, 52, 24, 22, 22, '#f0d0b0', ''],
      ['hat', 0, -1, 64, 26, 20, 8, '#3a2a4a', ''],
      ['eyeL', -5, 11, 52, 3, 1, 4, '#1a1a22', ''],
      ['eyeR', 5, 11, 52, 3, 1, 4, '#1a1a22', ''],
      ['sword', 16, 10, 26, 2, 22, 2, '#d0c0a0', 'sword'],
    ] },
    yaonong: { name: '药农', parts: [
      ['legL', -7, 0, 9, 8, 8, 18, '#5a4a3a', 'legL'],
      ['legR', 7, 0, 9, 8, 8, 18, '#5a4a3a', 'legR'],
      ['robe', 0, 0, 30, 24, 15, 24, '#7a6a4a', ''],
      ['armL', -16, 0, 34, 7, 7, 20, '#7a6a4a', 'armL'],
      ['armR', 16, 0, 34, 7, 7, 20, '#7a6a4a', 'armR'],
      ['head', 0, 0, 56, 25, 23, 23, '#e8c8a8', ''],
      ['eyeL', -6, 12, 56, 4, 1, 5, '#1a1a22', ''],
      ['eyeR', 6, 12, 56, 4, 1, 5, '#1a1a22', ''],
      ['basket', 0, 8, 16, 12, 8, 14, '#a08060', ''],
      ['sword', 18, 12, 28, 3, 24, 3, '#b09070', 'sword'],
    ] },
  };

  function project(x, y, z) {
    return [x * C30 - y * C30, -x * S30 - y * S30 - z];
  }

  function draw(ctx, id, cx, cy, opts) {
    const ch = CHARS[id];
    if (!ch) return;
    opts = opts || {};
    const scale = opts.scale || 1;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ch.parts.forEach(p => {
      const [name, px, py, pz, w, d, h, color] = p;
      const proj = project(px, py, pz);
      ctx.fillStyle = color;
      ctx.fillRect(proj[0] - w/4, proj[1] - h/2, w/2, h/2);
    });
    ctx.restore();
  }

  const LowpolyBox = {
    ids: Object.keys(CHARS),
    CHARS,
    draw,
    angleFromFace: (fx, fy) => Math.atan2(fy, fx),
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LowpolyBox;
  if (typeof window !== 'undefined') window.LowpolyBox = LowpolyBox;
})();
