# Admin Web Panel 全深色主题设计

> 为 petcollar-admin 管理面板增加全深色主题品牌视觉，替换默认 Ant Design 主题。

## 1. 设计目标

- 全深色背景（非蓝、非白），炭灰基调
- 翠绿（#22c55e）作为品牌 accent 色
- 侧边栏 220px + 左侧指示条高亮
- 细边框（rgba(255,255,255,.06)）替代阴影
- 保持 Ant Design 组件基础交互，仅覆盖视觉样式
- 不影响已有路由、页面逻辑、API 层

## 2. 颜色系统

| Token | 值 | 用途 |
|-------|-----|------|
| `bg-page` | #0d0d0d | 页面背景 / 内容区底色 |
| `bg-card` | #141414 | 卡片 / 侧边栏 / 表头底色 |
| `bg-elevated` | #1a1a1a | 悬浮 / 下拉面板底色 |
| `border-subtle` | rgba(255,255,255,.06) | 卡片边框 / 分隔线 |
| `border-hover` | rgba(255,255,255,.12) | 悬浮边框 |
| `text-primary` | #e5e5e5 | 主要文字 |
| `text-secondary` | rgba(255,255,255,.4) | 次要文字 / 表头 |
| `text-disabled` | rgba(255,255,255,.2) | 禁用态 |
| `accent` | #22c55e | 品牌色 / 主要操作 |
| `accent-hover` | #16a34a | accent 悬浮态 |
| `accent-bg` | rgba(34,197,94,.1) | accent 背景薄层 |
| `danger` | #ef4444 | 危险 / 告警 |
| `danger-bg` | rgba(239,68,68,.1) | 危险背景薄层 |
| `success` | #22c55e | 在线 / 成功（与 accent 同色） |
| `warning` | #f59e0b | 警告 |
| `warning-bg` | rgba(245,158,11,.1) | 警告背景薄层 |

## 3. 布局规范

| 元素 | 值 |
|------|-----|
| 侧边栏宽度 | 220px |
| 侧边栏折叠宽 | 80px |
| 顶栏高度 | 52px |
| 内容区 padding | 20px |
| 卡片圆角 | 8px |
| 卡片内边距 | 14-16px |
| 表格行高 | 42px（含 12px padding） |
| 按钮圆角 | 6px |
| 输入框圆角 | 6px |

## 4. 侧边栏

- 背景 `#141414`，右侧边框 `rgba(255,255,255,.06)`
- Logo 区域 52px，下边框分隔，文字色 `#e5e5e5`
- 每项 padding 8px 10px，圆角 4px
- 活跃项：左侧 3px `accent` 指示条 + `accent-bg` 薄层背景
  - 指示条通过 CSS 在 Menu 组件外套一层实现（因 Ant Design Menu 无原生 activeBar token）
- 非活跃项：文字色 `text-disabled`（rgba(255,255,255,.4)）
- 折叠态只显示 icon，tooltip 展示文字

## 5. 顶栏

- 高度 52px，无底色（与页面融合），底部边框 `border-subtle`
- 左侧：当前页面标题
- 右侧：退出登录按钮

## 6. 卡片/桌面组件

- 背景 `#141414`，边框 `1px solid rgba(255,255,255,.06)`，圆角 8px
- 无阴影
- 统计卡片：内边距 14px 16px，数值 22px 字重 600
- 表格：header 文字色 `text-secondary` 11px，行间隔线 rgba(255,255,255,.04)

## 7. 表单/输入组件

- 输入框背景 `#1a1a1a`，边框 `border-subtle`，焦点边框 accent
- Select/DatePicker 同输入框风格
- 按钮：Primary = accent 填充，Default = 透明底 + 细边框
- 按钮圆角 6px

## 8. 状态标签

- 在线：`accent-bg` 背景 + `accent` 文字
- 离线：`rgba(255,255,255,.06)` 背景 + `text-secondary` 文字
- 告警：`danger-bg` 背景 + `danger` 文字
- 圆角 4px，padding 2px 8px

## 9. 深色主题补全

### 9.1 Spin / Empty / Skeleton

- Spin 指示器默认使用 `colorPrimary`（#22c55e），在深色底上可见。Spin tip 文字通过 `colorTextDescription` token 控制
- Empty 默认图片（浅灰线稿 SVG）在深色背景上不可见 → 添加样式覆盖 `ant-empty-image` filter 或替换图片源
- Skeleton 动画在深色下通过 `colorBgContainer` 继承背景色，默认行够用

### 9.2 浏览器滚动条

全深色页面中默认浅灰滚动条突兀，添加全局 CSS：

```css
::-webkit-scrollbar {
  width: 6px; height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: rgba(255,255,255,.12);
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover {
  background: rgba(255,255,255,.2);
}
```

## 10. 实施方式

使用 Ant Design ConfigProvider 的 `theme` 属性覆盖 token，**不动默认 Ant Design 组件逻辑**。

**注意事项：** 标注为 `// 此 token 在 Ant Design 5 中不存在，改用 CSS` 的项表明该 token 已被移除，通过额外 CSS 覆盖实现功能。

```tsx
<ConfigProvider
  theme={{
    algorithm: theme.darkAlgorithm,
    token: {
      colorBgBase: '#0d0d0d',
      colorBgContainer: '#141414',
      colorBgElevated: '#1a1a1a',
      colorBorderSecondary: 'rgba(255,255,255,.06)',
      colorBorder: 'rgba(255,255,255,.12)',
      colorPrimary: '#22c55e',
      colorPrimaryHover: '#16a34a',
      colorTextBase: '#e5e5e5',
      colorTextDescription: 'rgba(255,255,255,.4)',  // 代替 colorTextSecondary
      colorTextDisabled: 'rgba(255,255,255,.2)',
      colorError: '#ef4444',
      colorWarning: '#f59e0b',
      colorSuccess: '#22c55e',
      borderRadius: 6,
      borderRadiusLG: 8,
      fontSize: 13,
      controlHeight: 36,
    },
    components: {
      Menu: {
        itemBg: 'transparent',
        itemColor: 'rgba(255,255,255,.4)',
        itemSelectedBg: 'rgba(34,197,94,.1)',
        itemSelectedColor: '#e5e5e5',
        // 左侧 3px 指示条用 CSS 实现（Ant Design 无 activeBar token）
        itemBorderRadius: 4,
        itemHeight: 40,
        collapsedWidth: 80,
        collapsedIconSize: 18,
      },
      Table: {
        headerBg: 'transparent',
        headerColor: 'rgba(255,255,255,.4)',
        rowHoverBg: 'rgba(255,255,255,.03)',
        borderColor: 'rgba(255,255,255,.06)',
        cellPaddingBlock: 12,
        cellPaddingInline: 16,
      },
      Card: {
        colorBgContainer: '#141414',
        paddingLG: 16,
        borderRadiusLG: 8,
      },
      Layout: {
        bodyBg: '#0d0d0d',
        headerBg: 'transparent',
        siderBg: '#141414',
        triggerBg: '#141414',
        triggerColor: 'rgba(255,255,255,.4)',
      },
      Button: {
        primaryColor: '#0d0d0d',
        defaultBg: 'transparent',
        defaultBorderColor: 'rgba(255,255,255,.12)',
        defaultColor: '#e5e5e5',
        borderRadius: 6,
        controlHeight: 36,
      },
      Input: {
        colorBgContainer: '#1a1a1a',
        colorBorder: 'rgba(255,255,255,.12)',
        activeBorderColor: '#22c55e',
        hoverBorderColor: 'rgba(255,255,255,.2)',
        borderRadius: 6,
        controlHeight: 36,
      },
      Select: {
        colorBgContainer: '#1a1a1a',
        colorBorder: 'rgba(255,255,255,.12)',
        optionSelectedBg: 'rgba(34,197,94,.1)',
        borderRadius: 6,
        controlHeight: 36,
      },
      DatePicker: {
        colorBgContainer: '#1a1a1a',
        colorBorder: 'rgba(255,255,255,.12)',
        activeBorderColor: '#22c55e',
        borderRadius: 6,
        controlHeight: 36,
      },
      Tag: {
        borderRadius: 4,
      },
      Modal: {
        contentBg: '#141414',
        headerBg: '#141414',
        footerBg: '#141414',
        borderRadiusLG: 8,
      },
      Tabs: {
        inkBarColor: '#22c55e',
        itemSelectedColor: '#22c55e',
        itemHoverColor: '#16a34a',
      },
      Progress: {
        defaultColor: '#22c55e',
        railColor: 'rgba(255,255,255,.06)',  // 代替 remainingColor
        borderRadius: 4,
      },
      Steps: {
        // Steps 使用 colorPrimary 继承 accent，无需额外 token
      },
    },
  }}
>
```

## 11. 页面标题区规范

- 页面标题统一 h2，20px/500，文字色 `text-primary`
- FilterBar（搜索/筛选/日期/重置）背景透明，组件继承全局 Input/Select/DatePicker token
- 页面标题和筛选栏之间 margin 16px
- 创建/新增等操作按钮在标题栏右侧（flex justify-between）

## 12. 代码改动范围

### 需改文件（4 个）

| 文件 | 改动 |
|------|------|
| `src/App.tsx` | ConfigProvider 增加 `theme` prop（含 `darkAlgorithm` + 自定义 token + 组件覆盖） |
| `src/AppLayout.css` | `.app-logo` 文字色 `#fff` → `#e5e5e5` |
| `src/pages/Login/LoginPage.css` | 容器背景 `#f0f2f5` → `#0d0d0d` |
| `src/App.css` | 添加 `::-webkit-scrollbar` 深色滚动条样式 + Empty 图片深色适配 |

### 不需改的文件

- 所有页面组件（`DeviceListPage`, `AlertListPage` 等）— 继承 ConfigProvider 主题
- `AppLayout.tsx` — 侧边栏/顶栏已使用 Ant Design Layout 组件，通过 Layout token 控制

## 13. 验证标准

- [ ] 登录页背景为 `#0d0d0d`，卡片深色
- [ ] 侧边栏深色背景 + 翠绿指示条高亮
- [ ] 所有表格深色背景 + 细边框
- [ ] 统计卡片深色底 + 细边框
- [ ] 输入框/下拉框深色底（#1a1a1a）
- [ ] 按钮风格一致（Primary 翠绿，Default 透明底细边框）
- [ ] 状态标签（在线/离线/告警）颜色正确
- [ ] Spin 加载指示器可见，Empty 图片可辨识
- [ ] 浏览器滚动条为深色
- [ ] 所有页面视觉一致，无"白块"
- [ ] TypeScript 编译无错误
