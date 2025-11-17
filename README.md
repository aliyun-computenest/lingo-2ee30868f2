# Modern SaaS Landing Page

这是一个具有现代科技感的SaaS产品着陆页，包含了产品特性介绍、定价方案、客户案例等板块。

## 项目结构

```
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── mock.json
│   └── components/
│       ├── Header/
│       │   └── index.tsx
│       ├── Hero/
│       │   └── index.tsx
│       ├── Features/
│       │   └── index.tsx
│       ├── Pricing/
│       │   └── index.tsx
│       ├── Testimonials/
│       │   └── index.tsx
│       ├── FAQ/
│       │   └── index.tsx
│       └── Footer/
│           └── index.tsx
└── README.md
```

## 功能特点

1. **响应式设计** - 适配各种屏幕尺寸
2. **现代化UI** - 使用渐变色彩和玻璃拟态效果
3. **动画效果** - 使用Framer Motion实现流畅动画
4. **组件化架构** - 清晰的组件划分便于维护
5. **交互式元素** - 包括可展开的FAQ、悬停效果等

## 技术栈

- React 18
- TypeScript
- Tailwind CSS
- Framer Motion (动画)
- Lucide React (图标)

## 安装与运行

1. 安装依赖：
```bash
pnpm install
```

2. 启动开发服务器：
```bash
pnpm run dev
```

3. 构建生产版本：
```bash
pnpm run build
```

## 自定义

- 颜色主题可在 `tailwind.config.js` 中调整
- 内容数据存储在 `src/mock.json` 中
- 全局样式定义在 `src/index.css` 中

## 组件说明

### Header
顶部导航栏，包含Logo、导航链接和认证按钮，支持移动端菜单。

### Hero
首页横幅区域，展示产品核心价值主张和CTA按钮。

### Features
产品特性展示区域，以卡片形式展示主要功能。

### Pricing
定价方案展示，包含三个不同的套餐选项。

### Testimonials
客户评价区域，展示真实的用户反馈。

### FAQ
常见问题解答，支持展开/收起功能。

### Footer
页面底部，包含公司信息、链接和联系方式。