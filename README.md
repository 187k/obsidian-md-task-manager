# Markdown Task Manager

[![Release](https://img.shields.io/github/v/release/187k/obsidian-md-task-manager)](https://github.com/187k/obsidian-md-task-manager/releases)
[![CI](https://github.com/187k/obsidian-md-task-manager/actions/workflows/ci.yml/badge.svg)](https://github.com/187k/obsidian-md-task-manager/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**English** · [简体中文](docs/i18n/README.zh.md) · [Español](docs/i18n/README.es.md) · [Deutsch](docs/i18n/README.de.md) · [Français](docs/i18n/README.fr.md) · [Português (Brasil)](docs/i18n/README.pt-BR.md) · [日本語](docs/i18n/README.ja.md) · [한국어](docs/i18n/README.ko.md) · [Italiano](docs/i18n/README.it.md) · [Русский](docs/i18n/README.ru.md)

A task manager for [Obsidian](https://obsidian.md) that works on the checkboxes you already have. It collects every `- [ ]` in your vault into lists and a calendar, and tells you when you have planned more than fits into a day.

Everything is stored in the task line itself. There is no database and no extra note per task, and the [Tasks](https://github.com/obsidian-tasks-group/obsidian-tasks) and Dataview syntax you use stays valid.

[User guide](docs/user-guide.md) · [Changelog](CHANGELOG.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/today-dark.png">
  <img alt="Today list and the details of a task" src="docs/images/today.png">
</picture>

## Planning that notices when a day is too full

Most task lists let you put twelve hours of work on a Tuesday without comment. This one adds it up.

- **Day load.** Give tasks an estimate (`~30m` in quick add) or a time block. Today, Upcoming and the calendar show the planned hours of each day and turn red when they exceed your daily capacity. Overdue work counts toward today, because that is when it has to be done.
- **Postponement counter.** When a task that is due today or overdue moves to a later day, the plugin counts it. After three times the task appears in the **Stuck** list.
- **Plan my day.** Go through overdue tasks, today's tasks and the undated inbox one card at a time. Keys `1`–`7` decide: today, tomorrow, next week, another date, no date, done, drop. The planned hours on top update as you go. Stuck tasks ask for the smallest first step and save it as a subtask.

![Plan my day: one task at a time, with the planned hours on top](docs/images/plan-day.png)

## Features

- **Lists:** Home, Inbox, Today, Upcoming, Stuck, All tasks, projects, pinned tags and a nested tag tree. Group, sort and filter each one.
- **Calendar:** month, week and day views. Drag tasks between days, drag edges to change length, or do it all from the keyboard.
- **Details panel:** status, priority, dates, time, estimate, recurrence, tags, description, nested subtasks and comments.
- **Quick add:** `Call the bank #finance !high ~15m tomorrow 15:00`
- **Projects:** any note can be a project, with its own icon and color. Attach more notes to it to see their tasks together.
- **Bulk edits:** select several tasks and change, move or complete them together.
- **Embeds:** a `task-manager` code block shows a live list inside any note.
- **Custom statuses:** any checkbox character, with its own type and Lucide icon.
- **Careful writes:** if a line changed on disk since it was read, the edit is refused rather than written to the wrong place.
- **10 languages:** English, Chinese, Spanish, German, French, Portuguese, Japanese, Korean, Italian and Russian.
- Works in light and dark themes and adapts to narrow panes.

![Calendar week with the load of each day](docs/images/calendar-week.png)

## Installation

Requires Obsidian 1.8.7 or later.

**From Obsidian**, once the plugin is listed in the community directory: **Settings → Community plugins → Browse**, search for *Markdown Task Manager*, then **Install** and **Enable**.

**With [BRAT](https://github.com/TfTHacker/obsidian42-brat):** run **BRAT: Add a beta plugin for testing** and enter `187k/obsidian-md-task-manager`.

**By hand:** download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/187k/obsidian-md-task-manager/releases/latest) into `<vault>/.obsidian/plugins/md-task-manager/`, then reload Obsidian and enable the plugin.

## Quick start

1. Run **Open task manager** from the command palette, or click the checklist icon in the ribbon.
2. In **Settings → Markdown Task Manager**, choose your inbox note and the folders that hold your projects.
3. Set **Daily capacity** to the hours you can really work on tasks. The default is 6.
4. Run **Plan my day**.

## Task syntax

```markdown
- [ ] Plain task
- [ ] Due date and priority ⏫ 📅 2026-08-03
- [ ] 09:30 - 11:00 Time block #work/dev 📅 2026-08-03
- [ ] Estimated task [estimate:: 1h30m] 📅 2026-08-03
- [ ] Conference 🛫 2026-08-03 📅 2026-08-05
- [ ] Report 🔁 every week 📅 2026-08-07
- [ ] Dataview style [due:: 2026-08-03] [priority:: high]
```

Both formats are always read; a setting decides which one is written. `estimate` and `postponed` are inline fields that Dataview can query. They are placed before dates and tags because Tasks reads a line from its end. The [user guide](docs/user-guide.md) covers the full syntax, keyboard shortcuts and settings.

## Privacy

The plugin works offline. It makes no network requests, collects no telemetry, needs no account and only accesses files in your vault.

It edits your notes when you change a task in its interface. Postponing a task also updates its `[postponed:: n]` field; turn this off under **Settings → Planning → Count postponements**.

## Contributing

Bug reports and ideas are welcome in [issues](https://github.com/187k/obsidian-md-task-manager/issues). To work on the code, see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
