# Qwen Genesis Lab｜千问 AI 操作系统互动广告

面向第18届全国大学生广告艺术大赛阿里云千问命题的互动/UI类作品。

核心 Slogan：**千问大模型——AI时代的操作系统**。

本项目以“用AI传播AI”为创作方法，通过 15 个核心页面完成从品牌认知、受众分流、行业演示、多模态创作、AI新物种体验到作品分享的完整互动流程。

## 核心页面

1. AI OS 首页 `/home`
2. 创意主旨 `/creative-direction`
3. 企业专区 `/enterprise`
4. 行业选择 `/enterprise/industry`
5. 痛点诊断 `/enterprise/painpoint`
6. 能力装配 `/enterprise/os-assembly`
7. 智能体流程 `/enterprise/agent-flow`
8. 应用原型 `/enterprise/prototype`
9. 创作者专区 `/creator`
10. 脚本生成 `/creator/script`
11. 万相视觉 `/creator/visual`
12. 视频成片 `/creator/video`
13. AI新物种 `/public/new-species`
14. 未来城市 `/public/future-city`
15. 结果分享 `/share`

## 技术说明

- 前端：Next.js + React + TypeScript
- API代理：`POST /api/ai/generate`
- 千问：用于信息架构、页面文案、AI Coding、逻辑梳理和生成接口
- 万相：用于文生图、图生视频、文生视频、视觉资产提示词
- 秒悟 Meoo：计划用于云端极速搭建、在线发布和二维码传播

## 环境变量

复制 `.env.example` 为 `.env.local`：

```bash
DASHSCOPE_API_KEY=sk-xxxxxxxx
QWEN_API_KEY=sk-xxxxxxxx
DASHSCOPE_CHAT_COMPLETIONS_URL=https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions
```

未配置真实密钥时，系统自动返回 Mock 演示结果，保证现场体验稳定。

## 运行

```bash
npm install
npm run dev
```

打开：

```text
http://localhost:3018
```
