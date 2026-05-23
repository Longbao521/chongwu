// testQuestions.js - 测试题目数据

const TEST_QUESTIONS = {
  pastlife: {
    name: '猫咪前世今生',
    questions: [
      {
        id: 1,
        question: '你的猫咪通常如何度过一个悠闲的下午？',
        options: [
          { text: '找一个温暖的阳光角落睡觉', score: 1 },
          { text: '观察窗外的鸟儿和小虫子', score: 2 },
          { text: '在家里巡逻，检查每一个角落', score: 3 },
          { text: '粘着主人求抱抱', score: 4 }
        ]
      },
      {
        id: 2,
        question: '当家里来客人时，你的猫咪通常会？',
        options: [
          { text: '躲起来不见人', score: 1 },
          { text: '远远地观察客人', score: 2 },
          { text: '好奇地凑近闻闻', score: 3 },
          { text: '热情地迎上去撒娇', score: 4 }
        ]
      },
      {
        id: 3,
        question: '你的猫咪对食物的态度是？',
        options: [
          { text: '定时定量，优雅进食', score: 1 },
          { text: '会藏食物以备不时之需', score: 2 },
          { text: '立刻吃完然后继续讨吃', score: 3 },
          { text: '无所谓，有就行', score: 4 }
        ]
      },
      {
        id: 4,
        question: '如果猫咪会说话，它最可能说什么？',
        options: [
          { text: '"我需要独处的时间"', score: 1 },
          { text: '"外面有什么有趣的东西？"', score: 2 },
          { text: '"这个家由我来守护！"', score: 3 },
          { text: '"陪我玩嘛陪我玩嘛！"', score: 4 }
        ]
      },
      {
        id: 5,
        question: '你的猫咪睡觉时通常摆什么姿势？',
        options: [
          { text: '蜷成一团，像个毛球', score: 1 },
          { text: '趴着，前爪折在身下', score: 2 },
          { text: '侧躺着，四肢伸展', score: 3 },
          { text: '仰躺着，肚皮朝天', score: 4 }
        ]
      },
      {
        id: 6,
        question: '当猫咪看到镜子中的自己，它会？',
        options: [
          { text: '完全无视', score: 1 },
          { text: '警惕地盯着看一会儿', score: 2 },
          { text: '试图和"另一只猫"玩耍', score: 3 },
          { text: '傲慢地走开', score: 4 }
        ]
      },
      {
        id: 7,
        question: '你的猫咪最喜欢的玩具是？',
        options: [
          { text: '纸箱和袋子', score: 1 },
          { text: '逗猫棒和激光笔', score: 2 },
          { text: '会发出声音的球', score: 3 },
          { text: '任何能引起主人注意的东西', score: 4 }
        ]
      },
      {
        id: 8,
        question: '用一个词形容你的猫咪，你会选择？',
        options: [
          { text: '高冷神秘', score: 1 },
          { text: '好奇活泼', score: 2 },
          { text: '忠诚勇敢', score: 3 },
          { text: '粘人可爱', score: 4 }
        ]
      }
    ]
  },
  fate: {
    name: '主人缘分指数',
    questions: [
      {
        id: 1,
        question: '你们第一次见面时，猫咪的反应是？',
        options: [
          { text: '躲开你的目光', score: 1 },
          { text: '好奇地嗅你', score: 2 },
          { text: '主动靠近你', score: 3 },
          { text: '喵喵叫着要你抱', score: 4 }
        ]
      },
      {
        id: 2,
        question: '下班回家时，猫咪通常会？',
        options: [
          { text: '只是抬眼看一看', score: 1 },
          { text: '在门口等你但不太热情', score: 2 },
          { text: '兴奋地跑过来蹭腿', score: 3 },
          { text: '大声喵喵叫，围着你转', score: 4 }
        ]
      },
      {
        id: 3,
        question: '当你心情不好时，猫咪会？',
        options: [
          { text: '似乎没注意到，继续做自己的事', score: 1 },
          { text: '安静地待在你身边', score: 2 },
          { text: '用各种方式引起你注意', score: 3 },
          { text: '跳到你腿上蹭蹭', score: 4 }
        ]
      },
      {
        id: 4,
        question: '你们最常一起进行的活动是？',
        options: [
          { text: '各自安静待着', score: 1 },
          { text: '一起看窗外', score: 2 },
          { text: '玩追逐游戏', score: 3 },
          { text: '一起睡觉', score: 4 }
        ]
      },
      {
        id: 5,
        question: '猫咪会用哪种方式表达对你的喜爱？',
        options: [
          { text: '远远地看着你', score: 1 },
          { text: '蹭你的腿', score: 2 },
          { text: '把捕到的"猎物"送给你', score: 3 },
          { text: '踩奶和呼噜噜', score: 4 }
        ]
      },
      {
        id: 6,
        question: '你和猫咪的默契程度如何？',
        options: [
          { text: '它不太理会我的暗示', score: 1 },
          { text: '有时候能理解我的意思', score: 2 },
          { text: '经常同时看向同一个地方', score: 3 },
          { text: '一个眼神它就懂我', score: 4 }
        ]
      }
    ]
  },
  hidden: {
    name: '猫咪隐藏性格',
    questions: [
      {
        id: 1,
        question: '猫咪在面对新环境时通常会？',
        options: [
          { text: '等别人先进去探索', score: 1 },
          { text: '小心翼翼地四处嗅闻', score: 2 },
          { text: '立刻冲进去探险', score: 3 },
          { text: '紧紧抱着主人不放', score: 4 }
        ]
      },
      {
        id: 2,
        question: '当家里发生争吵时，猫咪会？',
        options: [
          { text: '躲到安静的房间', score: 1 },
          { text: '在旁边安静观察', score: 2 },
          { text: '试图介入并平息争端', score: 3 },
          { text: '变得更加粘人', score: 4 }
        ]
      },
      {
        id: 3,
        question: '你的猫咪更像哪种超级英雄？',
        options: [
          { text: '蝙蝠侠 - 冷静神秘', score: 1 },
          { text: '蜘蛛侠 - 灵活好奇', score: 2 },
          { text: '美国队长 - 忠诚勇敢', score: 3 },
          { text: '钢铁侠 - 聪明但傲娇', score: 4 }
        ]
      },
      {
        id: 4,
        question: '猫咪更喜欢以下哪种天气？',
        options: [
          { text: '凉爽的阴天', score: 1 },
          { text: '温暖的晴天', score: 2 },
          { text: '雷电交加的暴风雨', score: 3 },
          { text: '都可以，反正都在家里', score: 4 }
        ]
      },
      {
        id: 5,
        question: '当猫咪做错事被批评时，它会？',
        options: [
          { text: '装无辜继续做', score: 1 },
          { text: '停止动作，低头认错', score: 2 },
          { text: '大声反驳喵喵叫', score: 3 },
          { text: '立刻跳到你怀里求原谅', score: 4 }
        ]
      },
      {
        id: 6,
        question: '你的猫咪在喵星人中属于哪种类型？',
        options: [
          { text: '独行侠', score: 1 },
          { text: '社交达人', score: 2 },
          { text: '领袖气质', score: 3 },
          { text: '万人迷', score: 4 }
        ]
      },
      {
        id: 7,
        question: '猫咪最喜欢家里的哪个地方？',
        options: [
          { text: '最高的地方，俯瞰全局', score: 1 },
          { text: '主人床上', score: 2 },
          { text: '窗台边看风景', score: 3 },
          { text: '主人身上', score: 4 }
        ]
      },
      {
        id: 8,
        question: '当陌生人夸赞猫咪时，它会？',
        options: [
          { text: '傲慢地走开', score: 1 },
          { text: '好奇地凑近闻闻', score: 2 },
          { text: '骄傲地展示自己', score: 3 },
          { text: '蹭陌生人的腿', score: 4 }
        ]
      },
      {
        id: 9,
        question: '你的猫咪表达不满的方式是？',
        options: [
          { text: '冷漠地无视你', score: 1 },
          { text: '轻轻咬你一口', score: 2 },
          { text: '大声抱怨喵喵叫', score: 3 },
          { text: '搞破坏引起注意', score: 4 }
        ]
      },
      {
        id: 10,
        question: '用一个词形容你家的猫，你会说它是？',
        options: [
          { text: '智者', score: 1 },
          { text: '探险家', score: 2 },
          { text: '骑士', score: 3 },
          { text: '小可爱', score: 4 }
        ]
      }
    ]
  },
  weekly: {
    name: '本周测试主题',
    questions: [
      {
        id: 1,
        question: '春天来了，猫咪最期待什么？',
        options: [
          { text: '换毛季的新毛球', score: 1 },
          { text: '窗外飞过的小虫子', score: 2 },
          { text: '和主人一起春游', score: 3 },
          { text: '春天特有的零食', score: 4 }
        ]
      },
      {
        id: 2,
        question: '如果猫咪要春游，它会带什么？',
        options: [
          { text: '什么都不带，轻装上阵', score: 1 },
          { text: '一个小鱼干作为干粮', score: 2 },
          { text: '它的专属逗猫棒', score: 3 },
          { text: '和主人的合影', score: 4 }
        ]
      },
      {
        id: 3,
        question: '春天的猫咪心情通常是？',
        options: [
          { text: '慵懒犯困', score: 1 },
          { text: '活力满满想出门', score: 2 },
          { text: '恋爱般的愉悦', score: 3 },
          { text: '和主人一样春困', score: 4 }
        ]
      },
      {
        id: 4,
        question: '猫咪对春天的印象是什么？',
        options: [
          { text: '掉毛季，烦！', score: 1 },
          { text: '窗外更热闹了', score: 2 },
          { text: '可以吃到新鲜的猫草', score: 3 },
          { text: '和主人相处时间变多了', score: 4 }
        ]
      },
      {
        id: 5,
        question: '用一句诗形容春天的猫，你会选？',
        options: [
          { text: '春眠不觉晓', score: 1 },
          { text: '处处闻啼鸟', score: 2 },
          { text: '春风又绿江南岸', score: 3 },
          { text: '春意盎然，猫心荡漾', score: 4 }
        ]
      }
    ]
  },
  holiday: {
    name: '节日特别测试',
    questions: [
      {
        id: 1,
        question: '春节来了，猫咪的新年愿望是？',
        options: [
          { text: '天天有鱼吃', score: 1 },
          { text: '放鞭炮吓唬主人', score: 2 },
          { text: '和主人一起看春晚', score: 3 },
          { text: '收到很多很多红包', score: 4 }
        ]
      },
      {
        id: 2,
        question: '如果猫咪要办派对，它会邀请谁？',
        options: [
          { text: '只有主人就好了', score: 1 },
          { text: '隔壁的小花猫', score: 2 },
          { text: '所有好朋喵', score: 3 },
          { text: '只邀请小鱼干', score: 4 }
        ]
      },
      {
        id: 3,
        question: '猫咪觉得节日最重要的是？',
        options: [
          { text: '有好多好吃的', score: 1 },
          { text: '能和主人一直在一起', score: 2 },
          { text: '有新玩具收', score: 3 },
          { text: '可以肆无忌惮地撒娇', score: 4 }
        ]
      },
      {
        id: 4,
        question: '节日里猫咪最想对主人说什么？',
        options: [
          { text: '谢谢主人一直照顾我', score: 4 },
          { text: '新年快乐！喵喵喵！', score: 3 },
          { text: '能不能多陪我玩一会', score: 2 },
          { text: '我想吃罐头！', score: 1 }
        ]
      },
      {
        id: 5,
        question: '用一个词形容猫咪的节日心情？',
        options: [
          { text: '幸福爆棚', score: 4 },
          { text: '兴奋不已', score: 3 },
          { text: '慵懒享受', score: 2 },
          { text: '有点蒙圈', score: 1 }
        ]
      }
    ]
  }
}

module.exports = { TEST_QUESTIONS }