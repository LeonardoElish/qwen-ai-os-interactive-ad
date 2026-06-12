# Vercel 部署说明

## 1. 部署方式

推荐使用 GitHub + Vercel：

1. 将本项目上传到 GitHub。
2. 在 Vercel 中选择 Import Git Repository。
3. Framework 选择 Next.js。
4. Build Command 使用 `npm run build`。
5. Install Command 使用 `npm install`。
6. 在 Project Settings -> Environment Variables 中添加环境变量。

## 2. 必填环境变量

```env
DASHSCOPE_API_KEY=sk-your-dashscope-key
QWEN_API_KEY=sk-your-dashscope-key
```

`DASHSCOPE_API_KEY` 用于千问文本、万相文生图、万相图生视频等真实接口。`QWEN_API_KEY` 可作为备用。

## 3. 线上密钥策略

生产环境中，前端 API 设置页不会再暴露 API Key 输入框。服务端接口只读取 Vercel 环境变量，避免将密钥保存到浏览器 localStorage。

## 4. 万相异步任务策略

万相文生图 / 图生视频通常返回 `task_id`，不会立即返回图片或视频地址。Vercel 部署版采用：

```txt
/api/ai/generate 只提交任务并返回 task_id
前端每隔几秒轮询 /api/ai/task-status
/api/ai/task-status 只查一次任务状态，不在服务端长时间等待
```

这样可以避免 Vercel Serverless Function 长时间阻塞导致超时。

## 5. 建议模型

根据当前可用模型列表，建议配置：

```txt
文生图：wan2.6-t2i
图生视频：wan2.7-i2v
视频编辑：wan2.7-videoedit
```

如果控制台模型名称有变化，以阿里云百炼 / DashScope 控制台展示为准。

## 6. 本地运行

```bash
npm install
npm run dev
```

打开：

```txt
http://localhost:3018
```

## 7. 生产构建检查

```bash
npm run build
```

若构建通过，即可推送到 GitHub 并在 Vercel 自动部署。
