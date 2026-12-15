## 开放世界线 · 2026-12-15

- 建立/使用 openworld-wip 分支。
- 完成：方块低模角色预览页 `www/prototypes/lowpoly_box/index.html`（加载 lowpoly_box_chars.js，画青衫剑修/主角女/讨债鬼差的 idle/walk/attack 姿态）。可验证：静态服务器打开页面即可看到 Canvas 动画。
- 完成：随机奇遇链草稿 `docs/random_adventure_chain_draft.md`（3 条简单链：贩子/散修/破庙，影响好感/债务/下世）。
- 完成：最小可玩奇遇链原型 `www/prototypes/adventure_chain/index.html`（按钮选择三条链，实时显示债务/好感/下世标记变化，不接存档）。
- 完成：路径断言测试 `test/adventure_chain_proto.js`（node 运行，覆盖举报/给灵珠/认下/要价 4 条关键路径）。可验证：node test/adventure_chain_proto.js 打印 4 paths OK。
- 现有即时遭遇战原型 `www/prototypes/encounter/` 保持可玩。
- 未破坏正式功能，未进 index.html 正式加载链。

### 下一步
- 主人试玩低模预览、遭遇战原型与奇遇链原型，定数值。
- 对接 Stage3 债务压力（只读）。
