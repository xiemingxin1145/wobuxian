# 开放世界 / 混合战斗升级方案（openworld-wip）

> 当前工作分支：openworld-wip。保持 2.5D 等距 + 人生模拟核心，往鬼谷八荒风格开放感 + 即时/半即时战斗扩展。
> 本分支不进正式 index.html 加载链，只做原型与草稿。

## 当前状态（2027-01-01）

- **低模角色（Cube 拼接）**：`www/prototypes/lowpoly_box/` + `www/js/lowpoly_box_chars.js`。已有 17 个角色样例（青衫剑修 / 主角女 / 讨债鬼差 / 剑仙 / 贩子 / 药童 / 船夫 / 道士 / 药农 / 散修 / 黑市商人 / 破庙道士 / 追债头子 / 药贩 / 剑客 / 猎户 / 药师），四向 + idle/walk/attack 姿态。单测 `test/lowpoly_box.js`。
- **即时遭遇战原型**：`www/prototypes/encounter/` + `www/js/battle_realtime_prototype.js`。独立覆盖层，可玩（移动/普攻扇形/技能弹道/闪避），只走开发者入口，不改正式 `Game.fight`。
- **随机奇遇链草稿**：`docs/random_adventure_chain_draft.md` 六条链 + `www/prototypes/adventure_chain/index.html` 可点选原型（债务/好感/下世标记实时变，债压对齐 Stage3 只读闭环） + 路径断言 `test/adventure_chain_proto.js`。
- **债务压力**：正式 Stage3 已有 `debtPressure` 四档（小账/欠款/重债/天道通缉，bounty +1）。原型侧已对齐阈值与 +bounty 规则，可挂上/撤追兵预览。

## 优先级与下一步

1. 主人试玩低模预览（含新猎户/药师）、即时战原型、奇遇链原型（含对齐后债压），定数值与手感。
2. 可选：把同款只读预览加到开发者入口卡片（不改正式逻辑）。
3. 可选：box skin 敌人侧、再加角色、微调战斗手感、扩展奇遇链。

未破坏现有正式功能。
