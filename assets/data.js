/* 宏观观察 · 数据层
 * 所有数值均来自公开官方发布，字段 source 记录发布方与日期。
 * 单位：同比增速为 %；金额为亿元 / 万亿元 / 美元。
 */
window.MACRO = (function () {
  'use strict';

  var MONTHS_9 = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月'];
  var MONTHS_10 = MONTHS_9.concat(['10月']);
  var MONTHS_11 = MONTHS_10.concat(['11月']);
  var MONTHS_12 = MONTHS_11.concat(['12月']);

  return {
    meta: {
      /* 戳记不等于全序列刷新。本轮新 vintage 是统计局 12-31 的 12 月 PMI、美联储 12-30 发布的 12 月 8—9 日会议纪要（政策文本，不是新的利率决定）。戳记不等于所有序列刷新到 12-31。外溢价格快照仍是既有 12-24/12-25。第 69 期已合入的统计局 12-27 的 1—11 月规上工业利润、本周外溢快照（美国侧 12-24 / 中间价与中债 12-25）、人民银行货币政策委员会 2026 年第四季度例会（12-19 召开、12-25 发布）不重写。此前保留：第 68 期 BEA 12-23 的 11 月 PCE 与三季度 GDP 三次估计、第 67 期 12-21 LPR、第 66 期财政部 12-18 的 1—11 月财政收支、日本银行 12-18 加息、欧洲央行 12-17 利率决议、统计局 12-15 的 11 月国民经济运行（工业 / 社零 / 固投 / 地产 / 失业率）、人民银行 12-14 的 11 月金融统计（初步数）、统计局 12-15 的 11 月 70 城房价（杨彩芳解读官方一二三线）、FOMC 12-09 决议与 SEP、中央经济工作会议、BLS 11 月 CPI、统计局 12-09 的 11 月 CPI/PPI、海关 12-08 快讯（需求表未换精表）。专项债仍为财政部 10-23 的 1—9 月。CFETS 月度指数仍为 11 月末 105.30。 */
      builtAt: '2026-12-31',
      dataCutoff: '2026-12-31',
      stamp: '数据截至 2026-12-31'
    },

    purpose: '中国主线观察台：理解当下状态、学习口径、标定长周期坐标、给出可证伪的决策条件；美国与全球只作外溢风向标。',

    /* ---------- 四大状态评估 ---------- */
    gauges: [
      {
        id: 'growth',
        label: '增长',
        state: '温和回暖',
        level: 3,
        tone: 'cn',
        note: '三季度 GDP 同比 +4.5%；11 月规模以上工业增加值同比 +4.6%（较 10 月官方 +4.8% 回落），12 月制造业 PMI 49.5%（比上月 +0.1，仍低于荣枯线）；11 月社零同比 +0.5%；1—11 月固投 −8.9%、房地产开发投资 −22.1%。1—11 月规上工业利润 +14.8%（11 月单月 +4.9%）。'
      },
      {
        id: 'price',
        label: '价格',
        state: '重新抬头',
        level: 4,
        tone: 'risk',
        note: '11 月 CPI 同比 +0.6%、核心 CPI +0.8%、PPI +5.3%；外溢侧美国 11 月 CPI-U 季调环比 −0.1%、12 个月 +3.7%，核心环比 +0.2%、12 个月 +2.9%；11 月核心 PCE 同比 +3.4%、整体 +3.8%；美国三季度 GDP 三次估计 SAAR +4.3%（与二次估计相同；季环比折年率，不可与中国同比混比）。'
      },
      {
        id: 'policy',
        label: '政策',
        state: '定调落地',
        level: 4,
        tone: 'cn',
        note: '中央经济工作会议（12 月 9—10 日）定调明年实施适度宽松的货币政策、更加积极有效的财政政策；人民银行货币政策委员会 2026 年第四季度例会（12 月 19 日召开、12-25 发布）提出继续实施适度宽松的货币政策，把握好政策实施的力度、节奏和时机，综合运用政策利率、存款准备金率、公开市场操作等多种货币政策工具，保持流动性充裕，保持社会综合融资成本低位运行；美联储 12-09 以 12:0 加息 25 个基点至 4.00%–4.25%；欧洲央行 12-17 加息 25 个基点，存款便利利率升至 2.75%；行长拉加德将于 2027-02-07 提前卸任；日本银行 12-18 以 7:2 将无担保隔夜拆借利率引导目标上调至约 1.5%。'
      },
      {
        id: 'external',
        label: '外溢压力',
        state: '风险抬升',
        level: 5,
        tone: 'risk',
        note: '布伦特 12 月 24 日 ICE 2 月合约期货收于 90.80 美元/桶；美元指数 106.091（12-24 纽约汇市尾市）；人民币中间价 6.7004（12-25，CFETS 中间价，非即期收盘、非 CNH）。美国侧 12-24（圣诞休市，无 12-25 美债/油价/美元指数），中间价与中债截至 12-25，不是同一天。'
      }
    ],

    /* ---------- 核心读数 ---------- */
    kpis: [
      { g: 'cn', name: '前三季度 GDP 同比', value: '+4.6', unit: '%', foot: '三季度 +4.5%，较二季度回升 0.2pct', src: '国家统计局 2026-10-19', dir: 'up' },
      { g: 'cn', name: '11 月 CPI 同比', value: '+0.6', unit: '%', foot: '环比 −0.2%', src: '国家统计局 2026-12-09', dir: 'down' },
      { g: 'cn', name: '11 月核心 CPI 同比', value: '+0.8', unit: '%', foot: '同比涨幅与上月相同；环比 −0.1%', src: '国家统计局 2026-12-09', dir: 'flat' },
      { g: 'cn', name: '11 月 PPI 同比', value: '+5.3', unit: '%', foot: '环比 −0.3%；购进价格同比 +8.4%', src: '国家统计局 2026-12-09', dir: 'down' },
      { g: 'cn', name: '1—11 月规上工业利润', value: '+14.8', unit: '%', foot: '11 月单月 +4.9%，汽车制造 −28.5%', src: '国家统计局 2026-12-27', dir: 'down' },
      { g: 'cn', name: '12 月制造业 PMI', value: '49.5', unit: '', foot: '比上月 +0.1，仍低于荣枯线；生产 51.2%（+0.7）', src: '国家统计局 2026-12-31', dir: 'up' },
      { g: 'cn', name: '12 月非制造业 PMI', value: '50.0', unit: '', foot: '商务活动指数，比上月 +0.3，升至临界点；综合 PMI 产出指数 50.4%（+0.4）', src: '国家统计局 2026-12-31', dir: 'up' },
      { g: 'cn', name: '11 月规模以上工业增加值同比', value: '+4.6', unit: '%', foot: '环比 +0.31%；1—11 月 +5.2%；高技术制造业 +18.3%', src: '国家统计局 2026-12-15', dir: 'down' },
      { g: 'cn', name: '11 月社零同比', value: '+0.5', unit: '%', foot: '44096 亿元；环比 −0.15%；除汽车 +2.8%；1—11 月 +1.0%', src: '国家统计局 2026-12-15', dir: 'up' },
      { g: 'cn', name: '1—11 月房地产开发投资', value: '−22.1', unit: '%', foot: '60761 亿元；销售面积 −14.6%，新开工 −24.8%', src: '国家统计局 2026-12-15', dir: 'down' },
      { g: 'cn', name: '1—11 月固定资产投资', value: '−8.9', unit: '%', foot: '不含农户；395107 亿元；民间投资 −12.1%', src: '国家统计局 2026-12-15', dir: 'down' },
      { g: 'cn', name: '社融存量同比', value: '+7.0', unit: '%', foot: '存量 470.67 万亿元', src: '中国人民银行 2026-12-14', dir: 'down' },
      { g: 'cn', name: 'M2 同比', value: '+7.1', unit: '%', foot: 'M1 +4.2%，M0 +10.1%', src: '中国人民银行 2026-12-14', dir: 'flat' },
      { g: 'cn', name: '11 月城镇调查失业率', value: '5.1', unit: '%', foot: '与上月持平；1—11 月均值 5.2%', src: '国家统计局 2026-12-15', dir: 'flat' },
      { g: 'cn', name: '1 年期 LPR', value: '3.00', unit: '%', foot: '5 年期以上 3.50%，连续 19 个月不变', src: '中国人民银行 2026-12-21', dir: 'flat' },
      { g: 'cn', name: '隔夜 OMO 操作利率', value: '1.25', unit: '%', foot: '2026-11-02 起为公开市场主要操作品种（固定利率、数量招标）；7 天 OMO 改为固定数量、利率招标，不再作为固定利率主锚', src: '中国人民银行公开市场业务公告［2026］第13号 2026-10-30', dir: 'flat' },
      { g: 'cn', name: '10 年期国债收益率', value: '1.5497', unit: '%', foot: '2026-12-25 收盘（中债国债收益率曲线）', src: '中国债券信息网 2026-12-25', dir: 'up' },

      { g: 'us', name: '11 月 CPI 环比', value: '−0.1', unit: '%', foot: '季调环比（10 月 +0.4%，9 月 +0.6%）；12 个月 +3.7%（未季调）；核心环比 +0.2% / 12 个月 +2.9%（USDL-26-1764）', src: '美国劳工统计局 2026-12-10', dir: 'down' },
      { g: 'us', name: '11 月核心 CPI 环比', value: '+0.2', unit: '%', foot: '季调；此前连续 3 个月 +0.3%。12 个月 +2.9%', src: '美国劳工统计局 2026-12-10', dir: 'down' },
      { g: 'us', name: '11 月核心 PCE 同比', value: '+3.4', unit: '%', foot: '环比 +0.2%；整体 PCE 同比 +3.8%、环比 +0.1%', src: '美国经济分析局 2026-12-23', dir: 'up' },
      { g: 'us', name: '三季度 GDP（SAAR）', value: '+4.3', unit: '%', foot: '三次估计，与二次估计相同；季环比折年率。初值 +3.4%；二季度 +2.2%。不可与中国同比混比', src: '美国经济分析局 BEA 2026-12-23', dir: 'up' },
      { g: 'us', name: '联邦基金目标区间', value: '4.00–4.25', unit: '%', foot: '12 月 9 日加息 25 个基点，12:0', src: '美联储 FOMC 2026-12-09', dir: 'up' },
      { g: 'us', name: '11 月非农就业', value: '−0.6', unit: '万人', foot: '官方「essentially unchanged」（−6,000）；失业率 4.0%；时薪环比 +8 美分 / +0.2% 至 38.10 美元，同比 +3.0%；9 月修订至 +0.3 万、10 月修订至 +14.4 万（合计下修 7.8 万）', src: '美国劳工统计局 2026-12-04', dir: 'down' },
      { g: 'us', name: '12 月 FOMC 决议', value: '+25', unit: 'bp', foot: '目标区间升至 4.00%–4.25%，12:0；SEP 2027 年末中位数 4.6%', src: '美联储 FOMC 2026-12-09', dir: 'up' },
      { g: 'us', name: '10 年期美债收益率', value: '5.04', unit: '%', foot: '2026-12-24 Treasury CMT（官方表两位小数）；利差只用 12-24 两端：中债同日 1.5367%，相减约 3.50 个百分点（作者计算，非交易利差产品）。中债最新收盘为 12-25 的 1.5497%，不与 12-24 美债做同日利差', src: '美国财政部 2026-12-24', dir: 'up' },

      { g: 'global', name: '布伦特原油', value: '90.80', unit: '美元/桶', foot: '2026-12-24 ICE 2 月合约期货收盘，涨 15 美分 / +0.17%；非现货（与 12-18 同一合约月，可对照 12-18 的 90.02）', src: '新华社 2026-12-25', dir: 'up' },
      { g: 'global', name: 'WTI 原油', value: '80.93', unit: '美元/桶', foot: '2026-12-24 NYMEX 2 月合约期货收盘，跌 36 美分 / −0.44%（已换月；12-18 快照为 NYMEX 1 月 81.25，不可当作同一合约涨跌）', src: '新华社 2026-12-25', dir: 'down' },
      { g: 'global', name: '现货黄金', value: '4021.21', unit: '美元/盎司', foot: '2026-10-29 收盘，跌 1.17%，三连涨后回落', src: '金十财经 2026-10-30', dir: 'down' },
      { g: 'global', name: '美元指数', value: '106.091', unit: '', foot: '2026-12-24 纽约汇市尾市收于 106.091，当天下跌 0.26%', src: '新华社 2026-12-25', dir: 'down' },
      { g: 'global', name: '美元兑人民币', value: '6.7004', unit: '', foot: '2026-12-25 CFETS 人民币兑美元中间价（非即期收盘、非离岸 CNH），较前一交易日（12-24 的 6.7040）调升 36 个基点', src: '中国外汇交易中心 / 中国人民银行 2026-12-25', dir: 'down' },
      { g: 'global', name: '外储余额', value: '3.3841', unit: '万亿美元', foot: '2026-11-30 末 33841 亿美元，较 10 月末 −210 亿美元 / −0.62%', src: '国家外汇管理局 2026-12-07', dir: 'down' }
    ],

    /* ---------- 图表数据 ---------- */
    charts: {
      cnPrices: {
        type: 'line',
        x: MONTHS_11,
        yMin: -2, yMax: 7,
        refLines: [{ value: 0, label: '0%', tone: 'cn' }],
        series: [
          { name: 'PPI 同比', color: 'cn', data: [-1.4, -0.9, 0.5, 2.8, 3.9, 4.1, 3.5, 3.8, 5.0, 5.7, 5.3], width: 2.6, fill: true },
          { name: 'CPI 同比', color: 'ink', data: [0.2, 1.3, 1.0, 1.2, 1.2, 1.0, 0.5, 0.8, 0.9, 0.7, 0.6], width: 2.4 },
          { name: '核心 CPI 同比', color: 'us', data: [null, null, 1.1, 1.2, 1.1, 1.0, 0.9, 1.0, 1.0, 0.8, 0.8], width: 2.2, dash: '5 4' }
        ],
        unit: '%'
      },

      scissors: {
        type: 'bar',
        x: MONTHS_11,
        yMin: -3, yMax: 6,
        refLines: [{ value: 0, label: '0', tone: 'ink', anchor: 'start' }],
        series: [{
          name: 'PPI − CPI',
          color: 'cn',
          data: [-1.6, -2.2, -0.5, 1.6, 2.7, 3.1, 3.0, 3.0, 4.1, 5.0, 4.7]
        }],
        unit: '个百分点'
      },

      cnPmi: {
        type: 'line',
        x: MONTHS_12,
        yMin: 44, yMax: 53,
        refLines: [{ value: 50, label: '荣枯线 50.0', tone: 'cn' }],
        series: [
          { name: '制造业 PMI', color: 'cn', data: [49.3, 49.0, 50.4, 50.3, 50.0, 50.3, 49.2, 49.8, 50.1, 49.3, 49.4, 49.5], width: 2.8, fill: true },
          { name: '生产指数', color: 'ink', data: [50.6, 49.6, 51.4, 51.5, 51.2, 51.4, 49.9, 50.4, 51.7, 49.8, 50.5, 51.2], width: 2 },
          { name: '新订单指数', color: 'us', data: [49.2, 48.6, 51.6, 50.6, 49.9, 51.2, 48.5, 50.6, 50.5, 49.4, 49.4, 49.3], width: 2 },
          { name: '新出口订单', color: 'risk', data: [47.8, 45.0, 49.1, 50.3, 48.6, 50.1, 49.6, 50.1, 50.0, 48.7, 48.9, 48.5], width: 2, dash: '5 4' }
        ],
        unit: '%'
      },

      nonMfg: {
        type: 'line',
        x: MONTHS_12,
        yMin: 43, yMax: 57,
        refLines: [{ value: 50, label: '荣枯线 50.0', tone: 'cn' }],
        series: [
          { name: '商务活动指数', color: 'cn', data: [49.4, 49.5, 50.1, 49.4, 50.1, 50.2, 49.0, 49.0, 50.2, 49.7, 49.7, 50.0], width: 2.8, fill: true },
          { name: '新订单指数', color: 'us', data: [46.1, 45.2, 45.0, 44.3, 45.0, 48.0, 44.4, 44.1, 46.5, 44.4, 45.7, 45.6], width: 2.2 },
          { name: '业务活动预期', color: 'risk', data: [56.0, 55.0, 54.2, 54.7, 54.8, 55.3, 55.4, 55.0, 55.5, 54.7, 54.8, 54.7], width: 2.2, dash: '5 4' }
        ],
        unit: '%'
      },

      usCpi: {
        type: 'line',
        x: MONTHS_9,
        yMin: 1.5, yMax: 4.8,
        refLines: [{ value: 2, label: '美联储目标 2%', tone: 'cn' }],
        series: [
          { name: 'CPI 同比', color: 'us', data: [2.4, 2.4, 3.3, 3.8, 4.2, 3.5, 3.4, 3.4, 3.7], width: 2.8, fill: true },
          { name: '核心 CPI 同比', color: 'ink', data: [2.5, 2.5, 2.6, 2.8, 2.9, 2.6, 2.5, 2.4, 2.6], width: 2.4, dash: '5 4' }
        ],
        unit: '%',
        note: '同比序列止于 2026 年 9 月（全项 +3.7%、核心 +2.6%）。因拨款空窗未采集 2025 年 10 月调查，BLS 未公布 2026 年 10 月全项与核心 12 个月变动，不补 10 月点。11 月全项 12 个月 +3.7%、核心 +2.9% 已于 12-10 公布；图不把 11 月同比单点接上，以免跳月。'
      },

      fed: {
        type: 'bar',
        x: ['2026 年 6 月\nSEP', '2026 年 9 月\nSEP', '2026 年 10 月\n会议', '当前目标\n区间下限'],
        yMin: 0, yMax: 5,
        series: [{
          name: '利率水平',
          color: 'us',
          data: [3.8, 4.1, 3.75, 4.00]
        }],
        unit: '%'
      },

      oil: {
        type: 'bar',
        x: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
        yMin: 40, yMax: 130,
        refLines: [{ value: 82, label: 'EIA 全年预测 82', tone: 'risk', anchor: 'start' }],
        series: [{
          name: '布伦特现货月均',
          color: 'cn',
          data: [66.60, 70.89, 103.13, 117.29, 107.14, 85.40, 83.76, 91.08, 114.08, 114.88, 92.57, 90.80],
          marks: [null, null, null, null, null, null, null, null, null, '10-29', '11-20', '12-24']
        }],
        unit: '美元/桶'
      },

      tape: {
        type: 'line',
        x: ['10/14', '10/15', '10/22', '10/23', '10/27', '10/28', '10/29'],
        yMin: 95, yMax: 112,
        series: [
          { name: '布伦特原油', color: 'cn', unit: '美元/桶', width: 2.6,
            data: [100, 99.85, 106.45, 110.05, 103.47, 108.73, 108.35],
            raw: [106.06, 105.90, 112.92, 116.72, 109.74, 115.32, 114.88] },
          { name: 'WTI 原油', color: 'risk', unit: '美元/桶', width: 2.4,
            data: [100, 102.63, 104.22, 108.60, 104.64, 108.09, 107.27],
            raw: [95.09, 97.59, 99.10, 103.27, 99.50, 102.78, 102.00] },
          { name: '现货黄金', color: 'ink', unit: '美元/盎司', width: 2.2, dash: '5 4',
            data: [100, 101.51, 98.06, 97.32, 98.92, 99.07, 97.95],
            raw: [4105.20, 4167.24, 4025.42, 3995.38, 4060.75, 4067.00, 4021.21] }
        ],
        unit: '指数'
      },

      credit: {
        type: 'bar',
        x: ['M2', '社融存量', 'M1', '人民币贷款\n（对实体）', 'M0'],
        yMin: 0, yMax: 12,
        series: [{
          name: '同比增速',
          color: 'cn',
          data: [7.1, 7.0, 4.2, 4.5, 10.1]
        }],
        unit: '%'
      },

      loans: {
        type: 'bar',
        x: ['企业贷款', '其中：中长期', '其中：短期', '其中：票据融资', '非银机构', '住户贷款'],
        yMin: -2, yMax: 14,
        series: [{
          name: '前十一个月累计增加',
          color: 'cn',
          data: [12.8, 7.15, 4.6, 0.9366, -0.1531, -1.8]
        }],
        unit: '万亿元'
      },

      demand: {
        type: 'bar',
        x: ['最终消费支出', '资本形成总额', '货物和服务净出口'],
        yMin: 0, yMax: 3,
        series: [{
          name: '拉动 GDP',
          color: 'cn',
          data: [2.1, 1.3, 1.2]
        }],
        unit: '个百分点'
      },

      ppiIndustry: {
        type: 'hbar',
        yMin: -6, yMax: 40,
        series: [{
          name: '11 月 PPI 同比',
          color: 'cn',
          data: [
            { label: '煤炭开采和洗选业', value: 29.9 },
            { label: '石油和天然气开采业', value: 29.8 },
            { label: '石油煤炭及其他燃料加工', value: 32.0 },
            { label: '有色金属冶炼和压延加工', value: 13.7 },
            { label: '化学原料和化学制品', value: 17.5 },
            { label: '计算机通信和其他电子', value: 5.4 },
            { label: '汽车制造业', value: -2.1 },
            { label: '非金属矿物制品业', value: -0.8 },
            { label: '医药制造业', value: -3.1 },
            { label: '电力热力生产和供应业', value: -3.4 },
            { label: '酒饮料和精制茶制造业', value: -5.1 }
          ]
        }],
        unit: '%'
      },

      industryProfit: {
        type: 'hbar',
        yMin: -55, yMax: 110,
        series: [{
          name: '1—11 月利润同比',
          color: 'cn',
          data: [
            { label: '计算机通信电子设备', value: 103.1 },
            { label: '有色金属冶炼加工', value: 62.4 },
            { label: '煤炭开采和洗选', value: 61.0 },
            { label: '化学原料和化学制品', value: 47.2 },
            { label: '石油和天然气开采', value: 24.3 },
            { label: '纺织业', value: 3.8 },
            { label: '通用设备制造', value: 3.3 },
            { label: '专用设备制造', value: -3.1 },
            { label: '电气机械和器材', value: -7.9 },
            { label: '黑色金属冶炼加工', value: -25.4 },
            { label: '电力热力生产供应', value: -21.7 },
            { label: '农副食品加工', value: -19.0 },
            { label: '汽车制造业', value: -28.5 },
            { label: '非金属矿物制品', value: -44.5 }
          ]
        }],
        unit: '%'
      }
    },

    /* ---------- 需求分项表 ---------- */
    demandTable: {
      head: ['指标', '11 月 / 10 月', '1—11 月 / 1—10 月'],
      rows: [
        ['社会消费品零售总额（11 月 / 1—11 月）', '44 096 亿元（+0.5%）', '460 560 亿元（+1.0%）'],
        ['商品零售额（11 月 / 1—11 月）', '37 991 亿元（+0.4%）', '407 251 亿元（+0.8%）'],
        ['限额以上商品零售额（11 月 / 1—11 月）', '15 103 亿元（−4.6%）', '156 890 亿元（−2.4%）'],
        ['限额以上餐饮收入（11 月 / 1—11 月）', '1 384 亿元（−2.4%）', '15 385 亿元（+0.5%）'],
        ['进出口总额（10 月 / 1—10 月）', '48 683.2 亿元（+31.2%）', '448 099.9 亿元（+20.0%）'],
        ['出口额（10 月 / 1—10 月）', '27 905.5 亿元（+28.7%）', '259 866.3 亿元（+17.6%）'],
        ['进口额（10 月 / 1—10 月）', '20 777.7 亿元（+34.7%）', '188 233.7 亿元（+23.6%）'],
        ['城镇调查失业率（11 月 / 1—11 月）', '5.1%', '均值 5.2%']
      ]
    },

    /* ---------- 景气分项统计 ---------- */
    pmiStats: [
      { k: '12 月制造业 PMI', v: '49.5', s: '比上月 +0.1，仍低于荣枯线' },
      { k: '生产指数', v: '51.2', s: '比上月 +0.7，继续扩张' },
      { k: '新订单指数', v: '49.3', s: '比上月 −0.1' },
      { k: '新出口订单', v: '48.5', s: '比上月 −0.4' },
      { k: '大型企业', v: '50.8', s: '比上月 +1.2，高于临界点' },
      { k: '中型企业', v: '48.1', s: '比上月 −1.7' },
      { k: '小型企业', v: '47.0', s: '比上月 −0.8' },
      { k: '主要原材料购进价格', v: '47.1', s: '比上月 −2.4' },
      { k: '出厂价格', v: '45.2', s: '比上月 −1.1' },
      { k: '生产经营活动预期', v: '53.1', s: '比上月 +0.5' }
    ],

    /* ---------- 中国主线：信用 / 财政 / 地产固投 / 权益锚 ---------- */
    china: {
      credit: {
        asOf: '2026-12-25',
        lpr1y: { value: 3.00, unit: '%', asOf: '2026-12-21', source: '中国人民银行 2026-12-21', sourceUrl: 'https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125440/3876551/2026122108221324472/index.html' },
        lpr5y: { value: 3.50, unit: '%', asOf: '2026-12-21', source: '中国人民银行 2026-12-21', sourceUrl: 'https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125440/3876551/2026122108221324472/index.html' },
        cn10y: {
          value: 1.5497,
          unit: '%',
          asOf: '2026-12-25',
          source: '中国债券信息网 中债国债收益率曲线 2026-12-25',
          sourceUrl: 'https://yield.chinabond.com.cn/cbweb-pbc-web/pbc/historyQuery?startDate=2026-12-18&endDate=2026-12-25&gjqx=0&qxId=ycqx&locale=en_US'
        },
        policyRateNote: '自 2026-11-02 起，公开市场主要操作品种为隔夜逆回购，操作利率 1.25%（固定利率、数量招标）。7 天期逆回购改为固定数量、利率招标，不再作为固定利率的主政策锚。来源：中国人民银行公开市场业务公告［2026］第13号（2026-10-30）。',
        realRateProxy: {
          value: 0.7497,
          unit: ' 个百分点',
          formula: 'cn10y − coreCpiYoY = 1.5497 − 0.8',
          note: '近似，非正式官方实际利率；cn10y 截至 2026-12-25，核心 CPI 截至 2026-11。并列 lpr1y − 核心 CPI = 2.20 个百分点（LPR 1 年期 3.00%，2026-12-21）',
          coreCpiYoY: { value: 0.8, asOf: '2026-11', source: '国家统计局 2026-12-09' },
          source: '中债国债收益率曲线 2026-12-25；国家统计局核心 CPI（2026-12-09 发布）；LPR 中国人民银行 2026-12-21'
        }
      },
      fiscal: {
        asOf: '2026-12-18',
        source: '财政部 2026-12-18',
        sourceUrl: 'https://gks.mof.gov.cn/tongjishuju/202612/t20261218_4006919.htm',
        specialBondProgress: {
          issued: 35608,
          issuedUnit: '亿元',
          period: '2026 年 1—9 月',
          progress: 81,
          progressUnit: '%',
          annualQuota: 4.4,
          annualQuotaUnit: '万亿元',
          display: '2026 年 1—9 月已发行 35608 亿元，进度 81%（全年额度 4.4 万亿元）',
          source: '财政部 2026-10-23',
          sourceUrl: 'https://bgt.mof.gov.cn/zhuantilanmu/rdwyh/czyw/202610/t20261023_4003429.htm'
        },
        generalBudgetYoY: {
          period: '1—11 月 2026',
          revenueYoY: 4.5,
          revenueAbs: 209592,
          revenueAbsUnit: '亿元',
          expenditureYoY: 0.7,
          expenditureAbs: 250293,
          expenditureAbsUnit: '亿元',
          display: '1—11 月一般公共预算收入 209592 亿元（+4.5%），支出 250293 亿元（+0.7%）',
          note: '脚注：政府性基金收入 −13.7%，土地出让收入 −22.5%。无单一「财政脉冲」数字。',
          source: '财政部 2026-12-18',
          sourceUrl: 'https://gks.mof.gov.cn/tongjishuju/202612/t20261218_4006919.htm'
        }
      },
      propertyFixed: {
        period: '1—11 月 2026',
        asOf: '2026-12-15',
        source: '国家统计局 2026-12-15',
        sourceUrls: {
          overview: 'https://www.stats.gov.cn/zwfwck/sjfb/202612/t20261215_1966084.html',
          industrial: 'https://www.stats.gov.cn/sj/zxfb/202612/t20261215_1966083.html',
          fai: 'https://www.stats.gov.cn/sj/zxfb/202612/t20261215_1966082.html',
          property: 'https://www.stats.gov.cn/sj/zxfb/202612/t20261215_1966081.html',
          retail: 'https://www.stats.gov.cn/sj/zxfb/202612/t20261215_1966080.html',
          home: 'https://www.stats.gov.cn/sj/zxfb/202612/t20261215_1966077.html',
          homeComment: 'https://www.stats.gov.cn/sj/sjjd/202612/t20261215_1966078.html'
        },
        reInvestYoY: { value: -22.1, unit: '%', abs: 60761, absUnit: '亿元', note: '其中住宅投资 46812 亿元，同比 −21.9%', source: '国家统计局 1—11 月房地产市场基本情况 2026-12-15' },
        salesAreaYoY: { value: -14.6, unit: '%', abs: 66377, absUnit: '万平方米', note: '销售额 63479 亿元，同比 −14.7%。二手房交易网签面积 74689 万平方米，同比 +11.7%（住建部数据，见地产基本情况稿附注6）', source: '国家统计局 1—11 月房地产市场基本情况 2026-12-15' },
        newStartsYoY: { value: -24.8, unit: '%', abs: 40125, absUnit: '万平方米', note: '房屋新开工口径；不是住宅新开工 29200 万平方米、同比 −25.4%', source: '国家统计局 1—11 月房地产市场基本情况 2026-12-15' },
        faiYoY: { value: -8.9, unit: '%', abs: 395107, absUnit: '亿元', note: '不含农户，可比口径；11 月环比 −0.57%；扣除房地产开发 −6.0%；基础设施 −6.0%，制造业投资 −3.7%；知识产权产品投资 +9.4%；高技术产业投资 +3.6%；扣除房地产开发的民间投资 −8.4%', source: '国家统计局固定资产投资 2026-12-15' },
        privateFaiYoY: { value: -12.1, unit: '%', source: '国家统计局固定资产投资 2026-12-15' },
        homePriceIndex: {
          period: '2026 年 11 月',
          asOf: '2026-11',
          source: '国家统计局城市司高级统计师杨彩芳解读；70 个大中城市商品住宅销售价格变动情况 2026-12-15',
          sourceUrl: 'https://www.stats.gov.cn/sj/sjjd/202612/t20261215_1966078.html',
          note: '官方一二三线分组摘要，不合成全国平均；禁止自行加总城市表',
          newHome: {
            tier1: { mom: 0.1, yoy: 0.4 },
            tier2: { mom: -0.1, yoy: -1.8 },
            tier3: { mom: -0.2, yoy: -3.4 }
          },
          secondHand: {
            tier1: { mom: -0.2, yoy: 0.5 },
            tier2: { mom: -0.3, yoy: -3.8 },
            tier3: { mom: -0.3, yoy: -4.7 }
          }
        },
        hhMediumLongLoan: {
          value: -1658,
          unit: '亿元',
          period: '1—11 月 2026',
          basis: '累计增量（非余额同比）',
          display: '−1658 亿元（1—11 月累计增量）',
          context: '住户贷款合计 −1.8 万亿元',
          source: '中国人民银行《2026年11月金融统计数据报告》2026-12-14',
          sourceUrl: 'https://www.pbc.gov.cn/diaochatongjisi/116219/116225/2026121417022052141/index.html'
        },
        inventoryOrDestock: {
          abs: 74042,
          absUnit: '万平方米',
          yoy: -1.8,
          asOf: '2026-11',
          display: '新建商品房待售面积 74042 万平方米（2026 年 11 月末），同比 −1.8%；其中三年以下 53232 万平方米，同比 −5.5%',
          under3y: { abs: 53232, absUnit: '万平方米', yoy: -5.5 },
          source: '国家统计局 1—11 月房地产市场基本情况 2026-12-15',
          sourceUrl: 'https://www.stats.gov.cn/sj/zxfb/202612/t20261215_1966081.html'
        }
      },
      /* v1.1 顶层 earningsGrowth / roe / pePercentile 不再作为生产键，不在旧键发明数字。
       * 现有 app.js hydrate 仍读旧顶层键，故本对象只写 indices[]；Creator 另开 PR 按 v1.2 渲染。
       * PB 不在 schema 内，即使 factsheet 有市净率也不写入。 */
      equityAnchor: {
        version: '1.2',
        purpose: '年频风险预算条件（宽基 ETF），非目标价、非交易信号',
        lookbackDefaultYears: 10,
        indices: [
          {
            id: 'csi300',
            code: '000300',
            name: '沪深300',
            peTTM: {
              value: 12.61,
              weighting: '计算用股本',
              asOf: '2026-10-30',
              source: '中证指数有限公司指数单张',
              sourceUrl: 'https://oss-ch.csindex.com.cn/static/html/csindex/public/uploads/indices/detail/files/zh_CN/000300factsheet.pdf',
              verificationStatus: 'verified'
            },
            pePercentile: {
              value: null,
              unit: 'percent',
              lookbackYears: 10,
              asOf: null,
              source: null,
              sourceUrl: null,
              verificationStatus: 'empty'
            },
            earningsGrowth: null,
            roe: null
          },
          {
            id: 'csi500',
            code: '000905',
            name: '中证500',
            peTTM: {
              value: 21.59,
              weighting: '计算用股本',
              asOf: '2026-10-30',
              source: '中证指数有限公司指数单张',
              sourceUrl: 'https://oss-ch.csindex.com.cn/static/html/csindex/public/uploads/indices/detail/files/zh_CN/000905factsheet.pdf',
              verificationStatus: 'verified'
            },
            pePercentile: {
              value: null,
              unit: 'percent',
              lookbackYears: 10,
              asOf: null,
              source: null,
              sourceUrl: null,
              verificationStatus: 'empty'
            },
            earningsGrowth: null,
            roe: null
          },
          {
            id: 'csi1000',
            code: '000852',
            name: '中证1000',
            peTTM: {
              value: 25.08,
              weighting: '计算用股本',
              asOf: '2026-10-30',
              source: '中证指数有限公司指数单张',
              sourceUrl: 'https://oss-ch.csindex.com.cn/static/html/csindex/public/uploads/indices/detail/files/zh_CN/000852factsheet.pdf',
              verificationStatus: 'verified'
            },
            pePercentile: {
              value: null,
              unit: 'percent',
              lookbackYears: 10,
              asOf: null,
              source: null,
              sourceUrl: null,
              verificationStatus: 'empty'
            },
            earningsGrowth: null,
            roe: null
          },
          {
            id: 'chinext',
            code: '399006',
            name: '创业板指',
            peTTM: {
              value: 24.47,
              weighting: '调整后自由流通市值',
              asOf: '2026-10',
              source: '国证指数单张',
              sourceUrl: 'https://www.cnindex.com.cn/html2pdf/preview/jj_399006.pdf',
              verificationStatus: 'provisional',
              note: '官方单张只标 PE、未标「滚动市盈率」；加权方式为调整后自由流通市值，与中证「计算用股本」口径不同。'
            },
            pePercentile: {
              value: null,
              unit: 'percent',
              lookbackYears: 10,
              asOf: null,
              source: null,
              sourceUrl: null,
              verificationStatus: 'empty'
            },
            earningsGrowth: null,
            roe: {
              value: 13.65,
              unit: '%',
              asOf: '2026-10',
              source: '国证指数单张',
              sourceUrl: 'https://www.cnindex.com.cn/html2pdf/preview/jj_399006.pdf',
              verificationStatus: 'verified'
            }
          },
          {
            id: 'star50',
            code: '000688',
            name: '科创50',
            peTTM: {
              value: 55.41,
              weighting: '计算用股本',
              asOf: '2026-10-30',
              source: '中证指数有限公司指数单张',
              sourceUrl: 'https://oss-ch.csindex.com.cn/static/html/csindex/public/uploads/indices/detail/files/zh_CN/000688factsheet.pdf',
              verificationStatus: 'verified'
            },
            pePercentile: {
              value: null,
              unit: 'percent',
              lookbackYears: 10,
              asOf: null,
              source: null,
              sourceUrl: null,
              verificationStatus: 'empty'
            },
            earningsGrowth: null,
            roe: null
          }
        ]
      }
    },

    /* ---------- 外溢：美利率 · 美元 · 油价 → 对中传导 ---------- */
    spillover: [
      {
        id: 'fedFundsTarget',
        name: '联邦基金目标区间',
        value: '4.00–4.25',
        unit: '%',
        asOf: '2026-12-09',
        source: '美联储 FOMC 2026-12-09',
        sourceUrl: 'https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm',
        channel: '全球利率与风险偏好：12:0 加息 25 个基点至 4.00%–4.25%；SEP 2027 年末中位数 4.6%（9 月为 4.1%）。12-30 发布的 12 月会议纪要确认：almost all 当时判断进一步上调目标区间可能合适；这是 12 月会议当时的讨论，不是纪要发布日的新利率决定。传导为中国外部融资成本。'
      },
      {
        id: 'usCpiOrPce',
        name: '美国 11 月核心 PCE 同比',
        value: '+3.4',
        unit: '%',
        asOf: '2026-12-23',
        source: '美国经济分析局 BEA 2026-12-23',
        sourceUrl: 'https://www.bea.gov/news/2026/personal-income-and-outlays-november-2026',
        channel: '输入性通胀预期与外需定价：11 月 PCE 价格指数同比 +3.8%、环比 +0.1%，核心同比 +3.4%、环比 +0.2%；12-10 公布的 11 月 CPI-U 季调环比 −0.1%、12 个月 +3.7%，核心环比 +0.2%、12 个月 +2.9%。黏性通过油价、利率两条链传到中国 PPI 与出口价格。'
      },
      {
        id: 'usGrowthSaar',
        name: '美国三季度 GDP（SAAR）',
        value: '+4.3',
        unit: '%',
        asOf: '2026-12-23',
        source: '美国经济分析局 BEA 2026-12-23',
        sourceUrl: 'https://www.bea.gov/news/2026/gdp-third-estimate-industries-corporate-profits-state-gdp-and-state-personal-income-3rd',
        channel: '外需景气：三次估计 SAAR +4.3%，与二次估计相同；季环比折年率，不可与中国 GDP 同比混比快慢；对中国机电出口订单有方向含义。'
      },
      {
        id: 'us10y',
        name: '10 年期美债收益率',
        value: '5.04',
        unit: '%',
        asOf: '2026-12-24',
        source: '美国财政部 Daily Treasury Par Yield Curve Rates（CMT，两位小数）2026-12-24；核验主源为官方 CSV 归档',
        sourceUrl: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rate-archives/par-yield-curve-rates-2026.csv',
        channel: '对中国融资成本与汇率的约束：美债收益率抬升抬高跨境融资成本、约束人民币汇率。利差只用两端均为 2026-12-24 的读数：美债 CMT 5.04 − 中债 1.5367 = 3.5033，约 3.50 个百分点（作者计算，非交易利差产品）。中债最新收盘为 12-25 的 1.5497%，不与 12-24 美债做同日利差。'
      },
      {
        id: 'cfetsReer',
        name: 'CFETS 人民币汇率指数',
        value: '105.30',
        unit: '',
        asOf: '2026-11-30',
        source: '中国货币网 2026-12-01',
        sourceUrl: 'https://www.chinamoney.org.cn/english/bmkidxrud/20261201/3458412.html',
        mom: 1.47,
        footnote: '同日发布并列：BIS 有效汇率 113.08，SDR 篮子指数 99.95。',
        channel: '汇率与出口利润：2026-11-30 收于 105.30，环比 +1.47%。月度 CFETS 指数优先于日度中间价叙事。并列 BIS 113.08、SDR 99.95。'
      },
      {
        id: 'dxy',
        name: '美元指数',
        value: '106.091',
        unit: '',
        asOf: '2026-12-24',
        source: '新华社 2026-12-25（纽约 12 月 24 日电）',
        sourceUrl: 'https://english.news.cn/20261225/155583320870481d8a1af9fca8c5465a/c.html',
        channel: '汇率与出口利润：美元指数波动影响人民币中间价与出口企业结汇。'
      },
      {
        id: 'usdcny',
        name: '美元兑人民币中间价',
        value: '6.7004',
        unit: '',
        asOf: '2026-12-25',
        source: '中国外汇交易中心 / 中国人民银行 2026-12-25',
        sourceUrl: 'https://www.pbc.gov.cn/zhengcehuobisi/125207/125217/125925/2026122509003725532/index.html',
        seriesNote: 'CFETS 人民币兑美元中间价（非即期收盘、非离岸 CNH）；日度中间价不作主叙事',
        channel: '汇率与出口利润：口径为 CFETS 人民币兑美元中间价（非即期收盘、非离岸 CNH）。较前一交易日（12-24 的 6.7040）调升 36 个基点。日度中间价不作主叙事。'
      },
      {
        id: 'brent',
        name: '布伦特原油',
        value: '90.80',
        unit: '美元/桶',
        asOf: '2026-12-24',
        source: '新华社 2026-12-25（纽约 12 月 24 日电）',
        sourceUrl: 'https://www.xinhuanet.com/20261225/d992fd71aaf1478bb32b8820180f7f79/c.html',
        ppiLagNote: '油价 → 国内 PPI 约 1–2 个季度滞后为工作假设，非计量结论，不可由单月涨跌线性外推。',
        channel: '输入性通胀与中下游利润：油价 → 国内 PPI 约 1–2 个季度滞后为工作假设，非计量结论，不可由单月涨跌线性外推。ICE 2 月合约期货收盘，非现货。'
      }
    ],

    longCycle: {
      label: '当前坐标（工作假设）',
      phase: '信用与地产仍在出清、总量增长温和修复（框架假设，非预测）',
      drivers: ['信用', '产能', '能源'],
      evidenceIds: ['reInvestYoY', 'privateFaiYoY', 'manufacturingPmi', 'brent'],
      disclaimer: '长波划分有争议，非预测；本块为框架假设，展开见教授课。不构成投资建议。',
      learnRef: ''
    },

    decisionAnchors: [
      {
        id: 'equity',
        title: '股市',
        ifThen: '若 12 月制造业 PMI 49.5（+0.1，仍低于荣枯线）在后续月份回到荣枯线上方、且布伦特不再二次冲高（12-24 ICE 2 月合约期货收于 90.80 美元/桶），则风险预算约束减轻；若美债利率与美元回升（10 年期美债 CMT 12-24 为 5.04%、美元指数 106.091），则需降低对估值扩张的预期。美联储已于 12-09 以 12:0 加息 25 个基点至 4.00%–4.25%。四只中证宽基滚动市盈率（计算用股本，截至 2026-10-30）已独立核验，数字只在 china.equityAnchor.indices[]；创业板指 PE 官方单张未标滚动，标 provisional、不进 watch/metrics。无官方 PE 分位序列，不把 pePercentile 写入观察清单。',
        watch: ['manufacturingPmi', 'brent', 'us10y', 'realRateProxy', 'cfetsReer'],
        metrics: [
          'equityAnchor.csi300.peTTM',
          'equityAnchor.csi500.peTTM',
          'equityAnchor.csi1000.peTTM',
          'equityAnchor.star50.peTTM'
        ]
      },
      {
        id: 'housing',
        title: '买房',
        ifThen: '若 1—11 月开发投资 −22.1%、新开工 −24.8% 未扭转，供给收缩仍在；一线新房环比 +0.1%、同比 +0.4%（由降转涨），价格按线城分化，5 年期 LPR 仍为 3.50%（2026-12-21 维持）。住户中长期贷款 1—11 月累计减少 1658 亿元（非余额同比），住户贷款合计仍净减少 1.8 万亿元。观察销售面积、待售面积与一线二手同比（11 月由降转涨至 +0.5%）是否延续。',
        watch: ['reInvestYoY', 'homePriceIndex', 'lpr5y', 'hhMediumLongLoan']
      },
      {
        id: 'career',
        title: '行业/创业',
        ifThen: '若制造业 PMI 继续低于荣枯线（12 月 49.5），尽管综合 PMI 产出指数已升至 50.4（+0.4），且 1—11 月固投 −8.9%、房地产开发投资 −22.1% 的地产链深收缩未扭转，传统施工与高耗能承压更明显；专项债仍为 1—9 月已发行 35608 亿元、进度 81%，1—11 月一般公共预算支出同比 +0.7%。条件随下期景气、固投与财政进度更新。非荐股、非行业排名。',
        watch: ['manufacturingPmi', 'reInvestYoY', 'faiYoY', 'specialBondProgress', 'realRateProxy']
      }
    ],

    learnHints: [
      { anchor: 'gdp-yoy-vs-saar', text: '中国 GDP 默认同比；美国季度 GDP 为 SAAR（季环比折年率），二者不可比快慢。', href: '' },
      { anchor: 'real-rate-proxy', text: 'cn10y − 核心 CPI 为近似实际利率，非正式官方口径。', href: '' },
      { anchor: 'brent-ppi-lag', text: '油价 → PPI 约 1–2 个季度滞后为工作假设，非计量结论。', href: '' }
    ],

    /* ---------- 全球事实卡 ---------- */
    globalFacts: [
      {
        h: '供给侧：配额已不是约束，储备却在见底',
        p: '3 月 1 日 8 国决定 4 月恢复增产 20.6 万桶/日，4 月 5 日决定 5 月继续增产，7 月七国继续增产 18.8 万桶/日，10 月 4 日决定 11 月产量连续第二个月不变（合计 3101 万桶/日）。5 月 1 日阿联酋正式退出 OPEC+。11 月 1 日七国决定 12 月维持 9 月要求产量（合计约 3101 万桶/日，连续第三个月不变）。11 月 29 日第 42 届欧佩克与非欧佩克部长级会议认可 MSC 评估作为 2027 年产量基数参考，但部分成员要求与独立咨询机构继续磋商、于 2027 年 3 月底前结束；后续产量水平将在 2027 年 6 月 6 日第 43 届会议上决定，若市场条件允许也可提前。官方声明未宣布新的产量配额。但海湾产油国实际出口仅为正常水平的 60%–80%，配额并不决定实际供应。另一端，G7 协调的 1 亿桶战略储备释放已接近尾声——10 月 29 日美国完成最后一批约 4000 万桶出借，SPR 库存降至约 2.83 亿桶、为 1982 年以来最低；法国宣布欧洲将在三个月内投放 4200 万桶（其中一半为柴油）。'
      },
      {
        h: '地缘侧：中选后的军事风险升级',
        p: '4 月 19 日美国终止伊朗海上石油制裁豁免，涉及约 1.4 亿桶海上原油。10 月 28 日美方告知海湾阿拉伯国家，需为中期选举后「可能短暂而激烈的军事行动」做好准备；媒体报道称特朗普计划使用「炸弹之母」，美军中央司令已于 29 日向特朗普汇报打击方案，对伊战争开支升至 470 亿美元。伊朗坚持美方须满足七项条件，尚未回复美副总统万斯的信函；卡塔尔向伊朗提交了旨在结束战事的新协议草案。IEA 预计 2026 年全球石油供应过剩量 373 万桶/日。'
      },
      {
        h: '利率侧：美联储与欧央行 12 月先后加息',
        p: '12 月 9 日 FOMC 以 12:0 将联邦基金利率目标区间上调 25 个基点至 4.00%–4.25%；12 月 SEP 联邦基金利率中位数 2027 年末为 4.6%（9 月为 4.1%）。10 年期美债 CMT 12 月 24 日为 5.04%。12 月 17 日欧洲央行将三大关键利率均上调 25 个基点：存款便利 2.75%、主要再融资 2.90%、边际贷款 3.15%，自 12-23 生效。10 月 29 日曾维持不变（存款便利 2.50%、主要再融资 2.65%、边际贷款 2.90%），为 6 月、9 月连续两次加息后首次按兵不动，且行长拉加德宣布将于 2027 年 2 月 7 日提前卸任。欧元区 9 月通胀升至 3.8%、三年新高，核心 2.5%。法国 5 年期 CDS 突破 100bp，为 2012 年以来首次。12 月 18 日日本银行以 7:2 多数决定将无担保隔夜拆借利率引导目标由约 1.25% 上调至约 1.5%；补充存款便利利率 1.5%，基本贷款利率 1.75%，自 12-21 生效。反对票：ASADA Toichiro、SATO Ayano。将继续上调政策利率、调整货币宽松程度，重视把基础 CPI 通胀稳定在 2% 左右。'
      }
    ],

    /* ---------- 政策与事件日历 ---------- */
    timeline: [
      { d: '2026-02-27', t: '美伊冲突爆发', tag: '地缘', tone: 'risk', body: '中东局势骤变，国际原油价格进入快速上行通道，3 月中国 PPI 同比由负转正。' },
      { d: '2026-03-01', t: 'OPEC+ 8 国决定 4 月恢复增产 20.6 万桶/日', tag: '供给', tone: 'global', body: '退出 165 万桶/日自愿减产进程重启，供给端压力重新主导定价。' },
      { d: '2026-04-07', t: '布伦特原油现货盘中触及 138 美元/桶', tag: '价格', tone: 'risk', body: '年内高点。霍尔木兹海峡通行受阻，全球石油供应急剧收缩。' },
      { d: '2026-04-19', t: '美国终止伊朗海上石油制裁豁免', tag: '制裁', tone: 'risk', body: '涉及约 1.4 亿桶海上原油，重质原油供应收紧、炼厂成本上升。' },
      { d: '2026-05-01', t: '阿联酋正式退出 OPEC+', tag: '供给', tone: 'global', body: '全球原油供给格局的结构性变化。' },
      { d: '2026-06-18', t: '美伊签署《伊斯兰堡谅解备忘录》', tag: '地缘', tone: 'global', body: '霍尔木兹海峡商船通行逐步恢复，地缘风险溢价加速出清，布伦特月均回落至 85.4 美元。' },
      { d: '2026-07-09', t: '美国取消对伊朗售油豁免并发动军事打击', tag: '地缘', tone: 'risk', body: '油价快速反弹至 85 美元附近，7 月内多次出现跌涨交替。' },
      { d: '2026-07-22', t: 'Alphabet 上调 2026 年资本开支至 2050 亿美元', tag: 'AI', tone: 'global', body: '四大云厂合计资本开支达 7250 亿美元，较上年增长 77%，AI 通胀叙事强化。' },
      { d: '2026-09-10', t: '沙特东西输油管道遭无人机袭击关停', tag: '地缘', tone: 'risk', body: '叠加胡塞武装袭击沙特导致曼德海峡通行间断，9 月布伦特现货月均价升至 114.1 美元。' },
      { d: '2026-09-16', t: 'FOMC 全票加息 25 个基点至 3.75%–4.00%', tag: '美联储', tone: 'us', body: '2023 年以来首次加息。SEP 将 2026/2027 年末利率中位数均上调至 4.1%，2% 通胀目标回归推迟至 2029 年。' },
      { d: '2026-09-29', t: '央行调整完善若干结构性货币政策工具', tag: '中国货币', tone: 'cn', body: 'PSL 利率下调 25bp 并纳入「六张网」；支农支小再贷款额度 +5000 亿元；科技创新技改再贷款 +2000 亿元，报销比例升至 100%；首套刚需房贷贴息政策首次出台。' },
      { d: '2026-09-30', t: '9 月制造业 PMI 回升至 50.1%', tag: '中国景气', tone: 'cn', body: '连续两个月位于扩张区间；生产指数 51.7%、新订单 50.5%。' },
      { d: '2026-10-02', t: '美国 9 月非农仅增 2.9 万人', tag: '美国就业', tone: 'us', body: '失业率升至 4.2%，平均时薪同比回落至 3.0%，CME FedWatch 显示 10 月加息概率一度降至 28.2%。' },
      { d: '2026-10-07', t: '美联储 9 月会议纪要公布；美债收益率创 2002 年以来新高', tag: '美联储', tone: 'us', body: '多数与会者认为年底前仍可能进一步加息，并认为 AI 投资正在增加通胀压力；10 年期美债盘中一度达 5.36%。' },
      { d: '2026-10-14', t: '中国 9 月 CPI +0.9%、PPI +5.0%；美国 9 月 CPI +3.7% 超预期', tag: '价格', tone: 'cn', body: '中国 PPI 创四年新高；美国核心 CPI 2.6% 超预期，10 月加息概率回升至约 43.7%。' },
      { d: '2026-10-19', t: '中国前三季度 GDP 增长 4.6%，三季度回升至 4.5%', tag: '中国增长', tone: 'cn', body: '同日潘功胜在金融街论坛提出 DR001 事实上已成为政策利率调控目标，下一步将研究把公开市场主要操作品种期限切换为隔夜。' },
      { d: '2026-10-20', t: '10 月 LPR 连续第 17 个月不变', tag: '中国货币', tone: 'cn', body: '1 年期 3.00%、5 年期以上 3.50%。银行净息差约 1.41%，报价行缺乏下调动力。' },
      { d: '2026-10-22', t: 'Meta 承诺未来支出总额升至 8250 亿美元', tag: 'AI', tone: 'risk', body: 'AI 基建融资担忧引发科技股抛售，纳指收跌 2.6%，创近四个月来最大单日跌幅；布伦特主力合约收于 112.92 美元。' },
      { d: '2026-10-23', t: '布伦特原油收于 116.72 美元/桶，黄金跌破 4000 美元', tag: '全球市场', tone: 'risk', body: '布伦特单日涨 3.14%，创近两个月新高；现货黄金收跌 0.69% 报 3995.38 美元/盎司；道指收跌 1.23% 报 52215 点，纳指收跌 0.21%。' },
      { d: '2026-10-26', t: '央行开展 7000 亿元一年期 MLF，操作利率 2.00%', tag: '中国货币', tone: 'cn', body: '同日央行推出债市非银大额赎回互换便利（BNSF）；银行间与交易所债券市场互联互通已具备落地条件。' },
      { d: '2026-10-27', t: '中国 1—9 月规模以上工业企业利润增长 15.5%', tag: '中国利润', tone: 'cn', body: '利润总额 60337.4 亿元，9 月单月 +14.4%。计算机通信电子 +103.8%、有色冶炼 +79.7%、煤炭开采 +57.0%；黑色冶炼 −73.3%、非金属矿物 −46.9%、汽车制造 −22.8%。' },
      { d: '2026-10-27', t: '美方告知海湾国家：中期选举后或对伊朗动武', tag: '地缘', tone: 'risk', body: '特朗普倾向在中选后打击伊朗的基础设施与核设施，对伊战争开支已升至 470 亿美元；卡塔尔同日向伊朗提交了旨在结束战事的新协议草案。' },
      { d: '2026-10-28', t: '美联储维持利率不变，两票主张加息', tag: '美联储', tone: 'us', body: 'FOMC 以 10:2 维持联邦基金利率目标区间 3.75%–4.00%，库克与哈马克主张加息 25 个基点。声明将经济评估由「稳健扩张」上调为「强劲」，沃什拒绝提供前瞻指引，并宣布 2027 年起每年一次会议改为不表决利率的宏观策略会议。' },
      { d: '2026-10-28', t: '加拿大央行三年多来首次加息', tag: '全球货币', tone: 'us', body: '加息 25 个基点至 2.5%，预计 2027 年大部分时间通胀维持在 3% 或以上；同期新西兰央行维持 2.75% 不变。' },
      { d: '2026-10-28', t: '油价反弹、黄金收复 4060 美元', tag: '全球市场', tone: 'risk', body: '布伦特 12 月合约收于 115.32 美元（+1.26%），WTI 收于 102.78 美元（+2.88%），伦敦现货金收于 4067 美元/盎司。美股三大指数小幅收涨，道指 +0.19%、标普 500 +0.28%、纳指 +0.27%。' },
      { d: '2026-10-29', t: '美国三季度 GDP SAAR +3.4%，9 月核心 PCE 升至 +3.1%', tag: '美国数据', tone: 'us', body: '季环比折年率创一年最快（预期 3.2%，前值 2.2%），不可与中国同比混比；核心 PCE 环比 +0.3%、整体 PCE +3.6% 为四个月最高；上周初请失业金降至 19.4 万人。10 年期美债收益率下破 5% 关口收于 4.937%。' },
      { d: '2026-10-29', t: '欧洲央行按兵不动，拉加德宣布提前卸任', tag: '全球货币', tone: 'global', body: '存款便利利率维持 2.50%、主要再融资 2.65%、边际贷款 2.90%，为 6 月、9 月连续两次加息后首次按兵不动。欧元区 9 月通胀升至 3.8%、三年新高，核心 2.5%。拉加德将于 2027 年 2 月 7 日提前离任，继任遴选程序已启动。' },
      { d: '2026-10-29', t: '科技股财报分化，纳指收跌 1.38%', tag: 'AI', tone: 'risk', body: '谷歌大跌 12.6%，市值蒸发约 4790 亿美元；英特尔因四季度营收指引逊于预期盘后重挫超 20%，亚马逊资本支出超 770 亿美元、自由现金流流出 424 亿美元。布伦特 12 月合约收于 114.88 美元，现货黄金回落至 4021.21 美元/盎司。' },
      { d: '2026-10-29', t: '美国完成战略石油储备最后一批出借', tag: '供给', tone: 'risk', body: '约 4000 万桶原油进入市场，SPR 库存降至约 2.83 亿桶，为 1982 年以来最低；法国经济部长宣布欧洲将在未来三个月投放 4200 万桶石油储备，其中一半为柴油。同日国家发改委宣布国内汽、柴油价格每吨分别上调 345 元、335 元。' },
      { d: '2026-10-31', t: '10 月制造业 PMI 回落至 49.3%', tag: '中国景气', tone: 'cn', body: '比上月下降 0.8 个百分点，重回收缩区间；生产 49.8%、新订单 49.4%、新出口订单 48.7%。非制造业商务活动指数 49.7%（−0.5），综合 PMI 产出指数 49.7%（−1.0）。' },
      { d: '2026-11-01', t: 'OPEC+ 七国决定 12 月维持产量不变', tag: '供给', tone: 'global', body: '沙特、俄罗斯、伊拉克、科威特、哈萨克斯坦、阿尔及利亚、阿曼线上会议决定 12 月维持 9 月要求产量，合计约 3101 万桶/日，为连续第三个月不变。下次会议 11 月 29 日。' },
      { d: '2026-11-02', t: '公开市场主要操作品种切换为隔夜逆回购，操作利率 1.25%', tag: '中国货币', tone: 'cn', body: '中国人民银行公开市场业务公告［2026］第13号（2026-10-30）：隔夜逆回购采用固定利率、数量招标，操作利率 1.25%；7 天期逆回购改为固定数量、利率招标，不再作为固定利率主政策锚。' },
      { d: '2026-11-02', t: '十四届全国人大常委会第二十五次会议开幕（11 月 2—6 日）', tag: '中国政策', tone: 'cn', body: '增量政策的可能窗口；截至数据截止日尚未纳入可核验的决议文本。' },
      { d: '2026-11-06', t: '中国 10 年期国债收益率报 1.5868%', tag: '中国利率', tone: 'cn', body: '中债国债收益率曲线 2026-11-06；较上期快照所用 10-29 的 1.6233% 下行。同日美国 10 年期 CMT 为 4.86%，两端相减约 3.27 个百分点（同一交易日、非交易利差产品）。' },
      { d: '2026-11-06', t: '美国 10 月非农就业初值 +16.5 万人', tag: '美国就业', tone: 'us', body: 'BLS Employment Situation（USDL-26-1632，08:30 ET）：非农就业增加 16.5 万人（初值 p），高于此前 12 个月平均每月 4.8 万人；失业率 4.1%（变动不大，9 月为 4.2%），失业人数 710 万。8 月由 +13.3 万修订至 +18.6 万，9 月由 +2.9 万修订至 +6.0 万，8—9 月合计上修 8.4 万。平均时薪环比 +14 美分 / +0.4% 至 38.00 美元，同比 +3.1%；周工时 34.4 小时不变。来源：https://www.bls.gov/news.release/empsit.nr0.htm' },
      { d: '2026-11-07', t: '10 月末外汇储备 34052 亿美元', tag: '中国外储', tone: 'cn', body: '国家外汇管理局：2026 年 10 月末外汇储备 34052 亿美元，较 9 月末上升 49 亿美元、升幅 0.14%。来源：https://www.safe.gov.cn/safe/2026/1106/28067.html' },
      { d: '2026-11-09', t: '中国 10 月 CPI +0.7%、PPI +5.7%', tag: '价格', tone: 'cn', body: '国家统计局 09:30 发布：CPI 同比 +0.7%、环比持平；核心 CPI（不包括食品和能源）同比 +0.8%、环比持平。食品同比 −2.9%，其中鲜菜 −16.9%、下拉约 0.31 个百分点。PPI 同比 +5.7%、环比 +0.7%；生产资料同比 +7.4%（上拉约 5.77 个百分点），生活资料 −0.1%。PPI − CPI 剪刀差扩大至 5.0 个百分点（作者计算）。' },
      { d: '2026-11-10', t: '海关总署公布 10 月货物贸易：进出口同比 +31.2%', tag: '中国贸易', tone: 'cn', body: '海关总署 11 月 10 日：10 月货物贸易进出口 4.87 万亿元、同比 +31.2%，出口 2.79 万亿元、+28.7%，进口 2.08 万亿元、+34.7%。1—10 月进出口 44.81 万亿元、同比 +20.0%，出口 25.99 万亿元、+17.6%，进口 18.82 万亿元、+23.6%（增速快于出口 6 个百分点）。1—10 月机电产品出口 16.81 万亿元、同比 +25.2%，占同期出口总值 64.7%，比重较去年同期提升 3.9 个百分点；「新三样」产品出口同比 +46.5%（与电动摩托车及脚踏车 +33.3%、风力发电机组及其零件 +19.7% 并列，官方稿未拆电动汽车 / 锂电池分项）。亿元精表（海关总署英文统计表，单位：亿元、一位小数）10 月进出口 48 683.2、出口 27 905.5、进口 20 777.7。来源：http://english.customs.gov.cn/Statics/7ab4e985-5847-4010-b6a5-5e2b191a5737.html ；中国政府网转新华社 https://www.gov.cn/lianbo/202611/content_7085644.htm ；中新社 https://www.chinanews.com.cn/cj/2026/11-10/10729359.shtml' },
      { d: '2026-11-10', t: '美国 10 月 CPI 季调环比 +0.4%，核心 +0.3%', tag: '美国数据', tone: 'us', body: 'BLS USDL-26-1685（08:30 ET）：CPI-U 季调环比 +0.4%（9 月 +0.6%），食品 +0.5%，能源 +0.7%（汽油全品种 +1.0%；季调前汽油 −0.7%），住房 +0.3%（贡献全项月增逾三成），核心（除食品和能源）+0.3%（与 8 月、9 月相同）。因拨款空窗未采集 2025 年 10 月调查，BLS 无法公布多数序列——包括全项与核心——的 2026 年 10 月 12 个月变动（Table A 为破折号）。季调前 CPI-U 指数 337.511（1982-84=100），当月 +0.2%。汽油全品种等少数分项有 12 个月读数（+37.4%），不能替代全项同比。下次发布 2026-12-10（11 月 CPI）。来源：https://www.bls.gov/news.release/cpi.nr0.htm' },
      { d: '2026-11-13', t: '人民银行公布 10 月金融统计：社融存量同比 +7.2%', tag: '中国信用', tone: 'cn', body: '中国人民银行《2026年10月金融统计数据报告》（2026-11-13 17:00，当期数据为初步数）：10 月末社会融资规模存量 469.16 万亿元，同比 +7.2%；对实体经济发放的人民币贷款余额 279.31 万亿元，同比 +4.6%。前十个月社融增量累计 28.61 万亿元，比上年同期少 2.29 万亿元；10 月单月约 1.15 万亿元（=28.61−27.46，由累计相减、可能含修订，不是报告单列的当月数）。M2 359.06 万亿元、同比 +7.1%；M1 116.9 万亿元、同比 +4.4%（2025-01 起新口径）；M0 15 万亿元、同比 +10.7%；前十个月净投放现金 9023 亿元。前十个月人民币贷款增加 11.42 万亿元：住户贷款减少 1.46 万亿元（短期减少 1.41 万亿元，中长期减少 501 亿元）；企（事）业单位贷款增加 12.39 万亿元（短期 4.65、中长期 6.69、票据融资 9283 亿元）；非银行业金融机构贷款减少 2395 亿元。人民币贷款余额 283.33 万亿元、同比 +4.7%（脚注口径，不作对实体柱）。来源：https://www.pbc.gov.cn/diaochatongjisi/116219/116225/2026111317040354319/index.html ；中国政府网转新华社 https://www.gov.cn/lianbo/202611/content_7085973.htm' },
      { d: '2026-11-16', t: '统计局公布 10 月运行：工业 +4.8%，社零 +0.4%，失业率 5.1%', tag: '中国增长', tone: 'cn', body: '国家统计局 2026-11-16 10:00《10月份国民经济运行总体平稳、向新向优》：10 月规模以上工业增加值同比 +4.8%、环比 +0.21%，1—10 月 +5.3%；分门类采矿业 +0.7%、制造业 +5.4%、电热燃气水 +4.4%，装备制造业 +10.6%、高技术制造业 +17.6%。10 月社零 46463 亿元、同比 +0.4%、环比 +0.02%，1—10 月 416464 亿元、同比 +1.0%。10 月城镇调查失业率 5.1%（比上月下降 0.1 个百分点），1—10 月均值 5.2%，与上年同期持平。1—10 月固定资产投资（不含农户，可比口径）364824 亿元、同比 −8.1%，10 月环比 −2.93%；房地产开发投资 57215 亿元、同比 −21.6%；房屋新开工面积 37036 万平方米、同比 −24.4%；新建商品房销售面积 61358 万平方米、同比 −13.7%。10 月末新建商品房待售面积 74412 万平方米、同比 −1.7%。10 月 70 城新建商品住宅一线环比持平、同比 −0.1%（杨彩芳解读官方一二三线，不自行加总城市表）。来源：https://www.stats.gov.cn/sj/zxfb/202611/t20261116_1965844.html' },
      { d: '2026-11-18', t: '美联储公布 10 月会议纪要：几乎所有与会者认为后续加息可能合适', tag: '美联储', tone: 'us', body: '美联储于 2026-11-18 14:00 EST 发布 10 月 27—28 日会议纪要。正式投票 10:2 维持联邦基金利率目标区间 3.75%–4.00%，库克与哈马克主张本次加息 25 个基点。多数与会者支持本次维持；几乎所有与会者判断，在其对通胀与劳动力市场的基线展望下，进一步上调目标区间——大体与 9 月 SEP 一致——可能是合适的，以确保通胀及时回到 2%。有与会者（原文 a couple of participants）提到，若后续通胀数据不利，下次会议可考虑大于 25 个基点的加息幅度。未来决定取决于到来的数据、演变中的展望与风险平衡。上述为 10 月会议当时的讨论，不是 11-18 的新数据或新的政策决定。来源：https://www.federalreserve.gov/newsevents/pressreleases/monetary20261118a.htm ；https://www.federalreserve.gov/monetarypolicy/fomcminutes20261028.htm' },
      { d: '2026-11-20', t: '11 月 LPR 连续第 18 个月不变', tag: '中国货币', tone: 'cn', body: '1 年期 3.00%、5 年期以上 3.50%（官方原文 3.0% / 3.5%），与 2026 年 10 月 20 日报价相同。上次下调为 2025-05-20（1 年期与 5 年期以上各降 10 个基点至 3.0%/3.5%，依据中国政府网转《人民日报》2025-05-21 与人民银行 2025-05-20 公告）。连续第 18 个月为作者按月度官方公告计数（上次下调后第一个不变月为 2025-06，至 2026-11），11-20 公告正文未写连续月数。来源：https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125440/3876551/2026112008255480718/index.html ；https://www.chinamoney.com.cn/chinese/rdgz/20261120/3453464.html' },
      { d: '2026-11-20', t: '外溢快照：美债 10Y 4.92%、布伦特 92.57、美元指数 103.808', tag: '外溢', tone: 'global', body: '美国财政部 Daily Treasury Par Yield Curve：11/20/2026 的 10 Yr CMT 为 4.92（官方表两位小数）。新华社 11-21（纽约 11-20 电）：ICE 1 月布伦特期货收于 92.57 美元/桶（+59 美分 / +0.64%），NYMEX 12 月 WTI 收于 83.98 美元/桶（+77 美分 / +0.93%）；美元指数纽约汇市尾市收于 103.808（当天下跌 0.08%）。中国 10 年期国债仍为 2026-11-06 中债 1.5868%，本期不计算同一交易日利差。11 月 23 日 CFETS 人民币兑美元中间价 6.7120，较前一交易日（11-20 的 6.7131）调升 11 个基点（日度中间价不作主叙事）。来源：https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value_month=202611 ；http://www.news.cn/20261121/676619a3fa0e42c8ac797b08d5007060/c.html ；https://www.news.cn/20261121/f65565b40f704447873ecfc890197b77/c.html ；https://www.pbc.gov.cn/zhengcehuobisi/125207/125217/125925/2026112309060870927/index.html' },
      { d: '2026-11-25', t: '美国三季度 GDP 二次估计 SAAR +4.3%，10 月核心 PCE 同比 +3.3%', tag: '美国数据', tone: 'us', body: 'BEA 于 08:30 EST 同时发布。实际 GDP 季环比折年率二次估计为 +4.3%，较 10 月 29 日初值 +3.4% 上修 0.9 个百分点，主要来自投资与消费上修；二季度为 +2.2%。不可与中国同比混比。对私人国内购买者的实际最终销售（消费+私人固定投资）+5.8%（亦上修 0.9 个百分点）。当期生产利润（含存货估价与资本消耗调整）增加 2060 亿美元（二季度为增加 3840 亿美元）。10 月 PCE 价格指数同比 +3.8%、环比 +0.3%；除食品和能源（核心）同比 +3.3%、环比 +0.3%。个人收入环比 +0.7%，个人储蓄率 4.1%。下次发布：2026-12-23（11 月个人收入与支出；三季度 GDP 三次估计）。来源：https://www.bea.gov/news/2026/gdp-second-estimate-and-corporate-profits-3rd-quarter-2026 ；https://www.bea.gov/news/2026/personal-income-and-outlays-october-2026' },
      { d: '2026-11-27', t: '中国 1—10 月规模以上工业企业利润增长 16.0%', tag: '中国利润', tone: 'cn', body: '利润总额 67373.6 亿元，10 月单月 +20.1%。计算机通信电子 +100.9%、有色冶炼 +71.7%、煤炭开采 +61.4%；黑色冶炼 −14.2%、非金属矿物 −46.7%、汽车制造 −26.0%。石油加工由亏转盈（1066.7 亿元，上年同期亏损无法计同比）。来源：https://www.stats.gov.cn/sj/zxfb/202611/t20261127_1965949.html' },
      { d: '2026-11-29', t: 'OPEC+ 推迟 2027 年产量安排至明年 6 月会议', tag: '供给', tone: 'global', body: '第 42 届欧佩克与非欧佩克部长级会议（视频会议）认可 MSC 评估作为 2027 年产量基数参考，但部分成员要求与独立咨询机构继续磋商、于 2027 年 3 月底前结束；后续产量水平将在 2027 年 6 月 6 日第 43 届会议上决定，若市场条件允许也可提前。沙特、俄罗斯、伊拉克、科威特、哈萨克斯坦、阿尔及利亚、阿曼同日线上会议呼吁保障海上航线与能源基础设施，指出航运和保险成本已超过商品价值的三分之一；官方两份声明均未宣布新的产量配额。来源：https://www.opec.org/pr-detail/628-29-november-2026.html ；https://www.opec.org/pr-detail/2055623-29-november-2026.html ；https://www.news.cn/20261130/c91ecb29d94340dba99f766dcb3e236c/c.html' },
      { d: '2026-11-30', t: '11 月制造业 PMI 略升至 49.4%，仍低于荣枯线', tag: '中国景气', tone: 'cn', body: '比上月 +0.1；生产 50.5%（+0.7，升至扩张）；新订单 49.4%（持平）；新出口订单 48.9%；大型 49.6%（−0.6，降至临界点以下），中型 49.8%（+1.4），小型 47.8%（+0.3）；非制造业商务活动指数 49.7%（持平）；综合 PMI 产出指数 50.0%（+0.3，升至临界点）。来源：https://www.stats.gov.cn/sj/zxfb/202611/t20261130_1965955.html' },
      { d: '2026-12-01', t: 'CFETS 人民币汇率指数 11 月末收于 105.30（环比 +1.47%）', tag: '中国汇率', tone: 'cn', body: '中国外汇交易中心 2026-12-01 08:30 发布：CFETS RMB Index on 30 November 2026 closed at 105.30, gaining 1.47% from the end of last month。并列 BIS 篮子 113.08（+1.35%）、SDR 篮子 99.95（+1.11%），均为 30 November 2026。月度 CFETS 指数优先于日度中间价叙事。来源：https://www.chinamoney.org.cn/english/bmkidxrud/20261201/3458412.html' },
      { d: '2026-12-04', t: '美国 11 月非农就业 essentially unchanged（−6,000）', tag: '美国就业', tone: 'us', body: 'BLS Employment Situation（USDL-26-1747，08:30 ET）：非农就业 −6,000（官方「essentially unchanged」）；失业率 4.0%（changed little），失业人数 690 万。劳动力参与率 61.8%，就业人口比 59.3%。9 月由 +6.0 万修订至 +0.3 万，10 月由 +16.5 万修订至 +14.4 万，两月合计下修 7.8 万。平均时薪环比 +8 美分 / +0.2% 至 38.10 美元，同比 +3.0%；周工时 34.4 小时不变。前 12 个月平均月增 6.7 万。下次发布：2027-01-08（12 月就业形势）。来源：https://www.bls.gov/news.release/empsit.nr0.htm ；https://www.bls.gov/ces/news.htm' },
      { d: '2026-12-04', t: '外溢快照：美债 10Y 5.01%、布伦特 91.63、美元指数 104.899', tag: '外溢', tone: 'global', body: '美国财政部 Daily Treasury Par Yield Curve CSV：12/04/2026 的 10 Yr CMT 为 5.01（官方表两位小数；TextView 为 JS 表，核验以 CSV 为准）。新华社纽约 12 月 4 日电（页面 12-05）：ICE 2 月布伦特期货收于 91.63 美元/桶（−1.31 美元 / −1.41%），NYMEX 1 月 WTI 收于 83.15 美元/桶（−1.21 美元 / −1.43%）；此前 11-20 快照为 ICE 1 月 / NYMEX 12 月。美元指数纽约汇市尾市收于 104.899（当天下跌 0.13%；相对上一快照 103.808 仍为回升）。中国 10 年期国债仍为 2026-11-06 中债 1.5868%，本期不计算同一交易日利差。同日 CFETS 人民币兑美元中间价 6.7050，较前一交易日（12-03 的 6.7052）调升 2 个基点（日度中间价不作主叙事）。来源：https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rate-archives/par-yield-curve-rates-2026.csv ；https://www.news.cn/world/20261205/8606f8bc28034761a83d24f4d920f984/c.html ；https://www.news.cn/world/20261205/b810c47c4d87434b8b13f4f7421b33df/c.html ；https://www.pbc.gov.cn/zhengcehuobisi/125207/125217/125925/2026120408593373387/index.html' },
      { d: '2026-12-07', t: '11 月末外汇储备 33841 亿美元', tag: '中国外储', tone: 'cn', body: '国家外汇管理局 2026-12-07 发布：截至 2026 年 11 月末，我国外汇储备规模为 33841 亿美元，较 10 月末下降 210 亿美元、降幅 0.62%。官方归因：美元指数上涨、全球主要金融资产价格涨跌互现，汇率折算和资产价格变化等因素综合作用。来源：https://www.safe.gov.cn/safe/2026/1207/28214.html' },
      { d: '2026-12-08', t: '海关总署公布 11 月货物贸易：进出口同比 +27.8%', tag: '中国贸易', tone: 'cn', body: '海关总署 2026-12-08 发布。11 月货物贸易进出口 4.99 万亿元、同比 +27.8%，出口 2.89 万亿元、+23.4%，进口 2.1 万亿元、+34.3%。1—11 月进出口 49.8 万亿元、同比 +20.8%，出口 28.87 万亿元、+18.1%，进口 20.93 万亿元、+24.6%。1—11 月机电产品出口 18.74 万亿元、同比 +25.9%。海关英文统计精表 11 月尚未挂出，需求表仍为 10 月 / 1—10 月亿元精表，本条用快讯万亿元口径。来源：https://www.gov.cn/lianbo/202612/content_7088135.htm ；https://www.chinanews.com.cn/cj/2026/12-08/10744689.shtml ；https://www.chinanews.com.cn/aseaninfo/2026/12-08/10744779.shtml ；http://www.news.cn/20261208/d4e61b286e4c4aab93952d36fc51dbeb/c.html' },
      { d: '2026-12-09', t: '中国 11 月 CPI +0.6%、PPI +5.3%', tag: '价格', tone: 'cn', body: '国家统计局 2026-12-09 09:30 发布：CPI 同比 +0.6%、环比 −0.2%；核心 CPI（不包括食品和能源）同比 +0.8%，涨幅与上月相同，环比 −0.1%。食品同比 −3.7%，其中鲜菜 −23.6%、下拉约 0.47 个百分点。PPI 同比 +5.3%、环比 −0.3%；生产资料同比 +6.8%（上拉约 5.35 个百分点），生活资料 −0.4%；购进价格同比 +8.4%。PPI − CPI 剪刀差收窄至 4.7 个百分点（作者计算；10 月为 5.0）。来源：https://www.stats.gov.cn/sj/zxfb/202612/t20261209_1966050.html ；https://www.stats.gov.cn/sj/zxfb/202612/t20261209_1966049.html' },
      { d: '2026-12-09', t: '美联储 12 月加息 25 个基点至 4.00%–4.25%，12:0', tag: '美联储', tone: 'us', body: 'FOMC 以 12:0 决定将联邦基金利率目标区间上调 25 个基点至 4.00%–4.25%。声明：经济活动强劲扩张；就业增长与劳动力增长同步，失业率变化不大；通胀仍处高位；本次行动有助于通胀及时回到 2%。实施说明：准备金利率（IORB）升至 4.15%，自 12-10 生效；主要信贷利率升至 4.25%。12 月 SEP（18 位参与者）：联邦基金利率中位数 2026 年末 4.1%、2027 年末 4.6%（9 月为 4.1%）、2028 年末 4.1%、2029 年末 3.6%、长期 3.4%；PCE 通胀中位数 2026 3.7%、2027 2.4%；核心 PCE 2026 3.3%、2027 2.7%；实际 GDP 2026 2.9%（四季度同比口径的年度变化，不是 SAAR）；失业率 2026 4.1%。来源：https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm ；https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a1.htm ；https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm' },
      { d: '2026-12-10', t: '中央经济工作会议定调明年财政更加积极有效、货币适度宽松', tag: '中国政策', tone: 'cn', body: '会议 12 月 9—10 日在北京举行（新华社北京 12 月 10 日电）。实施更加积极有效的财政政策：保持适当的财政赤字、债务规模和财政支出强度。实施适度宽松的货币政策：综合运用降准降息等多种货币政策工具，保持流动性充裕；保持人民币汇率在合理均衡水平上基本稳定。实施积极有为的宏观政策；把实施扩大内需战略和就业优先战略摆在突出位置。要推动消费扩容提质，促进投资止跌回稳；构建房地产发展新模式，坚定不移控增量、分类施策去库存，完善住房需求支持政策，努力稳住房地产市场。人民银行 12-11 党委会议传达学习中央经济工作会议精神，重申实施适度宽松的货币政策。来源：https://china.chinadaily.com.cn/a/202612/10/WS6b1a8582e4b0e14252fd0b4d.html ；https://www.pbc.gov.cn/goutongjiaoliu/113456/113469/2026121119092744949/index.html' },
      { d: '2026-12-10', t: '美国 11 月 CPI 季调环比 −0.1%，12 个月 +3.7%', tag: '美国数据', tone: 'us', body: 'BLS USDL-26-1764（08:30 ET）：CPI-U 季调环比 −0.1%（10 月 +0.4%，9 月 +0.6%）；12 个月 +3.7%（未季调）。核心（除食品和能源）季调环比 +0.2%（此前连续 3 个月 +0.3%）；12 个月 +2.9%。能源环比 −4.6%，汽油全品种 −8.6%；食品环比 +0.5%；住房环比 +0.4%。来源：https://www.bls.gov/news.release/cpi.nr0.htm' },
      { d: '2026-12-11', t: '外溢快照：美债 10Y 4.88%、布伦特 84.77、美元指数 105.506', tag: '外溢', tone: 'global', body: '美国财政部 Daily Treasury Par Yield Curve CSV：12/11/2026 的 10 Yr CMT 为 4.88（官方表两位小数；12/09 = 4.92，12/04 = 5.01）。新华社纽约 12 月 11 日电（页面 12-12）：ICE 2 月布伦特期货收于 84.77 美元/桶（−5.41 美元 / −6.0%），NYMEX 1 月 WTI 收于 77.20 美元/桶（−4.71 美元 / −5.75%）；与 12-04 同一合约月。美元指数纽约汇市尾市收于 105.506（当天下跌 0.16%）。同日 CFETS 人民币兑美元中间价 6.7088，较前一交易日（12-10 的 6.7053）调贬 35 个基点（日度中间价不作主叙事）。中国 10 年期国债为 2026-12-11 中债 1.5173%；美 4.88 − 中 1.5173 = 3.3627 个百分点（作者计算，非交易利差产品；两端同为 12-11 才可写该利差）。来源：https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rate-archives/par-yield-curve-rates-2026.csv ；https://www.news.cn/20261212/54cf862f174547bf8ada2ab1c5fb7437/c.html ；http://www.news.cn/20261212/9325952913254c808311004a1cd2840e/c.html ；https://www.pbc.gov.cn/zhengcehuobisi/125207/125217/125925/2026121109014193155/index.html ；https://www.pbc.gov.cn/zhengcehuobisi/125207/125217/125925/2026121009043670969/index.html ；https://yield.chinabond.com.cn/cbweb-pbc-web/pbc/more?locale=cn_ZH' },
      { d: '2026-12-14', t: '人民银行公布 11 月金融统计：社融存量同比 +7%', tag: '中国信用', tone: 'cn', body: '中国人民银行《2026年11月金融统计数据报告》（2026-12-14 17:00，当期数据为初步数）：11 月末社会融资规模存量 470.67 万亿元，同比 +7%；对实体经济发放的人民币贷款余额 279.39 万亿元，同比 +4.5%。前十一个月社融增量累计 30.21 万亿元，比上年同期少 3.18 万亿元；11 月单月约 1.60 万亿元（=30.21−28.61，由累计相减、可能含修订，不是报告单列的当月数）。M2 361.04 万亿元、同比 +7.1%；M1 117.67 万亿元、同比 +4.2%（2025-01 起新口径）；M0 15.13 万亿元、同比 +10.1%；前十一个月净投放现金 1.03 万亿元。前十一个月人民币贷款增加 11.64 万亿元：住户贷款减少 1.8 万亿元（短期减少 1.64 万亿元，中长期减少 1658 亿元）；企（事）业单位贷款增加 12.8 万亿元（短期 4.6、中长期 7.15、票据融资 9366 亿元）；非银行业金融机构贷款减少 1531 亿元。人民币贷款余额 283.55 万亿元、同比 +4.6%（脚注口径，不作对实体柱）。11 月同业拆借月加权平均利率 1.32%，质押式回购 1.36%。来源：https://www.pbc.gov.cn/diaochatongjisi/116219/116225/2026121417022052141/index.html' },
      { d: '2026-12-15', t: '11 月 70 城：一线新建同比由降转涨至 +0.4%', tag: '中国地产', tone: 'cn', body: '国家统计局城市司高级统计师杨彩芳解读（2026-12-15 09:30；官方一二三线分组，禁止自行加总城市表）：11 月一线城市新建商品住宅环比由上月持平转为 +0.1%（上海 +0.4%、广州 +0.1%、深圳 +0.3%、北京 −0.2%），同比由上月 −0.1% 转为 +0.4%（上海 +3.1%、广州 +0.1%、深圳 +0.9%、北京 −2.3%）。一线二手住宅环比由上月 +0.2% 转为 −0.2%，同比由上月 −0.4% 转为 +0.5%。二、三线新建环比分别 −0.1%、−0.2%（降幅与上月相同），同比分别 −1.8%、−3.4%（降幅均收窄 0.2 个百分点）；二手环比均 −0.3%（降幅与上月相同），同比分别 −3.8%、−4.7%（降幅均收窄 0.3 个百分点）。1—11 月开发投资 / 销售 / 新开工 / 固投 / 待售面积见同日统计局 11 月运行条。来源：https://www.stats.gov.cn/sj/sjjd/202612/t20261215_1966078.html ；交叉 https://www.stats.gov.cn/sj/zxfb/202612/t20261215_1966077.html' },
      { d: '2026-12-15', t: '统计局公布 11 月运行：工业 +4.6%，社零 +0.5%，失业率 5.1%', tag: '中国增长', tone: 'cn', body: '国家统计局 2026-12-15 10:00《11月份经济运行总体平稳 向新向优态势明显》：11 月规模以上工业增加值同比 +4.6%、环比 +0.31%，1—11 月 +5.2%；分门类采矿业 +0.3%、制造业 +4.8%、电热燃气水 +7.3%，装备制造业 +10.2%、高技术制造业 +18.3%。11 月服务业生产指数同比 +4.3%，1—11 月 +4.6%。11 月社零 44096 亿元、同比 +0.5%、环比 −0.15%，1—11 月 460560 亿元、同比 +1.0%。11 月城镇调查失业率 5.1%（与上月持平），1—11 月均值 5.2%，与上年同期持平。1—11 月固定资产投资（不含农户，可比口径）395107 亿元、同比 −8.9%，11 月环比 −0.57%；房地产开发投资 60761 亿元、同比 −22.1%；房屋新开工面积 40125 万平方米、同比 −24.8%；新建商品房销售面积 66377 万平方米、同比 −14.6%。11 月末新建商品房待售面积 74042 万平方米、同比 −1.8%。来源：https://www.stats.gov.cn/zwfwck/sjfb/202612/t20261215_1966084.html' },
      { d: '2026-12-17', t: '欧洲央行加息 25 个基点，存款便利利率升至 2.75%', tag: '全球货币', tone: 'global', body: '管理委员会决定将三大关键利率均上调 25 个基点：存款便利利率 2.75%、主要再融资利率 2.90%、边际贷款利率 3.15%，自 2026-12-23 起生效。理由：3 月开始的能源冲击近几个月更为持久，预计带来更强的通胀压力（尤其是近期）；对核心通胀与工资的影响目前有限，但冲击的全部影响仍在展开；在全球 AI 建设与政府基建、国防支出支撑下经济继续增长，但增速放缓。欧元体系工作人员预测（Eurosystem staff projections，不是本站判断）：整体 HICP 通胀 2026 年与 2027 年均 3.1%、2028 年 2.3%、2029 年 2.0%；剔除能源食品 2026 年 2.4%、2027 年 2.8%、2028 年 2.4%、2029 年 2.3%；通胀路径较 9 月预测上修，主要因能源价格持续偏高并逐步传导至核心通胀。GDP 增长 2026 年 1.1%，2027、2028、2029 年均为 1.4%。增长风险仍偏下行；通胀风险仍偏上行但更趋平衡。数据依赖、逐次会议决定，不预先承诺利率路径。来源：https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html' },
      { d: '2026-12-18', t: '财政部公布 1—11 月财政收支：一般公共预算收入 +4.5%', tag: '中国财政', tone: 'cn', body: '财政部国库司 2026-12-18：《2026年1-11月财政收支情况》。1—11 月全国一般公共预算收入 209592 亿元，同比 +4.5%；其中税收收入 174121 亿元、同比 +5.6%，非税收入 35471 亿元、同比 −0.6%。全国一般公共预算支出 250293 亿元，同比 +0.7%。全国政府性基金预算收入 34752 亿元，同比 −13.7%；其中国有土地使用权出让收入 22557 亿元，同比 −22.5%。全国政府性基金预算支出 80004 亿元，同比 −13.2%。该稿不含专项债进度。来源：https://gks.mof.gov.cn/tongjishuju/202612/t20261218_4006919.htm' },
      { d: '2026-12-18', t: '日本银行将无担保隔夜拆借利率引导目标上调至约 1.5%', tag: '全球货币', tone: 'global', body: '日本银行政策委员会以 7:2 多数决定，将无担保隔夜拆借利率引导目标由约 1.25% 上调至约 1.5%；补充存款便利利率 1.5%，基本贷款利率 1.75%；自 2026-12-21 生效。反对票：ASADA Toichiro、SATO Ayano（均认为宜维持现行指引以观察此前加息的累积效果）。前瞻：将继续上调政策利率、调整货币宽松程度；重视把基础 CPI 通胀稳定在 2% 左右。来源：https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf ；参考资料 https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218b.pdf（previously around 1.25%）' },
      { d: '2026-12-18', t: '外溢快照：美债 10Y 4.98%、布伦特 90.02、美元指数 106.292', tag: '外溢', tone: 'global', body: '美国财政部 Daily Treasury Par Yield Curve CSV：12/18/2026 的 10 Yr CMT 为 4.98（官方表两位小数；12/17 = 4.99，12/11 = 4.88）。新华社纽约 12 月 18 日电（页面 12-19）：ICE 2 月布伦特期货收于 90.02 美元/桶（+36 美分 / +0.4%），NYMEX 1 月 WTI 收于 81.25 美元/桶（−26 美分 / −0.32%）；与 12-11 同一合约月。美元指数纽约汇市尾市收于 106.292（当天上涨 0.23%；新华社纽约 12 月 18 日电，新浪转载）。同日 CFETS 人民币兑美元中间价 6.7060，较前一交易日（12-17 的 6.7087）调升 27 个基点（日度中间价不作主叙事）。中国 10 年期国债为 2026-12-18 中债 1.5054%；美 4.98 − 中 1.5054 = 3.4746 个百分点（作者计算，非交易利差产品；两端同为 12-18 才可写该利差）。来源：https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rate-archives/par-yield-curve-rates-2026.csv ；https://english.news.cn/20261219/552e7278e5794c49ba62642b1d37e553/c.html ；http://finance.sina.com.cn/roll/2026-12-19/doc-inkermpr0949547.shtml ；https://www.pbc.gov.cn/zhengcehuobisi/125207/125217/125925/2026121809005753472/index.html ；https://www.pbc.gov.cn/zhengcehuobisi/125207/125217/125925/2026121708550677091/index.html ；https://yield.chinabond.com.cn/cbweb-pbc-web/pbc/historyQuery?startDate=2026-12-11&endDate=2026-12-18&gjqx=0&qxId=ycqx&locale=en_US' },
      { d: '2026-12-21', t: '12 月 LPR 连续第 19 个月不变', tag: '中国货币', tone: 'cn', body: '1 年期 3.00%、5 年期以上 3.50%（官方原文 3.0% / 3.5%），与 2026 年 11 月 20 日报价相同。上次下调为 2025-05-20（1 年期与 5 年期以上各降 10 个基点至 3.0%/3.5%，依据中国政府网转《人民日报》2025-05-21 与人民银行 2025-05-20 公告）。连续第 19 个月为作者按月度官方公告计数（上次下调后第一个不变月为 2025-06，至 2026-12），12-21 公告正文未写连续月数。来源：https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125440/3876551/2026122108221324472/index.html ；https://www.chinamoney.com.cn/chinese/rdgz/20261221/3469364.html' },
      { d: '2026-12-23', t: '美国三季度 GDP 三次估计 SAAR +4.3%，11 月核心 PCE 同比 +3.4%', tag: '美国数据', tone: 'us', body: 'BEA 于 08:30 EST 同时发布。实际 GDP 季环比折年率三次估计为 +4.3%，与二次估计相同（increased at the same rate as in the second estimate）；初值 +3.4%，二季度 +2.2%。不可与中国同比混比。投资与出口上修，被消费下修抵消；进口下修。对私人国内购买者的实际最终销售 +5.5%，较上次估计下修 0.3 个百分点（初值 4.9、二次 5.8、三次 5.5）。实际 GDI +4.6%，上修 0.2 个百分点；GDP 与 GDI 平均 +4.4%，与此前相同。当期生产利润（含存货估价与资本消耗调整）增加 2009 亿美元，下修 52 亿美元。国内购买价格指数 +2.8%（上修 0.1）；季度 PCE 价格指数 SAAR +2.2%、核心 +2.6%，均上修 0.1——这是从 2026:Q2 到 2026:Q3 的 SAAR，不是 11 月同比。名义 GDP：初值 5.6、二次 6.2、三次 6.3。11 月 PCE 价格指数同比 +3.8%、环比 +0.1%（10 月环比 +0.3%）；除食品和能源（核心）同比 +3.4%、环比 +0.2%（10 月环比 +0.3%）。实际 PCE 环比 +0.3%（10 月 −0.1%）；名义 PCE +892 亿美元（+0.4%）。个人收入 +943 亿美元（+0.3%）；DPI +856 亿美元（+0.3%）；个人储蓄 1.04 万亿美元，储蓄率 4.2%。表中 10 月：名义个人收入环比 0.8、PCE 价格指数 0.3、核心 0.3。BEA 本次修订了 7—10 月估计；11-25 时间线条保留当时「个人收入环比 +0.7%」原文，不自行计算修订幅度。下次发布：2027-01-28 08:30 EST（12 月个人收入与支出；四季度 GDP 初值）。来源：https://www.bea.gov/news/2026/gdp-third-estimate-industries-corporate-profits-state-gdp-and-state-personal-income-3rd ；https://www.bea.gov/news/2026/personal-income-and-outlays-november-2026' },
      { d: '2026-12-25', t: '外溢快照：美债 10Y 5.04%（12-24）、布伦特 90.80、美元指数 106.091；中间价与中债截至 12-25', tag: '外溢', tone: 'global', body: '美国 12-25 圣诞休市，美债 / 油价 / 美元指数用 2026-12-24；中国债市与中间价 12-25 仍有官方数据，不要假装全部同一天。美国财政部 Daily Treasury Par Yield Curve CSV：12/24/2026 的 10 Yr CMT 为 5.04（官方表两位小数）。新华社纽约 12 月 24 日电（页面 12-25）：ICE 2 月布伦特期货收于 90.80 美元/桶（+15 美分 / +0.17%），NYMEX 2 月 WTI 收于 80.93 美元/桶（−36 美分 / −0.44%）；布伦特与 12-18 同一合约月（当时 90.02），WTI 已由 12-18 的 NYMEX 1 月换为 2 月，不可把 80.93 对 81.25 当作同一合约涨跌。美元指数纽约汇市尾市收于 106.091（当天下跌 0.26%；新华社纽约 12 月 24 日电，english.news.cn，不用华尔街见闻 106.111）。12 月 25 日 CFETS 人民币兑美元中间价 6.7004，较前一交易日（12-24 的 6.7040）调升 36 个基点（日度中间价不作主叙事）。中国 10 年期国债最新收盘为 2026-12-25 中债 1.5497%（12-24 为 1.5367%，12-18 为 1.5054%）。利差只用两端均为 12-24 的读数：美 5.04 − 中 1.5367 = 3.5033 个百分点，约 3.50（作者计算，非交易利差产品）；禁止把 5.04 − 1.5497 写成同日利差。来源：https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rate-archives/par-yield-curve-rates-2026.csv ；https://www.xinhuanet.com/20261225/d992fd71aaf1478bb32b8820180f7f79/c.html ；https://english.news.cn/20261225/155583320870481d8a1af9fca8c5465a/c.html ；https://www.pbc.gov.cn/zhengcehuobisi/125207/125217/125925/2026122509003725532/index.html ；https://www.pbc.gov.cn/zhengcehuobisi/125207/125217/125925/2026122409002184597/index.html ；https://yield.chinabond.com.cn/cbweb-pbc-web/pbc/historyQuery?startDate=2026-12-18&endDate=2026-12-25&gjqx=0&qxId=ycqx&locale=en_US' },
      { d: '2026-12-25', t: '人民银行货币政策委员会召开 2026 年第四季度例会', tag: '中国政策', tone: 'cn', body: '会议于 12 月 19 日召开，总第 115 次；新闻稿 2026-12-25 18:10 发布。会议提出继续实施适度宽松的货币政策；把握好政策实施的力度、节奏和时机；综合运用政策利率、存款准备金率、公开市场操作等多种货币政策工具，保持流动性充裕；保持社会综合融资成本低位运行；坚持市场在汇率形成中的决定性作用，保持人民币汇率在合理均衡水平上的基本稳定。只写原文已有的政策表述，不编造利率调整。来源：https://www.pbc.gov.cn/goutongjiaoliu/113456/113469/2026122518032163180/index.html' },
      { d: '2026-12-27', t: '中国 1—11 月规模以上工业企业利润增长 14.8%', tag: '中国利润', tone: 'cn', body: '利润总额 74548.5 亿元，11 月单月 +4.9%（新闻稿未给 11 月单月绝对额，不发明）。计算机通信电子 +103.1%（新闻稿写同比增长 1.0 倍）、有色冶炼 +62.4%、煤炭开采 +61.0%；黑色冶炼 −25.4%、非金属矿物 −44.5%、汽车制造 −28.5%。石油加工由亏转盈（1173.4 亿元，上年同期亏损无法计同比）。来源：https://www.stats.gov.cn/sj/zxfb/202612/t20261227_1966160.html' },
      { d: '2026-12-30', t: '美联储公布 12 月会议纪要：几乎所有与会者认为后续加息可能合适', tag: '美联储', tone: 'us', body: '美联储于 2026-12-30 14:00 EST（北京时间 2026-12-31 03:00）发布 12 月 8—9 日会议纪要。正式投票 12:0 将联邦基金利率目标区间上调 1/4 个百分点至 4%–4.25%，反对票无。与会者全部支持本次加息 25 个基点。多数与会者评估，通胀向 2% 目标回落的进展已经停滞（Most participants assessed that progress on lowering inflation toward the Committee\'s 2 percent goal had stalled）。几乎所有与会者判断，在其基线展望下，进一步上调目标区间可能是合适的（almost all participants judged that further increases in the target range would likely be appropriate under their baseline outlooks）。有与会者（原文 a couple of participants）认为本次加息 50 个基点有一定道理，但认定本次加息 25 个基点是合适的。另有与会者（原文 a couple of participants）判断，若通胀未能显示向 2% 的令人信服进展，大于 25 个基点的加息幅度可能变得合适。几乎所有与会者认为通胀风险偏高且倾向上行。下次会议 2027 年 1 月 26—27 日。上述为 12 月会议当时的讨论，不是 12-30 的新数据或新的政策决定。来源：https://www.federalreserve.gov/newsevents/pressreleases/monetary20261230a.htm ；https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm' },
      { d: '2026-12-31', t: '12 月制造业 PMI 略升至 49.5%，仍低于荣枯线', tag: '中国景气', tone: 'cn', body: '比上月 +0.1；生产 51.2%（+0.7）；新订单 49.3%（−0.1）；原材料库存 47.6%（−0.2）；从业人员 48.2%（−0.1）；供应商配送时间 50.2%（+0.1）；新出口订单 48.5%（11 月 48.9%，−0.4）；进口 46.5%；采购量 48.4%；主要原材料购进价格 47.1%（11 月 49.5%，−2.4）；出厂价格 45.2%（11 月 46.3%，−1.1）；产成品库存 47.5%；在手订单 44.4%；生产经营活动预期 53.1%（11 月 52.6%，+0.5）。大型 50.8%（+1.2，高于临界点），中型 48.1%（−1.7），小型 47.0%（−0.8），中小型低于临界点。非制造业商务活动指数 50.0%（+0.3，升至临界点）；建筑业 48.8%（−0.7）；服务业 50.2%（+0.5）；非制造业新订单 45.6%（−0.1）；业务活动预期 54.7%（−0.1，仍高于临界点）。综合 PMI 产出指数 50.4%（+0.4）。来源：https://www.stats.gov.cn/sj/zxfb/202612/t20261231_1966220.html' }
    ],

    /* ---------- 展望：六个观察点 ---------- */
    risks: [
      {
        h: '油价的二次冲击：压力落在 11 月，缓冲却在见底',
        p: '布伦特 9 月现货月均 114.08 美元，12 月 24 日 ICE 2 月合约期货收于 90.80 美元（12 月 18 日曾收于 90.02 美元；12 月 11 日曾收于 84.77 美元；12 月 4 日曾收于 91.63 美元；10 月 29 日曾收于 114.88 美元）。10 月 28 日美方告知海湾国家可能在中选后对伊朗动武，地缘溢价仍在。油价对 PPI 的领先约一个月，且弹性并不稳定（8 月油价 +8.7% 只换来 PPI +0.3pct，4 月油价 +13.7% 却带来 +2.3pct），因此不能用单月涨跌线性外推 11 月 PPI。缓冲仍薄：G7 协调的 1 亿桶战略储备释放已接近尾声，美国 SPR 降至约 2.83 亿桶、为 1982 年以来最低。',
        tag: '价格'
      },
      {
        h: '美联储：12 月加息 25 个基点，SEP 2027 年末中位数升至 4.6%',
        p: '12 月 9 日 FOMC 以 12:0 将联邦基金利率目标区间上调 25 个基点至 4.00%–4.25%。声明：经济活动强劲扩张；就业增长与劳动力增长同步，失业率变化不大；通胀仍处高位；本次行动有助于通胀及时回到 2%。实施说明：IORB 升至 4.15%、主要信贷利率升至 4.25%，自 12-10 生效。12 月 SEP（18 位参与者）：联邦基金利率中位数 2026 年末 4.1%、2027 年末 4.6%（9 月为 4.1%）、2028 年末 4.1%、2029 年末 3.6%、长期 3.4%；PCE 通胀中位数 2026 3.7%、2027 2.4%；核心 PCE 2026 3.3%、2027 2.7%。实际 GDP 2026 2.9% 是四季度同比口径的年度变化，不是 SAAR。12 月 10 日 BLS 公布 11 月 CPI-U 季调环比 −0.1%（10 月 +0.4%）、12 个月 +3.7%；核心环比 +0.2%、12 个月 +2.9%。12 月 23 日 BEA 公布 11 月核心 PCE 同比 +3.4%、整体 +3.8%（环比分别为 +0.2%、+0.1%）；三季度 GDP 三次估计 SAAR +4.3%，与二次估计相同。12 月 30 日 14:00 EST（北京时间 12-31 03:00）发布 12 月 8—9 日会议纪要：多数与会者评估通胀向 2% 回落的进展已经停滞；几乎所有与会者判断，在基线展望下进一步上调目标区间可能是合适的。这是 12 月会议当时的讨论，不是纪要发布日的新政策决定。传导是中国外部融资成本，本期不另推利率路径。',
        tag: '货币政策'
      },
      {
        h: '中国政策：结构工具能否穿透到住户端',
        p: '中央经济工作会议（12 月 9—10 日）定调明年实施更加积极有效的财政政策、适度宽松的货币政策（综合运用降准降息等多种工具、保持流动性充裕），并把扩大内需与就业优先摆在突出位置；强调推动消费扩容提质、促进投资止跌回稳，构建房地产发展新模式。人民银行 12-11 党委会议传达学习，重申实施适度宽松的货币政策。人民银行货币政策委员会 2026 年第四季度例会（12 月 19 日召开、12-25 发布）提出继续实施适度宽松的货币政策；把握好政策实施的力度、节奏和时机；综合运用政策利率、存款准备金率、公开市场操作等多种货币政策工具，保持流动性充裕；保持社会综合融资成本低位运行；坚持市场在汇率形成中的决定性作用，保持人民币汇率在合理均衡水平上的基本稳定。只写原文已有的政策表述，不编造利率调整。LPR 连续 19 个月不变（2026-12-21 报价仍为 1 年期 3.00%、5 年期以上 3.50%）。自 2026-11-02 起，公开市场主要操作品种为隔夜逆回购、操作利率 1.25%（固定利率、数量招标）；7 天期逆回购改为固定数量、利率招标，不再作为固定利率主锚。此前发力点仍在 PSL 降息扩围、再贷款额度上调与 DR001 利率体系重构：10 月 26 日 MLF 投放 7000 亿元、操作利率 2.00%，10 月 28 日曾开展 10000 亿元隔夜逆回购，2026 年 8000 亿元新型政策性金融工具已投放完毕。实际效果取决于项目回报率与主体融资需求——M1 同比 +4.2%、M0 反超 M2 达 3.0pct（10.1 − 7.1），住户贷款前十一个月净减少 1.8 万亿元（其中住户中长期贷款累计减少 1658 亿元），说明企业活期存款与居民加杠杆都尚未启动。同时注意油价传导：10 月 29 日国内汽、柴油价格每吨已上调 345 元、335 元；油价 → PPI 约 1–2 个季度滞后为工作假设，不可由单月涨跌线性外推。',
        tag: '中国政策'
      },
      {
        h: '利润失衡有多深：1—11 月工业利润的结构',
        p: '1—11 月规上工业利润 +14.8%、11 月单月 +4.9%，结构仍分化：计算机通信电子 +103.1%（新闻稿写同比增长 1.0 倍）、有色冶炼 +62.4%、煤炭开采 +61.0%，而汽车制造 −28.5%、非金属矿物 −44.5%、黑色冶炼 −25.4%。更值得警惕的是质量：11 月末应收账款 +9.1%、产成品存货 +13.0%，均快于营业收入 +6.6%，应收账款平均回收期延长 1.1 天。利润的改善是价格驱动的，不是周转驱动的。',
        tag: '收入与利润'
      },
      {
        h: 'AI 资本开支：从需求端转向融资端',
        p: 'Meta 承诺未来支出总额升至 8250 亿美元后，纳指 10 月 22 日收跌 2.6%；10 月 29 日财报把这条链推到明处——谷歌大跌 12.6%，市值蒸发约 4790 亿美元；英特尔四季度营收指引 150—160 亿美元远低于预期，盘后重挫超 20%；亚马逊三季度物业和设备支出超 770 亿美元、自由现金流流出 424 亿美元。1—10 月中国机电产品出口同比 +25.2% 是当前增长的最强支撑之一，而其终端需求高度绑定 AI 资本开支——若融资端收紧，冲击将沿「美股估值 → 云厂 capex → 中国机电订单」的链条传导。',
        tag: 'AI 产业链'
      },
      {
        h: '外部需求与汇率的两难',
        p: '1—10 月出口同比 +17.6%、机电产品出口同比 +25.2% 是当前最强支撑，但美元指数 12 月 24 日纽约汇市尾市收于 106.091、10 年期美债 Treasury CMT 12 月 24 日为 5.04%。利差只用两端均为 12-24 的读数：中债同日 1.5367%，相减约 3.50 个百分点（作者计算，非交易利差产品）；中债最新收盘为 12-25 的 1.5497%，不与 12-24 美债做同日利差。CFETS 人民币汇率指数 11 月 30 日收于 105.30（环比 +1.47%），优先于日度中间价叙事。12 月 25 日人民币中间价 6.7004（CFETS 中间价，非即期收盘、非离岸 CNH；较前一交易日 12-24 的 6.7040 调升 36 个基点）。美联储已于 12-09 加息 25 个基点至 4.00%–4.25%；若美元再度走强，人民币汇率与出口价格竞争力将同时承压。',
        tag: '外部平衡'
      }
    ]
  };
})();
