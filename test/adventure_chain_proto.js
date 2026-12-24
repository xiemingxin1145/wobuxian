// 随机奇遇链原型路径断言测试（开放世界线 · 不接正式存档）
// 运行: node test/adventure_chain_proto.js

const chains = [
  {
    name: '贩子赚账',
    opts: [
      { t: '举报', debt: 1.1, aff: -10, flag: '下世罚款' },
      { t: '帮忙抹平', debt: 1, aff: 15 },
      { t: '不掺和', debt: 1, aff: 0 }
    ]
  },
  {
    name: '散修求助',
    opts: [
      { t: '给灵珠', debt: 1, aff: 20 },
      { t: '要价', debt: 0.95, aff: -10 },
      { t: '拒绝', debt: 1, aff: -15, flag: '记仇' }
    ]
  },
  {
    name: '破庙旧事',
    opts: [
      { t: '认下', debt: 1.5, aff: 5, flag: '下世减负' },
      { t: '烧掉', debt: 1, aff: 0, flag: '下世更猛' },
      { t: '查清', debt: 1, aff: 10 }
    ]
  },
  {
    name: '记账童子错账',
    opts: [
      { t: '对账', debt: 0.85, aff: 15 },
      { t: '贿赂', debt: 1, aff: 10, flag: '露馅风险' },
      { t: '告发', debt: 1.15, aff: -20, flag: '记仇' }
    ]
  },
  {
    name: '破庙道士旧事',
    opts: [
      { t: '听完', debt: 1, aff: 10, flag: '下世减负' },
      { t: '抢走借据', debt: 1.05, aff: -15, flag: '记仇' },
      { t: '不信', debt: 1, aff: 0 }
    ]
  },
  {
    name: '追债头子登门',
    opts: [
      { t: '认账还款', debt: 0.5, aff: 5 },
      { t: '强辩拖延', debt: 1.1, aff: -15, flag: '追兵' },
      { t: '反击', debt: 1.2, aff: -25, flag: '下世更狠' }
    ]
  }
];

function apply(state, opt) {
  state.debt = Math.round(state.debt * (opt.debt || 1));
  state.aff += (opt.aff || 0);
  if (opt.flag) state.flag = opt.flag;
  return state;
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

// 路径 1: 贩子 · 举报
let s = { debt: 1000, aff: 0, flag: null };
apply(s, chains[0].opts[0]);
assert(s.debt === 1100, '举报应使债务 *1.1');
assert(s.aff === -10, '举报好感 -10');
assert(s.flag === '下世罚款', '举报标记下世罚款');

// 路径 2: 散修 · 给灵珠
 s = { debt: 1000, aff: 0, flag: null };
apply(s, chains[1].opts[0]);
assert(s.debt === 1000, '给灵珠债务不变');
assert(s.aff === 20, '给灵珠好感 +20');
assert(s.flag === null, '给灵珠无标记');

// 路径 3: 破庙 · 认下
 s = { debt: 1000, aff: 0, flag: null };
apply(s, chains[2].opts[0]);
assert(s.debt === 1500, '认下债务 *1.5');
assert(s.aff === 5, '认下好感 +5');
assert(s.flag === '下世减负', '认下标记下世减负');

// 路径 4: 散修 · 要价
 s = { debt: 1000, aff: 0, flag: null };
apply(s, chains[1].opts[1]);
assert(s.debt === 950, '要价债务 *0.95');
assert(s.aff === -10, '要价好感 -10');

console.log('adventure_chain_proto: 4 paths OK');
