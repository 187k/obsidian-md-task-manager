# Contributing

## Reporting a bug

Include the Obsidian version, the plugin version, and the task line that goes wrong. Remove anything private from it first.

## Development

You need Node.js 22.13 or later.

```bash
cd "<vault>/.obsidian/plugins"
git clone https://github.com/187k/obsidian-md-task-manager.git md-task-manager
cd md-task-manager
npm install
npm run dev
```

Use a test vault: the plugin edits notes. With the [Hot Reload](https://github.com/pjeby/hot-reload) plugin it reloads after each build.

| Command | |
|---|---|
| `npm run dev` | Build and watch |
| `npm run build` | Type check and production build |
| `npm test` | Unit tests |
| `npm run lint` | ESLint with Obsidian's own rules |

CI runs lint, tests and the build on every pull request.

## Code layout

```text
src/
  main.ts        plugin lifecycle, commands
  defaults.ts    default settings and statuses
  settings.ts    settings tab; the same rows serve Obsidian 1.13+ and older versions
  moment.ts      Obsidian's Moment with its own type; import it from here
  i18n/          interface strings, one file per language
  parser/        task lines: reading and targeted edits
  services/
    TaskIndex    in-memory index, kept in sync with the vault
    TaskWriter   every write to a note
    query        lists, filters, sorting, grouping
    planning     day load and postponements
    calendarModel  calendar layout and moves
  views/         list, calendar, details, modals, embeds
tests/           run in Node with a small Obsidian stub
```

Some rules the code relies on:

- All writes go through `TaskWriter`, which checks that the line is still the one that was read.
- Fields that only this plugin knows go before other metadata (`setOwnField`). Tasks reads from the end of the line and stops at the first thing it does not know.
- No lookbehind in regular expressions. It breaks the plugin on iOS before 16.4.
- New interface text needs a string in every file in `src/i18n/`. The type checker finds missing ones, and the tests check placeholders.

## Translating

Corrections from native speakers are very welcome: edit the file of your language in `src/i18n/`, or its README in `docs/i18n/`. To add a language, copy `en.ts`, translate the values and register the file in `src/i18n/index.ts`.

## Releasing

1. Describe the changes in `CHANGELOG.md` under a heading with the new version, and commit.
2. Run `npm version minor` (or `patch`, `major`). It lints, tests, builds, updates the version files, commits and tags.
3. Run `git push --follow-tags`. The release workflow builds the plugin from the tag and publishes `main.js`, `manifest.json` and `styles.css`.

Tags have no `v` prefix. Obsidian needs the tag to equal the version in `manifest.json`.

Raise `minAppVersion` when using a newer Obsidian API. The linter reports such uses.
