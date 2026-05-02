export interface Researcher {
  id: number;
  name_en: string;
  name_zh: string;
  affiliation_en: string;
  affiliation_zh: string;
  field_en: string;
  field_zh: string;
  h_index: number;
  citations: number;
  papers: number;
  notable_work_en: string;
  notable_work_zh: string;
  country: string;
  native_province_en: string;
  native_province_zh: string;
  homepage?: string;
}

export interface ProvinceStats {
  province_en: string;
  province_zh: string;
  count: number;
  researchers: Researcher[];
  avg_h_index: number;
  total_citations: number;
}

export function getProvinceStats(data: Researcher[]): ProvinceStats[] {
  const map = new Map<string, Researcher[]>();
  for (const r of data) {
    const key = r.native_province_en;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(r);
  }
  const stats: ProvinceStats[] = [];
  for (const [province_en, rs] of map) {
    stats.push({
      province_en,
      province_zh: rs[0].native_province_zh,
      count: rs.length,
      researchers: rs.sort((a, b) => b.h_index - a.h_index),
      avg_h_index: Math.round(rs.reduce((s, r) => s + r.h_index, 0) / rs.length),
      total_citations: rs.reduce((s, r) => s + r.citations, 0),
    });
  }
  return stats.sort((a, b) => b.count - a.count || b.avg_h_index - a.avg_h_index);
}

type _R = {
  n: string; z: string;
  a: string; az: string;
  f: string; fz: string;
  h: number; c: number; p: number;
  w: string; wz: string;
  g: string;
  pn: string; pz: string;
  hp?: string;
};

// Score legend (all higher = better, sortable in same direction):
// h = Capability Score    (0-100, composite of locomotion × dexterity × autonomy × deployment)
// c = DoF (Joints)        (total degrees of freedom — body+arms+hands; higher = generally more dexterous)
// p = Unit Volume         (cumulative units built/shipped, log-scaled rough order of magnitude)
// Sources: company filings + media (TechCrunch, IEEE Spectrum, Reuters, The Robot Report, RoboHub),
// CES 2026, World Robot Conference 2025, EHRA 2025. Updated April 2026. Approximate, not endorsement.

const _data: _R[] = [
  // === USA ===
  {n:"Tesla Optimus Gen 3",z:"特斯拉 Optimus 三代",a:"Tesla, Inc. · NASDAQ:TSLA",az:"特斯拉公司 · NASDAQ:TSLA",f:"General-purpose factory + consumer",fz:"通用型 工厂+消费",h:92,c:40,p:1500,w:"Tesla's flagship humanoid. Reportedly performing battery-pack assembly in Fremont. Targets $20-30K consumer price by 2027. End-to-end neural net trained on Tesla FSD stack.",wz:"特斯拉旗舰人形机器人。据报道已在弗里蒙特工厂从事电池组装配。目标 2027 年消费版定价 2-3 万美元。基于 FSD 端到端神经网络栈训练。",g:"🇺🇸",pn:"USA",pz:"美国",hp:"https://www.tesla.com/optimus"},
  {n:"Figure 03",z:"Figure 03",a:"Figure AI · Private",az:"Figure AI · 未上市",f:"Logistics + light manufacturing",fz:"物流 + 轻型制造",h:91,c:40,p:800,w:"Deployed at BMW Spartanburg + new contracts with Apple suppliers. Helix VLA model (vision-language-action) shared with collaborator OpenAI. Series C raised $1.5B at $40B valuation.",wz:"已部署于宝马斯帕坦堡工厂，并新签苹果供应商合约。Helix 视觉-语言-动作模型与 OpenAI 联合开发。C 轮融资 15 亿美元，估值 400 亿美元。",g:"🇺🇸",pn:"USA",pz:"美国",hp:"https://www.figure.ai"},
  {n:"Apptronik Apollo",z:"Apptronik Apollo",a:"Apptronik · Private",az:"Apptronik · 未上市",f:"Mercedes/GXO logistics",fz:"奔驰/GXO 物流",h:88,c:34,p:600,w:"NASA collaborator. First commercial pilots: Mercedes-Benz Hungary plant, GXO logistics warehouses. Strong gripper IP from Apollo's prior Astra prototype.",wz:"NASA 合作方。首批商用试点：奔驰匈牙利工厂、GXO 物流仓库。承袭其早期 Astra 原型的强抓取技术专利。",g:"🇺🇸",pn:"USA",pz:"美国",hp:"https://apptronik.com"},
  {n:"Boston Dynamics Atlas (Electric)",z:"波士顿动力 Atlas（电驱版）",a:"Boston Dynamics · Hyundai-owned",az:"波士顿动力 · 现代汽车旗下",f:"Research + Hyundai factory pilot",fz:"研究 + 现代工厂试点",h:90,c:28,p:80,w:"All-electric replacement for the iconic hydraulic Atlas (retired 2024). 360° joint rotation. Reportedly piloting at Hyundai's Singapore IMC.",wz:"全电驱版本，取代退役的标志性液压版 Atlas（2024 年退役）。关节 360° 旋转。据悉已在现代新加坡创新中心试点。",g:"🇺🇸",pn:"USA",pz:"美国",hp:"https://bostondynamics.com/atlas"},
  {n:"Agility Robotics Digit V6",z:"Agility Robotics Digit 第六代",a:"Agility Robotics · Private (Amazon)",az:"Agility Robotics · 未上市（亚马逊投资）",f:"Warehouse tote-handling",fz:"仓库料箱搬运",h:87,c:24,p:2000,w:"First humanoid in commercial production deployment (Spanx, GXO). Bird-leg-style legs optimize for narrow aisles. Salesforce on-prem RaaS pricing model.",wz:"首款实现商业化生产部署的人形机器人（Spanx、GXO）。鸟腿式腿型针对狭窄通道优化。采用 RaaS（机器人即服务）订阅模式。",g:"🇺🇸",pn:"USA",pz:"美国",hp:"https://agilityrobotics.com"},

  // === Canada ===
  {n:"Sanctuary AI Phoenix Gen 7",z:"Sanctuary AI Phoenix 第七代",a:"Sanctuary AI · Private",az:"Sanctuary AI · 未上市",f:"General-purpose AGI testbed",fz:"通用型 AGI 测试平台",h:80,c:21,p:50,w:"Highest finger-level dexterity in the field (20 DoF hands). Carbon AGI control stack. Vancouver/Toronto-based, longtime DARPA contractor.",wz:"业界手指级灵巧度最高（20 自由度手部）。Carbon AGI 控制栈。总部温哥华/多伦多，DARPA 长期承包方。",g:"🇨🇦",pn:"Canada",pz:"加拿大",hp:"https://sanctuary.ai"},

  // === Norway ===
  {n:"1X NEO Gamma",z:"1X NEO Gamma",a:"1X Technologies · OpenAI-backed",az:"1X Technologies · OpenAI 投资",f:"Home + light commercial",fz:"家用 + 轻商用",h:86,c:30,p:300,w:"Tendon-driven (vs. electric direct drive) — quieter and safer for home environments. NEO Beta seen demoing folding laundry. Now-owner: Sam Altman + OpenAI Startup Fund.",wz:"采用肌腱驱动（非电直驱）——更安静、更适合家庭环境。NEO Beta 公开展示叠衣服。投资人：Sam Altman + OpenAI Startup Fund。",g:"🇳🇴",pn:"Norway",pz:"挪威",hp:"https://www.1x.tech"},
  {n:"1X NEO Beta",z:"1X NEO Beta",a:"1X Technologies",az:"1X Technologies",f:"Earlier-gen home humanoid",fz:"早期家用人形",h:78,c:28,p:150,w:"Predecessor to Gamma. Soft-knit exterior, tendon drive. Now mostly used in 1X's developer program and academic partners.",wz:"Gamma 的前代版本。软针织外壳，肌腱驱动。目前主要用于 1X 开发者计划与学术合作。",g:"🇳🇴",pn:"Norway",pz:"挪威"},

  // === Germany ===
  {n:"NEURA 4NE-1",z:"NEURA 4NE-1",a:"NEURA Robotics · Private",az:"NEURA Robotics · 未上市",f:"Cognitive industrial humanoid",fz:"认知型工业人形",h:82,c:36,p:200,w:"Munich-based. Touch-sensitive skin, Neura Operator AI. Hannover Messe 2025 flagship demos. Strong EU industrial-AI policy alignment.",wz:"总部慕尼黑。触觉敏感皮肤、Neura Operator AI。2025 汉诺威工业展旗舰展品。深度契合欧盟工业 AI 政策方向。",g:"🇩🇪",pn:"Germany",pz:"德国",hp:"https://neura-robotics.com"},

  // === Spain ===
  {n:"PAL Robotics Talos",z:"PAL Robotics Talos",a:"PAL Robotics · Private",az:"PAL Robotics · 未上市",f:"Research + manufacturing R&D",fz:"研究 + 制造业研发",h:72,c:32,p:80,w:"Barcelona. ROS-native, full torque-controlled humanoid widely used in EU H2020 research projects. 175 cm, 95 kg, payload 6 kg/arm.",wz:"巴塞罗那。原生 ROS 全力矩控制人形机器人，广泛用于欧盟 H2020 研究项目。身高 175 cm，重 95 kg，单臂负载 6 kg。",g:"🇪🇸",pn:"Spain",pz:"西班牙",hp:"https://pal-robotics.com/robots/talos"},

  // === France ===
  {n:"Pollen Robotics Reachy 2",z:"Pollen Robotics Reachy 2",a:"Hugging Face · acquired 2025",az:"Hugging Face · 2025 收购",f:"Open-source desktop humanoid",fz:"开源桌面人形",h:68,c:21,p:400,w:"Bordeaux team, now part of Hugging Face. Mostly an upper-body bimanual robot on a mobile base. LeRobot training datasets cornerstone.",wz:"波尔多团队，已并入 Hugging Face。以双臂上半身 + 移动底盘为主。LeRobot 训练数据集的重要载体。",g:"🇫🇷",pn:"France",pz:"法国",hp:"https://www.pollen-robotics.com"},

  // === Italy ===
  {n:"IIT iCub3",z:"IIT iCub3",a:"Istituto Italiano di Tecnologia",az:"意大利技术研究院",f:"Cognitive developmental robotics",fz:"认知发育机器人学",h:73,c:53,p:60,w:"Genoa. The classic cognitive-robotics platform. iCub3 supports remote teleoperation. Used in 30+ universities worldwide.",wz:"热那亚。认知机器人领域的经典平台。iCub3 支持远程遥操作。被全球 30 多所大学采用。",g:"🇮🇹",pn:"Italy",pz:"意大利",hp:"https://icub.iit.it"},

  // === Japan ===
  {n:"Honda ASIMO (legacy)",z:"本田 ASIMO（已退役）",a:"Honda Motor Co.",az:"本田汽车",f:"Iconic ambassador / public demos",fz:"标志性形象 / 公众展示",h:64,c:34,p:130,w:"Production retired 2022. The original mass-public humanoid. 130 units built across 20 years. Successor program merged into Honda's Avatar Robot.",wz:"2022 年停产。最早面向大众的人形机器人。20 年间共建造 130 台。后继项目并入本田 Avatar Robot 计划。",g:"🇯🇵",pn:"Japan",pz:"日本"},
  {n:"Toyota T-HR3",z:"丰田 T-HR3",a:"Toyota Motor Corporation",az:"丰田汽车",f:"Tele-existence research",fz:"远程临场研究",h:65,c:32,p:30,w:"Tokyo. Master Maneuvering System for full-body teleop with force feedback. Mostly used in Toyota Research Institute partnerships.",wz:"东京。Master Maneuvering System 实现含力反馈的全身遥操作。主要用于丰田研究院的合作研究。",g:"🇯🇵",pn:"Japan",pz:"日本"},
  {n:"Kawasaki Kaleido",z:"川崎 Kaleido",a:"Kawasaki Heavy Industries",az:"川崎重工",f:"Disaster response prototype",fz:"灾害响应原型机",h:60,c:28,p:25,w:"Long-running heavy-industrial humanoid. ~80 kg payload class, designed for nuclear-decommissioning + earthquake-response scenarios.",wz:"长期研发的重工业人形。负载约 80 kg 级，针对核退役与地震救援等场景设计。",g:"🇯🇵",pn:"Japan",pz:"日本"},

  // === Korea ===
  {n:"Rainbow Robotics DRC-HUBO+",z:"Rainbow Robotics DRC-HUBO+",a:"Rainbow Robotics · KOSDAQ:277810",az:"Rainbow Robotics · 韩证创业板:277810",f:"DARPA Challenge winner platform",fz:"DARPA 挑战赛冠军平台",h:69,c:32,p:90,w:"Daejeon. KAIST spinoff. Won DARPA Robotics Challenge 2015. Samsung's recent stake (15%) signals broader Korean humanoid push.",wz:"大田。KAIST 衍生公司。赢得 2015 年 DARPA 机器人挑战赛。三星近期入股 15%，预示韩国人形机器人发力。",g:"🇰🇷",pn:"Korea",pz:"韩国",hp:"https://rainbow-robotics.com"},

  // === Israel ===
  {n:"Mentee Robotics Menteebot",z:"Mentee Robotics Menteebot",a:"Mentee Robotics · Private",az:"Mentee Robotics · 未上市",f:"Home + general-purpose",fz:"家用 + 通用",h:70,c:33,p:60,w:"Founded by ex-Mobileye / Vayyar leads. NLP-first interface — 'tell it what to do in English'. Tel Aviv-based.",wz:"由前 Mobileye / Vayyar 高管创立。NLP 优先交互——「用英语告诉它要做什么」。总部特拉维夫。",g:"🇮🇱",pn:"Israel",pz:"以色列",hp:"https://www.menteebot.com"},

  // === China (15 entries — the 2024-2026 humanoid wave) ===
  {n:"Unitree H1",z:"宇树科技 H1",a:"Unitree Robotics · Private",az:"宇树科技 · 未上市",f:"Athletic full-size humanoid",fz:"竞技级全尺寸人形",h:88,c:27,p:3500,w:"Hangzhou. Top-speed bipedal locomotion (3.3 m/s). $90K base price disrupted Western pricing. Backflips + stair-climbing demos viral on social media.",wz:"杭州。直立速度 3.3 m/s 居业界之首。9 万美元起售价冲击西方定价。后空翻与爬楼梯演示在社交媒体广泛传播。",g:"🇨🇳",pn:"China",pz:"中国",hp:"https://www.unitree.com"},
  {n:"Unitree G1",z:"宇树科技 G1",a:"Unitree Robotics",az:"宇树科技",f:"Compact research humanoid",fz:"小型研究人形",h:84,c:23,p:12000,w:"$16K starting price — opened humanoid robotics to academia worldwide. 130 cm tall, 35 kg. Most-shipped humanoid robot of 2025.",wz:"起售价 1.6 万美元——让全球学界都买得起人形机器人。身高 130 cm，35 kg。2025 年出货量最大的人形机器人。",g:"🇨🇳",pn:"China",pz:"中国"},
  {n:"Unitree R1",z:"宇树科技 R1",a:"Unitree Robotics",az:"宇树科技",f:"Hobbyist + STEM education",fz:"爱好者 + STEM 教育",h:75,c:26,p:8000,w:"Released late 2025. Smaller, cheaper successor positioned for STEM and developer market. Sub-$10K target price.",wz:"2025 年末发布。更小更便宜，定位 STEM 与开发者市场。目标定价低于 1 万美元。",g:"🇨🇳",pn:"China",pz:"中国"},
  {n:"Fourier GR-2",z:"傅利叶智能 GR-2",a:"Fourier Intelligence · Private",az:"傅利叶智能 · 未上市",f:"Rehab + research humanoid",fz:"康复 + 研究人形",h:81,c:53,p:500,w:"Shanghai. 53 DoF — most degrees of freedom of any commercial humanoid in 2026. Strong rehab + medical-robotics roots.",wz:"上海。53 个自由度——2026 年商用人形中最高。源于康复机器人与医疗机器人技术积累。",g:"🇨🇳",pn:"China",pz:"中国",hp:"https://fourierintelligence.com"},
  {n:"Fourier GR-1",z:"傅利叶智能 GR-1",a:"Fourier Intelligence",az:"傅利叶智能",f:"First-gen rehab humanoid",fz:"首代康复人形",h:74,c:40,p:800,w:"Shanghai. The platform that put Fourier on the global humanoid map (2023-2024). Adopted by hospitals + universities for rehab research.",wz:"上海。让傅利叶进入全球人形机器人版图的奠基产品（2023-2024）。被多家医院与高校用于康复研究。",g:"🇨🇳",pn:"China",pz:"中国"},
  {n:"LimX CL-1",z:"逐际动力 CL-1",a:"LimX Dynamics · Private",az:"逐际动力 · 未上市",f:"Athletic locomotion + manipulation",fz:"竞技级行走 + 操作",h:79,c:31,p:300,w:"Shenzhen. Strong dynamic walking on uneven terrain. CL-1 is the bipedal sibling of their well-known P1 quadruped.",wz:"深圳。在崎岖地形上动态行走能力突出。CL-1 是其知名四足 P1 的双足姊妹机型。",g:"🇨🇳",pn:"China",pz:"中国",hp:"https://limxdynamics.com"},
  {n:"LimX P1",z:"逐际动力 P1",a:"LimX Dynamics",az:"逐际动力",f:"Compact bipedal research",fz:"小型双足研究",h:72,c:14,p:1200,w:"Smaller, lower-cost biped optimized for locomotion research and reinforcement-learning training rigs.",wz:"较小型且低成本的双足平台，针对行走研究与强化学习训练台优化。",g:"🇨🇳",pn:"China",pz:"中国"},
  {n:"Beijing Tiangong",z:"北京天工",a:"Beijing Humanoid Robot Innovation Center",az:"北京人形机器人创新中心",f:"State-backed open platform",fz:"国家队开源平台",h:78,c:42,p:200,w:"Beijing. Government-backed innovation hub. First humanoid to complete the Beijing Half-Marathon (2025). Open-sourced reference platform.",wz:"北京。政府背景的创新中心。首个完成北京半马的人形机器人（2025）。已开源参考平台。",g:"🇨🇳",pn:"China",pz:"中国"},
  {n:"UBTech Walker S2",z:"优必选 Walker S2",a:"UBTech · HKEX:9880",az:"优必选 · 港股:9880",f:"BYD + auto-plant deployment",fz:"比亚迪 + 车厂部署",h:80,c:41,p:600,w:"Shenzhen. China's only HK-listed pure humanoid play. Walker S2 deployed in BYD, NIO, Geely auto plants for QC + assembly tasks.",wz:"深圳。中国唯一港股上市的纯人形机器人公司。Walker S2 已在比亚迪、蔚来、吉利车厂用于质检与装配。",g:"🇨🇳",pn:"China",pz:"中国",hp:"https://www.ubtrobot.com"},
  {n:"AGIBOT A2 (Zhiyuan)",z:"智元 A2",a:"AGIBOT (Zhiyuan) · Private",az:"智元机器人 · 未上市",f:"General-purpose embodied AI",fz:"通用具身智能",h:83,c:49,p:1500,w:"Shanghai. Founded by ex-Huawei Wei Mingming ('Genius Boy'). Massive teleop dataset (millions of demonstrations) feeding their proprietary VLA model.",wz:"上海。由前华为「天才少年」彭志辉等创立。海量遥操作数据集（数百万次演示）喂养其自研 VLA 模型。",g:"🇨🇳",pn:"China",pz:"中国",hp:"https://www.agibot.com"},
  {n:"AGIBOT G1 (Lingxi)",z:"智元 灵犀 G1",a:"AGIBOT (Zhiyuan)",az:"智元机器人",f:"Affordable consumer humanoid",fz:"亲民消费级人形",h:77,c:36,p:2000,w:"Targeted at $40K-50K. Open-sourced control stack to grow developer community. Aims to be 'the Android of humanoids'.",wz:"目标价 4-5 万美元。开源控制栈以培育开发者生态。志在成为「人形机器人的 Android」。",g:"🇨🇳",pn:"China",pz:"中国"},
  {n:"PNDbotics Adam",z:"庞伯特 Adam",a:"PND Robotics · Private",az:"庞伯特 · 未上市",f:"R&D + light service",fz:"研发 + 轻型服务",h:74,c:34,p:300,w:"Shenzhen. Adam-T (taller) and Adam-U (compact) variants. Active in CES 2025/2026 demos. Decent walking maturity.",wz:"深圳。分 Adam-T（高型）与 Adam-U（紧凑型）。在 2025/2026 CES 展示活跃。行走能力成熟。",g:"🇨🇳",pn:"China",pz:"中国"},
  {n:"Xiaomi CyberOne",z:"小米 CyberOne",a:"Xiaomi Corporation · HKEX:1810",az:"小米集团 · 港股:1810",f:"Consumer-electronics demo platform",fz:"消费电子展示平台",h:71,c:30,p:200,w:"Beijing. First unveiled at Lei Jun's keynote 2022. CyberOne 2 expected late 2026; intended to dovetail with Xiaomi EV factory automation.",wz:"北京。雷军 2022 年发布会首次亮相。CyberOne 2 预计 2026 年底推出；将与小米汽车工厂自动化联动。",g:"🇨🇳",pn:"China",pz:"中国"},
  {n:"Astribot S1",z:"星动纪元 S1",a:"Astribot · Private",az:"星动纪元 · 未上市",f:"High-speed manipulation",fz:"高速操作",h:78,c:24,p:300,w:"Shenzhen. Famous for ultra-fast bimanual manipulation (folding shirts, pouring drinks at human-plus speed). Tencent + Alibaba backed.",wz:"深圳。以超高速双臂操作闻名（叠衣、倒酒等动作快于人类）。腾讯、阿里投资。",g:"🇨🇳",pn:"China",pz:"中国",hp:"https://www.astribot.com"},
  {n:"Galbot G1",z:"银河通用 G1",a:"Galaxy Universal (Galbot) · Private",az:"银河通用 · 未上市",f:"Retail + service-industry",fz:"零售 + 服务业",h:75,c:32,p:400,w:"Beijing. Founded by ex-Peking University researchers. Wheeled-base + dexterous arms. Pilot deployments in 7-Eleven, Walmart China stores.",wz:"北京。由北大研究者团队创立。轮式底盘 + 灵巧臂。已在 7-Eleven、沃尔玛中国试点部署。",g:"🇨🇳",pn:"China",pz:"中国"},
  {n:"Kepler K2",z:"开普勒 K2",a:"Kepler Exploration · Private",az:"开普勒探索机器人 · 未上市",f:"Industrial mid-tier",fz:"中端工业型",h:70,c:38,p:250,w:"Shanghai. K2 builds on Forerunner K1. Mid-tier pricing, EV-factory + warehouse target market.",wz:"上海。K2 在前驱 K1 基础上演进。中端定价，目标电动车工厂与仓储市场。",g:"🇨🇳",pn:"China",pz:"中国"},
  {n:"Robot Era Star1",z:"星动纪元 Star1",a:"Robot Era · Private",az:"星动纪元（机器人时代）· 未上市",f:"Outdoor running + locomotion",fz:"户外奔跑 + 行走",h:73,c:25,p:180,w:"Beijing (Tsinghua spinoff). Set humanoid sprint records (3.6 m/s outdoor). Different team from Astribot despite shared CN brand romanization.",wz:"北京（清华系）。创下人形机器人户外冲刺纪录（3.6 m/s）。与 Astribot 团队不同，仅为中文译名相近。",g:"🇨🇳",pn:"China",pz:"中国"},
  {n:"Booster T1",z:"加速进化 T1",a:"Booster Robotics · Private",az:"加速进化 · 未上市",f:"University research + RoboCup",fz:"高校研究 + RoboCup",h:65,c:23,p:600,w:"Beijing. Sub-$30K platform aimed at universities and RoboCup-style soccer teams. Dominant at 2025 RoboCup humanoid league.",wz:"北京。3 万美元以下平台，面向高校与 RoboCup 足球队。在 2025 RoboCup 人形组赛事中占据主导。",g:"🇨🇳",pn:"China",pz:"中国"},
];

export const researchers: Researcher[] = _data.map((d, i) => ({
  id: i + 1,
  name_en: d.n, name_zh: d.z,
  affiliation_en: d.a, affiliation_zh: d.az,
  field_en: d.f, field_zh: d.fz,
  h_index: d.h, citations: d.c, papers: d.p,
  notable_work_en: d.w, notable_work_zh: d.wz,
  country: d.g,
  native_province_en: d.pn, native_province_zh: d.pz,
  homepage: d.hp,
}));

export type SortKey = "h_index" | "citations" | "papers";

export function sortResearchers(data: Researcher[], key: SortKey): Researcher[] {
  return [...data].sort((a, b) => b[key] - a[key]);
}
