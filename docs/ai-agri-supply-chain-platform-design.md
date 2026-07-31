# AI 农产品供应链平台设计文档

版本：v1.0  
技术目标：Next.js 15 App Router + React 19 + TypeScript + Tailwind CSS + shadcn/ui + Prisma + SQLite  
产品定位：轻资产 AI 农产品供应链平台，平台不囤货，连接供应商与消费者，以 AI 能力驱动推荐、搜索、客服、审核、运营与供应链决策。

---

## 1. 产品架构图

### 1.1 业务架构

```mermaid
flowchart TB
  Consumer[普通消费者] --> Mall[消费者商城]
  Supplier[供应商] --> SupplierPortal[供应商后台]
  Auditor[平台审核人员] --> AuditPortal[审核后台]
  Admin[平台管理员] --> AdminPortal[管理员后台]

  Mall --> OrderCenter[订单中心]
  Mall --> AICenter[AI 能力中心]
  SupplierPortal --> ProductCenter[商品中心]
  SupplierPortal --> InventoryCenter[库存中心]
  SupplierPortal --> OrderCenter
  AuditPortal --> AuditCenter[审核中心]
  AdminPortal --> OperationCenter[运营中心]

  ProductCenter --> Database[(业务数据库)]
  InventoryCenter --> Database
  OrderCenter --> Database
  AuditCenter --> Database
  OperationCenter --> Database

  AICenter --> AISearch[AI 搜索]
  AICenter --> AIRecommend[AI 推荐]
  AICenter --> AIRecipe[AI 菜谱]
  AICenter --> AINutrition[AI 营养师]
  AICenter --> AICustomer[AI 客服]
  AICenter --> AIAudit[AI 审核]
  AICenter --> AIOperation[AI 运营]
```

### 1.2 技术架构

```mermaid
flowchart LR
  Browser[Web Browser] --> NextApp[Next.js App Router]

  NextApp --> ServerActions[Server Actions / Route Handlers]
  ServerActions --> Auth[Auth & Session]
  ServerActions --> Prisma[Prisma ORM]
  ServerActions --> AIAdapter[AI Provider Adapter]
  ServerActions --> Payment[Payment Adapter]
  ServerActions --> Sms[SMS Adapter]

  Prisma --> SQLite[(SQLite Dev)]
  AIAdapter --> OpenAI[OpenAI API]
  AIAdapter --> Qwen[Qwen API]
  Sms --> AliyunSMS[阿里云短信]
  Sms --> TencentSMS[腾讯云短信]
  Payment --> WeChatPay[微信支付]
  Payment --> Alipay[支付宝]

  NextApp --> Vercel[Vercel Deploy]
```

### 1.3 平台分层

- 表现层：消费者商城、供应商后台、审核后台、管理员后台
- 应用层：认证、订单、商品、库存、购物车、售后、审核、运营
- AI 层：推荐、搜索、菜谱、营养师、客服、审核、运营分析
- 数据层：Prisma + SQLite，后续迁移 MySQL
- 集成层：短信、支付、物流、对象存储、AI Provider

---

## 2. 功能树

### 2.1 普通消费者

- 首页
  - 商品推荐
  - AI 补货提醒
  - AI 营养方案入口
  - 热销榜
  - 活动专区
- 搜索
  - 普通关键词搜索
  - AI 自然语言搜索
  - 搜索结果套餐化
- 分类
  - 水果
  - 蔬菜
  - 肉禽蛋
  - 奶制品
  - 粮油调味
  - 预制/半成品
- 商品详情
  - 基础信息
  - 供应商信息
  - 产地/批次/检测报告
  - AI 搭配推荐
  - 风险与品质说明
- 购物车
  - 商品数量调整
  - AI 今日菜单
  - AI 营养分析
  - 一键补齐食材
- 订单
  - 提交订单
  - 支付
  - 物流
  - 售后
- AI 菜谱
  - 购物车生成菜单
  - 按目标生成菜单
  - 一键加入购物车
- AI 营养师
  - 减脂
  - 健身
  - 老人
  - 儿童
  - 孕妇
- AI 客服
  - 订单问答
  - 退款售后
  - 物流咨询
  - 转人工

### 2.2 供应商

- 我要供货
  - 供应商登录
  - 注册供应商
  - 企业资料提交
  - 资质上传
  - 等待审核
- 供应商后台
  - 商品管理
    - 新增商品
    - 编辑商品
    - 上下架
    - 提交审核
  - 库存管理
    - 库存修改
    - 低库存预警
    - AI 库存预测
  - 订单管理
    - 待发货
    - 已发货
    - 售后中
  - AI 销量分析
  - AI 商品优化建议
  - 经营数据

### 2.3 平台审核人员

- 审核工作台
  - 新供应商审核
  - 商品审核
  - 举报审核
  - 售后审核
- AI 辅助审核
  - 营业执照 OCR
  - 食品许可证识别
  - 商品标题违规检测
  - 图片违规检测
  - 异常价格检测
  - 异常库存检测
  - 重复商品检测
  - 供应商风险评分
- 审核结果
  - 通过
  - 驳回
  - 需补充材料
  - 转人工复核

### 2.4 平台管理员

- 数据大盘
  - GMV
  - 订单数
  - 用户数
  - 转化率
  - 客单价
- 供应商管理
- 商品管理
- 订单管理
- 审核管理
- 售后管理
- AI 运营
  - 热销榜生成
  - 销量预测
  - 库存预警
  - 用户增长分析
  - 活动建议
- 营销活动
  - 满减
  - 优惠券
  - 套餐
  - 新人活动

---

## 3. 页面结构图

### 3.1 消费者端

```text
/
├─ 顶部导航
│  ├─ Logo
│  ├─ 搜索框 / AI 搜索入口
│  ├─ 我要供货
│  ├─ 购物车
│  └─ 登录/个人中心
├─ AI 搜索区
│  ├─ 输入：适合火锅 / 高蛋白 / 100元三人晚餐
│  └─ 返回：商品 + 套餐 + 解释
├─ AI 补货提醒
├─ 商品分类
├─ AI 推荐搭配
├─ 热销商品
└─ 供应链信任区
```

```text
/products/[id]
├─ 商品图与基础信息
├─ 价格、规格、库存
├─ 供应商与产地
├─ 检测报告
├─ AI 推荐一起购买
├─ 预计可制作菜谱
└─ 加购 / 立即购买
```

```text
/cart
├─ 购物车列表
├─ AI 今日菜单
├─ 营养分析
├─ 缺失食材补齐
├─ 价格汇总
└─ 去结算
```

```text
/ai/search
├─ 自然语言输入
├─ AI 意图理解
├─ 商品结果
├─ 套餐结果
└─ 一键加入购物车
```

```text
/ai/recipe
├─ 基于购物车生成菜单
├─ 做法步骤
├─ 热量/蛋白质/脂肪/碳水
├─ 替换食材
└─ 一键下单
```

### 3.2 供应商端

```text
/supplier
├─ 我要供货介绍
├─ 登录入口
└─ 注册供应商入口

/supplier/register
├─ 企业名称
├─ 联系人
├─ 手机
├─ 营业执照上传
├─ 食品许可证上传
├─ 主营商品
├─ 所在地区
└─ 提交审核

/supplier/dashboard
├─ 经营概览
├─ 商品管理
├─ 库存管理
├─ 订单管理
├─ AI 销量分析
└─ AI 库存预测
```

### 3.3 审核后台

```text
/audit
├─ 待审核队列
├─ AI 风险评分
├─ 供应商审核
├─ 商品审核
├─ 举报审核
└─ 售后审核
```

### 3.4 管理员后台

```text
/admin
├─ 数据总览
├─ 供应商管理
├─ 用户管理
├─ 商品管理
├─ 订单管理
├─ 售后管理
├─ AI 运营中心
└─ 营销活动
```

---

## 4. 数据库设计（Prisma Schema）

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

enum UserRole {
  CONSUMER
  SUPPLIER
  AUDITOR
  ADMIN
}

enum SupplierStatus {
  PENDING
  APPROVED
  REJECTED
  SUSPENDED
}

enum ProductStatus {
  DRAFT
  PENDING_REVIEW
  APPROVED
  REJECTED
  ON_SALE
  OFF_SALE
}

enum OrderStatus {
  PENDING_PAY
  PAID
  SHIPPED
  COMPLETED
  CANCELED
  REFUNDING
  REFUNDED
}

enum AuditTargetType {
  SUPPLIER
  PRODUCT
  REPORT
  AFTER_SALE
}

enum AuditStatus {
  PENDING
  AI_REVIEWED
  APPROVED
  REJECTED
  NEED_MORE_INFO
}

model User {
  id           String    @id @default(cuid())
  phone        String    @unique
  name         String?
  avatarUrl    String?
  role         UserRole  @default(CONSUMER)
  passwordHash String?
  createdAt    DateTime  @default(now())
  updatedAt    DateTime  @updatedAt

  supplier     Supplier?
  carts        Cart[]
  orders       Order[]
  addresses    Address[]
  aiLogs       AiInteractionLog[]
}

model Address {
  id        String   @id @default(cuid())
  userId    String
  name      String
  phone     String
  province  String
  city      String
  district  String
  detail    String
  isDefault Boolean  @default(false)
  createdAt DateTime @default(now())

  user      User     @relation(fields: [userId], references: [id])
}

model Supplier {
  id                 String         @id @default(cuid())
  userId             String         @unique
  companyName        String
  contactName        String
  phone              String
  licenseUrl         String
  foodPermitUrl      String
  mainCategories     String
  region             String
  status             SupplierStatus @default(PENDING)
  serviceFeeRate     Float          @default(0.05)
  aiServiceEnabled   Boolean        @default(false)
  createdAt          DateTime       @default(now())
  updatedAt          DateTime       @updatedAt

  user               User           @relation(fields: [userId], references: [id])
  products           Product[]
  orders             Order[]
  auditRecords       AuditRecord[]
}

model Category {
  id        String    @id @default(cuid())
  name      String
  slug      String    @unique
  parentId  String?
  sort      Int       @default(0)
  products  Product[]
}

model Product {
  id              String        @id @default(cuid())
  supplierId      String
  categoryId      String
  name            String
  description     String
  price           Int
  marketPrice     Int?
  unit            String
  origin          String
  variety         String?
  harvestDate     DateTime?
  stock           Int           @default(0)
  status          ProductStatus @default(DRAFT)
  coverImageUrl   String?
  images          ProductImage[]
  inspectionReports InspectionReport[]
  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt

  supplier        Supplier      @relation(fields: [supplierId], references: [id])
  category        Category      @relation(fields: [categoryId], references: [id])
  cartItems       CartItem[]
  orderItems      OrderItem[]
  auditRecords    AuditRecord[]
  inventoryLogs   InventoryLog[]
}

model ProductImage {
  id        String  @id @default(cuid())
  productId String
  url       String
  sort      Int     @default(0)

  product   Product @relation(fields: [productId], references: [id])
}

model InspectionReport {
  id          String   @id @default(cuid())
  productId   String
  reportNo    String
  reportUrl   String
  result      String
  testedAt    DateTime
  createdAt   DateTime @default(now())

  product     Product  @relation(fields: [productId], references: [id])
}

model InventoryLog {
  id        String   @id @default(cuid())
  productId String
  delta     Int
  reason    String
  createdAt DateTime @default(now())

  product   Product  @relation(fields: [productId], references: [id])
}

model Cart {
  id        String     @id @default(cuid())
  userId    String
  createdAt DateTime   @default(now())
  updatedAt DateTime   @updatedAt

  user      User       @relation(fields: [userId], references: [id])
  items     CartItem[]
}

model CartItem {
  id        String   @id @default(cuid())
  cartId    String
  productId String
  quantity  Int      @default(1)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  cart      Cart     @relation(fields: [cartId], references: [id])
  product   Product  @relation(fields: [productId], references: [id])
}

model Order {
  id              String      @id @default(cuid())
  orderNo         String      @unique
  userId          String
  supplierId      String
  status          OrderStatus @default(PENDING_PAY)
  totalAmount     Int
  serviceFee      Int         @default(0)
  receiverName    String
  receiverPhone   String
  receiverAddress String
  paidAt          DateTime?
  shippedAt       DateTime?
  completedAt     DateTime?
  createdAt       DateTime    @default(now())
  updatedAt       DateTime    @updatedAt

  user            User        @relation(fields: [userId], references: [id])
  supplier        Supplier    @relation(fields: [supplierId], references: [id])
  items           OrderItem[]
  payments        Payment[]
  afterSales      AfterSale[]
}

model OrderItem {
  id        String  @id @default(cuid())
  orderId   String
  productId String
  name      String
  price     Int
  quantity  Int

  order     Order   @relation(fields: [orderId], references: [id])
  product   Product @relation(fields: [productId], references: [id])
}

model Payment {
  id          String   @id @default(cuid())
  orderId     String
  channel     String
  tradeNo     String?
  amount      Int
  status      String
  rawNotify   String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  order       Order    @relation(fields: [orderId], references: [id])
}

model AfterSale {
  id        String   @id @default(cuid())
  orderId   String
  reason    String
  status    String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  order     Order    @relation(fields: [orderId], references: [id])
}

model AuditRecord {
  id             String          @id @default(cuid())
  targetType     AuditTargetType
  targetId       String
  supplierId     String?
  productId      String?
  status         AuditStatus     @default(PENDING)
  aiRiskScore    Int?
  aiOpinion      String?
  humanOpinion   String?
  auditorId      String?
  createdAt      DateTime        @default(now())
  updatedAt      DateTime        @updatedAt

  supplier       Supplier?       @relation(fields: [supplierId], references: [id])
  product        Product?        @relation(fields: [productId], references: [id])
}

model AiInteractionLog {
  id          String   @id @default(cuid())
  userId      String?
  scenario    String
  input       String
  output      String
  model       String
  tokenUsage  Int?
  latencyMs   Int?
  createdAt   DateTime @default(now())

  user        User?    @relation(fields: [userId], references: [id])
}

model MarketingCampaign {
  id        String   @id @default(cuid())
  name      String
  type      String
  config    String
  startsAt  DateTime
  endsAt    DateTime
  createdAt DateTime @default(now())
}
```

说明：
- 金额统一使用分，避免浮点误差。
- SQLite 开发阶段足够，生产迁移 MySQL 时 Prisma Provider 与连接串调整即可。
- AI 结果必须落库，便于复盘、评委展示和成本统计。
- 审核记录独立建表，保留 AI 意见和人工意见，形成可解释闭环。

---

## 5. AI 能力设计

### 5.1 AI 能力总线

统一设计 `AIService`，不要在页面里直接调用 OpenAI/Qwen。

```text
UI / API
  ↓
AI Use Case
  ↓
Prompt Template + Business Context
  ↓
AI Provider Adapter
  ↓
OpenAI / Qwen
  ↓
Structured JSON Result
  ↓
业务落库 / 前端展示
```

### 5.2 AI 智能搭配推荐

输入：
- 当前商品
- 购物车商品
- 用户偏好
- 商品库
- 库存
- 毛利/服务费策略

输出：
- 推荐商品列表
- 可制作菜谱
- 推荐理由
- 一键加购组合

结构化返回：

```ts
type AiPairingResult = {
  recommendations: {
    productId: string;
    reason: string;
    priority: number;
  }[];
  recipes: {
    name: string;
    productIds: string[];
    missingProductIds: string[];
    reason: string;
  }[];
};
```

### 5.3 AI 菜谱生成

输入：
- 购物车商品
- 人数
- 口味
- 健康目标

输出：
- 今日菜单
- 做法
- 热量
- 蛋白质
- 脂肪
- 碳水
- 缺失食材

关键要求：
- 返回 JSON，不直接返回长文本。
- 食材必须映射到平台商品 ID。
- 缺失食材允许一键加入购物车。

### 5.4 AI 营养师

用户目标：
- 减脂
- 健身
- 老人
- 儿童
- 孕妇

输出：
- 推荐购物清单
- 一周饮食建议
- 营养风险提示
- 不适合食材说明

注意：
- 医疗场景要加免责声明。
- 孕妇、老人等敏感人群不做诊断，只做一般营养建议。

### 5.5 AI 购物预测

输入：
- 历史订单
- 商品消耗周期
- 季节
- 天气
- 家庭人数

输出：
- 补货提醒
- 推荐商品
- 置信度

示例：
```text
您家的鸡蛋可能快吃完了。上次购买 20 枚土鸡蛋已过去 11 天，按历史频率预计 2 天内需要补货。
```

### 5.6 AI 搜索

自然语言输入：
- 适合火锅
- 高蛋白
- 100元三人晚餐
- 适合减脂

处理链路：
1. 意图识别
2. 条件抽取
3. 商品检索
4. 套餐生成
5. 解释排序理由

返回：
- 商品
- 套餐
- 菜谱
- 预算说明

### 5.7 AI 客服

输入：
- 用户问题
- 订单状态
- 物流状态
- 售后政策

输出：
- 自动答复
- 可执行动作
- 是否转人工

转人工条件：
- 退款金额争议
- 食品安全投诉
- 用户情绪强烈
- AI 置信度低

### 5.8 AI 审核

审核对象：
- 供应商资质
- 商品标题
- 商品图片
- 价格
- 库存
- 重复商品

输出：
- 风险评分 0-100
- 风险项
- 审核建议
- 需人工关注点

示例：
```json
{
  "riskScore": 72,
  "decision": "NEED_HUMAN_REVIEW",
  "risks": ["价格低于同类均值 65%", "检测报告缺少机构章"],
  "opinion": "建议要求供应商补充检测报告原件，并人工核验价格来源。"
}
```

### 5.9 AI 运营

每日生成：
- 热销榜
- 销量预测
- 库存预警
- 用户增长分析
- 活动建议

运营输出必须可执行：
- 推荐活动名称
- 商品范围
- 目标用户
- 预计影响
- 风险说明

---

## 6. 系统流程图

### 6.1 消费者下单流程

```mermaid
sequenceDiagram
  participant U as 用户
  participant W as Web
  participant API as API
  participant DB as DB
  participant Pay as 支付平台
  participant S as 供应商

  U->>W: 浏览/AI搜索商品
  W->>API: 加入购物车
  API->>DB: 保存购物车
  U->>W: 提交订单
  W->>API: 创建订单
  API->>DB: 校验价格和库存，生成订单
  API->>Pay: 创建支付单
  Pay-->>W: 支付参数
  U->>Pay: 完成支付
  Pay->>API: 支付回调
  API->>DB: 更新订单为已支付
  API->>S: 通知供应商发货
```

### 6.2 供应商入驻流程

```mermaid
flowchart TD
  A[我要供货] --> B[注册供应商]
  B --> C[提交企业资料与资质]
  C --> D[AI 资质初审]
  D --> E{风险评分}
  E -->|低风险| F[进入人工快速审核]
  E -->|高风险| G[人工重点复核]
  F --> H{审核结果}
  G --> H
  H -->|通过| I[开通供应商后台]
  H -->|驳回| J[补充资料/重新提交]
```

### 6.3 商品审核流程

```mermaid
flowchart TD
  A[供应商提交商品] --> B[AI 商品审核]
  B --> C[标题/图片/价格/库存/重复检测]
  C --> D[生成风险评分和意见]
  D --> E{是否高风险}
  E -->|否| F[审核人员快速通过]
  E -->|是| G[审核人员重点处理]
  F --> H[商品上架]
  G --> I[通过/驳回/补充资料]
```

### 6.4 AI 搜索流程

```mermaid
flowchart LR
  A[用户自然语言输入] --> B[AI 意图识别]
  B --> C[抽取预算/场景/营养目标]
  C --> D[商品检索]
  D --> E[套餐生成]
  E --> F[前端展示商品+解释+一键加购]
```

---

## 7. 页面跳转关系

```text
消费者端
/ 
├─ /search
├─ /ai/search
├─ /categories/[slug]
├─ /products/[id]
│  ├─ /cart
│  └─ /checkout
├─ /ai/recipe
├─ /orders
│  └─ /orders/[id]
└─ /profile

供应商端
/supplier
├─ /supplier/login
├─ /supplier/register
└─ /supplier/dashboard
   ├─ /supplier/products
   ├─ /supplier/products/new
   ├─ /supplier/inventory
   ├─ /supplier/orders
   └─ /supplier/ai

审核端
/audit
├─ /audit/suppliers
├─ /audit/products
├─ /audit/reports
└─ /audit/after-sales

管理员端
/admin
├─ /admin/dashboard
├─ /admin/suppliers
├─ /admin/products
├─ /admin/orders
├─ /admin/ai-operations
└─ /admin/campaigns
```

---

## 8. API 设计

### 8.1 认证

```text
POST /api/auth/sms/send
body: { phone }
用途：发送短信验证码

POST /api/auth/sms/login
body: { phone, code }
用途：短信登录，写入 HttpOnly Cookie

POST /api/auth/logout
用途：退出登录

GET /api/auth/session
用途：获取当前登录用户
```

### 8.2 商品

```text
GET /api/products
query: keyword, categoryId, sort, page, pageSize

GET /api/products/:id

POST /api/supplier/products
权限：供应商

PATCH /api/supplier/products/:id
权限：供应商

POST /api/supplier/products/:id/submit-review
权限：供应商
```

### 8.3 购物车

```text
GET /api/cart

POST /api/cart/items
body: { productId, quantity }

PATCH /api/cart/items/:id
body: { quantity }

DELETE /api/cart/items/:id
```

### 8.4 订单与支付

```text
POST /api/orders
body: { addressId, items }
说明：服务端重新计算价格，不信任前端金额

GET /api/orders

GET /api/orders/:id

POST /api/payments/wechat
body: { orderId }

POST /api/payments/alipay
body: { orderId }

POST /api/payments/wechat/notify
用途：微信支付回调，验签后更新订单

POST /api/payments/alipay/notify
用途：支付宝回调，验签后更新订单
```

### 8.5 AI

```text
POST /api/ai/search
body: { query }
返回：商品、套餐、推荐理由

POST /api/ai/recommend/pairing
body: { productId?, cartItemIds? }
返回：搭配商品、可制作菜谱

POST /api/ai/recipe
body: { cartItemIds, peopleCount, goal }
返回：菜单、营养、做法、缺失食材

POST /api/ai/nutrition-plan
body: { goal, peopleProfile, budget }
返回：购物方案和饮食建议

POST /api/ai/customer-service
body: { message, orderId? }
返回：答复、动作、是否转人工

POST /api/ai/audit/product
body: { productId }
返回：风险评分、风险项、审核建议

POST /api/ai/operations/daily-report
权限：管理员
返回：热销榜、销量预测、库存预警、活动建议
```

### 8.6 供应商

```text
POST /api/suppliers/register
body: 企业名称、联系人、手机、证照 URL、主营商品、地区

GET /api/supplier/dashboard

GET /api/supplier/orders

GET /api/supplier/inventory

POST /api/supplier/ai/sales-analysis

POST /api/supplier/ai/inventory-forecast
```

### 8.7 审核与管理

```text
GET /api/audit/tasks

POST /api/audit/tasks/:id/approve

POST /api/audit/tasks/:id/reject

POST /api/audit/tasks/:id/ai-review

GET /api/admin/stats

GET /api/admin/suppliers

PATCH /api/admin/suppliers/:id/status

GET /api/admin/ai/operation-report
```

---

## 9. 项目目录结构

```text
online_shopping/
├─ app/
│  ├─ (consumer)/
│  │  ├─ page.tsx
│  │  ├─ categories/
│  │  │  └─ [slug]/page.tsx
│  │  ├─ products/
│  │  │  └─ [id]/page.tsx
│  │  ├─ cart/page.tsx
│  │  ├─ checkout/page.tsx
│  │  ├─ orders/
│  │  │  ├─ page.tsx
│  │  │  └─ [id]/page.tsx
│  │  ├─ ai/
│  │  │  ├─ search/page.tsx
│  │  │  ├─ recipe/page.tsx
│  │  │  └─ nutrition/page.tsx
│  │  └─ profile/page.tsx
│  ├─ supplier/
│  │  ├─ page.tsx
│  │  ├─ login/page.tsx
│  │  ├─ register/page.tsx
│  │  └─ dashboard/
│  │     ├─ page.tsx
│  │     ├─ products/page.tsx
│  │     ├─ inventory/page.tsx
│  │     ├─ orders/page.tsx
│  │     └─ ai/page.tsx
│  ├─ audit/
│  │  ├─ page.tsx
│  │  ├─ suppliers/page.tsx
│  │  ├─ products/page.tsx
│  │  └─ after-sales/page.tsx
│  ├─ admin/
│  │  ├─ page.tsx
│  │  ├─ suppliers/page.tsx
│  │  ├─ products/page.tsx
│  │  ├─ orders/page.tsx
│  │  ├─ ai-operations/page.tsx
│  │  └─ campaigns/page.tsx
│  ├─ api/
│  │  ├─ auth/
│  │  ├─ products/
│  │  ├─ cart/
│  │  ├─ orders/
│  │  ├─ payments/
│  │  ├─ suppliers/
│  │  ├─ audit/
│  │  ├─ admin/
│  │  └─ ai/
│  ├─ layout.tsx
│  └─ globals.css
├─ components/
│  ├─ ui/
│  ├─ layout/
│  ├─ product/
│  ├─ cart/
│  ├─ order/
│  ├─ ai/
│  ├─ supplier/
│  ├─ audit/
│  └─ admin/
├─ lib/
│  ├─ auth.ts
│  ├─ db.ts
│  ├─ permissions.ts
│  ├─ money.ts
│  ├─ validators.ts
│  ├─ ai/
│  │  ├─ index.ts
│  │  ├─ provider.ts
│  │  ├─ openai.ts
│  │  ├─ qwen.ts
│  │  ├─ prompts.ts
│  │  └─ schemas.ts
│  ├─ payment/
│  │  ├─ index.ts
│  │  ├─ wechat.ts
│  │  └─ alipay.ts
│  └─ sms/
│     ├─ index.ts
│     ├─ aliyun.ts
│     └─ tencent.ts
├─ prisma/
│  ├─ schema.prisma
│  └─ seed.ts
├─ server/
│  ├─ services/
│  │  ├─ product.service.ts
│  │  ├─ order.service.ts
│  │  ├─ supplier.service.ts
│  │  ├─ audit.service.ts
│  │  └─ ai.service.ts
│  └─ jobs/
│     ├─ daily-ai-operation.ts
│     └─ inventory-forecast.ts
├─ types/
│  ├─ product.ts
│  ├─ order.ts
│  ├─ ai.ts
│  └─ user.ts
├─ public/
│  ├─ images/
│  └─ uploads/
├─ middleware.ts
├─ next.config.ts
├─ tailwind.config.ts
├─ package.json
└─ README.md
```

---

## 10. 开发阶段建议

### 10.1 第一阶段：核心 Web 框架

- 初始化 Next.js 15 + TypeScript + Tailwind + shadcn/ui
- 建立 Prisma + SQLite
- 建立角色与权限
- 完成消费者首页、分类、商品详情、购物车

### 10.2 第二阶段：AI 成为主线

- AI 搜索
- AI 搭配推荐
- AI 菜谱
- AI 营养师
- AI 客服基础版

### 10.3 第三阶段：供应商与审核闭环

- 供应商注册
- 商品提交
- AI 审核
- 人工审核后台
- 商品上架流程

### 10.4 第四阶段：运营与商业化

- 管理员大盘
- AI 运营日报
- 营销活动
- 服务费/技术服务费模型

### 10.5 第五阶段：真实集成

- 短信登录
- 微信支付/支付宝
- 对象存储
- 物流查询
- MySQL 迁移

---

## 11. 评委视角的核心亮点

- 不是普通商城，而是 AI 驱动的轻资产供应链平台。
- 平台不囤货，降低资金压力和库存风险。
- AI 贯穿消费者决策、供应商经营、平台审核、平台运营。
- 审核与运营保留 AI 解释和人工闭环，具备企业级可信度。
- 商业模式清晰：服务费、技术服务费、AI 增值服务。
- 技术路线可演示、可扩展、可迁移到生产数据库。

