# Suunto Theme Kit

一个专为 Shopify 主题开发设计的命令行工具，集成了 Git 版本控制和 Shopify CLI 功能，简化主题开发工作流。

## 特性

- 🚀 快速拉取主题并创建开发分支
- 👀 本地实时开发模式，支持热刷新
- 📦 自动推送到 Git 和 Shopify 主题库
- 🎯 简化的命令行界面
- 🔐 自动处理 Shopify 登录认证

## 安装

```bash
npm install
```

## 使用方法

### 开发模式

使用 TypeScript 运行器直接运行：

```bash
npm run dev <command>
```

### 构建后运行

```bash
npm run build
npx suunto-theme-kit <command>
```

## 命令

### `pull` - 拉取主题

拉取 main 分支并创建新的开发分支：

```bash
npm run dev pull
```

该命令会：

1. 确保 Shopify 登录
2. 拉取远程 main 分支
3. 提示输入新的开发分支名称
4. 创建并切换到新分支

### `watch` - 本地开发

启动本地开发服务器，实时预览主题修改：

```bash
npm run dev watch
```

该命令会启动 Shopify CLI 的开发服务器，支持：

- 实时预览
- 热重载
- 浏览器同步

### `push` - 推送更新

推送本地分支到远程 Git 并更新 Shopify 主题：

```bash
npm run dev push
```

该命令会：

1. 确保 Shopify 登录
2. 获取当前分支名称
3. 创建或更新对应的 Shopify 主题
4. 推送主题到 Shopify
5. 推送代码到 Git 仓库

## 配置

### 目录结构

```
suunto-theme-kit/
├── src/
│   ├── index.ts      # 主入口文件
│   ├── pull.ts       # 拉取功能
│   ├── watch.ts      # 开发模式
│   ├── push.ts       # 推送功能
│   ├── git.ts        # Git 操作
│   ├── theme.ts      # Shopify 主题操作
│   ├── login.ts      # 登录处理
│   ├── data.ts       # 配置数据
│   └── types.ts      # 类型定义
├── dist/             # 编译输出目录
├── package.json
├── tsconfig.json
└── README.md
```

### 环境要求

- Node.js >= 16
- Shopify CLI
- Git

### Shopify CLI 安装

```bash
npm install -g @shopify/cli @shopify/theme
```

## 开发

### 本地开发

```bash
# 安装依赖
npm install

# 开发模式（使用 tsx 运行 TypeScript）
npm run dev <command>

# 构建
npm run build
```

### 添加新功能

1. 在 `src/` 目录下创建新的功能模块
2. 在 `src/index.ts` 中添加新的命令
3. 更新类型定义和配置

## 许可证

ISC

---

> 💡 提示：首次使用前请确保已安装并配置好 Shopify CLI，并确保有对应 Shopify 商店的访问权限。
