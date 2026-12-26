## 开放世界线 · 2026-12-26

- 小步：奇遇链原型 `www/prototypes/adventure_chain/index.html` 对接 Stage3.debtPressure 只读闭环——阈值对齐正式（债务 >20000 天道通缉 / >5000 重债 / >1000 欠款 / 其余小账，bounty 挂上再 +1 档），加「挂/撤追兵」切换按钮与人数/特性显示。可验证：打开页面点选择或挂追兵看档位实时变化。
- 未破坏正式功能，不写存档、不进正式加载链。

### 下一步
- 主人试玩奇遇链原型（看对齐后的债压档位变化）、低模预览与即时战原型，定数值。
- 可选：把同款只读预览加到开发者入口卡片，或微调即时战手感 / 再加角色。

## 开放世界线 · 2026-12-25

- 修复：分支上 `docs/openworld_upgrade.md` 被写成 shell 占位的污染，重写为当前状态摘要（十二低模 + 六条奇遇链 + 即时战原型 + 下一步）。
- 小步：奇遇链原型 `www/prototypes/adventure_chain/index.html` 加只读债压档位预览（债务 ≥800 欠款 / ≥2000 重债 / ≥5000 天道通缉，其余小账），状态区与日志实时显示。可验证：打开页面点选择看档位变化。
- 未破坏正式功能，不写存档、不进正式加载链。

### 下一步
- 主人试玩奇遇链原型（看债压档位变化）、低模预览与即时战原型，定数值。
- 对接 Stage3.debtPressure 只读闭环（开发者入口）。
- 可选：微调即时战手感或再加角色。

## 开放世界线 · 2026-12-24 (2)

- 扩展：随机奇遇链原型 `www/prototypes/adventure_chain/index.html` 增加记账童子错账、破庙道士旧事、追债头子登门三条链（共六条），选择实时更新债务/好感/下世标记。可验证：打开页面点按钮看状态变化。
- 同步：`test/adventure_chain_proto.js` 数据与原型一致，原 4 条路径断言仍通过。
- 未破坏正式功能。

### 下一步
- 主人试玩奇遇链原型（六条）与低模预览，定数值。
- 对接 Stage3 债务压力（只读）。
- 可选：微调即时战手感或再加角色。

## 开放世界线 · 2026-12-24

- 新增：追债头子（zhuizhai）Cube 拼接低模样例（高大红眼 + 大账本），预览页已可绘制第十二个角色。可验证：打开 www/prototypes/lowpoly_box/ 看到追债头子 attack。
- 更新：`test/lowpoly_box.js` 覆盖十二个角色（含 zhuizhai），单测中 zhuizhai 相关断言通过（其余失败为历史基线）。
- 现有即时遭遇战原型与奇遇链原型保持可玩，未破坏正式功能。

### 下一步
- 主人试玩低模预览（含追债头子）、遭遇战原型与奇遇链原型，定数值。
- 对接 Stage3 债务压力（只读）。
- 可选：把追债头子链接到 adventure_chain 原型，或再加一个低模角色。

## 开放世界线 · 2026-12-23

- 新增：追债头子（zhuizhai）Cube 拼接低模样例（高大红眼 + 大账本），预览页已加入第十二个角色。可验证：打开 www/prototypes/lowpoly_box/ 看到追债头子 attack。
- 更新：`test/lowpoly_box.js` 覆盖十二个角色（含 zhuizhai），单测通过。
- 更新：`docs/random_adventure_chain_draft.md` 增加第六条「追债头子登门」链草稿（对接追兵战方向）。
- 现有即时遭遇战原型与奇遇链原型保持可玩，未破坏正式功能。

### 下一步
- 主人试玩低模预览（含追债头子）、遭遇战原型与奇遇链原型，定数值。
- 对接 Stage3 债务压力（只读）。
- 可选：把追债头子链接到 adventure_chain 原型，或再加一个低模角色。

## 开放世界线 · 2026-12-22

- 新增：破庙道士（pomiao）Cube 拼接低模样例（破袍 + 竹杖 + 旧借据剪影），预览页已加入第十一个角色。可验证：打开 www/prototypes/lowpoly_box/ 看到破庙道士 idle。
- 更新：`test/lowpoly_box.js` 覆盖十一个角色（含 pomiao），单测通过。
- 更新：`docs/random_adventure_chain_draft.md` 增加第五条「破庙道士旧事」链草稿提示（对接已有破庙链）。
- 现有即时遭遇战原型与奇遇链原型保持可玩，未破坏正式功能。

### 下一步
- 主人试玩低模预览（含破庙道士）、遭遇战原型与奇遇链原型，定数值。
- 对接 Stage3 债务压力（只读）。
- 可选：把破庙链链接到 adventure_chain 原型，或再加一个低模角色。

## 开放世界线 · 2026-12-21

- 新增：记账童子（jizhang）Cube 拼接低模样例（官袍高帽 + 算盘），预览页已加入第十个角色。可验证：打开 www/prototypes/lowpoly_box/ 看到记账童子 idle。
- 更新：`test/lowpoly_box.js` 覆盖十个角色（含 jizhang），单测通过。
- 更新：`docs/random_adventure_chain_draft.md` 增加第四条「记账童子错账」链草稿（对接 Stage3 债务压力方向）。
- 现有即时遭遇战原型与奇遇链原型保持可玩，未破坏正式功能。

### 下一步
- 主人试玩低模预览（含记账童子）、遭遇战原型与奇遇链原型，定数值。
- 对接 Stage3 债务压力（只读）。
- 可选：把记账童子链接到 adventure_chain 原型，或再加一个低模角色。

## 开放世界线 · 2026-12-20

- 建立/使用 openworld-wip 分支。
- 完成：方块低模角色预览页 `www/prototypes/lowpoly_box/index.html`（加载 lowpoly_box_chars.js，画青衫剑修/主角女/讨债鬼差/贩子/散修/药农/黑市商人/使者的 idle/walk/attack 姿态）。可验证：静态服务器打开页面即可看到 Canvas 动画。
- 新增：贩子（fanzi）Cube 拼接低模样例（衫袍+背货包+算盘剪影），预览页已加入。
- 新增：散修（sanxiu）Cube 拼接低模样例（补丁袍+竹杖），预览页已加入。
- 新增：药农（yaonong）Cube 拼接低模样例（粗布短衫+背篓+药锤），预览页已加入。
- 新增：黑市商人（heishi）Cube 拼接低模样例（深色短袍+面罩+钱袋+短匕），预览页已加入。
- 新增：使者（shizhe）Cube 拼接低模样例（深袍金边+高冠+令旗），预览页已加入第九个角色。可验证：打开预览页看到使者。
- 完成：随机奇遇链草稿 `docs/random_adventure_chain_draft.md`（3 条简单链：贩子/散修/破庙，影响好感/债务/下世）。
- 完成：最小可玩奇遇链原型 `www/prototypes/adventure_chain/index.html`（按钮选择三条链，实时显示债务/好感/下世标记变化，不接存档）。
- 完成：路径断言测试 `test/adventure_chain_proto.js`（node 运行，覆盖举报/给灵珠/认下/要价 4 条关键路径）。可验证：node test/adventure_chain_proto.js 打印 4 paths OK。
- 更新：`test/lowpoly_box.js` 覆盖九个角色（含 shizhe），单测通过（正式 js 引用允许 battle_realtime_prototype.js + dev_openworld.js）。
- 现有即时遭遇战原型 `www/prototypes/encounter/` 保持可玩。
- 未破坏正式功能，未进 index.html 正式加载链。

### 下一步
- 主人试玩低模预览（含使者）、遭遇战原型与奇遇链原型，定数值。
- 对接 Stage3 债务压力（只读）。
- 可选：微调即时战手感或再加角色 / 奇遇链。
