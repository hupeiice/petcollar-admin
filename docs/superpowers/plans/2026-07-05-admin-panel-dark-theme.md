# Admin Web Panel 全深色主题实现计划

> **面向 AI 代理的工作者：** 必需子技能：使用 superpowers:subagent-driven-development（推荐）或 superpowers:executing-plans 逐任务实现此计划。步骤使用复选框（`- [ ]`）语法来跟踪进度。

**目标：** 为 petcollar-admin 管理面板应用全深色主题，替换默认 Ant Design 浅色主题。

**实施方式：** 在 `src/App.tsx` 的 `ConfigProvider` 中注入 `theme` prop（`darkAlgorithm` + 自定义 token 覆盖），辅以 3 个 CSS 文件的颜色修正。

**技术栈：** Ant Design 5 `ConfigProvider.theme` / `darkAlgorithm`

---

**文件清单：**

| 文件 | 操作 | 说明 |
|------|------|------|
| `src/App.tsx` | 修改 | ConfigProvider 增加 `theme` prop |
| `src/pages/Login/LoginPage.css` | 修改 | 容器背景色 #f0f2f5 → #0d0d0d |
| `src/components/Layout/AppLayout.css` | 修改 | logo 文字色 + Menu 指示条样式 |
| `src/App.css` | 修改 | 滚动条 + Empty 适配 |

---

### 任务 1：ConfigProvider 主题注入

**文件：**
- 修改：`src/App.tsx:10-18`

- [ ] **步骤 1：在 App.tsx 中注入主题**

修改 `src/App.tsx`，在 `ConfigProvider` 中增加 `theme` prop：

```tsx
import { ConfigProvider, theme } from 'antd';

function App() {
    return (
        <ConfigProvider
            locale={zhCN}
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
                    colorTextDescription: 'rgba(255,255,255,.4)',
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
                        railColor: 'rgba(255,255,255,.06)',
                        borderRadius: 4,
                    },
                },
            }}
        >
            <AuthProvider>
                <ErrorBoundary>
                    <AppRoutes />
                </ErrorBoundary>
            </AuthProvider>
        </ConfigProvider>
    );
}
```

**注意：** `ConfigProvider` 的 `locale={zhCN}` 保留不变，`theme` 是新增的 prop。

- [ ] **步骤 2：验证类型检查**

```bash
npx tsc --noEmit
```

预期：通过，零类型错误。

- [ ] **步骤 3：Commit**

```bash
git add src/App.tsx
git commit -m "feat: add dark theme via ConfigProvider theme token"
```

### 任务 2：修复硬编码 CSS 背景色

**文件：**
- 修改：`src/pages/Login/LoginPage.css:2`
- 修改：`src/components/Layout/AppLayout.css:7`

- [ ] **步骤 4：修复 LoginPage.css 容器背景色**

将 `.login-container` 的 `background: #f0f2f5` 改为 `background: #0d0d0d`（与页面背景一致）：

当前内容：
```css
.login-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: #f0f2f5;
}
```

改为：
```css
.login-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: #0d0d0d;
}
```

- [ ] **步骤 5：修复 AppLayout.css logo 文字色并添加 Menu 指示条样式**

将 `.app-logo` 的 `color: #fff` 改为 `color: #e5e5e5`：

当前：
```css
.app-logo {
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 18px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
}
```

改为：
```css
.app-logo {
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #e5e5e5;
    font-size: 18px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
}

/* 侧边栏 Menu 活跃项左侧指示条 */
.ant-menu-item-selected::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 20px;
    background: #22c55e;
    border-radius: 0 2px 2px 0;
}
```

- [ ] **步骤 6：验证类型检查**

```bash
npx tsc --noEmit
```

预期：通过。

- [ ] **步骤 7：Commit**

```bash
git add src/pages/Login/LoginPage.css src/components/Layout/AppLayout.css
git commit -m "fix: update hardcoded CSS colors for dark theme"
```

### 任务 3：全局深色补全样式

**文件：**
- 修改：`src/App.css`

- [ ] **步骤 8：在 App.css 中添加滚动条和 Empty 深色适配**

在全局样式末尾追加：

```css
/* ===== 深色主题补全 ===== */

/* 浏览器滚动条 */
::-webkit-scrollbar {
    width: 6px;
    height: 6px;
}

::-webkit-scrollbar-track {
    background: transparent;
}

::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, .12);
    border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, .2);
}

/* Empty 深色适配（浅灰 SVG 线稿不可见 → 反色处理） */
.ant-empty-img-simple,
.ant-empty-img-default {
    filter: invert(0.85);
}
```

- [ ] **步骤 9：验证构建**

```bash
npx tsc --noEmit
```

预期：通过。

- [ ] **步骤 10：Commit**

```bash
git add src/App.css
git commit -m "feat: add dark scrollbar and Empty image adaption"
```

---

## 验证清单

- [ ] 启动前端（`npm run dev`），登录页背景为 `#0d0d0d`
- [ ] 登录后侧边栏深色，设备管理菜单项有翠绿左侧指示条
- [ ] 设备列表表格深色背景 + 细边框
- [ ] 输入框/下拉框背景 `#1a1a1a`
- [ ] Primary 按钮翠绿填充，Default 按钮透明底细边框
- [ ] 状态标签颜色正确（在线绿/离线灰/告警红）
- [ ] 页面滚动条为深色细条
- [ ] Empty 图片可辨识
- [ ] `npx tsc --noEmit` 零错误
