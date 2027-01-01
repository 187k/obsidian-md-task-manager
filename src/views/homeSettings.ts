import { t } from "../i18n";
import type TaskManagerPlugin from "../main";
import { priorityLabel } from "../services/query";
import { basename } from "../services/TaskIndex";
import { HomeDateScope, Priority, PRIORITIES_DESC, SMART_LISTS, SmartList } from "../types";
import { renderChecks, SettingRow, splitList } from "./settingItems";

/**
 * Controls for the "Home" list and the start screen. Shared by the settings tab and the modal
 * opened from the Home header; every change is saved right away.
 */
export function homeSettingRows(plugin: TaskManagerPlugin): SettingRow[] {
	const s = plugin.settings;
	const home = s.home;
	const save = () => plugin.saveSettings();
	return [
		{
			name: t("s_startScreen"),
			desc: t("s_startScreenDesc"),
			render: (setting) =>
				void setting.addDropdown((d) => {
					for (const l of SMART_LISTS) d.addOption(l, t(l));
					d.setValue(s.startScreen).onChange(async (v) => {
						s.startScreen = v as SmartList;
						await save();
					});
				}),
		},
		{
			name: t("s_homeDates"),
			desc: t("s_homeDatesDesc"),
			render: (setting) =>
				void setting.addDropdown((d) => {
					for (const k of ["any", "today", "week", "dated", "undated"] as const) d.addOption(k, t(`home_${k}`));
					d.setValue(home.dateScope).onChange(async (v) => {
						home.dateScope = v as HomeDateScope;
						await save();
					});
				}),
		},
		{
			name: t("s_homePriority"),
			render: (setting) =>
				void setting.addDropdown((d) => {
					for (const p of [...PRIORITIES_DESC].reverse()) {
						d.addOption(String(p), p === Priority.Lowest ? t("anyPriority") : `≥ ${priorityLabel(p)}`);
					}
					d.setValue(String(home.minPriority)).onChange(async (v) => {
						home.minPriority = Number(v);
						await save();
					});
				}),
		},
		{
			name: t("s_homeTags"),
			desc: t("s_homeTagsDesc"),
			render: (setting) =>
				void setting.addText((x) =>
					x
						.setPlaceholder("work, personal")
						.setValue(home.tags.join(", "))
						.onChange(async (v) => {
							home.tags = splitList(v)
								.map((tag) => tag.replace(/^#/, ""))
								.filter(Boolean);
							await save();
						}),
				),
		},
		{
			name: t("s_homeProjects"),
			desc: t("s_homeProjectsDesc"),
			render: (setting) =>
				renderChecks(
					setting,
					plugin.index.allProjects().map((path) => ({
						label: basename(path),
						checked: home.projects.includes(path),
						onChange: (on) => {
							home.projects = on ? [...home.projects, path] : home.projects.filter((p) => p !== path);
							return save();
						},
					})),
					t("s_listEmpty"),
				),
		},
		{
			name: t("s_homeInbox"),
			desc: t("s_homeInboxDesc"),
			render: (setting) =>
				void setting.addToggle((x) =>
					x.setValue(home.includeInbox).onChange(async (v) => {
						home.includeInbox = v;
						await save();
					}),
				),
		},
		{
			name: t("s_sidebarLists"),
			desc: t("s_sidebarListsDesc"),
			render: (setting) =>
				renderChecks(
					setting,
					SMART_LISTS.map((l) => ({
						label: t(l),
						checked: !s.hiddenSmartLists.includes(l),
						onChange: (on) => {
							s.hiddenSmartLists = on ? s.hiddenSmartLists.filter((x) => x !== l) : [...s.hiddenSmartLists, l];
							return save();
						},
					})),
					t("s_listEmpty"),
				),
		},
	];
}
