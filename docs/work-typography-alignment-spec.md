# 参考网站字体审计与 Creato 映射规范

版本：Typography reference audit v4  
审计日期：2026-11-21（Asia/Shanghai）  
参考网站：[Lorenzo Bocchi](https://www.lorenzobocchi.com/)  
状态：方案 B Hero 已确认并应用；Section heading 与 Project title 已统一采用 Work 校准规范

## 1. 目标与冻结范围

本规范用于回答两个不同问题：

1. 参考站各类文字真实使用了什么字号、字重、字距、行高和颜色。
2. 改用 Creato Display 后，需要选择哪个字重和字距，才能接近参考站的整行宽度、密度和层级。

本轮仅建立两个页面级对比样本，不调整 Work。以下内容继续冻结：

- 作品文案、类别、编号、媒体与 Hover 动效。
- 15 个作品顺序和 `2-2-2-3-2-4` 布局。
- Header、Menu、Ask Mia AI、Spotlight Search 与 Footer。
- About、Travel、Photos、Tools 的现有样式，以及 Home/Awards 的内容、媒体、布局和共享控件。

## 2. 测量方法与证据等级

### 2.1 参考站浏览器实测

- 视口：`1388 × 713`
- 页面：参考站 `/work`
- 方法：读取浏览器 `getComputedStyle()`，记录字体家族、字号、字重、行高、字距和颜色。
- 跨页核对：Home、Work、About、Awards 的内容层级与共享角色。

### 2.2 Creato 字宽对比

使用同一文本、同一字号，分别测量：

- `Geist-Light.ttf`
- `CreatoDisplay-Light.otf`
- `CreatoDisplay-Regular.otf`
- `CreatoDisplay-Medium.otf`

所需 Creato 字距按以下公式计算：

```text
Creato tracking =
(Geist 原始行宽 + 字符间隙数 × 参考 tracking - Creato 原始行宽)
÷ 字符间隙数
```

此计算解决“整行几何宽度”问题。最终上线前仍需浏览器叠图确认字形黑度、字腔和实际断行；不得只看单个字符。

### 2.3 证据标记

- **实测**：来自参考站浏览器计算样式。
- **换算**：由实测比例映射到本地字号。
- **推荐**：结合用户已选择的 Creato Regular 与宽度比对得出，尚未实施。

## 3. 参考站字体与颜色系统

### 3.1 字体组合

参考站主要使用：

```css
font-family: GeistSans, "GeistSans Fallback", system-ui, sans-serif;
```

- 表现型标题与内容文字：Geist Sans Light，计算字重 `300`。
- 导航、按钮和功能控件：Geist Sans Regular，计算字重 `400`。
- 层级主要依靠字号、行高、字距、大小写和颜色，而不是频繁切换字体家族。

### 3.2 桌面实测参数

| 角色 | 参考实例 | 字号 | 字重 | 行高 | 字距 | 颜色 | 证据 |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| Hero | “Over one billion dollars raised” | `117.98px` | `300` | `100.283px` / `0.85` | `-4px` | `#1A1A1B` | 实测 |
| Eyebrow | “I WORK WITH VERY COOL PEOPLE” | `12px` | `300` | `14.4px` / `1.2` | `+1px` | `#B2B6B8` | 实测 |
| Card title | “Rumor”, “Séance”, “FleetGuru” | `48px` | `300` | `54.24px` / `1.13` | `-2px` | `#1A1A1B` | 实测 |
| Small body | 作品说明 | `14px` | `300` | `16.8px` / `1.2` | `normal` | `#1A1A1B` | 实测 |
| Large body | About 式大号叙述层级 | `32px` | `300` | `41.92px` / `1.31` | `normal` | `#1A1A1B` | 实测角色 |
| Secondary | 年份、来源、副标题 | `18px` | `300` | `21.6px` / `1.2` | `normal` | `#B2B6B8` | 实测角色 |
| UI control | Header、CTA、Menu | `16px` | `400` | `18.4px` / `1.15` | `normal` | 主色或反白 | 实测 |

### 3.3 字距逻辑

参考站不是统一扩大字距，而是按阅读距离使用三种相反策略：

1. 超大标题用 `-4px` 收紧，约为该实测字号的 `-0.0339em`。
2. 48px 卡片标题用 `-2px` 收紧，约 `-0.0417em`。
3. 12px 全大写 Eyebrow 用 `+1px` 展开，约 `0.0833em`。
4. 正文与按钮保持 `normal`，可读性由行高、列宽和留白承担。

因此，标题、正文和 Eyebrow 不能共用一个 `letter-spacing` token。

### 3.4 核心颜色

| Token | 参考值 | 用途 |
| --- | --- | --- |
| Primary ink | `#1A1A1B` | Hero、标题、正文、浅色背景按钮文字 |
| Page | `#FFFFFF` | 页面背景、反白文字 |
| Surface | `#F7F7F7` | 卡片与内容容器 |
| Muted | `#B2B6B8` | Eyebrow、年份、来源、次级状态 |
| Black | `#000000` | 少量强调与深色媒体 |

奖项内容还使用 Brown `#8B5E3C`、Gold `#F4B63F`、Magenta `#B03C7E`、Pink `#CC5A9E`、Green `#45A06A`、Teal `#3F8F78`、Blue `#2F55E4`、Violet `#4B2E8A`。这些颜色属于奖项或媒体内容，不是正文 token。

## 4. Creato 字重与字距比对

### 4.1 Hero：118px

测试文本：`Ideas made useful, memorable and alive.`  
参考目标：Geist Light 118px，并加入 `-4px` tracking 后的行宽 `2029.11px`。

| Creato 字重 | 原始行宽 | 匹配参考所需字距 | 使用当前 `+0.006em` 的宽度误差 |
| --- | ---: | ---: | ---: |
| Light 300 | `1993.02px` | `+0.950px` / `+0.0080em` | `-0.45%` |
| Regular 400 | `2062.05px` | `-0.867px` / `-0.0073em` | `+2.95%` |
| Medium 500 | `2112.91px` | `-2.205px` / `-0.0187em` | `+5.46%` |

结论：

- **几何宽度最接近**：Creato Light + `0.008em`。
- **保留用户指定的 Regular**：应改为约 `-0.007em`，而不是继续 `+0.006em`。
- Medium 需要过强负字距，黑度与密度都偏离参考，不推荐用于 Hero。

### 4.2 Section：80px

测试文本：`Fifteen projects. One evolving practice.`  
参考目标：沿用 Hero 的 `-0.034em` 密度比例，换算为 `-2.72px`；这是换算值，不冒充参考站独立实测值。

| Creato 字重 | 原始行宽 | 匹配参考所需字距 | 使用当前 `+0.004em` 的宽度误差 |
| --- | ---: | ---: | ---: |
| Light 300 | `1312.56px` | `+0.154px` / `+0.0019em` | `+0.49%` |
| Regular 400 | `1360.72px` | `-1.081px` / `-0.0135em` | `+4.14%` |
| Medium 500 | `1396.48px` | `-1.998px` / `-0.0250em` | `+6.86%` |

结论：

- 几何最接近为 Creato Light + `0.002em`。
- 使用用户指定的 Regular 时，推荐约 `-0.014em`。
- 当前 Regular + `0.004em` 明显比参考密度更宽。

### 4.3 Project title：42px

测试文本：`A Glimpse of Ming`  
参考目标：将参考站 48px / `-2px` 的比例换算到 42px，即 `-1.75px`。

| Creato 字重 | 原始行宽 | 匹配参考所需字距 | 使用当前 `+0.006em` 的宽度误差 |
| --- | ---: | ---: | ---: |
| Light 300 | `325.58px` | `-0.285px` / `-0.0068em` | `+2.68%` |
| Regular 400 | `335.54px` | `-0.907px` / `-0.0216em` | `+5.78%` |
| Medium 500 | `342.89px` | `-1.367px` / `-0.0325em` | `+8.07%` |

结论：

- 几何最接近为 Creato Light - `0.007em`。
- 保留 Regular 时，推荐 `-0.022em`。
- Medium 过重且需要过强收紧，不推荐用于作品标题。

### 4.4 Body：14px

测试文本：`A selection of films, spatial experiences, digital products and creative experiments.`  
参考目标：Geist Light 14px / normal tracking，行宽 `529.86px`。

| Creato 字重 | 原始行宽 | 匹配参考所需字距 | 使用当前 `+0.012em` 的宽度误差 |
| --- | ---: | ---: | ---: |
| Light 300 | `482.76px` | `+0.561px` / `+0.0400em` | `-6.23%` |
| Regular 400 | `500.91px` | `+0.345px` / `+0.0246em` | `-2.80%` |
| Medium 500 | `514.33px` | `+0.185px` / `+0.0132em` | `-0.27%` |

结论：

- Medium + `0.013em` 的行宽最接近，但视觉黑度高于参考，不建议只为宽度牺牲字重。
- 保留统一的 Regular 时，推荐 `0.025em`；这是宽度与黑度更平衡的方案。
- 当前 Regular + `0.012em` 仍比参考窄约 2.8%。

### 4.5 Eyebrow：12px 全大写

测试文本：`SELECTED PROJECTS`  
参考目标：Geist Light 12px + `1px` tracking，行宽 `138.99px`。

| Creato 字重 | 原始行宽 | 匹配参考所需字距 |
| --- | ---: | ---: |
| Light 300 | `119.48px` | `+1.219px` / `+0.1016em` |
| Regular 400 | `122.11px` | `+1.055px` / `+0.0879em` |
| Medium 500 | `124.16px` | `+0.927px` / `+0.0772em` |

结论：Creato Regular + `0.088em` 最适合与 Work 其他 Regular 角色组合；建议控制在 `0.084–0.092em`。

## 5. 推荐的 Creato 组合

### 5.1 方案 A：参考站几何最接近

| 角色 | 字体 | 字距 | 说明 |
| --- | --- | ---: | --- |
| Hero | Creato Light 300 | `+0.008em` | 整行宽度最接近参考 Hero |
| Section | Creato Light 300 | `+0.002em` | 最接近换算目标 |
| Project title | Creato Light 300 | `-0.007em` | 最接近参考卡片标题 |
| Body | Creato Regular 400 | `+0.025em` | 比 Light 更易读，黑度仍可控 |
| Eyebrow | Creato Regular 400 | `+0.088em` | 对应参考 `+1px` 的展开效果 |
| UI controls | Geist Sans Regular 400 | `normal` | 保持共享控件不变 |

优点：最接近参考站的轻盈和整行宽度。  
代价：标题与正文使用不同 Creato 字重，不符合此前“标题统一 Regular”的用户选择。

### 5.2 方案 B：保留用户已选 Regular，作为推荐实施方案

| 角色 | 字体 | 推荐字距 | 光学校准范围 | 行高 |
| --- | --- | ---: | ---: | ---: |
| Hero | Creato Regular 400 | `-0.007em` | `-0.010–-0.005em` | `0.88` |
| Section | Creato Regular 400 | `-0.014em` | `-0.016–-0.010em` | `0.96` |
| Project title | Creato Regular 400 | `-0.022em` | `-0.024–-0.018em` | `1.02` |
| Body | Creato Regular 400 | `+0.025em` | `+0.020–+0.028em` | `1.50` |
| Eyebrow | Creato Regular 400 | `+0.088em` | `+0.084–+0.092em` | `1.20` |
| UI controls | Geist Sans Regular 400 | `normal` | 不调整 | `1.15` |

这是当前建议采用的组合：保留用户已经指定的 Creato Regular，同时把标题从正字距改为小幅负字距，把正文和 Eyebrow 分别做适量正字距。

### 5.3 当前页面与推荐值的差异

| 角色 | 当前 CSS | 推荐 Regular 映射 | 状态 |
| --- | ---: | ---: | --- |
| Hero | `+0.006em` | `-0.007em` | 待用户确认后调整 |
| Section | `+0.004em` | `-0.014em` | 待用户确认后调整 |
| Project title | `+0.006em` | `-0.022em` | 待用户确认后调整 |
| Body | `+0.012em` | `+0.025em` | 待用户确认后调整 |
| Eyebrow | 未纳入 Work pilot | `+0.088em` | 待单独建立作用域 |

## 6. Work 页面实施选择器

仅在用户确认方案 B 后，才允许修改以下 Work 专属规则：

| 角色 | Selector |
| --- | --- |
| Hero | `.templateRoot:has(.workCaseGroups) .templateHero h1` |
| Section | `.templateRoot:has(.workCaseGroups) .templateSectionHead h2` |
| Project title | `.templateRoot:has(.workCaseGroups) .workCaseGroup .templateCardCopy h3` |
| Body | `.templateRoot:has(.workCaseGroups) .workCaseGroup .templateCardCopy > p:last-of-type` |

Work Footer 继续使用 Geist Sans，主标题保持 `300 / 0.9 / -0.06em`。不得让 Work 的 Creato 规则穿透到 Footer、Header 或其他页面。

## 7. 页面角色复用规则

| 页面 | 主要角色 | 复用原则 |
| --- | --- | --- |
| Home | Eyebrow、Hero、项目标题、CTA | 复用角色，不直接复制 Work 字号 |
| Work | Hero、Section、作品标题、描述 | 使用本规范的基准页 |
| About | Hero、32px 叙述、Reports | 长段落保持 normal/轻正字距与松行高 |
| Awards | Hero、证书名称、奖项、年份 | 名称主色；奖项和年份 Muted；不把证书颜色用于正文 |
| Travel / Photos | 标题、说明、卡片名称 | 按图片密度重新校准标题行长 |
| Tools | 工具名、说明、状态 | 优先保证小卡片内可读性，不套用 Hero 字距 |

## 8. 本地颜色差异

| 角色 | 本地 | 参考站 | 处理状态 |
| --- | --- | --- | --- |
| Ink | `#1A1A1B` | `#1A1A1B` | 已一致 |
| Page | `#FFFFFF` | `#FFFFFF` | 已一致 |
| Surface | `#F7F7F7` | `#F7F7F7` | 已一致 |
| Body | `#424344` | 多数正文 `#1A1A1B` | 暂不全局修改 |
| Muted | `#A8ACAE` | `#B2B6B8` | 暂不全局修改 |

Body 与 Muted 的差异需要单独视觉确认，不能与字体调整捆绑修改全局 token。

## 9. 视觉对齐规则

- Hero 以容器几何中心为准，不对单个字形手工位移。
- Section、媒体、类别、标题和描述共享同一内容左边界。
- 不使用 `transform: scaleX()` 拉伸字体。
- 不插入空格模拟字距。
- 标题的负字距只服务于大字号；正文不得继承。
- Eyebrow 的大正字距只用于小字号全大写文本。
- 英文正文用 `ch` 限制行长；断行优先通过容器宽度和字号控制。

## 10. 响应式与验收流程

1. `1388 × 713`：叠图比较整行宽度、基线、断行与容器边界。
2. `835 × 713`：检查标题换行、卡片列数与固定按钮遮挡。
3. `390 × 844`：检查 Hero 最小字号、长标题和横向溢出。
4. 先确认字体文件和字重，再调字号与行高，最后调字距。
5. 每个角色至少抽查一个长标题和一个短标题；不能只用 “Ideas made” 单句定标。
6. 验证 15 个作品标题和描述完整显示。
7. 验证 Footer、Header、Menu、Ask Mia AI 与 Hover 动效未改变。
8. 验证其他页面的计算字体、字重、字距、行高和内容保持原值。

## 11. 决策记录

- 参考站本身的标题是轻字重 + 负字距，不是粗字重 + 大正字距。
- Creato Light 最容易复刻参考站的几何宽度和轻盈感。
- 因用户已明确选择 Creato Regular，方案 B 用小幅负字距抵消 Regular 的额外宽度，作为推荐实施方案。
- 2026-11-21：用户确认保留方案 B Hero：Creato Regular 400、`line-height: 0.88`、`letter-spacing: -0.007em`。
- 2026-11-21：Section heading 全站统一到 Work 规范：Creato Regular 400、`line-height: 0.96`、`letter-spacing: +0.004em`。
- 2026-11-21：Project title 全站统一到 Work 规范：Creato Regular 400、`line-height: 1.02`、`letter-spacing: +0.006em`。
- Header、Menu、Ask Mia AI、Spotlight Search 与 Footer 继续排除在字体规范覆盖之外。
- Awards 的方案 A 对照覆盖已移除，不再作为运行时样式。
- 2026-11-21：共享 Template Footer 标题恢复 Creato Light 正体；邮箱文字继续使用 Creato Regular Italic。字号、行高和布局保持不变。
