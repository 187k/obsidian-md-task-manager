# User guide

- [Lists](#lists)
- [Quick add](#quick-add)
- [Planning](#planning)
- [Calendar](#calendar)
- [Projects](#projects)
- [Task list inside a note](#task-list-inside-a-note)
- [Task syntax](#task-syntax)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Commands](#commands)
- [Settings](#settings)
- [Troubleshooting](#troubleshooting)

## Lists

| List | Shows |
|---|---|
| Home | Whatever you choose: a date range, minimum priority, tags and projects. Use the sliders button next to it. |
| Inbox | Tasks without tags in the inbox note. Optionally, every task without tags, date or project. |
| Today | Tasks due today and overdue tasks. |
| Upcoming | Tasks dated after today, grouped by day. |
| Stuck | Open tasks you have put off three times or more. Only visible while there are any. |
| All tasks | Everything. |

A task belongs to the day of its due date, or its scheduled date, or its start date, in that order.

Click the checkbox to complete a task. Right-click it for status and priority. Right-click the row for everything else. Hold `Ctrl`/`Cmd` or `Shift` while clicking to select several tasks.

Drag tasks onto a tag, a project, Inbox, Today or Upcoming to tag, move or date them. Drag a tag onto a task to add it.

The arrows button sets grouping, sorting and what each row shows. The funnel button opens the filters. Each list remembers its own grouping and sorting.

## Quick add

Type a task in the field under a list, or run **Quick add task** from anywhere.

```text
Call the bank #finance !high ~15m tomorrow 15:00
```

| Token | Meaning |
|---|---|
| `#tag` | Tag |
| `!high`, `!1`–`!5` | Priority, where `!1` is the highest |
| `~15m`, `~1h30m` | Estimate |
| `today`, `tomorrow`, `mon`–`sun`, `2026-08-03` | Due date |
| `15:00`, `15:00-16:30` | Time |

The words for today and tomorrow work in every interface language, for example `mañana` or `明天`. Russian weekdays such as `пн` work too. The rest is the title.

## Planning

### Estimates

Set an estimate with `~30m` in quick add, in the details panel, or with the buttons in **Plan my day**. You can type `45m`, `1h`, `1h 30m`, `1.5h` or plain minutes.

### Day load

The load of a day is the sum of its tasks:

1. A time block such as `09:30 - 11:00` counts with its length.
2. Otherwise the estimate counts.
3. A task with only a start time counts with the default duration from the settings.
4. Other tasks count as "without an estimate" and are listed separately.

Overdue tasks count toward today. Tasks completed today stay in the total, which needs the **Add done date** setting. If a parent and its subtask are on the same day and the parent has a length, only the parent counts.

A multi-day task counts in full on its due date.

Days above your **Daily capacity** turn red. Set the capacity to `0` to hide the day load.

### Postponements

The counter goes up when a task that was due today or earlier is moved to a future day. These do not count:

- moving an overdue task to today;
- changing the date of a task that is not due yet;
- removing the date;
- changes made outside this plugin.

The counter is stored as `[postponed:: 2]`. Reset it with the cross next to **Put off** in the details panel. The next occurrence of a recurring task starts without it.

### Plan my day

Run the command, or click the sunrise button above a list. It goes through overdue tasks, today's tasks, and inbox tasks without a date. Every answer is saved to the note immediately.

| Key | Action |
|---|---|
| `1` | Today |
| `2` | Tomorrow |
| `3` | In a week |
| `4` | Pick a date |
| `5` | Remove the date |
| `6` | Done |
| `7` | Drop it (sets the cancelled status) |
| `←` `→` | Previous task, skip |
| `Esc` | Stop; answers so far are kept |

## Calendar

Switch to it with the icon on the left strip.

![Calendar month](images/calendar-month.png)

- Drag a task to another day, or into the hour grid to give it a time.
- Drag the bottom edge of a time block to change its length. Drag the side edge of an all-day task to stretch it over several days.
- Drag a time block up into the all-day row to remove its time.
- Double-click an empty day or hour to add a task there.

## Projects

A note is a project if it is in a project folder, has the project tag (or `type: project`) in its frontmatter, or was added with **+** in the sidebar. Your manual choice always wins over the rules.

Right-click a project to open its note, change its icon and color, attach other notes, or remove it from projects. Tasks of attached notes are listed in the project.

## Task list inside a note

````markdown
```task-manager
view: today
limit: 10
add: true
```
````

![Live lists inside a note](images/embed.png)

| Option | Values |
|---|---|
| `view` | `home`, `inbox`, `today`, `upcoming`, `stuck`, `all` |
| `project` | `[[Note]]`, instead of `view` |
| `tag` | `work`, instead of `view` |
| `limit` | Number of tasks, 20 by default |
| `title` | Heading of the block |
| `filter` | Only tasks containing this text |
| `completed` | `true` to include completed tasks |
| `add` | `true` to show a quick add field |

Put this block in the note that the [Homepage](https://github.com/mirnovov/obsidian-homepage) plugin opens to see your day when Obsidian starts. Without Homepage, turn on **Open on startup**.

## Task syntax

| | Tasks emoji | Dataview field |
|---|---|---|
| Due, scheduled, start | `📅` `⏳` `🛫` | `[due::]` `[scheduled::]` `[start::]` |
| Created, done, cancelled | `➕` `✅` `❌` | `[created::]` `[completion::]` `[cancelled::]` |
| Priority | `🔺` `⏫` `🔼` `🔽` `⏬` | `[priority:: high]` |
| Recurrence | `🔁 every week` | `[repeat:: every week]` |
| Time | `10:00` or `10:00 - 11:30` at the start of the text | the same |
| Estimate | `[estimate:: 1h30m]` | the same |
| Times put off | `[postponed:: 2]` | the same |

Supported recurrence rules: `every day`, `every 3 weeks`, `every month`, `every year`, `every weekday`, each optionally followed by `when done`. Other rules are kept in the line, but completing the task does not create the next one.

Descriptions and comments are indented lines under the task:

```markdown
- [ ] Task
	Description
	- 💬 2026-08-02 21:15 — comment
	- [ ] Subtask
```

Because the fields are ordinary inline fields, Dataview can query them:

````markdown
```dataview
TASK
WHERE !completed AND postponed >= 3
```
````

## Keyboard shortcuts

Assign hotkeys to commands in **Settings → Hotkeys**. The plugin sets none by default.

**List**

| Key | Action |
|---|---|
| `↑` `↓` or `k` `j` | Move the selection |
| `Shift` + `↑` `↓` | Extend the selection |
| `Space` or `x` | Complete |
| `Enter` | Open in the note |
| `Delete` | Delete |
| `Ctrl`/`Cmd` + `A` | Select all |
| `Esc` | Clear the selection |

**Calendar, with a task selected**

| Key | Action |
|---|---|
| `←` `→` | Move by a day |
| `↑` `↓` | Move by 15 minutes, or by a week in the month view |
| `Shift` + `←` `→` | Stretch or shrink over days |
| `Shift` + `↑` `↓` | Change the length |
| `Tab`, `Shift` + `Tab` | Next or previous task of the day |
| `Space` | Complete |
| `Enter` | Show details |
| `Delete` | Delete |

With nothing selected, `←` `→` change the period and `t` goes to today.

## Commands

| Command | |
|---|---|
| Open task manager | |
| Quick add task | Adds to the inbox |
| Plan my day | |
| Insert task list block | In the editor |
| Zoom in, zoom out, reset zoom | Also `Ctrl`/`Cmd` + mouse wheel over the task manager |
| Rebuild task index | |

## Settings

| Setting | What it does |
|---|---|
| Language | Interface language; follows Obsidian by default. Command names change after the plugin is reloaded |
| Inbox note | Where tasks without a project are added |
| Project folders, project tag | Which notes are projects |
| Excluded folders | Never scanned, for example templates and archives |
| Global filter | Only lines with this text are tasks, like the filter of the Tasks plugin |
| Daily capacity | Hours of planned work that fit into a day |
| Count postponements | Whether `[postponed:: n]` is written |
| Metadata format | How new values are written: emoji or Dataview fields |
| Default duration | Length of tasks with only a start time |
| Statuses | Checkbox characters, their type and icon |

## Troubleshooting

**A task is missing.** Check that its folder is not excluded and that the line contains the global filter, if one is set. Checkboxes in code blocks are ignored. Then run **Rebuild task index**.

**"The task changed on disk."** The line was edited somewhere else after the list was drawn. Nothing was written. Try again.

**A recurring task did not repeat.** It needs a date and one of the supported rules above.
