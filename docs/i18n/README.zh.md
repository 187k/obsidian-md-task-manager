# Markdown Task Manager

[English](../../README.md) · **简体中文** · [Español](README.es.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Русский](README.ru.md)

在你已有的复选框之上工作的 [Obsidian](https://obsidian.md) 任务管理器。它把仓库中的每个 `- [ ]` 汇集到列表和日历中，并在一天的计划超出可用时间时提醒你。

所有内容都保存在任务所在的那一行。没有数据库，也不会为每个任务创建笔记。[Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) 和 Dataview 语法继续有效。

[用户指南（英文）](../user-guide.md) · [更新日志（英文）](../../CHANGELOG.md)

![](../images/today.png)

## 看得出一天是否太满的规划

- **每日负荷**：为任务添加预估时间（快速添加时输入 `~30m`）或时间段。“今天”、“即将到来”和日历会显示每天的计划时长，超出每日容量时以红色标出。逾期任务计入今天。
- **推迟计数**：今天到期或已逾期的任务被移到更晚的日期时，插件会计数。三次之后，任务会出现在**停滞**列表中。
- **规划我的一天**：逐张卡片处理逾期任务、今天的任务和收件箱中无日期的任务，用 `1`–`7` 键做决定。对于停滞的任务，它会询问最小的第一步。

![](../images/plan-day.png)

## 功能

- 列表：主页、收件箱、今天、即将到来、停滞、项目、置顶标签和标签树
- 月、周、日日历，支持拖放和键盘操作
- 详情面板：日期、时间、预估、重复、标签、描述、子任务和评论
- 任意笔记都可以成为项目，并有自己的图标和颜色
- 用 `task-manager` 代码块在笔记中显示实时列表
- 自定义状态和批量编辑
- 10 种界面语言，支持浅色和深色主题

![](../images/calendar-week.png)

## 安装

需要 Obsidian 1.8.7 或更高版本。

- **BRAT：**运行 **BRAT: Add a beta plugin for testing**，输入 `187k/obsidian-md-task-manager`。
- **手动：**从[最新版本](https://github.com/187k/obsidian-md-task-manager/releases/latest)下载 `main.js`、`manifest.json` 和 `styles.css`，放入 `<仓库>/.obsidian/plugins/md-task-manager/`，重新加载 Obsidian 并启用插件。

## 快速开始

1. 运行命令**打开任务管理器**。
2. 在设置中选择收件箱笔记和项目文件夹。
3. 设置**每日容量**：你每天真正能用于任务的小时数。
4. 运行**规划我的一天**。

## 隐私

插件离线工作：没有网络请求、遥测或账户，只访问你的仓库。推迟任务时会更新任务行中的 `[postponed:: n]` 字段；可以在设置中关闭。

## 许可证

[MIT](../../LICENSE)
