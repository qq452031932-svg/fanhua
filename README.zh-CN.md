# VibeAny — Next.js 14 多语言 SaaS Starter

[English](./README.md) | 简体中文

一个可投入生产的 SaaS 启动模板：内置多语言、认证、订阅与一次性计费、积分体系、AI 生成、营销页与仪表盘等。以现代工程实践与清晰分层为核心，开箱即用、可按需裁剪。

## 📌 概览
- 多语言与本地化：Next.js App Router + `next-intl`（`en`/`zh`/`es`）
- 认证与会话：Supabase Auth（邮件/密码 + OAuth，可选）
- 计费：可选（默认关闭，文档暂不包含细节）
- 积分体系：按次扣费，支持积分包购买与有效期
- AI 示例：基于 DashScope 的图片生成（按积分计费）
- 数据层：PostgreSQL + Drizzle ORM（SQL/类型安全）
- UI 与主题：Tailwind CSS + shadcn/ui + 深浅色
- 内容与博客：MDX 内容（`content/blog`）+ Velite 管道
- 开发体验：TypeScript、ESLint、轻量单测、完善脚本

文档约定请阅读：
- `docs/AGENTS.md`（AI 文档系统简介）
- `CLAUDE.md`（AI 生成文档的目录、命名与模板规范）

## 🛠️ 技术栈
- 框架：Next.js 14（App Router）
- 语言：TypeScript
- 样式：Tailwind CSS、`@tailwindcss/typography`
- UI：shadcn/ui、Lucide 图标
- 认证：Supabase Auth（SSR/客户端封装）
- 数据库：PostgreSQL + Drizzle ORM
- 表单与校验：React Hook Form + Zod
- 状态：TanStack Query
- 多语言：next-intl
- 分析：Google Analytics / Microsoft Clarity（可选）

## ⚙️ 环境要求
- Node.js 24.0.1、npm 11.3.0（见 `.nvmrc`）
- PostgreSQL（本地或托管）
- Supabase 项目（仅用于 Auth，会话与 OAuth）

## 🚀 快速开始
1) 安装依赖
```bash
npm install
```

2) 配置环境变量（以 `.env.example` 为准）
```bash
cp .env.example .env.local
```
至少需要：
```env
# 数据库（Drizzle 使用）
DATABASE_URL=postgresql://user:password@localhost:5432/vibeany

# Supabase（认证）
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...

# 站点 URL（用于回调/元数据）
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000

# 默认隐藏计费入口，配置完成后再开启
NEXT_PUBLIC_ENABLE_PAYMENTS=false
```

3) 初始化数据库（任选其一）
```bash
# 使用内置 SQL 迁移执行器（推荐）
npm run db:migrate

# 或使用 Drizzle 推送
npm run db:push
```

4) 启动开发环境
```bash
npm run dev
```
访问 http://localhost:3000（会自动根据中间件附加默认语言 `/en`），也可访问 `/zh`、`/es`。

## 🤖 AI 图片生成（示例）
- Provider：DashScope（阿里云）— 通过统一适配层 `lib/media-providers`
- API：`POST /api/generate-image`（需登录，按积分扣费）
- 环境变量：`DASHSCOPE_API_KEY`

示例请求：
```bash
curl -X POST http://localhost:3000/api/generate-image \
  -H "Content-Type: application/json" \
  -d '{"prompt":"a cozy coffee shop, warm light","size":"1024*1024","n":1}'
```

## 🌐 多语言与路由
- 配置：`i18n/routing.ts`、`i18n/request.ts`
- 本地化页面：`app/[locale]/...`（默认 `en`）
- 管理脚本：
  - `npm run i18n:validate` 验证结构
  - `npm run i18n:coverage` 覆盖率报告
  - `npm run i18n:add <domain> <ns>` 快速创建命名空间
  - `npm run i18n:translate <file> <locale>` 生成翻译提示

## 📁 目录结构
```
app/
  [locale]/              # 多语言页面（auth、dashboard、marketing 等）
  api/                   # 服务端 API（payments、contact、generate-image 等）
components/              # UI/营销/支付组件
content/                 # 博客内容（MDX）
drizzle/                 # 数据库迁移（.sql）
i18n/                    # 多语言配置与脚本
lib/                     # 领域层（db、supabase、stripe、creem、services、providers）
scripts/                 # 运维与工具脚本（迁移、webhook 回放、博客清单等）
tests/                   # 轻量单测（node + esbuild 运行器）
```

## 📝 常用脚本
```bash
# 开发与构建
npm run dev
npm run build
npm run start
npm run lint

# 单元测试
npm run test:unit

# 数据库
npm run db:migrate           # 应用 ./drizzle/*.sql 迁移（推荐）
npm run db:push              # Drizzle 推送
npm run db:studio            # Drizzle Studio

# 博客
npm run blog:manifest        # 扫描 content/blog 生成清单到 lib/blog-manifest.generated.ts

# 多语言
npm run i18n:validate
npm run i18n:coverage
npm run i18n:add <domain> <ns>
npm run i18n:translate <file> <locale>
```

## 🚢 部署
- 推荐 Vercel。确保在线环境已配置：
  - 数据库连接 `DATABASE_URL`
  - Supabase：`NEXT_PUBLIC_SUPABASE_URL`、`NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - 公网地址：`NEXT_PUBLIC_SITE_URL`
- 生产分析（可选）：`NEXT_PUBLIC_GA_ID`、`NEXT_PUBLIC_CLARITY_ID`

## 📄 许可
MIT

## 🙌 致谢
- shadcn/ui
- Drizzle ORM
- Supabase
- TanStack Query

—

Happy building! 🚀
