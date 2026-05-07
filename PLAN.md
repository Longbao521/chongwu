# 宠物智能助手 · 实现计划

## 架构

```
微信小程序（前端）
    ↓ wx.login() + openid
后端服务（Node.js/Express）
    ↓ 调用
DeepSeek API（文字生成）
    ↓
本地存储（宠物数据/日记/MBTI结果）
    ↓ 模板合成
塔罗卡片图（预置模板 + 宠物照 + AI文字）
```

## 页面结构

| 页面路径 | 功能 |
|----------|------|
| `pages/index/index` | 首页：宠物卡片入口 |
| `pages/pet-profile/pet-profile` | 宠物档案：录入/编辑宠物信息 |
| `pages/pet-mbti/pet-mbti` | MBTI问卷 + 结果展示 |
| `pages/pet-diary/pet-diary` | 日记列表 + AI摘要 |
| `pages/pet-diary/add/add` | 新增日记 |
| `pages/pet-tarot/pet-tarot` | 塔罗牌选择 + 结果展示 |

## 后端接口

| 接口 | 方法 | 功能 |
|------|------|------|
| `/api/login` | POST | 微信code换session |
| `/api/pets` | GET/POST | 获取/创建宠物档案 |
| `/api/pets/:id` | PUT/DELETE | 更新/删除宠物 |
| `/api/pets/:id/mbti` | POST | 提交MBTI问卷，调用DeepSeek分析 |
| `/api/pets/:id/mbti` | GET | 获取MBTI结果 |
| `/api/pets/:id/diaries` | GET/POST | 获取/创建日记 |
| `/api/diaries/:id/summary` | GET | AI生成摘要/里程碑 |
| `/api/tarot/cast` | POST | 塔罗占卜：AI生成解读 |
| `/api/tarot/generate-card` | POST | 生成塔罗卡片图（模板合成） |
| `/api/upload` | POST | 上传宠物图片 |

## 数据模型

```javascript
Pet = {
  id: string,
  openid: string,
  name: string,
  species: 'cat' | 'dog',
  breed: string,
  birthday: string,
  avatar_url: string,
  mbti_type: string,        // e.g. "INTJ", "ESFP"
  mbti_traits: JSON,       // { label, interaction_tips }
  created_at: timestamp
}

DiaryEntry = {
  id: string,
  pet_id: string,
  content: string,
  ai_summary: string,
  ai_milestone: string,
  photos: [string],
  created_at: timestamp
}

TarotReading = {
  id: string,
  pet_id: string,
  card_type: string,        // 12种塔罗牌类型
  ai_interpretation: string,
  card_image_url: string,   // 合成后的卡片图
  created_at: timestamp
}
```

## 塔罗牌模板（12张预置）

- 猫咪版：好奇喵、慵懒喵、傲娇喵、粘人喵、狩猎喵、哲思喵
- 狗狗版：忠诚汪、活泼汪、粘人汪、护家汪、憨厚汪、机警汪

## DeepSeek Prompt 设计

### MBTI 分析
```
你是一个宠物性格分析师。根据用户提供的宠物信息和问卷答案，
为宠物生成一个MBTI类型（4个字母）和详细的性格描述。
输出格式：JSON
{
  "type": "INTJ",
  "label": "傲娇小公主",
  "traits": ["独立", "高冷", "专注"],
  "interaction_tips": ["给她更多独处空间", "用零食引导", "不要强迫拥抱"]
}
```

### 日记摘要
```
你是一个宠物日记作家。根据用户的日记内容，生成：
1. 一段50字的中文摘要
2. 一个里程碑标签（如："第一次洗澡"、"学会了握手"）
```

### 塔罗解读
```
你是一个宠物塔罗占卜师。根据用户抽到的牌和宠物信息，
用温暖有趣的语言解读牌义，并给出与宠物相关的建议。
```

## 实施步骤

1. 创建后端项目结构（/server）
2. 实现微信登录接口
3. 实现宠物档案 CRUD
4. 实现 MBTI 问卷和分析
5. 实现日记 + AI摘要
6. 实现塔罗牌（模板合成 + AI解读）
7. 微信小程序端页面开发

## 风险提示

- 塔罗牌文字需内容安全过滤
- DeepSeek API 调用需控制频率
- 宠物照片存储需要 OSS 或本地存储方案