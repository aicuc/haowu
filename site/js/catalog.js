/**
 * 恰物 HaoWu (haowu.hicuc.com) — 三大意图严选好物目录 (72 SKUs = 3 方案 × 4 状态 × 6 梯度好物)
 *
 * 设计原则：
 * 1. 按「人的当下状态与心愿」而非传统电商货架分类组织：今日爽感 / 逆龄健康 / 圆梦好物。
 * 2. 每件商品均附「过筛硬标准」与「一句大实话劝退/注意提醒」，帮用户避开群刷屏假券与智商税。
 * 3. 覆盖三大价格梯度：low (¥50内) / mid (¥50-300) / high (¥300+)，每次克制只递 3 件。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.HaowuCatalog = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this), function () {
  'use strict';

  const MODES = [
    {
      id: 'joy',
      icon: '⚡',
      zh: '今日爽感',
      en: 'Instant Joy',
      taglineZh: '此刻疲惫或无聊？挑一个立刻能带来五官爽感与解压反馈的小确幸',
      taglineEn: 'Tired or bored right now? Pick instant sensory pleasure & tactile stress relief.',
      questionZh: '你现在最想怎么爽一下？',
      questionEn: 'What kind of instant reset do you crave right now?',
      accent: '#C85A17',
      accentSoft: 'rgba(200, 90, 23, 0.10)',
      sisterUrl: 'https://hicuc.com/',
      sisterZh: '想先 0 成本在线体验 415 种五官爽感？去感官模拟馆 ↗',
      sisterEn: 'Try 415 zero-cost interactive sensory simulations first at Sensy ↗',
      subs: [
        { id: 'desk-relief', icon: '🧠', zh: '脑子累了 · 桌面解压', en: 'Brain Fried · Desk Tactile' },
        { id: 'cozy-wrap', icon: '🕯️', zh: '窝着放空 · 暖光包裹', en: 'Cozy Nest · Warm Wrap' },
        { id: 'audio-bubble', icon: '🎧', zh: '戴上隔绝 · 颅内声景', en: 'Noise Off · Audio Bubble' },
        { id: 'taste-pop', icon: '🥂', zh: '舌尖暴击 · 脆爽微醺', en: 'Taste Pop · Crisp & Fizzy' }
      ]
    },
    {
      id: 'longevity',
      icon: '🧬',
      zh: '逆龄健康',
      en: 'Bio-Longevity',
      taglineZh: '针对睡眠、精力、肩颈与微环境，递送有科学依据的日常养护好物',
      taglineEn: 'Evidence-backed daily essentials for deep sleep, posture, cellular energy & clean air.',
      questionZh: '你最近最想改善哪项身体状态？',
      questionEn: 'Which body signal do you want to improve most?',
      accent: '#186A53',
      accentSoft: 'rgba(24, 106, 83, 0.10)',
      sisterUrl: 'https://niling.hicuc.com/',
      sisterZh: '测测今日饮食与作息对生理时钟的影响？去逆龄实验室 ↗',
      sisterEn: 'Simulate your daily biological clock & recovery at Niling Lab ↗',
      subs: [
        { id: 'deep-sleep', icon: '🌙', zh: '睡不深 · 夜间节律修复', en: 'Shallow Sleep · Night Reset' },
        { id: 'posture-ease', icon: '🦴', zh: '久坐僵硬 · 肩颈腰背松解', en: 'Stiff Back · Fascia Release' },
        { id: 'cell-energy', icon: '🔋', zh: '下午断电 · 抗氧精力补给', en: 'Afternoon Slump · Clean Fuel' },
        { id: 'eye-air', icon: '👀', zh: '眼干气闷 · 护眼与微环境', en: 'Dry Eyes · Clean Micro-Air' }
      ]
    },
    {
      id: 'dream',
      icon: '🌠',
      zh: '圆梦好物',
      en: 'Dream Starter',
      taglineZh: '把心里搁置已久的愿望，拆成今天花小钱就能迈出第一步的趁手器物',
      taglineEn: 'Turn a long- postponed wish into one concrete starter tool you can hold this week.',
      questionZh: '你心里一直想兑现哪个小愿望？',
      questionEn: 'Which personal wish are you ready to take step one on?',
      accent: '#2F4894',
      accentSoft: 'rgba(47, 72, 148, 0.10)',
      sisterUrl: 'https://simiao.hicuc.com/',
      sisterZh: '想先静心敲木鱼、摇签许个心愿？去云禅古寺 ↗',
      sisterEn: 'Make a quiet wish in our 3D Cloud Zen Sanctuary first ↗',
      subs: [
        { id: 'wild-star', icon: '🏔️', zh: '去山野露营 · 看一次星空', en: 'Camp Outdoors · Stargaze' },
        { id: 'craft-create', icon: '🎨', zh: '学一门手艺 · 随手记录生活', en: 'Learn a Craft · Pocket Vlog' },
        { id: 'zen-corner', icon: '🍵', zh: '搭一处静心角落 · 东方书房', en: 'Build a Quiet Zen Study' },
        { id: 'morning-fit', icon: '🏃', zh: '练出好体态 · 重启晨间自律', en: 'Sculpt Posture · Morning Fit' }
      ]
    }
  ];

  const BUDGETS = [
    { id: 'all', zh: '全部价位（智能梯度 3 件）', en: 'All Budgets (Smart 3-Tier)' },
    { id: 'low', zh: '¥50 内 · 随手小确幸', en: 'Under $15 · Easy Starter' },
    { id: 'mid', zh: '¥50–300 · 口碑甜点区', en: '$15–$50 · Sweet Spot' },
    { id: 'high', zh: '¥300+ · 一步到位款', en: '$50+ · Buy-Once Flagship' }
  ];

  const ITEMS = [
    // ==================== 1. 今日爽感 (JOY) ====================
    // 1.1 desk-relief
    {
      id: 'mech-switch-tester',
      mode: 'joy', sub: 'desk-relief', tier: 'low', emoji: '⌨️',
      priceZh: '¥19.9', priceEn: '$9',
      zh: '铝合金四键机械轴试轴器解压挂件',
      en: '4-Switch Aluminum Mechanical Keycap Fidget',
      whyZh: '开会或卡壳时指尖按压清脆段落青轴/麻将音轴，50ms 瞬态回弹直接把焦躁按散。',
      whyEn: 'Crisp tactile mechanical switch clicks give your fingers an instant 50ms dopamine outlet during long calls.',
      specZh: '热插拔轴座 · 预装段落/提前触底四款经典轴体',
      specEn: 'Hot-swappable CNC housing · 4 distinct tactile & thocky switches',
      caveatZh: '青轴有清脆咔哒声，安静图书馆或共享大工位建议换静音段落轴。',
      caveatEn: 'Clicky switches are audible; swap to silent tactile switches in quiet offices.',
      dealTipZh: '挑带金属底座与PBT键帽款，二十元内质感远超塑料壳',
      jdKw: '机械轴解压试轴器 铝合金 PBT键帽',
      tbKw: '机械键盘试轴器解压挂件 麻将音',
      amzKw: 'mechanical keyboard switch fidget clicker aluminum',
      tags: ['工位', '打字', '手指', '无聊', '开会', '焦虑', '机械键盘', '咔哒', '压力大']
    },
    {
      id: 'fluid-gel-ball',
      mode: 'joy', sub: 'desk-relief', tier: 'low', emoji: '🫧',
      priceZh: '¥29', priceEn: '$11',
      zh: '高顺应慢回弹麦芽糖感流体减压球',
      en: 'High-Compliance Malt-Gel Stress Squeeze Ball',
      whyZh: '握下去是绵密高阻尼包裹感，松手缓慢回弹，顺带缓解长时间握鼠标的手指僵硬。',
      whyEn: 'Dense viscous resistance melts hand tension from hours of mouse gripping.',
      specZh: '食品级 TPR 厚壁防爆外皮 · 零刺鼻胶味',
      specEn: 'Thick tear-resistant TPR skin · Odor-free high-density gel fill',
      caveatZh: '表面微带糯感，沾灰后用清水冲一下扑少许爽身粉即可恢复丝滑。',
      caveatEn: 'Rinse with water if dusty; avoid sharp fingernails.',
      dealTipZh: '认准加厚磨砂表皮款，普通薄皮款容易捏漏',
      jdKw: '慢回弹麦芽糖捏捏乐 加厚解压球',
      tbKw: '麦芽糖感流体解压球 磨砂加厚',
      amzKw: 'high density maltose gel stress ball sensory',
      tags: ['鼠标手', '捏捏', '解压', '发泄', '触感', '烦躁']
    },
    {
      id: 'magnetic-edc-slider',
      mode: 'joy', sub: 'desk-relief', tier: 'mid', emoji: '🧲',
      priceZh: '¥118', priceEn: '$28',
      zh: '不锈钢音叉磁吸推牌 EDC 指尖玩具',
      en: 'Stainless Steel Tuning-Fork Magnetic EDC Slider',
      whyZh: '推过磁极临界点的瞬间伴随清越金属音叉共鸣，手感与听觉双重上瘾。',
      whyEn: 'Snaps across neodymium detents with a clean metallic tuning-fork ring.',
      specZh: '304 不锈钢 CNC 倒角 · 特氟龙防磨贴片 · 三段式段落',
      specEn: '304 CNC chamfered steel · PTFE glide pads · Multi-detent magnets',
      caveatZh: '金属分量较沉（约 65g），夜深人静裸推声音偏脆，贴上特氟龙片可静音。',
      caveatEn: 'Has a solid 65g heft; apply included PTFE tape for quiet night sliding.',
      dealTipZh: '百元级 304 不锈钢款性价比最高，不必盲目追千元钛马士革炒作款',
      jdKw: '不锈钢音叉推牌 EDC 磁吸解压',
      tbKw: '音叉磁吸推牌 不锈钢CNC 解压edc',
      amzKw: 'stainless steel magnetic edc haptic slider tuning fork',
      tags: ['推牌', '金属', '质感', '极客', '思考', '写代码', '摸鱼']
    },
    {
      id: 'asymmetric-screenbar',
      mode: 'joy', sub: 'desk-relief', tier: 'mid', emoji: '💡',
      priceZh: '¥169', priceEn: '$39',
      zh: '非对称光路全光谱显示器屏幕挂灯',
      en: 'Asymmetric Full-Spectrum Monitor Light Bar',
      whyZh: '关掉头顶惨白大灯，只照亮键盘前 60cm 桌面结界，深夜加班或打游戏氛围感瞬间拉满。',
      whyEn: 'Cuts overhead glare and pools warm cinema-grade light solely across your desk.',
      specZh: '显色指数 Ra≥97 · 非对称前投光路屏幕零反光 · 无极旋钮调色温',
      specEn: 'CRI Ra≥97 · Zero-glare asymmetric optics · Wireless rotary dimmer',
      caveatZh: '1000R 等大曲率超厚电竞屏购买前需确认重力夹开口厚度。',
      caveatEn: 'Check clip clearance if you use an extra-thick 1000R curved gaming monitor.',
      dealTipZh: '百元中端双光源款已具备 Ra97 与无线旋钮，体验达千元款九成',
      jdKw: '非对称光路 屏幕挂灯 Ra97 无线旋钮',
      tbKw: '全光谱屏幕挂灯 非对称光源 无线控制器',
      amzKw: 'asymmetric monitor light bar wireless puck cri 97',
      tags: ['桌面', '灯光', '熬夜', '电脑', '显示器', '氛围', '极客']
    },
    {
      id: 'gasket-mech-keyboard',
      mode: 'joy', sub: 'desk-relief', tier: 'high', emoji: '🎹',
      priceZh: '¥329', priceEn: '$69',
      zh: 'Gasket 五层消音无线三模铝坨坨机械键盘',
      en: 'Gasket-Mount CNC Aluminum Tri-Mode Mechanical Keyboard',
      whyZh: '每一击都是温润紧实的雨滴麻将音，让每天敲几千字从苦差事变成指尖享受。',
      whyEn: 'Creamy, cushioned acoustic typing turns daily emails and coding into pure tactile joy.',
      specZh: '6063 阳极氧化铝机身 · 五层声音包 · 热插拔线性HiFi轴',
      specEn: 'Anodized CNC aluminum case · 5-layer acoustic foam · Hot-swap linear switches',
      caveatZh: '整机重约 1.5kg 稳如磐石，只适合固定桌面，不适合装包外出携带。',
      caveatEn: 'Weighs ~1.5kg—rock solid on a desk, not meant for backpack commuting.',
      dealTipZh: '现今国产铝坨坨卷到三百出头即满配，优先选大电池（≥4000mAh）版本',
      jdKw: '铝坨坨机械键盘 三模无线 Gasket 麻将音',
      tbKw: 'CNC铝坨坨机械键盘 三模 HiFi麻将音',
      amzKw: 'cnc aluminum wireless mechanical keyboard gasket creamy',
      tags: ['键盘', '打字', '程序员', '办公', '手感', '数码', '桌面升级']
    },
    {
      id: 'smart-pomodoro-cube',
      mode: 'joy', sub: 'desk-relief', tier: 'high', emoji: '⏳',
      priceZh: '¥359', priceEn: '$75',
      zh: '重力翻转电子墨水屏专注番茄钟底座',
      en: 'Gravity-Flip E-Ink Focus Timer & Desk Dock',
      whyZh: '不用掏手机被消息带偏，随手一翻进入 25 分钟心流倒计时，彻底治好拖延焦虑。',
      whyEn: 'Flip physically to start a distraction-free 25-minute flow block without touching your phone.',
      specZh: '六轴陀螺仪翻转即启 · 护眼墨水屏零频闪 · Type-C 长续航',
      specEn: '6-axis gyro flip trigger · Zero-flicker E-Ink display · USB-C multi-month battery',
      caveatZh: '墨水屏无背光，全黑房间需配合屏幕挂灯或桌面小夜灯看清读数。',
      caveatEn: 'E-Ink relies on ambient desk light rather than harsh backlighting.',
      dealTipZh: '适合重度手机分心党，若只需基础倒计时可选五十元内基础重力方块',
      jdKw: '重力感应翻转番茄钟 墨水屏 专注计时器',
      tbKw: '翻转番茄钟 电子墨水屏 桌面专注自律',
      amzKw: 'gravity flip focus timer desk productivity e-ink',
      tags: ['专注', '拖延症', '效率', '心流', '桌面', '学习']
    },

    // 1.2 cozy-wrap
    {
      id: 'sunset-caustic-lamp',
      mode: 'joy', sub: 'cozy-wrap', tier: 'low', emoji: '🌅',
      priceZh: '¥36', priceEn: '$13',
      zh: '光学玻璃透镜日落水波纹夕阳氛围灯',
      en: 'Optical Glass Sunset & Water-Caustics Projection Lamp',
      whyZh: '阴冷天往白墙一投就是 2200K 橘金晚霞与流动水波焦散，房间瞬间升温 5℃ 的心理暖感。',
      whyEn: 'Bathes cold white walls in 2200K golden-hour warmth and drifting water caustics.',
      specZh: '加厚高透光学玻璃透镜（非塑料片） · 金属散热灯头',
      specEn: 'Real thick optical glass lens · All-metal heat-sink lamp head',
      caveatZh: '务必选玻璃透镜款，廉价亚克力镜片用半个月就会发热发黄起雾。',
      caveatEn: 'Choose real glass lenses; cheap acrylic lenses warp and fade under LED heat.',
      dealTipZh: '三十多元带水波纹动态旋转双镜片的金属杆款最耐玩',
      jdKw: '夕阳灯 玻璃透镜 水波纹氛围灯',
      tbKw: '日落灯 光学玻璃 水波纹投影氛围灯',
      amzKw: 'optical glass sunset projection lamp water ripple',
      tags: ['氛围灯', '卧室', '下班', '冬天', '温暖', '拍照', '晚霞']
    },
    {
      id: 'amber-foot-bath-pack',
      mode: 'joy', sub: 'cozy-wrap', tier: 'low', emoji: '♨️',
      priceZh: '¥29.9', priceEn: '$12',
      zh: '草本艾叶老姜浓缩免煮泡脚凝珠礼盒',
      en: 'Concentrated Mugwort & Ginger Warming Foot-Soak Pods',
      whyZh: '不用熬煮不留药渣，丢一颗进热水桶 15 分钟从脚底暖到后颈，寒夜幸福感暴增。',
      whyEn: 'Zero-dreg herbal concentrate warms cold feet and melts full-body winter tension in 15 minutes.',
      specZh: '低温萃取原液凝珠 · 遇水即溶不染盆 · 独立锁鲜包装',
      specEn: 'Residue-free water-soluble herbal pods · Non-staining concentrated extract',
      caveatZh: '饭后半小时内及足部有破损伤口时不宜高温久泡，水温控制在 40–42℃ 最佳。',
      caveatEn: 'Keep water at 40–42°C and limit soak to 15–20 minutes.',
      dealTipZh: '凝珠/原液包比廉价碎末包干净得多，算下来单次不到一块五',
      jdKw: '艾草老姜泡脚凝珠 免煮浓缩泡脚液',
      tbKw: '草本泡脚凝珠 艾叶生姜浓缩泡脚包',
      amzKw: 'mugwort ginger herbal foot soak pods warming',
      tags: ['手脚冰凉', '冬天', '泡脚', '放松', '宅家', '寒气']
    },
    {
      id: 'woodwick-crackle-candle',
      mode: 'joy', sub: 'cozy-wrap', tier: 'mid', emoji: '🕯️',
      priceZh: '¥129', priceEn: '$26',
      zh: '十字木芯噼啪壁炉声大豆蜡香薰蜡烛',
      en: 'Crackling Cross-Woodwick Fireside Soy Candle',
      whyZh: '点燃后既有雪松琥珀木质暖香，又有真实柴火壁炉微弱噼啪白噪音，雨雪夜独处神器。',
      whyEn: 'Combines cedar-amber scent with the soothing acoustic crackle of a miniature hearth.',
      specZh: '天然大豆蜡+椰子蜡基底 · 专利实木十字烛芯 · 无黑烟配方',
      specEn: 'Natural soy-coconut wax blend · Real crackling hardwood wick · Clean burn',
      caveatZh: '首次点燃需烧满 45 分钟让表层蜡液平铺到杯壁，避免后续出现“记忆圈”凹坑。',
      caveatEn: 'Let the top layer melt edge-to-edge on first burn (~45 min) to prevent tunneling.',
      dealTipZh: '中号杯约可燃 35–40 小时，睡前记得盖灭蜡盖切勿吹灭防烟',
      jdKw: '木芯香薰蜡烛 噼啪壁炉声 大豆蜡 雪松',
      tbKw: '木芯噼啪香薰蜡烛 壁炉白噪音 木质调',
      amzKw: 'woodwick crackling hearth soy candle cedarwood amber',
      tags: ['香薰', '蜡烛', '雨天', '雪夜', '白噪音', '独处', '治愈']
    },
    {
      id: 'chenille-cloud-throw',
      mode: 'joy', sub: 'cozy-wrap', tier: 'mid', emoji: '🛋️',
      priceZh: '¥139', priceEn: '$32',
      zh: 'A类母婴级软糯雪尼尔粗针沙发盖毯',
      en: 'Ultra-Plush Chunky Chenille Sofa & Nap Throw Blanket',
      whyZh: '像被一团温热云朵裹住肩膀与小腿，窝沙发追剧或午休盖上就不想起来。',
      whyEn: 'Cloud-soft micro-velvet drape gives instant tactile comfort on sofas or reading chairs.',
      specZh: 'A 类婴幼儿接触标准 · 抗静电防掉毛处理 · 可套洗衣袋机洗',
      specEn: 'Class-A skin-safe knit · Anti-static non-shedding yarn · Machine washable in mesh bag',
      caveatZh: '粗针编织有呼吸孔洞，家里有爱勾爪小猫建议选细密法兰绒/羊羔绒款。',
      caveatEn: 'Chunky knit loops can catch cat claws; pet owners may prefer tight micro-fleece.',
      dealTipZh: '选 130×170cm 尺寸最实用，既能裹全身又不会拖地沾灰',
      jdKw: '雪尼尔沙发盖毯 A类 软糯针织毛毯 130x170',
      tbKw: 'A类雪尼尔盖毯 沙发追剧午睡毯 不掉毛',
      amzKw: 'ultra soft chenille knit throw blanket 50x65 anti static',
      tags: ['毯子', '沙发', '追剧', '午睡', '软糯', '温暖', 'Hygge']
    },
    {
      id: 'water-heated-mattress-topper',
      mode: 'joy', sub: 'cozy-wrap', tier: 'high', emoji: '🛏️',
      priceZh: '¥399', priceEn: '$89',
      zh: '静音水暖恒温分区烘被电热毯床垫',
      en: 'Whisper-Quiet Hydronic Warm-Water Mattress Pad',
      whyZh: '告别传统电热丝口干舌燥上火，温水循环暖被窝像晒足一整天太阳般温润舒服。',
      whyEn: 'Circulates warm water instead of dry heating wires—toasty sheets without waking up parched.',
      specZh: '床体无电水电分离 · ≤22dB 睡眠级静音水泵 · 60℃ 一键除螨烘被',
      specEn: 'Zero-wire hydronic pad · ≤22dB silent pump · 60°C mite-drying mode',
      caveatZh: '床头柜需留一个巴掌大位置放主机，每月补一次纯净水即可（勿加自来水防垢）。',
      caveatEn: 'Use purified water once a month to prevent mineral scale in the micro-pump.',
      dealTipZh: '双人同睡强烈建议选左右双温区独立控温版，怕冷怕热互不迁就',
      jdKw: '水暖电热毯 静音恒温 双控分区 水电分离',
      tbKw: '静音水暖毯 恒温水循环电热毯 不上火',
      amzKw: 'hydronic water heated mattress pad quiet dual zone',
      tags: ['被窝', '怕冷', '冬天睡觉', '烘干', '不上火', '幸福感']
    },
    {
      id: 'nebulizing-aroma-diffuser',
      mode: 'joy', sub: 'cozy-wrap', tier: 'high', emoji: '🌲',
      priceZh: '¥349', priceEn: '$72',
      zh: '无水冷喷纯精油铝合金车载/书房扩香机',
      en: 'Waterless Cold-Nebulizing Pure Essential Oil Diffuser',
      whyZh: '不加水不发霉，二流体冷雾把冷杉与佛手柑真精油瞬间铺满整个房间，像推窗走进雨后森林。',
      whyEn: 'Atomizes pure essential oil without water dilution—instant forest-after-rain immersion.',
      specZh: '二流体冷雾化不伤精油活性 · 兼容 10/15ml 标准精油瓶直拧 · 间歇档省油',
      specEn: 'Cold two-fluid nebulizer · Direct 10/15ml bottle thread · Smart interval timer',
      caveatZh: '只能用纯单方/复方植物精油，不能加含水香薰液或粘稠基础油；养猫家庭避开柑橘/茶树精油。',
      caveatEn: 'Use pure essential oils only; check pet-safe oil lists if you live with cats.',
      dealTipZh: '开“喷15秒停165秒”轻雾档最舒服，一瓶10ml精油能用近一个月',
      jdKw: '无水精油扩香机 二流体冷喷 铝合金香薰机',
      tbKw: '无水冷喷扩香仪 纯精油雾化香薰机 书房',
      amzKw: 'waterless nebulizing essential oil diffuser aluminum rechargeable',
      tags: ['精油', '森林', '嗅觉', '书房', '车载', '雨后', '高级感']
    },

    // 1.3 audio-bubble
    {
      id: 'silicone-sleep-earplugs',
      mode: 'joy', sub: 'audio-bubble', tier: 'low', emoji: '🤫',
      priceZh: '¥39', priceEn: '$14',
      zh: '环形双层液态硅胶侧睡不硌耳降噪耳塞',
      en: 'Soft-Ring Liquid Silicone Side-Sleeper Noise Earplugs',
      whyZh: '一戴上就把空调外机、邻居脚步和键盘杂音压低一个世界，侧睡压枕头也毫无异物感。',
      whyEn: 'Drops background hum by ~27dB while staying flush and painless against a pillow.',
      specZh: 'SNR 27dB 物理声学滤波 · 附 XS/S/M/L 四副医疗级硅胶耳帽',
      specEn: '27dB acoustic attenuation · 4 ear-tip sizes (XS–L) · Washable carry case',
      caveatZh: '物理耳塞重点过滤中高频环境噪与呼噜尾音，低频重低音震动无法 100% 清零。',
      caveatEn: 'Softens snoring and street chatter significantly, while still letting morning alarms through.',
      dealTipZh: '首次佩戴先从 S 号耳帽试起，转半圈贴合耳道才不漏音',
      jdKw: '液态硅胶降噪耳塞 侧睡不痛 睡眠隔音耳塞',
      tbKw: '环形硅胶睡眠降噪耳塞 侧睡不硌耳 可水洗',
      amzKw: 'silicone ring noise reducing earplugs side sleeper',
      tags: ['吵闹', '隔音', '宿舍', '自习', '安静', '呼噜', '侧睡']
    },
    {
      id: 'hifi-typec-iem',
      mode: 'joy', sub: 'audio-bubble', tier: 'low', emoji: '🎵',
      priceZh: '¥49', priceEn: '$16',
      zh: '微动圈高解析 Type-C 数字解码有线耳塞',
      en: 'High-Resolution Dynamic Driver USB-C DAC In-Ear Monitors',
      whyZh: '不到五十块却能听清歌手换气声与大提琴松香擦弦细节，零延迟零续航焦虑直插手机电脑。',
      whyEn: 'Built-in lossless USB-C DAC reveals studio vocal breath and string texture under $20.',
      specZh: '双腔体镀钛振膜动圈 · 内置独立 DSP 解码芯片 · 无损零延迟',
      specEn: 'Titanium-coated dynamic driver · Built-in 24-bit USB-C DAC chip · Zero latency',
      caveatZh: '有线听诊器效应建议绕耳佩戴，适合办公桌/床头静听，跑步运动还是无线更方便。',
      caveatEn: 'Over-ear cable routing eliminates microphonics; best for desk or bedside listening.',
      dealTipZh: '入门国产HiFi百元内卷王频出，认准自带Type-C解码版免买转接头',
      jdKw: 'HiFi有线耳机 Type-C解码 动圈耳塞 高解析',
      tbKw: '入门HiFi动圈耳机 Type-C无损数字解码',
      amzKw: 'usb c hifi in ear monitor dynamic driver dac',
      tags: ['听歌', '音质', 'ASMR', '电脑耳机', '无损', '声学']
    },
    {
      id: 'retro-vinyl-bt-speaker',
      mode: 'joy', sub: 'audio-bubble', tier: 'mid', emoji: '📻',
      priceZh: '¥179', priceEn: '$39',
      zh: '胡桃木纹复古拨杆蓝牙白噪音桌面音箱',
      en: 'Walnut Retro Toggle-Switch Bluetooth & White-Noise Speaker',
      whyZh: '拨动清脆金属拨杆，黑胶盘片缓缓旋转流淌出雨声与爵士钢琴，桌面瞬间变成深夜咖啡馆。',
      whyEn: 'Flip the brass toggle switch for warm acoustic jazz or built-in rain & ocean soundscapes.',
      specZh: '全频铷铁硼扬声器+被动低音振膜 · 内置自然声景模式 · 实体旋钮调音',
      specEn: 'Warm full-range driver + passive radiator · Built-in nature white noise · Tactile brass toggle',
      caveatZh: '主打近场人声弦乐与桌面白噪音温暖感，大客厅轰趴重低音非其强项。',
      caveatEn: 'Tuned for warm near-field jazz, vocals, and desk ambiance rather than party bass.',
      dealTipZh: '送礼自用都极讨喜，挑带独立物理白噪音曲目切换拨盘的款式',
      jdKw: '复古黑胶蓝牙音箱 白噪音 胡桃木桌面音响',
      tbKw: '复古拨杆黑胶蓝牙音箱 助眠白噪音桌面摆件',
      amzKw: 'retro vinyl bluetooth speaker white noise walnut toggle',
      tags: ['音箱', '爵士', '白噪音', '咖啡馆', '书桌', '礼物', '音乐']
    },
    {
      id: 'hybrid-anc-overear',
      mode: 'joy', sub: 'audio-bubble', tier: 'mid', emoji: '🎧',
      priceZh: '¥249', priceEn: '$49',
      zh: '45dB 深度混合主动降噪蛋白皮头戴耳机',
      en: '45dB Hybrid Active Noise-Cancelling Over-Ear Headphones',
      whyZh: '地铁轰鸣和开放工位闲聊一键静音，软糯蛋白皮耳罩戴两小时不夹眼镜腿。',
      whyEn: 'Erases subway rumble and office chatter with plush glasses-friendly memory-foam earcups.',
      specZh: '-45dB 宽频混合主动降噪 · LDAC 高清传输 · 60小时长续航+双设备连接',
      specEn: '-45dB hybrid ANC · Hi-Res LDAC · 60h battery & multipoint pairing',
      caveatZh: '盛夏户外走路佩戴头戴式会略闷汗，夏天通勤可备一副入耳式交替。',
      caveatEn: 'Great for AC offices, flights, and winter walks; warm outdoors in midsummer.',
      dealTipZh: '两百多元国产声学大厂（如漫步者/QCY/倍思旗舰线）降噪深度已非常能打',
      jdKw: '头戴式主动降噪耳机 45dB 蛋白皮 双设备连接',
      tbKw: '深度主动降噪头戴蓝牙耳机 不压眼镜 长续航',
      amzKw: 'hybrid active noise cancelling headphones over ear 60h multipoint',
      tags: ['降噪耳机', '地铁', '通勤', '飞机', '专注', '静音', '不夹头']
    },
    {
      id: 'flagship-spatial-anc-buds',
      mode: 'joy', sub: 'audio-bubble', tier: 'high', emoji: '🛸',
      priceZh: '¥499', priceEn: '$99',
      zh: '空间音频自适应降噪旗舰真无线耳机',
      en: 'Spatial-Audio Adaptive ANC Flagship True Wireless Earbuds',
      whyZh: '揣进口袋的私人音乐厅，头部追踪空间声场看电影听现场像声音从四周空气里长出来。',
      whyEn: 'Pocket-sized concert hall with head-tracked 3D spatial audio and smart wind-noise reduction.',
      specZh: '同轴双单元声学架构 · 动态耳道自适应降噪 · 无线充电盒',
      specEn: 'Coaxial dual-driver acoustics · Ear-canal adaptive ANC · Wireless charging case',
      caveatZh: '跨生态用户建议优先选同手机品牌或通用高通/LDAC协议旗舰以吃满低延迟。',
      caveatEn: 'Match audio codec (AAC/LDAC/LHDC) with your phone OS for lowest latency.',
      dealTipZh: '上一代次旗舰在大促期常跌破五百元，音质与降噪比同价新品更稳',
      jdKw: '空间音频 自适应主动降噪 真无线蓝牙耳机 同轴双单元',
      tbKw: '旗舰空间音频真无线降噪耳机 双单元高音质',
      amzKw: 'spatial audio adaptive anc wireless earbuds dual driver',
      tags: ['蓝牙耳机', '通勤', '空间音频', '电影', '全景声', '随身']
    },
    {
      id: 'desktop-stereo-monitors',
      mode: 'joy', sub: 'audio-bubble', tier: 'high', emoji: '🔊',
      priceZh: '¥549', priceEn: '$119',
      zh: '3.5寸丝绢膜高音近场Hi-Res监听对箱',
      en: '3.5-Inch Silk-Dome Near-Field Hi-Res Studio Bookshelf Monitors',
      whyZh: '彻底摘掉耳机解放耳朵，左右真实立体声结像让声场在显示器正后方自然铺开。',
      whyEn: 'Free your ears from headphone fatigue with pinpoint stereo imaging right behind your screen.',
      specZh: '1英寸丝绢膜球顶高音 · MDF全木质防谐振箱体 · 蓝牙/USB/AUX三输入',
      specEn: '1" silk-dome tweeter · Resonance-free MDF wood cabinet · USB/BT/AUX inputs',
      caveatZh: '左右两只音箱需留出约 13cm 桌面宽度，贴墙太近时建议垫一对仰角减震海绵垫。',
      caveatEn: 'Needs ~13cm desk width per speaker; add foam tilt pads for ear-level aiming.',
      dealTipZh: '电脑桌面选 3–3.5 寸近场箱刚刚好，5寸以上在小桌上反而容易轰头驻波',
      jdKw: '3.5寸桌面监听音箱 丝绢膜高音 木质2.0音响',
      tbKw: '近场监听桌面2.0音箱 Hi-Res木质有源音响',
      amzKw: '3.5 inch near field studio monitor bookshelf speakers silk dome',
      tags: ['桌面音响', '立体声', '剪辑', '听音乐', '外放', '书房']
    },

    // 1.4 taste-pop
    {
      id: 'hammered-caustic-glass',
      mode: 'joy', sub: 'taste-pop', tier: 'low', emoji: '🥃',
      priceZh: '¥26', priceEn: '$11',
      zh: '手工锤目纹高硼硅冰球威士忌气泡杯（对杯）',
      en: 'Hand-Hammered Borosilicate Crystal Ice & Sparkling Glass Pair',
      whyZh: '倒进冰块与苏打水，阳光穿过锤目纹在桌上折射出碎钻焦散光斑，碰杯声清脆悦耳。',
      whyEn: 'Casts shimmering diamond caustics across your table and rings crisp when ice cubes clink.',
      specZh: '无铅高硼硅耐骤冷骤热（-20℃~150℃） · 加厚杯底稳重手感',
      specEn: 'Lead-free thermal-shock borosilicate (-20°C to 150°C) · Weighted crystal base',
      caveatZh: '带金边描金款不可进微波炉与洗碗机，日常高频用选纯透锤目纹最省心。',
      caveatEn: 'Pick pure clear hammered glass (no gold rim) if you want dishwasher & microwave safety.',
      dealTipZh: '配一个硅胶大圆冰球模具，融化慢不冲淡风味，冷饮爽感翻倍',
      jdKw: '锤目纹玻璃杯 高硼硅耐热 冰美式威士忌杯',
      tbKw: '手工锤目纹水晶玻璃杯 冰球气泡水杯 耐冷热',
      amzKw: 'hand hammered crystal rocks glass iced coffee sparkling water',
      tags: ['杯子', '冰美式', '喝水', '气泡水', '微醺', '光影', '夏天']
    },
    {
      id: 'molten-dark-truffles',
      mode: 'joy', sub: 'taste-pop', tier: 'low', emoji: '🍫',
      priceZh: '¥45', priceEn: '$15',
      zh: '纯可可脂 72% 薄脆外壳爆浆流心黑巧盒',
      en: '72% Pure Cocoa-Butter Crisp-Shell Molten Dark Truffles',
      whyZh: '牙齿轻咬咔嚓破开微苦可可薄壳，下一秒丝滑醇厚软心在舌面化开，甜苦平衡刚好不腻。',
      whyEn: 'Snap through a thin 72% dark shell into a velvety, bittersweet molten ganache center.',
      specZh: '100% 纯可可脂（0代可可脂0反式脂肪） · 独立控温小颗装',
      specEn: '100% pure cocoa butter (zero hydrogenated oils) · Individually wrapped portions',
      caveatZh: '室温 22℃ 时流心感最佳；若刚从冰箱拿出建议回温 5 分钟再吃才有爆浆反差。',
      caveatEn: 'Best enjoyed at ~20–23°C room temperature for true molten flow.',
      dealTipZh: '看配料表第一位必须是可可液块/可可脂，避开代可可脂假流心',
      jdKw: '纯可可脂 流心黑巧克力 72% 零反式脂肪',
      tbKw: '72%纯可可脂爆浆流心黑巧 独立小包装',
      amzKw: '72 percent dark chocolate molten truffle pure cocoa butter',
      tags: ['零食', '巧克力', '下午茶', '解馋', '苦甜', '流心', '解压']
    },
    {
      id: 'creme-brulee-torch-kit',
      mode: 'joy', sub: 'taste-pop', tier: 'mid', emoji: '🍮',
      priceZh: '¥79', priceEn: '$24',
      zh: '法式焦糖布丁双耳陶瓷烤碗 + 烘焙喷枪套装',
      en: 'French Crème Brûlée Ramekins & Culinary Butane Torch Set',
      whyZh: '在家把白砂糖炙烤成滚烫琥珀脆壳，用铁勺背敲出第一道清脆裂纹的瞬间解压值爆表。',
      whyEn: 'Caramelize sugar into an amber glass crust at home and crack it open with your spoon.',
      specZh: '安全童锁防倒置回火喷枪 · 耐高温釉下彩浅口宽面布丁碗（焦糖面积更大）',
      specEn: 'Safety-lock culinary torch + wide shallow porcelain ramekins for maximum crust ratio',
      caveatZh: '快递运输安全规定喷枪通常不带气发货，记得顺手勾选一罐十块钱通用卡式丁烷气。',
      caveatEn: 'Ships empty for safety—add a standard butane canister if you do not have one.',
      dealTipZh: '除了烤布丁，拿来炙烤吐司芝士片、三文鱼或冰糖柑橘也超绝',
      jdKw: '焦糖布丁喷枪 烘焙卡式喷火枪 烤碗套装',
      tbKw: '法式焦糖布丁烤碗喷枪套装 家用炙烤枪',
      amzKw: 'creme brulee culinary torch and shallow porcelain ramekins set',
      tags: ['甜品', '烘焙', '脆壳', '焦糖', '周末宅家', '仪式感', '做饭']
    },
    {
      id: 'dancong-oolong-tasting-box',
      mode: 'joy', sub: 'taste-pop', tier: 'mid', emoji: '🍵',
      priceZh: '¥119', priceEn: '$29',
      zh: '潮州凤凰单丛四香型（鸭屎香/蜜兰香）小泡品鉴盒',
      en: 'Phoenix Dancong High-Aroma Oolong 4-Cultivar Sampler Box',
      whyZh: '沸水冲下瞬间兰花与蜜桃自然高香炸开，咽下三秒喉底泛起清冽回甘，下午开会瞬间清醒。',
      whyEn: 'Explosive natural orchid-honey aroma followed by a clean, lingering sweet throat finish.',
      specZh: '原叶乌岽高山春茶（非香精调味茶） · 5g 充氮独立一泡袋装',
      specEn: 'Unflavored single-origin whole leaf · 5g nitrogen-sealed single-brew packets',
      caveatZh: '单丛茶多酚高，切勿闷泡超过 15 秒否则苦涩，用快客杯或盖碗“即冲即出”最鲜甜；勿空腹喝。',
      caveatEn: 'Flash-steep for 5–10 seconds only—over-steeping turns floral oolong astringent.',
      dealTipZh: '新手先买 4–6 香型一泡装试出本命香型，再买大罐口粮绝不踩坑',
      jdKw: '凤凰单丛品鉴装 鸭屎香蜜兰香 独立小泡 原叶',
      tbKw: '潮州凤凰单丛茶品鉴礼盒 鸭屎香蜜兰香一泡装',
      amzKw: 'phoenix dancong oolong tea sampler duck shit aroma milanxiang',
      tags: ['喝茶', '回甘', '提神', '香气', '乌龙茶', '办公饮品']
    },
    {
      id: 'sparkling-soda-maker',
      mode: 'joy', sub: 'taste-pop', tier: 'high', emoji: '🫧',
      priceZh: '¥369', priceEn: '$79',
      zh: '免插电一键泄压家用冰镇气泡水机',
      en: 'Cordless One-Press Sparkling Water & Citrus Fizz Maker',
      whyZh: '按下充气键 3 秒炸出强劲绵密冰气泡，挤半颗青柠彻底戒掉含糖碳酸饮料还能爽翻夏天。',
      whyEn: 'Press for 3 seconds to turn ice-cold water into zero-sugar high-fizz lime soda anytime.',
      specZh: '无需插电随处可放 · 自动安全泄压阀 · 食品级高压PET/不锈钢气瓶',
      specEn: 'Cordless countertop design · Auto pressure-relief valve · Food-grade CO2 cylinder',
      caveatZh: '先打纯冰水（4℃ 水溶气量最高最杀口）再加果汁或浓缩咖啡，直接打含糖果汁易喷沫（除非买可打果汁专用款）。',
      caveatEn: 'Carbonate chilled 4°C plain water first before adding citrus or espresso for max fizz.',
      dealTipZh: '选购前看一眼品牌是否支持低价“空瓶换气”服务，长期喝成本立降一半',
      jdKw: '家用气泡水机 免插电 苏打水机 可换气瓶',
      tbKw: '家用气泡水机 自制冰镇苏打水机 免插电',
      amzKw: 'sparkling water maker cordless soda machine co2 cylinder',
      tags: ['气泡水', '戒糖', '冷饮', '调酒', '冰美式', '爽口']
    },
    {
      id: 'portable-espresso-capsule',
      mode: 'joy', sub: 'taste-pop', tier: 'high', emoji: '☕',
      priceZh: '¥399', priceEn: '$85',
      zh: '20Bar 粉碗/胶囊双用便携意式浓缩咖啡机',
      en: '20-Bar Dual Ground/Capsule Portable Espresso Maker',
      whyZh: '在工位或旅途按下按键，看着金黄丰厚油脂（Crema）缓缓萃出，彻底告别寡淡速溶。',
      whyEn: 'Extracts thick golden crema from Nespresso pods or fresh grounds right at your desk.',
      specZh: '20Bar 稳定萃取泵压 · 兼容 Nespresso 胶囊与自填咖啡粉 · Type-C 充电',
      specEn: '20-bar pressure pump · Fits Nespresso pods & fresh espresso grounds · USB-C charging',
      caveatZh: '若用无线自加热模式耗电较快（满电约加热萃 3–4 杯），在办公室直接加热水可连续萃数十杯。',
      caveatEn: 'Adding hot water directly yields 50+ shots per charge vs. 3–4 cold-water heating cycles.',
      dealTipZh: '粉仓+胶囊双转接头款最实用，赶时间塞胶囊，周末慢享填鲜磨豆粉',
      jdKw: '便携意式咖啡机 20Bar 胶囊咖啡粉两用 无线电动',
      tbKw: '无线便携浓缩咖啡机 胶囊咖啡粉两用 丰富油脂',
      amzKw: 'portable electric espresso machine 20 bar capsule ground usb c',
      tags: ['咖啡', '提神', '出差', '工位', '油脂', '拿铁']
    },

    // ==================== 2. 逆龄健康 (LONGEVITY) ====================
    // 2.1 deep-sleep
    {
      id: 'mulberry-silk-eyemask',
      mode: 'longevity', sub: 'deep-sleep', tier: 'low', emoji: '😌',
      priceZh: '¥45', priceEn: '$15',
      zh: '22姆米双面桑蚕丝鼻翼全遮光零压睡眠眼罩',
      en: '22-Momme Pure Mulberry Silk Contoured Blackout Sleep Mask',
      whyZh: '阻断窗帘缝隙微光促进夜间褪黑素自然分泌，真丝亲肤透气不压眼球、不蹭眼霜。',
      whyEn: 'Blocks melatonin-disrupting stray light while gliding gently over delicate eye skin.',
      specZh: '100% 22姆米 6A 级桑蚕丝 · 鼻梁加宽软垫零漏光 · 宽幅松紧带不勒耳',
      specEn: '100% 6A 22-momme mulberry silk · Light-seal nose baffle · Wide pressure-free strap',
      caveatZh: '真丝蛋白纤维需用冷水+中性丝毛洗涤剂手洗阴干，切勿丢烘干机或用碱性肥皂。',
      caveatEn: 'Hand-wash cold with pH-neutral detergent and air dry to preserve silk sheen.',
      dealTipZh: '深藏青或炭黑色遮光率达 99% 以上，浅香槟色正午午睡会微透光',
      jdKw: '22姆米桑蚕丝眼罩 睡眠遮光 6A真丝护眼罩',
      tbKw: '双面22姆米真丝睡眠眼罩 鼻翼全遮光不压眼',
      amzKw: '22 momme pure mulberry silk blackout sleep eye mask',
      tags: ['失眠', '浅睡', '遮光', '褪黑素', '午睡', '抗皱', '出差']
    },
    {
      id: 'amber-motion-nightlight',
      mode: 'longevity', sub: 'deep-sleep', tier: 'low', emoji: '🟠',
      priceZh: '¥29', priceEn: '$12',
      zh: '1800K 零蓝光琥珀色人体感应磁吸起夜灯',
      en: '1800K Zero-Blue-Light Amber Motion-Sensor Night Light',
      whyZh: '睡前1小时和半夜起夜绝不能开白光大灯（会瞬间掐断褪黑素），琥珀微光柔亮不刺眼且不打断睡意。',
      whyEn: '1800K amber wavelengths let you navigate at night without suppressing melatonin.',
      specZh: '1800K–2000K 去蓝光光谱 · 120° 脚底柔光感应 · 磁吸免布线百天续航',
      specEn: '1800K blue-free amber LED · Downward indirect glow · Magnetic USB-C rechargeable',
      caveatZh: '贴在床沿距地 25cm 朝下照地面最科学，不要贴在视线平齐高度直晃眼睛。',
      caveatEn: 'Mount low (~25cm above floor) along the bed frame so light washes the floor, not your eyes.',
      dealTipZh: '两只装最划算，床边一只、卫生间过道一只，彻底告别半夜摸黑开吸顶灯',
      jdKw: '零蓝光琥珀色小夜灯 1800K 人体感应起夜灯 助眠',
      tbKw: '无蓝光1800K琥珀光助眠小夜灯 磁吸感应起夜灯',
      amzKw: '1800k amber zero blue light motion sensor night light rechargeable',
      tags: ['起夜', '褪黑素', '蓝光', '睡眠节律', '卧室', '老人孩子']
    },
    {
      id: 'magnesium-glycinate',
      mode: 'longevity', sub: 'deep-sleep', tier: 'mid', emoji: '🌿',
      priceZh: '¥128', priceEn: '$24',
      zh: '高吸收率甘氨酸镁螯合晚安放松营养片',
      en: 'High-Absorption Chelated Magnesium Glycinate Evening Tablets',
      whyZh: '熬夜高压人群最易缺镁导致睡前神经紧绷、小腿抽动，甘氨酸螯合镁温和舒缓神经助深睡。',
      whyEn: 'Calms hyperactive evening nerves and muscle tension for deeper slow-wave sleep.',
      specZh: '100% 甘氨酸螯合镁（非廉价氧化镁） · 温和不刺激肠胃不腹泻',
      specEn: '100% chelated magnesium bisglycinate (unbuffered, no cheap magnesium oxide)',
      caveatZh: '睡前 45–60 分钟温水送服；严重肾功能不全者补充矿物质前请先咨询医生。',
      caveatEn: 'Take 45–60 min before bed; consult a physician first if you have kidney impairment.',
      dealTipZh: '看营养成分表：避开掺杂“氧化镁”的混合款（吸收低且易蹿稀），认准纯甘氨酸镁',
      jdKw: '甘氨酸镁 螯合镁 晚安睡眠放松 非氧化镁',
      tbKw: '进口纯甘氨酸镁片 螯合镁 夜间放松深睡',
      amzKw: 'pure magnesium glycinate chelated non buffered sleep relax',
      tags: ['睡不着', '多梦', '神经紧绷', '早醒', '补剂', '抗衰', '深睡']
    },
    {
      id: 'ergonomic-cervical-pillow',
      mode: 'longevity', sub: 'deep-sleep', tier: 'mid', emoji: '☁️',
      priceZh: '¥199', priceEn: '$45',
      zh: '仰侧睡分区支撑慢回弹护颈记忆枕',
      en: 'Dual-Zone Cervical Support Memory-Foam Side & Back Pillow',
      whyZh: '中间低托住颈椎生理曲度、两侧略高承托侧睡肩宽，早上醒来不再脖子发僵落枕。',
      whyEn: 'Cradles natural cervical curvature on your back while matching shoulder height on your side.',
      specZh: '非温感四季恒软聚氨酯枕芯（冬天不冻硬） · 凉感透气可拆洗枕套',
      specEn: 'Temperature-neutral adaptive foam (stays soft in winter) · Washable breathable cover',
      caveatZh: '习惯睡高硬荞麦枕的人前 3 晚会有曲度适应期；枕芯不可暴晒或水洗，只洗外罩即可。',
      caveatEn: 'Allow 2–3 nights to adjust if switching from an overly high pillow; wash outer cover only.',
      dealTipZh: '按身高体形选低枕(8/10cm)或标准枕(10/12cm)，娇小体型千万别买高枕',
      jdKw: '分区护颈记忆枕 仰睡侧睡 非温感慢回弹枕头',
      tbKw: '人体工学分区护颈枕 非温感记忆棉 侧睡不压肩',
      amzKw: 'ergonomic cervical memory foam pillow side back sleeper contour',
      tags: ['枕头', '颈椎', '落枕', '打呼噜', '肩颈痛', '睡眠质量']
    },
    {
      id: 'weighted-gravity-blanket',
      mode: 'longevity', sub: 'deep-sleep', tier: 'high', emoji: '🫂',
      priceZh: '¥329', priceEn: '$69',
      zh: '深层触压拥抱感玻璃微珠重力助眠毯',
      en: 'Deep-Touch Pressure Micro-Glass Bead Weighted Blanket',
      whyZh: '利用深层触压刺激（DTP）模拟被安稳拥抱的包裹感，降低夜间皮质醇、减少翻来覆去。',
      whyEn: 'Deep-touch pressure lowers nighttime cortisol and restlessness like a calm, steady hug.',
      specZh: '静音高密度环保玻璃微珠 · 10×10cm 精密绗缝格不跑珠 · 竹纤维透气面料',
      specEn: 'Silent micro-glass beads · Tight 4x4" quilted pockets · Cooling bamboo-viscose shell',
      caveatZh: '严格按体重的 8%–10% 选克重（如 60kg 选 5–6kg 款），切勿贪重导致胸闷，儿童及呼吸疾病者慎用。',
      caveatEn: 'Pick ~8–10% of your body weight (e.g., 12–15 lbs for most adults); do not oversize.',
      dealTipZh: '一定要配带系扣的专用被套，换洗只拆外罩，几十斤毯芯直接机洗伤洗衣机',
      jdKw: '重力毯 玻璃微珠 助眠深睡被 竹纤维透气',
      tbKw: '深睡重力被 玻璃微珠拥抱感助眠毯 防跑珠',
      amzKw: 'cooling bamboo weighted blanket micro glass beads 15 lbs',
      tags: ['焦虑失眠', '安全感', '易醒', '翻身多', '皮质醇', '深睡']
    },
    {
      id: 'sunrise-wakeup-lamp',
      mode: 'longevity', sub: 'deep-sleep', tier: 'high', emoji: '🌄',
      priceZh: '¥369', priceEn: '$79',
      zh: '模拟日出渐亮自然鸟鸣昼夜节律唤醒灯',
      en: 'Circadian Sunrise Gradual-Dawn & Forest-Bird Wake-Up Light',
      whyZh: '起床前 30 分钟从晨曦红渐变到暖阳金，隔着眼皮温柔唤醒皮质醇节律，告别手机闹钟惊醒心悸。',
      whyEn: 'Ramps from dawn crimson to warm daylight over 30 minutes—no more jarring alarm cortisol spikes.',
      specZh: '红橙黄三阶真实晨光色温曲线 · 伴睡日落渐暗模式 · 内置自然森林溪流声',
      specEn: 'True red-to-gold dawn spectrum ramp · Sunset wind-down fade · Natural bird & stream audio',
      caveatZh: '需放在床头柜正对脸部无遮挡处；若戴全遮光眼罩睡觉，光唤醒效果会减弱需配合轻柔鸟鸣音。',
      caveatEn: 'Place unobstructed on your nightstand; pair light ramp with gentle bird audio if wearing an eye mask.',
      dealTipZh: '冬天早晨天黑起不来床的打工人救星，校准昼夜节律比多喝两杯咖啡管用',
      jdKw: '日出唤醒灯 模拟自然晨光 渐亮闹钟 昼夜节律',
      tbKw: '日出模拟自然唤醒灯 渐亮床头睡眠节律闹钟',
      amzKw: 'sunrise alarm clock wake up light circadian dawn simulator',
      tags: ['起床困难', '早起', '生物钟', '冬天赖床', '闹钟惊醒', '节律']
    },

    // 2.2 posture-ease
    {
      id: 'epdm-peanut-fascia-ball',
      mode: 'longevity', sub: 'posture-ease', tier: 'low', emoji: '🥜',
      priceZh: '¥28', priceEn: '$11',
      zh: '高密度避开脊柱双联花生筋膜激痛点松解球',
      en: 'High-Density Spine-Safe Peanut Myofascial Trigger-Point Ball',
      whyZh: '中间凹槽完美避开脊椎骨突，靠墙或躺瑜伽垫滚两分钟，精准顶开肩胛骨缝与胸椎两侧酸痛结节。',
      whyEn: 'Center groove protects your spine while dual spheres release deep paraspinal and scapular knots.',
      specZh: '65度实心硅胶/EPDM黄金硬度（不塌陷也不硌骨） · 无异味可水洗',
      specEn: '65-Shore firm silicone/EPDM · Spine-clearing center channel · Non-slip washable surface',
      caveatZh: '滚动时只压肌肉酸胀点（单点停 20 秒深呼吸），严禁直接滚压颈椎正中骨突或腰椎伤处。',
      caveatEn: 'Roll paraspinal muscles only—never press directly onto cervical spine bones or acute injuries.',
      dealTipZh: '直径 6–6.5cm 的双球连接款最贴合亚洲人脊柱两侧竖脊肌宽度',
      jdKw: '硅胶花生球 筋膜球 肩颈背部激痛点按摩球',
      tbKw: '实心硅胶花生筋膜球 脊柱背部肩胛缝松解球',
      amzKw: 'silicone peanut massage ball myofascial trigger point spine',
      tags: ['背痛', '肩胛骨', '激痛点', '久坐', '筋膜', '脖子酸', '运动恢复']
    },
    {
      id: 'mugwort-heated-shawl',
      mode: 'longevity', sub: 'posture-ease', tier: 'low', emoji: '🧣',
      priceZh: '¥49', priceEn: '$18',
      zh: '粗盐艾草微波/插电恒温肩颈热敷披肩包',
      en: 'Mugwort & Sea-Salt Constant-Heat Neck & Shoulder Wrap',
      whyZh: '吹空调受凉或低头看屏幕久了肩颈发紧，温热艾香敷上 20 分钟促进局部微循环立刻松快。',
      whyEn: 'Moist herbal warmth penetrates stiff trapezius muscles after hours hunched over a laptop.',
      specZh: '立领贴颈加长护肩剪裁 · 三档控温 + 45分钟自动断电防烫伤',
      specEn: 'High-collar trapezius wrap · 3 heat settings + 45-min auto shutoff safety timer',
      caveatZh: '低温烫伤隐蔽，请隔一层薄衣使用且勿戴着入睡；糖尿病皮肤感觉迟钝者调最低档。',
      caveatEn: 'Wear over a thin shirt and never sleep with electric heat wraps left on.',
      dealTipZh: '家里有微波炉可选纯亚麻海盐艾草热敷袋（湿热渗透更润），工位用选低压USB/插电定时款',
      jdKw: '艾草肩颈热敷包 电加热恒温定时 护颈护肩披肩',
      tbKw: '海盐艾草电热敷肩颈包 定时断电斜方肌热敷',
      amzKw: 'weighted heated neck and shoulder wrap mugwort auto shutoff',
      tags: ['斜方肌', '脖子僵', '空调房', '热敷', '富贵包', '寒湿']
    },
    {
      id: 'aluminum-laptop-riser',
      mode: 'longevity', sub: 'posture-ease', tier: 'mid', emoji: '💻',
      priceZh: '¥89', priceEn: '$25',
      zh: '加厚无极悬停铝合金笔记本电脑抬高支架',
      en: 'Heavy-Duty Stepless Aluminum Laptop Eye-Level Stand',
      whyZh: '把屏幕直接抬高 15cm 与视线平齐，从根源消灭“乌龟颈”低头办公，比事后贴十张膏药都管用。',
      whyEn: 'Lifts your laptop screen 15cm to eye level—fixing tech-neck posture at the root cause.',
      specZh: '双转轴高阻尼承重 8kg 不点头 · 底部缕空散热 · 硅胶防滑护机垫',
      specEn: 'Dual high-torque hinges (holds 8kg wobble-free) · Open airflow cutout · Silicone pads',
      caveatZh: '架高笔记本后切勿悬着手腕在半空打字（反而累肩），务必搭配一把外接矮轴/机械键盘。',
      caveatEn: 'Pair with an external keyboard and mouse so your forearms stay relaxed at desk height.',
      dealTipZh: '认准碳钢阻尼芯+4mm厚铝板款，几十块薄铁片款打字屏幕会晃眼睛',
      jdKw: '加厚铝合金笔记本支架 双转轴悬停 不晃动抬高架',
      tbKw: '重型铝合金笔记本电脑增高支架 无极悬停不点头',
      amzKw: 'heavy duty aluminum laptop stand adjustable eye level wobble free',
      tags: ['低头族', '颈椎病', '笔记本', '工位人体工学', '姿态', '办公']
    },
    {
      id: 'adaptive-lumbar-cushion',
      mode: 'longevity', sub: 'posture-ease', tier: 'mid', emoji: '🪑',
      priceZh: '¥159', priceEn: '$38',
      zh: '双翼动态追腰人体工学办公椅护腰靠垫',
      en: 'Dual-Wing Dynamic Lumbar Support Ergonomic Chair Cushion',
      whyZh: '坐普通办公椅腰部悬空最伤腰椎间盘，双翼弹簧随坐姿微调稳稳托住第四五腰椎。',
      whyEn: 'Fills the lower-back gap on flat office chairs with adaptive dual-wing L4–L5 support.',
      specZh: '蝶形双页自适应弹簧扭力架 · 3D 蜂窝透气网布夏天不闷汗 · 双绑带固定',
      specEn: 'Dual-leaf adaptive torsion wings · Breathable 3D mesh · Dual anti-slip straps',
      caveatZh: '如果椅子本身坐深太浅（<42cm），加厚靠垫可能会占掉大腿承托面，选薄型追腰款更合适。',
      caveatEn: 'Check seat depth first—if your chair seat is shallow (<42cm), choose a slim-profile cushion.',
      dealTipZh: '双翼活动分体款比整块死硬记忆棉对侧身/前倾办公的贴合度好很多',
      jdKw: '双翼护腰靠垫 动态追腰 人体工学办公室腰靠',
      tbKw: '双肺叶人体工学追腰靠垫 久坐不累透气护腰',
      amzKw: 'dual wing dynamic lumbar support pillow office chair breathable',
      tags: ['腰痛', '腰椎', '久坐', '办公室', '开车', '坐姿']
    },
    {
      id: 'brushless-mini-massage-gun',
      mode: 'longevity', sub: 'posture-ease', tier: 'high', emoji: '🔫',
      priceZh: '¥349', priceEn: '$75',
      zh: '8mm 真振幅无刷电机金属口袋筋膜枪',
      en: '8mm Deep-Stroke Brushless Aluminum Pocket Massage Gun',
      whyZh: '巴掌大却有 12kg 推力不堵转，运动后或久站小腿大腿紧绷时 3 分钟深层震散乳酸粘连。',
      whyEn: 'Pocket-sized yet delivers stall-free 8mm deep percussion to melt tight calves, glutes, and traps.',
      specZh: '高扭矩无刷电机（12kg推力智能压感灯） · 航空铝机身 · 附气垫软头护关节',
      specEn: '12kg stall-force brushless motor with pressure ring · CNC alloy body · Air-cushion soft head',
      caveatZh: '严禁打颈部前侧动脉、腋窝、脊柱骨头与膝盖窝！斜方肌请用附带的“气垫蘑菇软头”开一档轻柔打。',
      caveatEn: 'Use on thick muscle bellies only—never percuss front/side neck arteries, spine bones, or joints.',
      dealTipZh: '别买百元内塑料有刷电机玩具枪（只震表皮麻手），认准≥7mm冲程+无刷电机+气垫软头',
      jdKw: '口袋筋膜枪 无刷电机 金属机身 气垫按摩头',
      tbKw: '专业便携金属口袋筋膜枪 无刷大推力 深层放松',
      amzKw: 'pocket mini massage gun brushless metal 8mm amplitude air head',
      tags: ['筋膜枪', '肌肉酸痛', '健身', '小腿紧', '斜方肌', '跑步']
    },
    {
      id: 'kneeling-posture-stool',
      mode: 'longevity', sub: 'posture-ease', tier: 'high', emoji: '🧘',
      priceZh: '¥499', priceEn: '$115',
      zh: '实木微摇摆开髋立腰人体工学跪姿矫正椅',
      en: 'Birch Rocking Open-Hip Ergonomic Kneeling Posture Chair',
      whyZh: '打开髋关节至 110° 黄金钝角，骨盆自然前倾立住脊柱，不用刻意挺胸也不会驼背塌腰。',
      whyEn: 'Opens hip angle to 110° so your pelvis naturally aligns your spine upright without slouching.',
      specZh: '弯曲桦木多层承重弓形底座 · 高回弹加厚护膝软垫 · 动态微摇活血',
      specEn: 'Bent-birch rocking runners · Thick memory-foam knee pads · Active micro-movement balance',
      caveatZh: '非全天8小时替代椅！最佳用法是每工作 1 小时从普通椅换坐跪椅 30–40 分钟交替激活核心；膝盖有旧伤者慎选。',
      caveatEn: 'Use in 30–45 min rotation blocks alongside your main chair; skip if you have knee joint injuries.',
      dealTipZh: '适合高度 72–75cm 标准书桌，微摇弓形底比带死锁滚轮款更能保持下肢血液循环',
      jdKw: '人体工学跪姿椅 实木摇摆 矫正坐姿护脊办公椅',
      tbKw: '北欧桦木人体工学跪椅 开髋防驼背学习办公椅',
      amzKw: 'ergonomic wooden rocking kneeling chair posture lumbar relief',
      tags: ['驼背', '骨盆后倾', '二郎腿', '脊柱', '核心', '书房椅']
    },

    // 2.3 cell-energy
    {
      id: 'zero-sugar-electrolytes',
      mode: 'longevity', sub: 'cell-energy', tier: 'low', emoji: '💧',
      priceZh: '¥35', priceEn: '$13',
      zh: '0糖0色素海盐青柠钾镁钠细胞补水电解质粉',
      en: 'Zero-Sugar Sea-Salt Citrus Potassium-Magnesium Electrolyte Sticks',
      whyZh: '很多人下午昏沉脑雾其实是“隐性脱水+喝纯水不锁水”，一条冲水快速补钾镁，神清气爽不升血糖。',
      whyEn: 'Fixes afternoon brain fog caused by cellular dehydration without spiking blood sugar.',
      specZh: '0蔗糖0人工色素 · 科学钠钾镁配比（含柠檬酸钾与镁） · 独立条装随身冲',
      specEn: 'Zero sugar & artificial dyes · Balanced Na-K-Mg ratio · Pocket single-serve sticks',
      caveatZh: '日常办公每天 1 条足矣；高血压限钠饮食或肾病限钾人群请查看钠钾毫克数遵医嘱。',
      caveatEn: 'One stick daily suffices for desk hydration; check sodium/potassium limits if on restricted diets.',
      dealTipZh: '避开配料表第一位是白砂糖/果葡糖浆的运动饮料，0糖纯电解质才是抗糖逆龄友好的补水方案',
      jdKw: '0糖电解质粉 独立小包装 含钾镁 海盐柠檬',
      tbKw: '无糖电解质冲剂 0卡海盐青柠 运动办公补水',
      amzKw: 'zero sugar electrolyte powder packets potassium magnesium sea salt',
      tags: ['脑雾', '犯困', '补水', '抗糖', '运动出汗', '早起一杯水']
    },
    {
      id: 'ceremonial-ujimatcha-tin',
      mode: 'longevity', sub: 'cell-energy', tier: 'low', emoji: '🍵',
      priceZh: '¥48', priceEn: '$16',
      zh: '遮光覆下栽培高茶氨酸冷萃纯抹茶粉（0糖）',
      en: 'Shade-Grown L-Theanine Rich Pure Ceremonial Matcha Tin',
      whyZh: '咖啡因+天然茶氨酸黄金组合：既有清醒专注力，又不会像猛灌美式那样心慌手抖和下午断崖崩溃。',
      whyEn: 'Natural L-theanine smooths caffeine into 4 hours of calm focus with zero jittery crash.',
      specZh: '100% 一番春茶石磨超微破壁（≥1000目） · 0植脂末0糖 · 丰富儿茶素EGCG抗氧',
      specEn: '100% shade-grown first-harvest stone-milled leaf · Rich in EGCG antioxidants & L-theanine',
      caveatZh: '富含活性叶绿素极易见光氧化变黄，开罐后务必拧紧放冰箱冷藏并在 45 天内喝完；下午 3 点后少喝防失眠。',
      caveatEn: 'Refrigerate tightly sealed after opening to protect vibrant chlorophyll and EGCG potency.',
      dealTipZh: '配一个十几块的电动奶泡棒或摇摇杯，30秒就能摇出绵密冰抹茶或燕麦抹茶拿铁',
      jdKw: '纯抹茶粉 0糖无添加 一番茶 冷萃宇治径山抹茶',
      tbKw: '覆下栽培纯抹茶粉 无糖高目数 冰抹茶拿铁',
      amzKw: 'ceremonial grade shade grown pure matcha powder unsweetened tin',
      tags: ['抗氧', '提神', '戒奶茶', '儿茶素', '心慌替代咖啡', '精力']
    },
    {
      id: 'rtg-omega3-fishoil',
      mode: 'longevity', sub: 'cell-energy', tier: 'mid', emoji: '🐟',
      priceZh: '¥158', priceEn: '$32',
      zh: 'IFOS五星认证 90% 高纯度 rTG 深海迷你鱼油',
      en: 'IFOS 5-Star 90% Concentration rTG Mini Omega-3 Softgels',
      whyZh: '抗炎抗衰底层基石营养：高纯度 EPA+DHA 对抗高油外卖引起的慢性炎症、护眼润脑且迷你小粒好吞咽。',
      whyEn: '90% ultra-pure rTG EPA/DHA combats systemic inflammation, dry eyes, and cognitive fatigue.',
      specZh: 'Omega-3 纯度≥90% · rTG 结构高生物利用度 · IFOS 五星重金属零检出小颗粒',
      specEn: '≥90% Omega-3 purity · High-absorption rTG form · IFOS 5-star heavy-metal tested mini gels',
      caveatZh: '随含油脂的正餐（午/晚餐）吞服吸收率翻倍；正在服抗凝血药或近期准备手术者需停用并遵医嘱。',
      caveatEn: 'Take with a meal containing healthy fats for best absorption; consult doctor if on blood thinners.',
      dealTipZh: '鱼油只看两点：Omega-3实际含量除以单粒总重≥85%（低纯度鱼油吞下去一半是杂油），以及rTG工艺',
      jdKw: '90%高纯度鱼油 rTG IFOS认证 迷你小粒 Omega3',
      tbKw: 'IFOS五星 90%高纯度rTG深海鱼油 迷你易吞咽',
      amzKw: '90 percent rtg omega 3 fish oil mini softgels ifos 5 star',
      tags: ['抗炎', '抗衰', '心血管', '记性差', '外卖党', '鱼油', '长寿']
    },
    {
      id: 'ubiquinol-coq10',
      mode: 'longevity', sub: 'cell-energy', tier: 'mid', emoji: '⚡',
      priceZh: '¥179', priceEn: '$36',
      zh: '还原型辅酶 Q10（泛醇）细胞线粒体供能软胶囊',
      en: 'Active Ubiquinol CoQ10 Cellular Mitochondrial Energy Softgels',
      whyZh: '25岁后及长期熬夜压力下体内辅酶Q10持续下滑，补充无需转化的“还原型泛醇”直接给心肌与细胞线粒体充电。',
      whyEn: 'Active-form Ubiquinol directly fuels cellular mitochondria and heart stamina without conversion loss.',
      specZh: '活性还原型 Ubiquinol（吸收率优于普通氧化型泛醌） · 避光密封软胶囊',
      specEn: 'Bio-identical reduced Ubiquinol (100mg) · Light-shielded lipid softgels',
      caveatZh: '建议在早餐或午餐后随餐服用，避免晚上太晚吃因精力提升影响入睡。',
      caveatEn: 'Take with breakfast or lunch rather than late at night so cellular energy peaks during daytime.',
      dealTipZh: '30岁以上或高压熬夜党优先选 Ubiquinol（还原型），25岁以下基础保养普通辅酶Q10即可',
      jdKw: '还原型辅酶Q10 泛醇 Ubiquinol 线粒体心肌供能',
      tbKw: '进口还原型辅酶Q10 泛醇软胶囊 精力抗疲惫',
      amzKw: 'active ubiquinol coq10 100mg softgels mitochondrial energy',
      tags: ['熬夜心慌', '线粒体', '没精神', '抗初老', '心脏', '体力恢复']
    },
    {
      id: 'red-nir-therapy-panel',
      mode: 'longevity', sub: 'cell-energy', tier: 'high', emoji: '🔴',
      priceZh: '¥469', priceEn: '$99',
      zh: '660nm红光 + 850nm近红外双波段桌面光生物调节仪',
      en: '660nm Red & 850nm Near-Infrared Photobiomodulation Desk Panel',
      whyZh: '硅谷长寿圈标配的晨间 10 分钟光照仪式：660nm 焕活皮肤胶原修护屏障，850nm 近红外穿透深层唤醒线粒体 ATP。',
      whyEn: '10-minute morning photobiomodulation boosts skin collagen (660nm) and deep tissue ATP recovery (850nm).',
      specZh: '660nm深红光 + 850nm近红外双芯阵列 · 无频闪驱动 · 附防强光护目眼罩',
      specEn: 'Dual-chip 660nm + 850nm LED array · Flicker-free driver · Protective blackout goggles included',
      caveatZh: '照脸时务必闭眼并戴上随附遮光护目镜；正在服用光敏性药物（如异维A酸/四环素类）期间禁用光疗。',
      caveatEn: 'Wear included eye shields during facial sessions; do not use while taking photosensitizing medications.',
      dealTipZh: '距离皮肤 15–25cm 每次照 10 分钟、每周 4–5 次即可，并非照越久越好（双相剂量效应）',
      jdKw: '660nm 850nm 红光近红外光疗灯 桌面光生物调节',
      tbKw: '红光近红外双波段理疗面板灯 660nm 850nm家用',
      amzKw: 'red light therapy panel 660nm 850nm near infrared desktop',
      tags: ['红光抗衰', '胶原', '皮肤修护', '极客养生', '长寿黑科技', '线粒体']
    },
    {
      id: 'slow-masticating-juicer',
      mode: 'longevity', sub: 'cell-energy', tier: 'high', emoji: '🥬',
      priceZh: '¥399', priceEn: '$89',
      zh: '免滤网 3秒水冲即净低速冷压抗氧果蔬原汁机',
      en: 'Filter-Free Easy-Rinse Cold-Press Slow Masticating Juicer',
      whyZh: '传统金属网榨汁机洗 15 分钟直接劝退，新一代无网螺旋冷压保留羽衣甘蓝姜黄活性酶，水龙头一冲 10 秒洗完才会天天用。',
      whyEn: 'Low-RPM cold pressing preserves anti-inflammatory greens & ginger enzymes—and rinses clean in 10 seconds.',
      specZh: '无金属细网咬合栅格设计 · ≤65转/分低速防氧化分层 · 大口径免切细碎',
      specEn: 'Mesh-free grooved strainer · 60-RPM low-oxidation cold press · Wide chute feed',
      caveatZh: '纯果汁果糖吸收快，抗衰推荐“80%绿叶菜/芹菜/黄瓜 + 半颗苹果/柠檬+一小块生姜”的抗炎蔬果配方。',
      caveatEn: 'Keep an 80/20 greens-to-fruit ratio (celery, kale, ginger, lemon) to avoid excess fructose spikes.',
      dealTipZh: '选购核心唯一标准就是“无金属滤网好洗”！好洗的机器利用率是难洗机器的十倍',
      jdKw: '无网原汁机 免滤网好清洗 低速冷压榨汁机',
      tbKw: '免滤网易清洗原汁机 慢速冷压果蔬汁渣分离',
      amzKw: 'easy clean filter free cold press slow masticating juicer',
      tags: ['抗炎饮食', '羽衣甘蓝', '果蔬汁', '排毒轻体', '早餐', '抗氧化']
    },

    // 2.4 eye-air
    {
      id: 'lutein-steam-eyemask',
      mode: 'longevity', sub: 'eye-air', tier: 'low', emoji: '👁️',
      priceZh: '¥32', priceEn: '$13',
      zh: '41℃ 恒温薄片医用级无香蒸汽热敷护眼罩（30片）',
      en: '41°C Constant-Warmth Unscented Medical-Grade Steam Eye Masks (30-Pack)',
      whyZh: '盯屏一整天睑板腺油脂凝固导致干涩酸胀，41℃ 绵密水蒸气敷 20 分钟融化油脂锁住泪膜，摘下眼前一亮。',
      whyEn: '41°C moist steam melts clogged meibomian gland oils to relieve screen-induced dry eye.',
      specZh: '41℃±1℃ 控温发热薄片（不烫眼皮） · 无香精零刺激 · 弹力无纺布挂耳不勒',
      specEn: 'Controlled 41°C thin-film heating · Fragrance-free hypoallergenic cotton · Soft ear loops',
      caveatZh: '务必先摘隐形眼镜并卸掉厚重眼妆再敷；滴眼药水前后间隔 15 分钟；切勿戴着蒸汽眼罩整夜入睡防低温灼伤。',
      caveatEn: 'Remove contact lenses first and remove the mask after 20 minutes rather than sleeping in it all night.',
      dealTipZh: '眼周敏感人群首选“无香原味薄片款”，比廉价厚铁粉袋温度均匀得多',
      jdKw: '41度恒温蒸汽眼罩 薄片无香 缓解眼干涩护眼贴',
      tbKw: '医用级薄片恒温41℃蒸汽眼罩 无香缓解干眼',
      amzKw: '41c constant temperature unscented steam eye mask dry eyes 30 pack',
      tags: ['眼睛干涩', '看电脑', '睑板腺', '视疲劳', '午休', '程序员护眼']
    },
    {
      id: 'eink-thermo-hygrometer',
      mode: 'longevity', sub: 'eye-air', tier: 'low', emoji: '🌡️',
      priceZh: '¥39', priceEn: '$14',
      zh: '瑞士高精度传感器电子墨水屏桌面温湿度计',
      en: 'Swiss-Sensor E-Ink Desktop Temperature & Humidity Comfort Monitor',
      whyZh: '秋冬暖气空调房喉咙干痒、皮肤起皮往往是因为湿度跌破 30%，一眼看清微环境把湿度稳在 45%–55% 最养呼吸道。',
      whyEn: 'Keeps bedroom & desk humidity in the 45–55% respiratory sweet spot with paper-crisp E-Ink clarity.',
      specZh: 'Sensirion 数字温湿传感器（±2%RH精度） · 广视角电子墨水屏 · 纽扣电池一年续航',
      specEn: 'Swiss Sensirion sensor (±2% RH) · Wide-angle E-Ink screen · 12-month coin-cell battery',
      caveatZh: '不要贴在加湿器出风口或电脑散热孔正旁边，放在桌面离身体半米处读数最真实。',
      caveatEn: 'Place 0.5–1m away from humidifier vents or laptop exhaust for accurate room readings.',
      dealTipZh: '墨水屏比普通灰底液晶屏清晰百倍，带舒适度笑脸指示一眼就能决定开不开加湿/除湿',
      jdKw: '电子墨水屏温湿度计 瑞士传感器 高精度室内家用',
      tbKw: '墨水屏高精度室内温湿度计 卧室桌面婴儿房',
      amzKw: 'e-ink digital hygrometer indoor thermometer swiss sensor',
      tags: ['干燥', '鼻炎', '喉咙干', '空调房', '暖气', '室内空气']
    },
    {
      id: 'evaporative-mistfree-humidifier',
      mode: 'longevity', sub: 'eye-air', tier: 'mid', emoji: '💨',
      priceZh: '¥229', priceEn: '$49',
      zh: '直接加自来水零白粉冷蒸发无雾静音加湿器',
      en: 'Tap-Water Safe Zero-White-Dust Evaporative Mist-Free Humidifier',
      whyZh: '传统超声波有雾加湿器会把水中钙镁和细菌打成PM2.5吸入肺里；冷蒸发模拟自然水分子挥发，鼻炎敏感人群整晚安心开。',
      whyEn: 'Evaporates pure invisible H2O molecules without aerosolizing tap-water minerals or bacteria into your lungs.',
      specZh: '纯净冷蒸发无白雾 · 抗菌可机洗蒸发滤网 · 睡眠档≤28dB + 关机自动风干滤网防臭',
      specEn: 'Zero-mist natural evaporation · Washable antibacterial wick · Auto filter-dry mode prevents mildew',
      caveatZh: '水箱每周冲一次、滤网每两周泡一次柠檬酸除水垢；务必挑带“停机自动吹干滤网”功能的型号防酸味。',
      caveatEn: 'Choose models with auto-dry filter mode and rinse the washable wick biweekly with citric acid.',
      dealTipZh: '鼻炎、养宠和母婴家庭闭眼选冷蒸发无雾款，省下天天买纯净水灌有雾机的钱',
      jdKw: '冷蒸发无雾加湿器 可加自来水 卧室静音自动风干滤网',
      tbKw: '纯净型无雾冷蒸发加湿器 零白粉静音卧室鼻炎友好',
      amzKw: 'evaporative mist free humidifier bedroom quiet washable filter',
      tags: ['加湿器', '鼻炎', '嗓子疼', '起皮', '静电', '冬季卧室']
    },
    {
      id: 'aa-fullspectrum-desklamp',
      mode: 'longevity', sub: 'eye-air', tier: 'mid', emoji: '🔆',
      priceZh: '¥199', priceEn: '$45',
      zh: '国AA级全光谱防蓝光RG0读写护眼长臂台灯',
      en: 'AA-Grade Full-Spectrum RG0 Eye-Care Wide-Beam Architect Desk Lamp',
      whyZh: '接近上午十点自然太阳光谱，补齐普通LED缺失的红绿波段并削减有害蓝光尖峰，久看书画图眼睛不易酸涩。',
      whyEn: 'Mimics natural morning sunlight spectrum (Ra≥98, RG0) across a wide 1.2m desk with zero flicker.',
      specZh: '国AA级均匀照度 · 显色 Ra≥98 · RG0豁免级防蓝光 · 入座感光自动恒照度',
      specEn: 'AA uniform illumination · CRI Ra≥98 · RG0 blue-light safe · Ambient auto-dimming sensor',
      caveatZh: '底座式占约巴掌大桌面，窄书桌建议优先选“桌边C型夹持长臂款”更省空间。',
      caveatEn: 'Pick a clamp-mount swing-arm variant if your desk depth is under 60cm.',
      dealTipZh: '认准检测报告实测“国AA级 + 全光谱Ra97以上 + 无可视频闪”，两百元档国产照明大厂完全够用',
      jdKw: '国AA级全光谱护眼台灯 RG0防蓝光 Ra98 长臂读写灯',
      tbKw: '全光谱AA级护眼台灯 显色98无频闪 书桌学习办公',
      amzKw: 'full spectrum cri 98 eye care architect desk lamp rg0 auto dimming',
      tags: ['看书', '护眼灯', '学习', '近视防护', '频闪', '书桌']
    },
    {
      id: 'hepa13-desk-airpurifier',
      mode: 'longevity', sub: 'eye-air', tier: 'high', emoji: '🍃',
      priceZh: '¥399', priceEn: '$85',
      zh: 'H13级医疗HEPA+柱状活性炭过敏原卧室空气净化器',
      en: 'True H13 HEPA & Activated-Carbon Bedroom Allergen Air Purifier',
      whyZh: '换季花粉、猫毛皮屑、二手烟与灰尘螨虫360°快速抽滤，早上醒来不再连打十个喷嚏。',
      whyEn: 'Captures 99.97% of pollen, pet dander, dust mites, and odors so allergy sufferers wake up breathing clear.',
      specZh: 'H13 级真 HEPA 复合滤芯 · PM2.5 激光实时数显 · 睡眠档低至 22dB 熄屏运行',
      specEn: 'True H13 HEPA + carbon cylinder · Real-time PM2.5 laser sensor · 22dB dark sleep mode',
      caveatZh: '开净化器时需关窗或微缝通风效果最佳；买前看一眼替换滤芯价格（百元左右一年一换最良心）。',
      caveatEn: 'Check replacement filter cost (~$20/year is ideal) and peel off the plastic wrap inside the filter on day one!',
      dealTipZh: '20㎡以内卧室选 CADR 250–350m³/h 紧凑圆筒款即可，占地仅一张A4纸大小',
      jdKw: 'H13级HEPA空气净化器 卧室静音 除花粉猫毛过敏原',
      tbKw: '家用卧室静音空气净化器 H13滤网除过敏原猫毛灰尘',
      amzKw: 'h13 true hepa air purifier bedroom quiet pet dander pollen pm2.5',
      tags: ['过敏', '打喷嚏', '养猫', 'PM2.5', '灰尘', '呼吸健康']
    },
    {
      id: 'portable-co2-ndir-monitor',
      mode: 'longevity', sub: 'eye-air', tier: 'high', emoji: '🫧',
      priceZh: '¥319', priceEn: '$68',
      zh: 'NDIR非色散红外真二氧化碳浓度检测仪（治关窗昏沉）',
      en: 'True NDIR Infrared CO2 & Indoor Ventilation Air Quality Monitor',
      whyZh: '关窗开空调2小时室内 CO2 往往飙破 2000ppm 直接导致智商掉线头昏嗜睡！看到数值超 1000ppm 开窗缝5分钟立刻满血清醒。',
      whyEn: 'Closed rooms hit 2000+ ppm CO2 fast, tanking focus. True NDIR alerts tell you the exact minute to crack a window.',
      specZh: '真双通道 NDIR 红外光学传感器（非廉价TVOC估算假表） · 支持大气自动校准',
      specEn: 'True optical NDIR CO2 sensor (400–5000 ppm, not fake eCO2 estimation) · Long battery & alarm threshold',
      caveatZh: '几十块钱所谓的“五合一CO2表”全是酒精/VOC气体换算出来的假读数，必须认准 NDIR 红外光学传感器。',
      caveatEn: 'Avoid $15 "5-in-1" meters that fake CO2 from VOC sensors—insist on a real NDIR optical chamber.',
      dealTipZh: '书房与主卧必备认知效率神器：睡前把卧室 CO2 降到 800ppm 以下，第二天早起头不重',
      jdKw: 'NDIR红外二氧化碳检测仪 室内空气质量CO2浓度计',
      tbKw: '真NDIR红外传感器二氧化碳检测仪 书房卧室通风提醒',
      amzKw: 'true ndir co2 monitor indoor air quality portable rechargeable',
      tags: ['头晕犯困', '关窗闷', '认知效率', '二氧化碳', '通风', '深度工作']
    },

    // ==================== 3. 圆梦好物 (DREAM) ====================
    // 3.1 wild-star
    {
      id: 'pure-titanium-camp-mug',
      mode: 'dream', sub: 'wild-star', tier: 'low', emoji: '🏕️',
      priceZh: '¥49', priceEn: '$16',
      zh: '纯钛单层折叠手柄超轻户外山野露营水杯（450ml）',
      en: 'Ultralight Pure Titanium Single-Wall Folding-Handle Camp Mug (450ml)',
      whyZh: '哪怕还没时间去远方长线徒步，周末拎着这只仅 60g 的纯钛杯去公园草坪煮一杯热美式，山野梦就已经出发了。',
      whyEn: 'Weighs just 60g and sits directly on a camp stove—your tangible ticket to weekend outdoor freedom.',
      specZh: 'TA1 纯钛抑菌无金属铁腥味 · 仅重约 62g · 单层杯身可直接明火/炉头加热',
      specEn: '99.8% TA1 pure titanium (taste-neutral) · Featherlight ~62g · Direct camp-stove safe (single-wall)',
      caveatZh: '认准“单层钛杯”才可直接上炉火烧水！双层中空钛杯明火加热会膨胀炸裂；单层装沸水端握折叠柄小心烫唇。',
      caveatEn: 'Only single-wall titanium mugs can go over open flame—never heat double-wall insulated mugs on a stove.',
      dealTipZh: '450ml 是黄金容量，刚好能把迷你气罐或挂耳咖啡包收纳进杯肚里',
      jdKw: '纯钛露营杯 单层可明火加热 折叠柄450ml户外水杯',
      tbKw: 'TA1纯钛户外露营马克杯 单层超轻折叠柄可烧水',
      amzKw: 'ultralight pure titanium camping mug 450ml single wall folding handle',
      tags: ['露营', '徒步', '山野', '户外咖啡', '轻量化', '旅行梦']
    },
    {
      id: 'planisphere-red-headlamp',
      mode: 'dream', sub: 'wild-star', tier: 'low', emoji: '🌌',
      priceZh: '¥39', priceEn: '$14',
      zh: '观星护暗视力红光双光源超轻户外头灯 + 旋转星图盘',
      en: 'Astronomer Red-Light Night-Vision Headlamp & Rotating Planisphere Kit',
      whyZh: '去郊外看银河英仙座流星雨，白光手电一照瞳孔立刻收缩看不见暗星，红光头灯保住夜视力对照星图一认一个准。',
      whyEn: 'Preserves dark-adapted night vision under starry skies while decoding constellations offline.',
      specZh: '独立一键直启 630nm 观星红光档 · 整灯<50g 轻若无物 · 北纬30°–40°夜光旋转星盘',
      specEn: 'Direct-to-red 630nm night-vision mode · Featherweight <50g · Glow-in-the-dark star wheel',
      caveatZh: '挑“长按直接开红光”的头灯，避免必须先闪四下刺眼白光才能切到红光的反人类逻辑。',
      caveatEn: 'Pick headlamps with direct red-light activation so you do not flash bright white light first.',
      dealTipZh: '也是应急断电与夜爬神物，不到一顿外卖钱就能开启人生第一次认星座之旅',
      jdKw: '红光双光源户外超轻头灯 观星夜爬 Type-C充电',
      tbKw: '天文观星红光头灯 旋转活动星图盘 户外看银河',
      amzKw: 'red light headlamp night vision astronomy ultralight rechargeable',
      tags: ['看星星', '银河', '流星雨', '天文', '夜爬', '极光梦']
    },
    {
      id: 'ultralight-moon-campchair',
      mode: 'dream', sub: 'wild-star', tier: 'mid', emoji: '🪑',
      priceZh: '¥129', priceEn: '$32',
      zh: '7075航空铝支架 900g 超轻折叠高背月亮露营椅',
      en: '7075 Aircraft-Aluminum Ultralight Foldable Moon Camping Chair',
      whyZh: '收起来只有保温杯粗细塞进双肩包，在湖边、山顶或落日天台30秒撑开躺下吹风，随时随地拥有一片旷野。',
      whyEn: 'Packs down to water-bottle size yet unfolds in 30 seconds into a lakeside sunset lounger.',
      specZh: '7075 加粗航空铝合金杆（承重120kg） · 900D 抗撕裂牛津布 · 防陷泥地大脚套',
      specEn: '7075 aluminum alloy frame (120kg load) · Ripstop 900D Oxford fabric · Anti-sink mud feet',
      caveatZh: '超轻插杆月亮椅首次安装布套偏紧属正常防松设计，拉上对角辅助拉环借力即可轻松套入。',
      caveatEn: 'Fabric sleeve fits snug on first assembly to prevent sagging—use the corner pull loops.',
      dealTipZh: '后备箱常备两把，周末遇到好看的河滩晚霞直接停车坐下发呆一小时',
      jdKw: '7075铝合金超轻月亮椅 户外折叠便携露营椅',
      tbKw: '超轻便携7075航空铝月亮椅 徒步露营折叠躺椅',
      amzKw: '7075 aluminum ultralight backpacking camping moon chair compact',
      tags: ['公园20分钟', '落日', '自驾游', '钓鱼', '草坪', '放空']
    },
    {
      id: 'outdoor-pourover-coffee-kit',
      mode: 'dream', sub: 'wild-star', tier: 'mid', emoji: '⛰️',
      priceZh: '¥189', priceEn: '$42',
      zh: '山野手冲咖啡随行收纳包（手摇钢芯磨豆机+细嘴壶+滤杯）',
      en: 'Trail Pour-Over Coffee Travel Case (CNC Burr Grinder + Kettle + Dripper)',
      whyZh: '在山顶云海或海边听着浪声亲手磨豆闷蒸冲出一杯热手冲，把旅行的记忆锚定在香气里。',
      whyEn: 'Grind fresh beans and brew golden pour-over coffee overlooking mountain mist or ocean waves.',
      specZh: '420不锈钢五轴CNC磨芯（非陶瓷碎末芯） · 304细长鹤嘴控水壶 · 防撞EVA硬壳包',
      specEn: '420 stainless CNC conical burr grinder · Gooseneck 300ml pour kettle · Hard EVA travel case',
      caveatZh: '户外若有明火限制公园，带一保温瓶 93℃ 热水直接倒进细嘴手冲壶即可零明火合法开冲。',
      caveatEn: 'In fire-restricted parks, carry hot water in a vacuum thermos and transfer to the gooseneck kettle.',
      dealTipZh: '磨豆机一定选“不锈钢轴承钢芯”，几十块陶瓷芯磨不匀且费力十倍',
      jdKw: '户外手冲咖啡套装 便携收纳包 不锈钢钢芯手摇磨豆机',
      tbKw: '露营便携式手冲咖啡装备箱 CNC钢芯磨豆机细嘴壶',
      amzKw: 'portable pour over coffee travel kit stainless burr grinder case',
      tags: ['手冲咖啡', '仪式感', '山顶', '周末微度假', '野餐']
    },
    {
      id: 'bak4-stargazing-binoculars',
      mode: 'dream', sub: 'wild-star', tier: 'high', emoji: '🔭',
      priceZh: '¥399', priceEn: '$89',
      zh: '8×42 大口径 BAK4 棱镜充氮防水观星观鸟双筒望远镜',
      en: '8x42 Large-Aperture BAK4 Prism FMC Waterproof Stargazing Binoculars',
      whyZh: '天文老手公认新手看星空第一台别买复杂赤道仪大炮（闲置率90%），举起 8×42 双筒就能直视月球环形山、木星四颗伽利略卫星与昴星团碎钻！',
      whyEn: 'Skip bulky telescopes—8x42 wide-field binoculars reveal lunar craters, Pleiades & Jupiter moons handheld.',
      specZh: '8倍稳像不抖 + 42mm大进光口径 · BAK4棱镜 + FMC全表面多层绿膜 · 旋升眼罩兼容戴眼镜',
      specEn: 'Steady 8x magnification + bright 42mm aperture · BAK4 prisms & FMC coatings · Twist-up eyecups for glasses',
      caveatZh: '严禁任何时候用望远镜直视太阳（瞬间永久灼伤视网膜）！手持看星别贪 12 倍以上，高倍手抖反而看不清。',
      caveatEn: 'NEVER point binoculars at the sun! Stick to 8x or 10x for steady tripod-free handheld stargazing.',
      dealTipZh: '白天看演唱会山顶票、森林观鸟、雪山远眺同样通透清晰，一镜多用绝不吃灰',
      jdKw: '8x42双筒望远镜 BAK4棱镜 FMC多层镀膜 高清观星观鸟',
      tbKw: '专业8x42大口径高清观星观鸟双筒望远镜 BAK4充氮防水',
      amzKw: '8x42 binoculars bak4 prism fmc waterproof stargazing bird watching',
      tags: ['望远镜', '月球', '观鸟', '演唱会', '星空梦', '探索自然']
    },
    {
      id: 'ultralight-down-sleeping-quilt',
      mode: 'dream', sub: 'wild-star', tier: 'high', emoji: '⛺',
      priceZh: '¥499', priceEn: '$109',
      zh: '90%白鹅绒拒水防钻绒超轻信封/木乃伊露营羽绒睡袋',
      en: '90% Goose-Down Hydrophobic Ultralight Compressible Camping Sleeping Bag',
      whyZh: '决定你第一次过夜露营是“浪漫看日出”还是“冻醒发誓再也不去”的关键装备，压完仅排球大却轻暖如家里羽绒被。',
      whyEn: 'Compresses to volleyball size while keeping you warm through crisp alpine starry nights.',
      specZh: 'FP700+ 高蓬松拒水鹅绒/鸭绒 · 20D 防撕裂防泼水尼龙 · 全开拉链可展开当双人羽绒被',
      specEn: '700+ fill-power hydrophobic down · 20D ripstop nylon shell · Unzips flat into a camp quilt',
      caveatZh: '睡袋保暖必须搭配防潮隔热垫（R值≥2.5），否则贴地一面羽绒被体重压扁后大地寒气会直接抽走热量；平时悬挂收纳勿长期死压。',
      caveatEn: 'Always pair with an insulated sleeping pad underneath, and store uncompressed in its mesh sack at home.',
      dealTipZh: '春秋冬三季休闲露营选充绒量 400g–600g 信封全开款最实用，酒店嫌被子不干净也能带',
      jdKw: '超轻羽绒睡袋 400g充绒 户外露营便携防寒可拼接',
      tbKw: '90白鸭绒鹅绒超轻露营睡袋 信封式可全开当被子',
      amzKw: 'ultralight 700 fill hydrophobic down sleeping bag camping compressible',
      tags: ['过夜露营', '雪山', '公路旅行', '背包客', '远方']
    },

    // 3.2 craft-create
    {
      id: 'pocket-watercolor-tin',
      mode: 'dream', sub: 'craft-create', tier: 'low', emoji: '🎨',
      priceZh: '¥46', priceEn: '$16',
      zh: '巴掌大固体水彩颜料随身铁盒 + 自来水储水画笔 + 棉浆本',
      en: 'Pocket Solid-Watercolor Paint Tin + Refillable Water-Brush & Cotton Pad',
      whyZh: '不用洗笔桶不弄脏桌子，在咖啡馆或公园长椅掏出烟盒大铁盒，5分钟把眼前的晚霞和街角猫画进速写本。',
      whyEn: 'No water cups or mess—sketch café corners and travel sunsets anywhere in 5 peaceful minutes.',
      specZh: '12/18色高浓缩微晶固体色块 · 拧开灌水即画储水毛笔 · 300g宝虹棉浆明信片本',
      specEn: '12/18 rich pigment half-pans · Self-moistening water brush · 300gsm 100% cotton postcard pad',
      caveatZh: '画水彩好不好看 70% 取决于纸！一定要配“300g纯棉浆水彩纸”，普通木浆素描本一刷水就起球毁心情。',
      caveatEn: 'Use 300gsm 100% cotton watercolor paper—regular wood-pulp sketchbooks pill when wet.',
      dealTipZh: '零基础从巴掌小尺寸明信片纸开始画，10分钟就能完成一张满满成就感的作品',
      jdKw: '便携固体水彩套装 随身铁盒 自来水笔 300g纯棉水彩本',
      tbKw: '口袋写生固体水彩颜料盒 储水笔300g棉浆旅行速写套装',
      amzKw: 'pocket travel watercolor paint set water brush 300gsm cotton pad',
      tags: ['画画', '速写', '手账', '艺术梦', '旅行记录', '零基础爱好']
    },
    {
      id: 'solid-wood-kalimba-17',
      mode: 'dream', sub: 'craft-create', tier: 'low', emoji: '🎶',
      priceZh: '¥49', priceEn: '$18',
      zh: '桃花心木单板 17 音刻字免识谱卡林巴拇指琴',
      en: 'Solid Mahogany 17-Key Engraved Kalimba Thumb Piano',
      whyZh: '一直有音乐梦却怕学不会五线谱？琴键直接刻着简谱数字，拆箱 15 分钟就能完整弹出《天空之城》八音盒般空灵旋律。',
      whyEn: 'Engraved numbered tines let complete beginners play Studio Ghibli melodies with music-box warmth in 15 minutes.',
      specZh: '整块桃花心木实木单板 · 矿石金属下弯护手琴键 · 附调音锤与简谱入门册',
      specEn: 'Solid mahogany tonewood · Curved ore-steel tines (gentle on thumbs) · Tuning hammer & songbook',
      caveatZh: '平板实木款比带圆洞箱体款的高音区延音更均匀清透，且夜间自己弹音量温柔不扰邻。',
      caveatEn: 'Flat-board solid wood designs ring clearer on high notes than hollow soundhole boxes.',
      dealTipZh: '手机下个免费调音器App，收到后花2分钟核对一下音准就能一直好听',
      jdKw: '17音卡林巴拇指琴 桃花心木实木单板 初学者零基础',
      tbKw: '单板桃花心木17音拇指琴 卡林巴空灵八音盒零基础乐器',
      amzKw: '17 key solid mahogany flatboard kalimba thumb piano beginner',
      tags: ['学乐器', '音乐梦', '治愈声音', '零基础', '八音盒', '减压才艺']
    },
    {
      id: 'wireless-lavalier-mic',
      mode: 'dream', sub: 'craft-create', tier: 'mid', emoji: '🎙️',
      priceZh: '¥149', priceEn: '$34',
      zh: '纽扣隐形磁吸一拖二手机电脑无线降噪领夹麦克风',
      en: 'Magnetic Coin-Sized Dual Wireless Noise-Cancelling Lavalier Mic',
      whyZh: '想做自媒体/播客/口播视频却迟迟没发第一条？好声音比贵相机重要十倍，吸在衣领上直插手机立刻录出干净主播级人声。',
      whyEn: 'Clean audio matters 10x more than fancy cameras for starting your podcast, vlog, or creator channel.',
      specZh: '48kHz/24bit 无损采样 · 一键环境ENC降噪 · Type-C接收器免配对即插即录',
      specEn: '48kHz/24-bit audio · One-tap ENC wind/noise cut · Plug-and-play USB-C receiver + charging case',
      caveatZh: '户外有风天拍摄务必扣上随附的“毛茸茸防风兔毛套”，物理防风比任何算法降噪都自然不失真。',
      caveatEn: 'Snap on the included furry deadcat windscreen outdoors to stop wind buffeting cleanly.',
      dealTipZh: '一粒硬币大小的磁吸纽扣款上镜最隐形不坠领口，拒绝傻大黑粗传统方块夹',
      jdKw: '纽扣无线领夹麦克风 磁吸降噪 手机vlog直播收音麦',
      tbKw: '隐形磁吸纽扣无线麦克风 手机短视频播客录音降噪麦',
      amzKw: 'mini magnetic wireless lavalier microphone usb c noise cancelling',
      tags: ['做自媒体', '录播客', '拍Vlog', '短视频', '表达欲', '副业创作']
    },
    {
      id: 'concert-spruce-ukulele',
      mode: 'dream', sub: 'craft-create', tier: 'mid', emoji: '🎸',
      priceZh: '¥229', priceEn: '$52',
      zh: '23寸云杉面单低弦距不痛手尤克里里弹唱入门套装',
      en: '23-Inch Solid-Spruce Top Low-Action Concert Ukulele Starter Set',
      whyZh: '只有4根柔软碳素尼龙弦，告别木吉他钢丝弦按出血泡的劝退痛感，学会 C/Am/F/G 四个和弦就能弹唱上百首歌。',
      whyEn: 'Soft fluorocarbon strings and a compact 23" neck let you strum and sing your first song on day one.',
      specZh: '23寸黄金弹唱尺寸 · 云杉实木面单面板（越弹越开声） · 出厂精调≤2.5mm舒适低弦距',
      specEn: '23" Concert scale · Solid spruce soundboard · Pre-adjusted ≤2.5mm low string action',
      caveatZh: '新碳素琴弦前三天具有自然延展性容易跑音，每天弹前花30秒拧紧调音，一周后张力稳定即不再跑音。',
      caveatEn: 'New fluorocarbon strings stretch during week one—retune briefly for 3–4 days until tension settles.',
      dealTipZh: '男生女生都首选 23 寸（Concert）面单款：21寸品格太窄挤手指，合板琴声音发闷像塑料玩具',
      jdKw: '23寸面单尤克里里 云杉实木 低弦距初学者弹唱入门',
      tbKw: '23寸云杉桃花心木面单尤克里里 零基础不痛手碳素弦',
      amzKw: '23 inch concert solid spruce top ukulele low action beginner kit',
      tags: ['弹唱', '吉他梦', '唱歌', '露营才艺', '乐器入门']
    },
    {
      id: 'magnetic-thumb-action-cam',
      mode: 'dream', sub: 'craft-create', tier: 'high', emoji: '📷',
      priceZh: '¥599', priceEn: '$129',
      zh: '拇指大小磁吸胸前第一视角防抖 4K 随身生活记录相机',
      en: 'Thumb-Sized Magnetic POV Stabilized 4K Pocket Life-Logging Camera',
      whyZh: '举手机拍Vlog社恐尴尬？35g 拇指相机磁吸在胸前衣服上，解放双手骑行、做饭、撸猫、旅行无感记录第一人称电影感日常。',
      whyEn: 'Clips magnetically to your shirt at 35g—capture shy-free first-person cycling, cooking, and travel memories.',
      specZh: '约35g无感磁吸挂脖穿戴 · 水平地平线陀螺仪防抖 · 翻转屏充电拓展舱',
      specEn: '~35g magnetic wearable pod · Gyro horizon-lock stabilization · Flip-screen charging dock',
      caveatZh: '超迷你传感器白天与室内光线充足时画质极佳，纯夜景暗光噪点不如大底微单，夜晚拍建议借街灯暖光。',
      caveatEn: 'Shines in daylight and cozy indoor light; small sensor is less suited for pitch-dark night photography.',
      dealTipZh: '治好“镜头尴尬症”的记录神器，真正能随身拍下来的相机才是最好的相机',
      jdKw: '拇指运动相机 磁吸穿戴第一视角 4K防抖vlog口袋相机',
      tbKw: '磁吸挂脖拇指相机 第一视角解放双手防抖Vlog记录仪',
      amzKw: 'magnetic thumb action camera wearable pov 4k stabilized vlog',
      tags: ['拍生活', '骑行记录', '社恐拍Vlog', '旅行视频', '宠物视角', '创作']
    },
    {
      id: 'instant-photo-sublimation-printer',
      mode: 'dream', sub: 'craft-create', tier: 'high', emoji: '🖼️',
      priceZh: '¥499', priceEn: '$99',
      zh: '热升华覆膜百年不褪色手机无线口袋照片冲印机',
      en: 'Dye-Sublimation Laminated Fade-Proof Wireless Smartphone Photo Printer',
      whyZh: '手机相册里存了三万张图却从不翻看？挑出每月最珍贵的 9 张印出来覆上防水膜贴满手账与照片墙，把数字记忆变成可触摸的岁月。',
      whyEn: 'Rescue your favorite memories from phone-gallery limbo into waterproof, 100-year laminated keepsake prints.',
      specZh: 'CMY三色热升华256级色阶（色彩细腻远超Zink无墨纸） · 自动覆防指纹防潮保护膜',
      specEn: 'True 3-pass dye-sublimation + automatic waterproof/fingerprint-proof clear overcoat',
      caveatZh: '认准“热升华（Dye-Sub）带色带覆膜”技术！避开低端 Zink 热敏相纸（偏色严重且半年易泛黄褪色）。',
      caveatEn: 'Choose true dye-sublimation with protective lamination over cheap Zink paper that fades and shifts color.',
      dealTipZh: '含色带相纸套装算下来单张约 1.5–2 元，做旅行手账、家庭成长册质感绝佳',
      jdKw: '热升华手机照片打印机 自动覆膜不褪色 家用便携冲印机',
      tbKw: '热升华便携照片打印机 覆膜防水防褪色 手账相册冲印',
      amzKw: 'dye sublimation compact photo printer laminated smartphone wireless',
      tags: ['摄影墙', '旅行手账', '纪念册', '仪式感', '冲洗照片']
    },

    // 3.3 zen-corner
    {
      id: 'aged-sandalwood-incense-set',
      mode: 'dream', sub: 'zen-corner', tier: 'low', emoji: '🪔',
      priceZh: '¥39', priceEn: '$15',
      zh: '零化学粘合剂天然老山檀香线香 + 黑胡桃铜插香舟',
      en: '100% Natural Aged Sandalwood Incense Sticks & Walnut-Brass Burner',
      whyZh: '点燃一炷微烟檀木清香，看着青烟笔直缓升，浮躁的一天在25分钟燃香时间里自然沉静下来。',
      whyEn: 'One stick of pure Mysore-style sandalwood carves out 25 minutes of quiet sanctuary in a noisy day.',
      specZh: '原木粉+天然楠木皮粘粉（0石粉0化学香精助燃剂） · 灰白不烫手天然香灰',
      specEn: 'Pure sandalwood powder + natural树bark binder (zero synthetic fragrance or chemical accelerants)',
      caveatZh: '点香时房间留一指微风窗缝让空气流动，既不呛鼻又能体会“曲径幽香”的清雅层次。',
      caveatEn: 'Crack a window 2cm while burning incense so woody base notes drift gently instead of pooling.',
      dealTipZh: '天然木香闻久眉心舒展不头晕，凡是未点就浓香扑鼻刺眼的一律是化学浸油香',
      jdKw: '天然老山檀香线香 无化学添加 卧香炉黑胡桃香插套装',
      tbKw: '纯天然原木老山檀线香 楠木粘粉微烟书房静心香插',
      amzKw: 'natural sandalwood incense sticks no synthetic fragrance walnut holder',
      tags: ['焚香', '静心', '冥想', '抄经', '禅意', '东方美学', '书房']
    },
    {
      id: 'desktop-wabisabi-zengarden',
      mode: 'dream', sub: 'zen-corner', tier: 'low', emoji: '🪨',
      priceZh: '¥42', priceEn: '$16',
      zh: '京都枯山水石英白沙青石木耙桌面框景摆件',
      en: 'Kyoto Wabi-Sabi Desktop Zen White-Sand & River-Stone Rake Garden',
      whyZh: '脑子一团乱麻时拿起竹木小耙，在细腻石英白沙上缓缓推出一圈圈同心水纹，把纷乱思绪梳理成留白秩序。',
      whyEn: 'Raking concentric ripples around natural river stones clears mental clutter in 60 meditative seconds.',
      specZh: '高目数无尘圆润白石英砂 · 天然原石苔藓造景 · 实木黑框底座',
      specEn: 'Dust-free washed quartz white sand · Natural river stones · Solid wood tray & bamboo rake',
      caveatZh: '家里有幼童或爱刨沙猫咪时建议加盖或放高架，避免当成迷你猫砂盆误扬。',
      caveatEn: 'Place out of reach of curious cats or toddlers who might scatter the fine quartz sand.',
      dealTipZh: '摆在显示器旁或茶席一角，既是视觉留白框景，也是随手可玩的静心沙盘',
      jdKw: '桌面枯山水摆件 禅意沙盘白沙竹耙 中式书房框景',
      tbKw: '日式枯山水桌面微景观沙盘 禅意减压耙沙摆件',
      amzKw: 'desktop zen sand garden solid wood tray natural stones bamboo rake',
      tags: ['枯山水', '侘寂', '留白', '茶席', '摆件', '放空思绪']
    },
    {
      id: 'song-dougong-joinery-kit',
      mode: 'dream', sub: 'zen-corner', tier: 'mid', emoji: '🏯',
      priceZh: '¥149', priceEn: '$36',
      zh: '宋《营造法式》全木零胶水斗拱榫卯古建拼装模型',
      en: 'Song-Dynasty Classical Dougong Glue-Free Wooden Mortise-Tenon Model',
      whyZh: '不用一滴胶水和一颗钉子，亲手把几十块榉木斗、拱、昂严丝合缝咬合成千年抗震结构，完成后是书架上极雅的东方镇纸艺术品。',
      whyEn: 'Assemble authentic glue-free interlocking timber brackets—meditative craftsmanship and timeless shelf art.',
      specZh: '数控精雕进口榉木/胡桃木公差≤0.1mm · 1:1还原铺作层叠咬合 · 附砂纸蜡块',
      specEn: 'Precision-milled beech/walnut (±0.1mm fit) · Authentic Song-dynasty joinery · Wax & display stand',
      caveatZh: '实木随干湿度有微米级胀缩，紧涩榫口用随附蜂蜡轻擦润滑即可顺滑推入，切忌蛮力硬掰薄木片。',
      caveatEn: 'Rub a touch of included beeswax on tight tenons rather than forcing thin wooden flanges.',
      dealTipZh: '周末关掉手机花两小时沉浸拼完一座斗拱，心流治愈感不输乐高且更有东方风骨（可联动 guangou.hicuc.com 对照结构）',
      jdKw: '宋代斗拱积木 全木榫卯古建筑模型 免胶水成人手工书房摆件',
      tbKw: '营造法式实木斗拱榫卯拼装模型 免胶古建东方美学摆件',
      amzKw: 'chinese traditional dougong wooden mortise and tenon model kit glue free',
      tags: ['古建筑', '榫卯', '手工心流', '中式书房', '文化摆件', '斗拱']
    },
    {
      id: 'nepal-handmade-singing-bowl',
      mode: 'dream', sub: 'zen-corner', tier: 'mid', emoji: '🥣',
      priceZh: '¥168', priceEn: '$39',
      zh: '尼泊尔手工锻打响铜颂钵冥想音疗套装（含麂皮磨棒）',
      en: 'Hand-Hammered Himalayan Bronze Singing Bowl Sound-Bath Set',
      whyZh: '木槌轻敲钵沿，浑厚绵长的泛音共振在胸腔与房间里荡开长达 20 秒，杂念瞬间被洗得干干净净（simiao.hicuc.com 现实同款）。',
      whyEn: 'Strike or rim the hand-hammered bronze bowl for 20+ seconds of harmonic overtones that quiet racing thoughts.',
      specZh: '传统铜锡响铜手工锤纹（非机器冲压薄黄铜） · 泛音持久稳定 · 附锦缎垫圈与包皮木槌',
      specEn: 'Hand-hammered bell-bronze alloy · Long multi-layered harmonic sustain · Suede striker & silk ring',
      caveatZh: '新手选钵口直径 10.5–12cm 最黄金：小于8cm的小钵声音尖脆且很难磨出持续共鸣音。',
      caveatEn: 'Choose a 10.5–12cm (4.2–5") bowl—tiny palm bowls under 8cm pitch too high and are hard to rim.',
      dealTipZh: '托钵时五指伸直平摊掌心（勿抓握钵壁），才能让完整声波自由震颤',
      jdKw: '尼泊尔手工锻打颂钵 11cm响铜冥想音疗钵 瑜伽静心',
      tbKw: '手工锤纹尼泊尔铜颂钵 瑜伽冥想音疗泛音静心套装',
      amzKw: 'hand hammered tibetan singing bowl 4.5 inch meditation sound healing',
      tags: ['颂钵', '音疗', '冥想', '正念', '云禅古寺', '焦虑平复']
    },
    {
      id: 'ceramic-electric-tea-stove',
      mode: 'dream', sub: 'zen-corner', tier: 'high', emoji: '🫖',
      priceZh: '¥369', priceEn: '$82',
      zh: '静音红外聚热粗陶围炉煮茶电陶炉 + 耐烧陶壶茶席套组',
      en: 'Quiet Far-Infrared Clay Tea Stove & Flame-Safe Ceramic Kettle Set',
      whyZh: '在书桌或飘窗一隅支起一方小茶席，听壶水微沸咕嘟作响，温一壶老白茶烤两颗红枣橘子，在城里过出山居岁月。',
      whyEn: 'Simmer aged white tea and roast winter tangerines quietly right on your bay-window tea table.',
      specZh: '远红外微晶发热不挑壶具（陶/玻璃/铁壶通用） · 无高频电磁辐射风扇噪音小 · 防烫木托围边',
      specEn: 'Far-infrared heating fits clay, glass & iron kettles · Low-noise cooling · Anti-scald walnut surround',
      caveatZh: '电陶炉关机后中心面板仍有余温，请留意余热警示灯变暗前勿用手触碰，家里有猫需加防触罩或随走随收。',
      caveatEn: 'Ceramic plate retains residual heat for 10 minutes after power-off—keep curious pets clear until cooled.',
      dealTipZh: '一人或双人书房选 800W–1000W 迷你桌面茶炉最雅致省地，不必买大茶盘占地',
      jdKw: '桌面迷你电陶炉 静音煮茶炉 粗陶提梁壶围炉煮茶套装',
      tbKw: '中式书房静音红外电陶炉 飘窗一人饮煮白茶陶壶套装',
      amzKw: 'mini infrared electric ceramic tea stove clay kettle tea ceremony set',
      tags: ['煮茶', '飘窗', '茶室梦', '围炉', '中式慢生活', '独处空间']
    },
    {
      id: 'zafu-zabuton-meditation-set',
      mode: 'dream', sub: 'zen-corner', tier: 'high', emoji: '🧘‍♂️',
      priceZh: '¥319', priceEn: '$72',
      zh: '天然荞麦壳高度可调禅修打坐蒲团 + 加厚亚麻方垫两件套',
      en: 'Buckwheat-Hull Zafu Meditation Cushion & Linen Zabuton Floor Mat Set',
      whyZh: '普通软坐垫盘腿10分钟必腿麻腰塌，饱满荞麦壳垫高坐骨让双膝自然落稳方垫，轻松安坐半小时呼吸通畅。',
      whyEn: 'Elevates sit-bones over firm buckwheat hulls so knees rest grounded without ankle numbness or lower-back slump.',
      specZh: '高温熏蒸净味甜荞麦壳内胆（可拉链增减高度） · 高支重水洗亚麻拆洗外套 · 加大70cm护踝底垫',
      specEn: 'Adjustable clean buckwheat-hull Zafu + thick 70x70cm ankle-cushioning linen Zabuton base mat',
      caveatZh: '一定是“上圆蒲团+下方护踝底垫”两件配合用，单独放硬地板上脚踝骨直接硌木地板很快会痛。',
      caveatEn: 'The bottom Zabuton mat is essential to cushion ankle bones against hard wood or tile floors.',
      dealTipZh: '平时不打坐时放在茶几旁当日式地板阅读靠坐垫也极舒服耐看',
      jdKw: '荞麦壳打坐蒲团禅修垫 亚麻子母垫两件套 冥想静坐垫',
      tbKw: '日式亚麻荞麦壳冥想打坐蒲团套装 加厚护膝护踝禅修坐垫',
      amzKw: 'buckwheat zafu and zabuton meditation cushion set washable linen',
      tags: ['打坐', '冥想角', '盘腿不麻', '瑜伽阅读角', '身心修行']
    },

    // 3.4 morning-fit
    {
      id: 'cordless-weighted-jumprope',
      mode: 'dream', sub: 'morning-fit', tier: 'low', emoji: '🪢',
      priceZh: '¥39', priceEn: '$15',
      zh: '顺滑双轴承计数无绳大负重球 + 有绳两用燃脂跳绳',
      en: 'Dual-Bearing Digital Cordless Weighted-Ball & Speed Jump Rope',
      whyZh: '下雨天、层高低、怕绊脚吵楼下都不是借口了！换上大负重无绳球站在客厅瑜伽垫上追半集剧就能暴汗燃脂 20 分钟。',
      whyEn: 'Zero ceiling clearance or tripping excuses—burn serious calories indoors while watching a show.',
      specZh: '360°万向精钢双轴承不绕绳 · 加大硅胶实心负重球模拟真实甩绳惯性 · 霍尔磁控精准计数',
      specEn: '360° dual ball bearings · Weighted 65mm silicone balls for realistic swing resistance · Hall-sensor counter',
      caveatZh: '居家跳务必穿缓震运动鞋或铺 8mm+ 减震跳绳垫保护膝踝并隔绝楼板咚咚声；大基数体重建议先从快走椭圆机起步。',
      caveatEn: 'Always jump on a shock-absorbing mat or in cushioned trainers to protect knees and downstairs neighbors.',
      dealTipZh: '一定要选“加大实心负重球款”，轻飘飘的小塑料球没有离心阻力甩起来没运动量',
      jdKw: '无绳跳绳大负重球 计数双轴承 室内静音燃脂两用跳绳',
      tbKw: '大球负重无绳计数跳绳 室内有绳无绳两用轴承顺滑',
      amzKw: 'cordless jump rope weighted balls digital counter dual bearing indoor',
      tags: ['减肥', '燃脂', '居家运动', '自律', '瘦身', '晨练']
    },
    {
      id: 'fabric-glute-posture-bands',
      mode: 'dream', sub: 'morning-fit', tier: 'low', emoji: '🎗️',
      priceZh: '¥35', priceEn: '$14',
      zh: '防卷边编织棉开肩美背弹力带 + 臀腿激活翘臀圈三件套',
      en: 'Non-Roll Woven Fabric Resistance Hip Bands & Posture Pull-Band Set',
      whyZh: '告别乳胶薄带卷成一根绳勒肉的尴尬，早起花 8 分钟拉背开肩+螃蟹步激活臀中肌，圆肩假胯宽肉眼可见挺拔起来。',
      whyEn: 'Wide non-slip woven bands open rounded shoulders and fire dormant glutes in an 8-minute morning routine.',
      specZh: '加宽涤棉乳胶丝混纺内嵌防滑胶条 · 轻/中/重三档磅数递进 · 可水洗不粘连老化',
      specEn: 'Wide woven cotton-latex blend with inner grip strips · Light/Med/Heavy progressive set · Washable',
      caveatZh: '臀腿深蹲用宽幅高磅“环形织物圈”，肩背拉伸须用长条“低磅八字/分段拉伸带”，切勿拿重磅臀圈硬拽肩膀防拉伤。',
      caveatEn: 'Use lighter long pull-bands for shoulder mobility and heavy short loops for glutes/legs.',
      dealTipZh: '塞进行李箱零占地，出差住酒店也能保持每天10分钟体态训练不断档',
      jdKw: '编织防卷边翘臀圈 弹力带三件套 开肩美背普拉提阻力带',
      tbKw: '不卷边织物臀圈开肩拉伸弹力带套装 居家普拉提体态训练',
      amzKw: 'fabric resistance bands non slip glute loops and posture stretch strap',
      tags: ['好体态', '直角肩', '练臀腿', '普拉提', '拉伸', '塑形']
    },
    {
      id: 'tpe-wide-exercise-mat',
      mode: 'dream', sub: 'morning-fit', tier: 'mid', emoji: '🧘‍♀️',
      priceZh: '¥119', priceEn: '$32',
      zh: '80cm 加宽双面防滑天然橡胶/高密 TPE 静音减震运动瑜伽垫',
      en: '80cm Extra-Wide Non-Slip High-Density Cushion Yoga & HIIT Mat',
      whyZh: '铺在地上就是你的私人迷你健身房：80cm 加宽做俯卧撑平板支撑手肘不再掉出垫外，高密回弹跪姿不硌膝盖骨。',
      whyEn: 'Extra-wide 80cm footprint keeps elbows securely cushioned during planks, yoga flows, and silent HIIT.',
      specZh: '185×80cm 加宽幅面 · 8mm 高密闭孔发泡（出汗不吸水发臭） · 激光体位正位辅助线',
      specEn: '185x80cm wide cut · 8mm closed-cell high-density cushion (sweat-proof) · Laser alignment lines',
      caveatZh: '避开廉价发泡 NBR 超厚软绵垫（一踩一个深坑手腕易崴且极易撕裂掉渣），认准高密 TPE 或 PU 天然橡胶材质。',
      caveatEn: 'Skip spongy cheap NBR foam mats that destabilize wrists—choose firm high-density TPE or PU rubber.',
      dealTipZh: '选带捆绑收纳带款，立在墙角不占地，看到它就想起今晚拉伸 15 分钟',
      jdKw: '80cm加宽TPE瑜伽垫 8mm防滑静音减震 居家健身跳绳垫',
      tbKw: '高密度加宽80cm防滑静音运动瑜伽垫 不塌陷护膝健身垫',
      amzKw: 'extra wide 32 inch high density tpe yoga exercise mat 8mm non slip',
      tags: ['瑜伽', '帕梅拉', '平板支撑', '晨间拉伸', '居家健身房']
    },
    {
      id: 'soft-base-kettlebell',
      mode: 'dream', sub: 'morning-fit', tier: 'mid', emoji: '🏋️',
      priceZh: '¥139', priceEn: '$36',
      zh: '不伤木地板软皮缓冲底座磨砂宽把居家塑形壶铃',
      en: 'Floor-Safe Soft-Base Wide-Grip Kettlebell for Full-Body Conditioning',
      whyZh: '全屋性价比最高的“一件顶全套”力量器械：每天 100 次壶铃摇摆（Swing），同时练爆臀腿后侧链、核心稳定与心肺耐力！',
      whyEn: 'One compact tool trains posterior chain, core, posture, and cardio in 10 minutes without scratching wood floors.',
      specZh: '底部高弹PVC/软皮铁砂缓冲防砸地板 · 硬质磨砂防滑宽手柄（双手握不挤手）',
      specEn: 'Shock-absorbing soft base protects hardwood · Rigid matte wide handle for secure two-hand swings',
      caveatZh: '手柄必须是硬质宽距弧形（全身全软包壶铃手柄太软摇摆容易滑脱伤手腕）；女生入门选 6–8kg，男生入门选 12–16kg（别买2kg太轻会导致耸肩代偿）。',
      caveatEn: 'Pick 6–8kg (women) or 12–16kg (men) for proper hip-hinge swing momentum—2kg is too light for swings.',
      dealTipZh: '学会标准“屈髋（Hip Hinge）”发力再做摇摆，不仅完全不伤腰反而强化下背部肌肉铠甲',
      jdKw: '软底不伤地板壶铃 宽手柄居家健身 深蹲摇摆力量训练',
      tbKw: '软皮防砸木地板健身壶铃 男女深蹲提臀核心摇摆壶铃',
      amzKw: 'soft base floor safe kettlebell wide matte handle home workout',
      tags: ['力量训练', '翘臀核心', '高效燃脂', '肌肉线条', '居家撸铁']
    },
    {
      id: 'eight-electrode-body-scale',
      mode: 'dream', sub: 'morning-fit', tier: 'high', emoji: '📊',
      priceZh: '¥349', priceEn: '$79',
      zh: '手柄八电极分段生物阻抗精准体脂肌肉量分析秤',
      en: '8-Electrode Retractable-Handle Segmental Body Fat & Muscle Analyzer',
      whyZh: '普通四电极体重秤只测下半身靠公式瞎猜，拉起手柄八电极真实测出躯干内脏脂肪与四肢骨骼肌涨跌，看着肌肉涨体脂降越练越有劲！',
      whyEn: 'Measures real upper- and lower-body muscle vs. visceral fat via hand-to-foot 8-electrode impedance.',
      specZh: '伸缩手柄双频八电极全身回路 · 四肢+躯干五节段肌肉脂肪独立报告 · 蓝牙趋势曲线',
      specEn: 'Dual-frequency 8-electrode hand+foot BIA · 5-segment muscle/fat breakdown · Trend tracking app',
      caveatZh: '生物电阻抗受体内水分影响大，请固定在“每天早晨起床排尿后、空腹喝水前”同一状态测量对比趋势最准；体内装有心脏起搏器者禁用体脂电测。',
      caveatEn: 'Measure at the exact same morning time (post-wake, pre-breakfast) for consistent trend tracking; do not use with pacemakers.',
      dealTipZh: '减脂增肌最怕只盯体重数字焦虑，八电极看骨骼肌率与腰臀比才是逆龄好身材真指标',
      jdKw: '八电极体脂秤 手柄分段精准测量 家用内脏脂肪肌肉分析仪',
      tbKw: '专业手柄八电极体脂秤 双频五节段肌肉体脂率精准检测',
      amzKw: '8 electrode smart body composition scale retractable handle segmental',
      tags: ['体脂率', '增肌减脂', '数据控', '身材管理', '内脏脂肪', '自律打卡']
    },
    {
      id: 'quick-dial-adjustable-dumbbells',
      mode: 'dream', sub: 'morning-fit', tier: 'high', emoji: '💪',
      priceZh: '¥569', priceEn: '$129',
      zh: '一秒旋转调重（2–20kg）省空间快速调节哑铃单/对装',
      en: '1-Second Twist-Dial Adjustable Dumbbell (2–20kg Space-Saving Rack)',
      whyZh: '不用在客厅堆十对固定哑铃惹家人嫌，握把一拧咔哒切换重量，从肩部侧平举小重量到大重量划船深蹲一秒衔接。',
      whyEn: 'Replaces an entire rack of weights in one shoebox footprint—twist the handle to switch loads in 1 second.',
      specZh: '安全双卡槽锁片防脱落（仅在底座上可调重） · 2kg精细递增档位 · 防滚切面电镀/包胶片',
      specEn: 'Dual-interlock safety pins (locks plates firmly off-cradle) · 2kg increments · Compact cradle tray',
      caveatZh: '精密机械卡槽结构练习完请轻放回底座卡槽，严禁像健身房纯橡胶哑铃那样从半空重摔砸地！',
      caveatEn: 'Set gently back into the cradle after sets—never drop mechanical dial dumbbells from waist height.',
      dealTipZh: '居家打造紧致肩背手臂线条的终极投资，占地不到两双鞋，随时练15分钟胜过办卡不去',
      jdKw: '快速可调节哑铃 旋转一秒调重 家用省空间男士女士健身',
      tbKw: '一秒旋转调重可调节哑铃 20kg家用多功能省空间力量器械',
      amzKw: 'fast twist adjustable dumbbell 1 second weight change cradle home gym',
      tags: ['居家撸铁', '练肩背', '增肌抗衰', '省空间', '长期自律']
    }
  ];

  // Build lookup indexes
  const MODE_MAP = {};
  MODES.forEach(function (m) { MODE_MAP[m.id] = m; });

  const ITEM_MAP = {};
  ITEMS.forEach(function (it) { ITEM_MAP[it.id] = it; });

  const ROLE_LABELS = {
    zh: ['01 · 低门槛立竿见影', '02 · 质价比口碑主力', '03 · 进阶一步到位'],
    en: ['01 · Quick Low-Cost Win', '02 · Best-Value Sweet Spot', '03 · Buy-Once Upgrade']
  };

  const TIER_BADGES = {
    low: { zh: '¥50内小确幸', en: 'Under $15' },
    mid: { zh: '口碑甜点款', en: 'Sweet Spot' },
    high: { zh: '一步到位款', en: 'Flagship' }
  };

  /**
   * 确定性 + 智能评分推荐引擎：
   * 1. 若有用户输入自然语言 query，跨全库或当前方案做多维语义关键词打分排序；
   * 2. 若仅点选「方案 + 状态 + 预算」，在对应池中输出梯度分明的 3 件严选组合，支持 batchIndex 换一组。
   */
  function recommend(opts) {
    opts = opts || {};
    var modeId = MODE_MAP[opts.mode] ? opts.mode : 'joy';
    var modeObj = MODE_MAP[modeId];
    var validSubIds = modeObj.subs.map(function (s) { return s.id; });
    var subId = validSubIds.indexOf(opts.sub) >= 0 ? opts.sub : validSubIds[0];
    var budget = ['all', 'low', 'mid', 'high'].indexOf(opts.budget) >= 0 ? opts.budget : 'all';
    var query = String(opts.query || '').trim();
    var batch = Math.max(0, parseInt(opts.batch || 0, 10) || 0);
    var lang = opts.lang === 'en' ? 'en' : 'zh';

    // Case A: Custom natural-language query -> score across all 72 items (with mild boost to active mode if tied)
    if (query.length > 0) {
      var qLower = query.toLowerCase();
      var tokens = qLower.split(/[\s,，。！？、/|+]+/).filter(Boolean);
      // Extract 2-char Chinese n-grams for fuzzy matching ("熬夜脖子酸" -> "熬夜", "夜脖", "脖子", "子酸")
      var cjkChars = qLower.replace(/[^\u4e00-\u9fa5]/g, '');
      var bigrams = [];
      for (var i = 0; i < cjkChars.length - 1; i++) {
        bigrams.push(cjkChars.slice(i, i + 2));
      }

      var pool = ITEMS.filter(function (it) {
        return budget === 'all' || it.tier === budget;
      });

      var scored = pool.map(function (it, idx) {
        var score = 0;
        var titleHay = (it.zh + ' ' + it.en).toLowerCase();
        var tagHay = (it.tags || []).join(' ').toLowerCase();
        var bodyHay = (it.whyZh + ' ' + it.whyEn + ' ' + it.specZh + ' ' + it.jdKw).toLowerCase();

        if (titleHay.indexOf(qLower) >= 0) score += 30;
        if (tagHay.indexOf(qLower) >= 0) score += 26;
        if (bodyHay.indexOf(qLower) >= 0) score += 16;

        tokens.forEach(function (tk) {
          if (tk.length < 2) return;
          if (titleHay.indexOf(tk) >= 0) score += 14;
          if (tagHay.indexOf(tk) >= 0) score += 12;
          if (bodyHay.indexOf(tk) >= 0) score += 6;
        });

        bigrams.forEach(function (bg) {
          if (titleHay.indexOf(bg) >= 0) score += 9;
          else if (tagHay.indexOf(bg) >= 0) score += 8;
          else if (bodyHay.indexOf(bg) >= 0) score += 3;
        });

        if (it.mode === modeId) score += 2;
        if (it.sub === subId) score += 1;

        return { item: it, score: score, idx: idx };
      });

      scored.sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.idx - b.idx;
      });

      // If nothing matched > 3 points, fall back cleanly to mode+sub pool
      if (scored.length > 0 && scored[0].score > 3) {
        var topMatches = scored.filter(function (x) { return x.score > 3; }).map(function (x) { return x.item; });
        if (topMatches.length < 3) {
          scored.slice(0, 6).forEach(function (x) {
            if (topMatches.indexOf(x.item) < 0) topMatches.push(x.item);
          });
        }
        var totalBatchesQ = Math.max(1, Math.ceil(Math.min(topMatches.length, 9) / 3));
        var startQ = ((batch % totalBatchesQ) * 3) % topMatches.length;
        var pickedQ = [];
        for (var k = 0; k < 3 && k < topMatches.length; k++) {
          pickedQ.push(topMatches[(startQ + k) % topMatches.length]);
        }
        return {
          mode: modeId,
          sub: subId,
          budget: budget,
          query: query,
          source: 'local-match',
          batchIndex: batch % totalBatchesQ,
          totalBatches: totalBatchesQ,
          summary: lang === 'en'
            ? 'Matched 3 vetted essentials directly to "' + query + '":'
            : '围绕「' + query + '」，从 72 款过筛严选库里为你挑出最契合的 3 件：',
          items: pickedQ.map(function (it, i) {
            return decorateItem(it, i, budget, lang);
          })
        };
      }
    }

    // Case B: Option-selected recommendation (Mode + Sub + Budget)
    var subPool = ITEMS.filter(function (it) {
      return it.mode === modeId && it.sub === subId;
    });

    if (budget === 'all') {
      var lows = subPool.filter(function (it) { return it.tier === 'low'; });
      var mids = subPool.filter(function (it) { return it.tier === 'mid'; });
      var highs = subPool.filter(function (it) { return it.tier === 'high'; });
      var totalBatchesAll = Math.max(lows.length, mids.length, highs.length, 1);
      var bIdx = batch % totalBatchesAll;
      var triad = [
        lows[bIdx % lows.length],
        mids[bIdx % mids.length],
        highs[bIdx % highs.length]
      ].filter(Boolean);

      var subObj = modeObj.subs.filter(function (s) { return s.id === subId; })[0] || modeObj.subs[0];
      return {
        mode: modeId,
        sub: subId,
        budget: budget,
        query: '',
        source: 'curated-triad',
        batchIndex: bIdx,
        totalBatches: totalBatchesAll,
        summary: lang === 'en'
          ? modeObj.en + ' · ' + subObj.en + ' — 3 progressive picks across starter, sweet-spot, and flagship:'
          : modeObj.zh + ' · ' + subObj.zh + ' —— 按「尝鲜 / 主力 / 一步到位」递来 3 件过筛好物：',
        items: triad.map(function (it, i) {
          return decorateItem(it, i, 'all', lang);
        })
      };
    }

    // Specific budget tier selected: pull matching tier in subPool first, then fill from sibling subs in same mode so user always gets 3 great items!
    var exactTier = subPool.filter(function (it) { return it.tier === budget; });
    var siblingTier = ITEMS.filter(function (it) {
      return it.mode === modeId && it.sub !== subId && it.tier === budget;
    });
    var combined = exactTier.concat(siblingTier);
    var totalBatchesTier = Math.max(1, Math.min(3, Math.ceil(combined.length / 3)));
    var bTier = batch % totalBatchesTier;
    var startT = bTier * 3;
    var pickedT = [];
    for (var t = 0; t < 3 && t < combined.length; t++) {
      pickedT.push(combined[(startT + t) % combined.length]);
    }
    var subObjT = modeObj.subs.filter(function (s) { return s.id === subId; })[0] || modeObj.subs[0];
    var budgetObj = BUDGETS.filter(function (b) { return b.id === budget; })[0] || BUDGETS[0];

    return {
      mode: modeId,
      sub: subId,
      budget: budget,
      query: '',
      source: 'curated-tier',
      batchIndex: bTier,
      totalBatches: totalBatchesTier,
      summary: lang === 'en'
        ? subObjT.en + ' (' + budgetObj.en + ') — Top 3 vetted picks:'
        : subObjT.zh + '（' + budgetObj.zh + '）—— 为你筛出 3 件同档口碑优选：',
      items: pickedT.map(function (it, i) {
        return decorateItem(it, i, budget, lang);
      })
    };
  }

  function decorateItem(it, idx, budget, lang) {
    var roleText;
    if (budget === 'all') {
      roleText = ROLE_LABELS[lang][idx] || ROLE_LABELS[lang][0];
    } else {
      var tierBadge = TIER_BADGES[it.tier] ? TIER_BADGES[it.tier][lang] : '';
      roleText = '0' + (idx + 1) + ' · ' + tierBadge;
    }
    return {
      id: it.id,
      mode: it.mode,
      sub: it.sub,
      tier: it.tier,
      emoji: it.emoji,
      role: roleText,
      tierLabel: TIER_BADGES[it.tier][lang],
      price: lang === 'en' ? it.priceEn : it.priceZh,
      title: lang === 'en' ? it.en : it.zh,
      subTitle: lang === 'en' ? it.zh : it.en,
      why: lang === 'en' ? it.whyEn : it.whyZh,
      spec: lang === 'en' ? it.specEn : it.specZh,
      caveat: lang === 'en' ? it.caveatEn : it.caveatZh,
      dealTip: lang === 'en' ? it.specEn : it.dealTipZh,
      jdKw: it.jdKw,
      tbKw: it.tbKw,
      amzKw: it.amzKw
    };
  }

  function buildLinks(item, linkCfg) {
    linkCfg = linkCfg || {};
    var jdEnc = encodeURIComponent(item.jdKw || item.title);
    var tbEnc = encodeURIComponent(item.tbKw || item.title);
    var amzEnc = encodeURIComponent(item.amzKw || item.subTitle || item.title);

    // If running on haowu.hicuc.com with /api/go redirector enabled, route via /api/go for seamless affiliate tag injection
    if (linkCfg.useServerGo) {
      var base = (linkCfg.apiBase || '') + '/api/go/' + encodeURIComponent(item.id);
      return {
        jd: base + '?p=jd',
        tb: base + '?p=tb',
        amz: base + '?p=amz'
      };
    }

    var jdTarget = 'https://search.jd.com/Search?keyword=' + jdEnc + '&enc=utf-8';
    var jdUrl = linkCfg.jdUnionPrefix
      ? (linkCfg.jdUnionPrefix + encodeURIComponent(jdTarget))
      : jdTarget;

    var tbUrl = 'https://s.taobao.com/search?q=' + tbEnc;

    var amzUrl = 'https://www.amazon.com/s?k=' + amzEnc;
    if (linkCfg.amazonTag) {
      amzUrl += '&tag=' + encodeURIComponent(linkCfg.amazonTag);
    }

    return { jd: jdUrl, tb: tbUrl, amz: amzUrl };
  }

  return {
    MODES: MODES,
    MODE_MAP: MODE_MAP,
    BUDGETS: BUDGETS,
    ITEMS: ITEMS,
    ITEM_MAP: ITEM_MAP,
    TIER_BADGES: TIER_BADGES,
    recommend: recommend,
    decorateItem: decorateItem,
    buildLinks: buildLinks
  };
});
