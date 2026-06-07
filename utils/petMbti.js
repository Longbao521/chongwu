const MBTI_QUESTIONS = {
  cat: [
    { id: 'CAT-001', dimension: 'E/I', question: '家里来了熟悉的朋友时，它通常会怎样？', a: '主动靠近、闻闻或蹭人，想参与热闹', scoreA: 'E', b: '先退到高处、床底或门后，确认安全后再说', scoreB: 'I' },
    { id: 'CAT-002', dimension: 'S/N', question: '面对新玩具，它首先关注什么？', a: '材质、气味、声音、能不能抓咬', scoreA: 'S', b: '有没有隐藏机关、能不能开发新玩法', scoreB: 'N' },
    { id: 'CAT-003', dimension: 'T/F', question: '当它想要食物而你在忙时，它更像？', a: '坚持目标，用扒柜、坐碗边等方式推进结果', scoreA: 'T', b: '先观察你的情绪和反应，再决定要不要打扰', scoreB: 'F' },
    { id: 'CAT-004', dimension: 'J/P', question: '每天吃饭时间变化时，它更像？', a: '明显提醒你，要求恢复固定时间', scoreA: 'J', b: '可以接受变化，反正有吃的就行', scoreB: 'P' },
    { id: 'CAT-005', dimension: 'E/I', question: '你回家开门的一刻，它更常见的反应是？', a: '跑到门口迎接、叫或绕腿', scoreA: 'E', b: '在原处看你，等你靠近才互动', scoreB: 'I' },
    { id: 'CAT-006', dimension: 'S/N', question: '吃饭前它更依赖什么判断？', a: '固定时间、碗的位置、熟悉脚步声', scoreA: 'S', b: '你拿东西的组合、动作变化和可能发生的事', scoreB: 'N' },
    { id: 'CAT-007', dimension: 'T/F', question: '你心情低落时，它更常？', a: '照常按自己的需求行动', scoreA: 'T', b: '靠近、陪坐或用身体接触安抚你', scoreB: 'F' },
    { id: 'CAT-008', dimension: 'J/P', question: '它对猫砂盆位置变化更像？', a: '不满或反复确认，希望固定不变', scoreA: 'J', b: '探索一下新位置，很快适应', scoreB: 'P' },
    { id: 'CAT-009', dimension: 'E/I', question: '家里有多人说话或走动时，它更像？', a: '会出现在人群附近，找机会加入', scoreA: 'E', b: '选择一个安静角落，远距离观察', scoreB: 'I' },
    { id: 'CAT-010', dimension: 'S/N', question: '它探索新纸箱时更像？', a: '先闻边角、踩质感、确认入口', scoreA: 'S', b: '尝试跳上跳下、钻不同路线、改造玩法', scoreB: 'N' },
    { id: 'CAT-011', dimension: 'T/F', question: '训练或互动中，它最受什么驱动？', a: '明确奖励、结果或可获得的资源', scoreA: 'T', b: '夸奖、温柔语气和与你的连接感', scoreB: 'F' },
    { id: 'CAT-012', dimension: 'J/P', question: '它的睡觉地点更像？', a: '有几个固定位置，按时间切换', scoreA: 'J', b: '今天这里明天那里，看心情决定', scoreB: 'P' },
    { id: 'CAT-013', dimension: 'E/I', question: '它想玩的时候，一般会？', a: '主动把玩具、逗猫棒或自己带到你面前', scoreA: 'E', b: '自己玩一会儿，只有你发现时才配合', scoreB: 'I' },
    { id: 'CAT-014', dimension: 'S/N', question: '它找零食时更常？', a: '沿着气味和熟悉位置搜索', scoreA: 'S', b: '尝试推、绕、翻，猜测隐藏位置', scoreB: 'N' },
    { id: 'CAT-015', dimension: 'T/F', question: '当你制止它上桌时，它更像？', a: '评估规则漏洞，找机会再试', scoreA: 'T', b: '在意你的语气，可能暂时退让', scoreB: 'F' },
    { id: 'CAT-016', dimension: 'J/P', question: '玩耍方式上，它更喜欢？', a: '熟悉规则和固定流程', scoreA: 'J', b: '突然换玩法、临时追逐、随机刺激', scoreB: 'P' },
    { id: 'CAT-017', dimension: 'E/I', question: '遇到同住猫/狗靠近时，它倾向于？', a: '主动嗅闻、贴近或邀请互动', scoreA: 'E', b: '保持边界，先观察对方意图', scoreB: 'I' },
    { id: 'CAT-018', dimension: 'S/N', question: '家里家具移动后，它更在意？', a: '原来的路径和位置被改变', scoreA: 'S', b: '新布局带来的新路线和新高点', scoreB: 'N' },
    { id: 'CAT-019', dimension: 'T/F', question: '它和同住宠物争资源时更像？', a: '先占据有利位置，目标明确', scoreA: 'T', b: '会根据对方反应调整，避免冲突升级', scoreB: 'F' },
    { id: 'CAT-020', dimension: 'J/P', question: '门该开还是关，它更像？', a: '有明确偏好，要求保持某种状态', scoreA: 'J', b: '开关都行，但会抓住机会探索', scoreB: 'P' }
  ],
  dog: [
    { id: 'DOG-001', dimension: 'E/I', question: '出门散步遇到熟人时，它更常？', a: '主动摇尾、靠近、想打招呼', scoreA: 'E', b: '先观察，等对方接近或你许可', scoreB: 'I' },
    { id: 'DOG-002', dimension: 'S/N', question: '散步时它主要关注什么？', a: '地面气味、标记、声音和具体线索', scoreA: 'S', b: '新路线、新岔路和可能发生的事', scoreB: 'N' },
    { id: 'DOG-003', dimension: 'T/F', question: '训练时最能打动它的是？', a: '清楚奖励和任务完成感', scoreA: 'T', b: '你的夸奖、笑声和情绪连接', scoreB: 'F' },
    { id: 'DOG-004', dimension: 'J/P', question: '固定散步时间被打乱时，它更像？', a: '明显提醒你或焦躁等待', scoreA: 'J', b: '能接受临时变化，有机会出门就行', scoreB: 'P' },
    { id: 'DOG-005', dimension: 'E/I', question: '家里来客人时，它更像？', a: '兴奋迎接，想参与社交', scoreA: 'E', b: '退到安全位置，慢慢适应', scoreB: 'I' },
    { id: 'DOG-006', dimension: 'S/N', question: '学习新口令时，它更依赖？', a: '明确手势、食物位置和重复练习', scoreA: 'S', b: '理解口令背后的模式，尝试迁移到新场景', scoreB: 'N' },
    { id: 'DOG-007', dimension: 'T/F', question: '你难过或生病时，它更常？', a: '保持日常需求，按时要吃要出门', scoreA: 'T', b: '靠近陪伴、舔手或安静守着你', scoreB: 'F' },
    { id: 'DOG-008', dimension: 'J/P', question: '它的睡觉位置更像？', a: '固定几个位置，按时间使用', scoreA: 'J', b: '随心所欲，哪里舒服去哪里', scoreB: 'P' },
    { id: 'DOG-009', dimension: 'E/I', question: '你回家开门时，它通常？', a: '冲到门口迎接、转圈或叼玩具', scoreA: 'E', b: '抬头看你，等你靠近后再互动', scoreB: 'I' },
    { id: 'DOG-010', dimension: 'S/N', question: '面对益智玩具，它更像？', a: '用鼻子和爪子找直接机关', scoreA: 'S', b: '尝试多种策略，像在解题', scoreB: 'N' },
    { id: 'DOG-011', dimension: 'T/F', question: '被禁止做某事时，它更像？', a: '寻找规则漏洞或替代方案', scoreA: 'T', b: '在意你的语气，可能立刻收敛', scoreB: 'F' },
    { id: 'DOG-012', dimension: 'J/P', question: '训练方式上它更喜欢？', a: '固定口令、固定流程、固定奖励', scoreA: 'J', b: '变化游戏、即兴挑战和临时任务', scoreB: 'P' },
    { id: 'DOG-013', dimension: 'E/I', question: '在狗公园或开放草地，它更像？', a: '主动寻找狗或人互动', scoreA: 'E', b: '更喜欢自己嗅闻、探索边缘区域', scoreB: 'I' },
    { id: 'DOG-014', dimension: 'S/N', question: '你换了遛狗路线时，它更像？', a: '先确认气味和地标', scoreA: 'S', b: '对未知方向兴奋，想探索更多', scoreB: 'N' },
    { id: 'DOG-015', dimension: 'T/F', question: '和其他狗抢玩具时，它更像？', a: '目标明确，争取拿到玩具', scoreA: 'T', b: '根据对方情绪调整，避免破坏关系', scoreB: 'F' },
    { id: 'DOG-016', dimension: 'J/P', question: '牵引绳路线变化时，它更像？', a: '希望走熟悉路线和顺序', scoreA: 'J', b: '喜欢临时改道探索', scoreB: 'P' },
    { id: 'DOG-017', dimension: 'E/I', question: '它想玩时一般？', a: '主动叼球、扒你、发出邀请', scoreA: 'E', b: '安静等待，只有你发起才加入', scoreB: 'I' },
    { id: 'DOG-018', dimension: 'S/N', question: '听到厨房声音时，它更像？', a: '识别碗、袋子、冰箱等具体声音', scoreA: 'S', b: '把多个线索连起来预测是否要开饭', scoreB: 'N' },
    { id: 'DOG-019', dimension: 'T/F', question: '你叫它但没有奖励时，它更像？', a: '评估是否值得过来', scoreA: 'T', b: '因为想回应你而过来', scoreB: 'F' },
    { id: 'DOG-020', dimension: 'J/P', question: '吃饭流程改变时，它更像？', a: '不满或反复提醒原流程', scoreA: 'J', b: '只要能吃，流程无所谓', scoreB: 'P' }
  ]
}

const TYPE_ALIASES = {
  ISTJ: '守序巡逻员',
  ISFJ: '贴心守护者',
  INFJ: '静默疗愈师',
  INTJ: '冷静战略家',
  ISTP: '拆解大师',
  ISFP: '柔软艺术家',
  INFP: '梦游小诗人',
  INTP: '问题研究员',
  ESTP: '冒险冲锋手',
  ESFP: '快乐气氛组',
  ENFP: '灵感小太阳',
  ENTP: '捣蛋发明家',
  ESTJ: '家庭小主管',
  ESFJ: '社交小管家',
  ENFJ: '温暖领航员',
  ENTJ: '果断指挥官'
}

const TYPE_DESCRIPTIONS = {
  ISTJ: ['守序、可靠、重视熟悉规则', '守夜巡逻员：路线固定、领地感强、慢热但稳定', '靠谱执行官：按时吃饭散步，熟悉流程中表现最好'],
  ISFJ: ['温和照顾、稳定守护', '安静陪伴者：不一定黏人，但会在你需要时靠近', '贴心守护犬：重视家人情绪，喜欢熟悉的人和规律'],
  INFJ: ['敏感洞察、内在使命感', '静默疗愈师：观察情绪，偏爱一对一深度陪伴', '情绪雷达：能捕捉主人状态，温柔但有自己的原则'],
  INTJ: ['独立规划、策略感强', '冷静战略猫：会设计路线、观察规律、不轻易被套路', '冷静策划犬：学习快，喜欢明确目标，不爱无意义重复'],
  ISTP: ['实用、独立、现场解决问题', '拆解大师：爱研究门缝、盒子、机关，安静但手很忙', '机动修理工：对动作、工具、地形敏感，爱现场解决'],
  ISFP: ['温柔审美、当下体验', '柔软艺术家：偏爱舒适角落、阳光、质感好的毯子', '温柔体验派：喜欢被温和对待，重视身体感受与氛围'],
  INFP: ['理想化、敏感、内在世界丰富', '梦游小诗人：有奇怪偏好，对声音和气氛很敏感', '小小理想家：情绪细腻，喜欢安全、温柔的互动'],
  INTP: ['好奇分析、独立思考', '猫科研究员：反复测试新物件，像在做实验', '问题研究员：喜欢解谜、嗅闻、观察，不急着服从'],
  ESTP: ['行动派、刺激、现场反应快', '飞檐走壁者：见到移动目标就上，胆大反应快', '冒险冲锋手：喜欢追逐、运动、即时奖励和新环境'],
  ESFP: ['热情、享乐、气氛带动', '快乐气氛组：爱被夸、爱玩、爱在家中制造存在感', '开心果：喜欢掌声、游戏、人群和热闹活动'],
  ENFP: ['灵感、自由、关系热情', '灵感小太阳：玩法多变，忽然亲近又忽然探险', '热情探索家：喜欢新朋友、新路线、新游戏，但也很黏人'],
  ENTP: ['机智挑战、试探规则', '捣蛋发明家：会试探边界、破解限制、找新玩法', '辩论型小狗：爱挑战口令、发明游戏，越互动越兴奋'],
  ESTJ: ['组织、规则、掌控场面', '家庭小主管：固定巡查、要求按点开饭，秩序感强', '家庭队长：喜欢明确口令和位置，天然带队感'],
  ESFJ: ['社交照顾、群体和谐', '社交小管家：会迎接熟人，喜欢大家都在场', '社交照顾者：热情迎宾，关心家人互动气氛'],
  ENFJ: ['引导、共情、带动关系', '温暖领航猫：用叫声和动作带你去它想要你看的地方', '温暖领航犬：会调动人互动，像家庭活动主持人'],
  ENTJ: ['果断指挥、目标导向', '小统帅：有主见，会安排人类服务自己的目标', '果断指挥官：目标明确、行动快，喜欢掌控任务节奏']
}

const DIMENSION_COPY = {
  'E/I': {
    leftName: '外向互动',
    rightName: '内向观察',
    tip: {
      E: '它会从回应和参与里获得能量，可以多安排短而高频的互动。',
      I: '它更需要可退回的安全角落，靠近之前先给它观察时间。'
    }
  },
  'S/N': {
    leftName: '现实感知',
    rightName: '直觉探索',
    tip: {
      S: '固定气味、路线和物品会让它更安心，训练时也适合重复明确线索。',
      N: '它喜欢新玩法和变化路线，益智玩具、寻食游戏会更能点亮它。'
    }
  },
  'T/F': {
    leftName: '目标判断',
    rightName: '情绪连接',
    tip: {
      T: '它很会评估结果，奖励规则要清楚，别让它反向训练你。',
      F: '它对语气和情绪很敏感，温柔确认比强硬纠正更有效。'
    }
  },
  'J/P': {
    leftName: '稳定秩序',
    rightName: '灵活随性',
    tip: {
      J: '规律是它的安全感来源，喂食、散步或清洁节奏尽量保持稳定。',
      P: '它对临时变化接受度高，可以用新路线和随机小游戏保持新鲜感。'
    }
  }
}

function getQuestions(petType, count) {
  const type = petType === 'dog' ? 'dog' : 'cat'
  return MBTI_QUESTIONS[type].slice(0, count)
}

function calculateMbti(questions, answers) {
  const counts = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 }

  questions.forEach(question => {
    const answer = answers[question.id]
    const letter = answer === 'A' ? question.scoreA : answer === 'B' ? question.scoreB : ''
    if (letter && counts[letter] !== undefined) {
      counts[letter] += 1
    }
  })

  const dimensions = []
  const type = [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']].map(([left, right]) => {
    const leftCount = counts[left]
    const rightCount = counts[right]
    const total = Math.max(leftCount + rightCount, 1)
    const winner = leftCount > rightCount ? left : rightCount > leftCount ? right : '?'
    const key = `${left}/${right}`

    dimensions.push({
      key,
      left,
      right,
      leftName: DIMENSION_COPY[key].leftName,
      rightName: DIMENSION_COPY[key].rightName,
      leftCount,
      rightCount,
      leftPercent: Math.round((leftCount / total) * 100),
      winner,
      winnerText: winner === '?' ? '平票' : winner
    })

    return winner
  }).join('')

  return { type, counts, dimensions, hasTie: type.indexOf('?') !== -1 }
}

function buildReport(petType, petName, questions, answers) {
  const result = calculateMbti(questions, answers)
  const petLabel = petType === 'dog' ? '狗狗' : '猫猫'
  const displayName = petName || petLabel

  if (result.hasTie) {
    return {
      ...result,
      alias: '观察中',
      title: `${result.type}（存在平票）`,
      core: '部分维度票数相同，当前结果更适合作为观察线索。',
      portrait: `${displayName}在某些场景里还没有表现出稳定倾向，可以增加题量或过几天重新测试。`,
      tips: ['优先观察它在社交、探索、决策、节奏四个维度中最稳定的行为。', '平票维度可以用完整 20 题复测，结果会更清楚。'],
      traits: ['待观察', '可复测', '线索型']
    }
  }

  const desc = TYPE_DESCRIPTIONS[result.type]
  const alias = TYPE_ALIASES[result.type]
  const portrait = desc[petType === 'dog' ? 2 : 1]
  const tips = result.dimensions
    .map(item => DIMENSION_COPY[item.key].tip[item.winner])
    .filter(Boolean)

  return {
    ...result,
    alias,
    title: `${result.type} - ${alias}`,
    core: desc[0],
    portrait: `${displayName}像一位${alias}。${portrait}`,
    tips,
    traits: desc[0].split('、').slice(0, 3)
  }
}

module.exports = {
  MBTI_QUESTIONS,
  TYPE_ALIASES,
  TYPE_DESCRIPTIONS,
  getQuestions,
  calculateMbti,
  buildReport
}
