import { App, PluginSettingTab, requireApiVersion, Setting, SettingDefinitionItem, setIcon } from "obsidian";
import { run } from "./async";
import { DEFAULT_STATUSES } from "./defaults";
import { LANGUAGE_NAMES, t } from "./i18n";
import type TaskManagerPlugin from "./main";
import { moment } from "./moment";
import { PRIORITIES_DESC, ROW_DISPLAY_KEYS, StatusType, TaskManagerSettings } from "./types";
import { homeSettingRows } from "./views/homeSettings";
import { belowSetting, renderRows, SettingRow, splitList } from "./views/settingItems";

interface SettingSection {
	/** Left out for the first section, as in Obsidian's own settings, and where the only row says it all. */
	heading?: string;
	rows: SettingRow[];
}

/** Text settings as [name, description, placeholder]. */
type TextInfo = [name: string, desc: string, placeholder?: string];

export class TaskManagerSettingTab extends PluginSettingTab {
	constructor(
		app: App,
		private plugin: TaskManagerPlugin,
	) {
		super(app, plugin);
	}

	/** Obsidian 1.13 and later. */
	getSettingDefinitions(): SettingDefinitionItem[] {
		return this.sections().map((s) => ({ type: "group", heading: s.heading, items: s.rows }));
	}

	/** Obsidian before 1.13: the same rows, drawn here. */
	display(): void {
		this.draw();
	}

	private draw(): void {
		this.containerEl.empty();
		for (const s of this.sections()) {
			if (s.heading) new Setting(this.containerEl).setName(s.heading).setHeading();
			renderRows(this.containerEl, s.rows);
		}
	}

	/** Redraws after rows were added, removed or translated. */
	private redraw(): void {
		if (requireApiVersion("1.13.0")) this.update();
		else this.draw();
	}

	private sections(): SettingSection[] {
		return [
			{ rows: this.generalRows() },
			{ heading: t("s_interface"), rows: this.interfaceRows() },
			{ heading: t("s_home"), rows: homeSettingRows(this.plugin) },
			{ heading: t("s_planning"), rows: this.planningRows() },
			{ heading: t("s_metadata"), rows: this.metadataRows() },
			{ heading: t("s_calendar"), rows: this.calendarRows() },
			{ rows: [this.statusesRow()] },
		];
	}

	// ---- sections -----------------------------------------------------------

	private generalRows(): SettingRow[] {
		const s = this.plugin.settings;
		return [
			{
				name: t("s_language"),
				desc: t("s_languageDesc"),
				render: (setting) =>
					void setting.addDropdown((d) =>
						d
							.addOptions({ auto: t("auto"), ...LANGUAGE_NAMES })
							.setValue(s.language)
							.onChange(async (v) => {
								s.language = v as TaskManagerSettings["language"];
								await this.plugin.saveSettings();
								this.plugin.relocalizeViews();
								this.redraw();
							}),
					),
			},
			this.text([t("s_inboxPath"), t("s_inboxPathDesc"), "Inbox.md"], s.inboxPath, (v) => {
				const path = v.trim() || "Inbox.md";
				s.inboxPath = path.endsWith(".md") ? path : `${path}.md`;
			}),
			this.toggle(t("s_untaggedInbox"), t("s_untaggedInboxDesc"), s.untaggedIsInbox, (v) => (s.untaggedIsInbox = v)),
			this.list([t("s_projectFolders"), t("s_projectFoldersDesc"), "02 - Projects"], s.projectFolders, (v) => (s.projectFolders = v), true),
			this.text([t("s_projectTag"), t("s_projectTagDesc"), "project"], s.projectTag, (v) => (s.projectTag = v.trim()), true),
			this.paths(t("s_manualProjects"), t("s_manualProjectsDesc"), () => s.manualProjects, t("remove"), (p) => this.plugin.removeProject(p)),
			this.paths(t("s_hiddenProjects"), t("s_hiddenProjectsDesc"), () => s.hiddenProjects, t("restore"), (p) => this.plugin.unhideProject(p)),
			this.list([t("s_exclude"), t("s_excludeDesc"), "Templates, Archive"], s.excludeFolders, (v) => (s.excludeFolders = v), true),
			this.text([t("s_globalFilter"), t("s_globalFilterDesc")], s.globalFilter, (v) => (s.globalFilter = v.trim()), true),
			this.list([t("s_pinned"), t("s_pinnedDesc"), "work/dev, personal"], s.pinnedTags, (v) => {
				s.pinnedTags = v.map((x) => x.replace(/^#/, ""));
			}),
		];
	}

	private interfaceRows(): SettingRow[] {
		const s = this.plugin.settings;
		return [
			{
				name: t("s_scale"),
				desc: t("s_scaleDesc"),
				render: (setting) => {
					// Obsidian 1.13 shows the value next to the slider by itself.
					const label = requireApiVersion("1.13.0") ? null : setting.controlEl.createSpan({ cls: "mtm-setting-value" });
					const showValue = () => label?.setText(`${Math.round(s.uiScale * 100)}%`);
					showValue();
					setting
						.addSlider((x) =>
							x
								.setLimits(70, 160, 10)
								.setValue(Math.round(s.uiScale * 100))
								.onChange(async (v) => {
									await this.plugin.setScale(v / 100);
									showValue();
								}),
						)
						.addExtraButton((b) =>
							b
								.setIcon("rotate-ccw")
								.setTooltip(t("zoomReset"))
								.onClick(async () => {
									await this.plugin.setScale(1);
									this.redraw();
								}),
						);
				},
			},
			this.toggle(t("s_openOnStartup"), t("s_openOnStartupDesc"), s.openOnStartup, (v) => (s.openOnStartup = v)),
		];
	}

	private planningRows(): SettingRow[] {
		const s = this.plugin.settings;
		return [
			this.text([t("s_capacity"), t("s_capacityDesc"), "6"], String(s.dailyCapacity / 60), (v) => {
				const hours = Number(v.trim().replace(",", "."));
				if (!v.trim() || !(hours >= 0 && hours <= 24)) return false;
				s.dailyCapacity = Math.round(hours * 60);
				return true;
			}),
			this.toggle(t("s_trackPostponed"), t("s_trackPostponedDesc"), s.trackPostponed, (v) => (s.trackPostponed = v)),
		];
	}

	private metadataRows(): SettingRow[] {
		const s = this.plugin.settings;
		return [
			{
				name: t("s_format"),
				desc: t("s_formatDesc"),
				render: (setting) =>
					void setting.addDropdown((d) =>
						d
							.addOptions({ tasks: t("s_formatTasks"), dataview: t("s_formatDataview") })
							.setValue(s.metadataFormat)
							.onChange(async (v) => {
								s.metadataFormat = v as TaskManagerSettings["metadataFormat"];
								await this.plugin.saveSettings();
							}),
					),
			},
			this.toggle(t("s_doneDate"), t("s_doneDateDesc"), s.setDoneDate, (v) => (s.setDoneDate = v)),
			this.toggle(t("s_createdDate"), t("s_createdDateDesc"), s.setCreatedDate, (v) => (s.setCreatedDate = v)),
			{
				name: t("s_dateFormat"),
				desc: t("s_dateFormatDesc"),
				render: (setting) => {
					const preview = setting.descEl.createSpan({ cls: "mtm-setting-preview" });
					const showPreview = () => preview.setText(` → ${moment().format(s.dateDisplayFormat)}`);
					showPreview();
					setting.addMomentFormat((m) =>
						m
							.setDefaultFormat("ddd D MMM")
							.setValue(s.dateDisplayFormat)
							.onChange(async (v) => {
								s.dateDisplayFormat = v || "ddd D MMM";
								showPreview();
								await this.plugin.saveSettings();
							}),
					);
				},
			},
			{ name: t("rowDisplay"), render: () => undefined },
			...ROW_DISPLAY_KEYS.map((key) => indent(this.toggle(t(`rowShow_${key}`), "", s.rowDisplay[key], (v) => (s.rowDisplay[key] = v)))),
			{ name: t("s_priorityKeywords"), desc: t("s_priorityKeywordsDesc"), render: () => undefined },
			...PRIORITIES_DESC.map((p) =>
				indent(this.text([t(`prio_${p}`), ""], s.priorityKeywords[p] ?? "", (v) => (s.priorityKeywords[p] = v), true)),
			),
		];
	}

	private calendarRows(): SettingRow[] {
		const s = this.plugin.settings;
		return [
			{
				name: t("s_weekStart"),
				render: (setting) =>
					void setting.addDropdown((d) =>
						d
							.addOptions({ "1": t("monday"), "0": t("sunday") })
							.setValue(String(s.weekStart))
							.onChange(async (v) => {
								s.weekStart = v === "0" ? 0 : 1;
								await this.plugin.saveSettings();
							}),
					),
			},
			this.text([t("s_defaultDuration"), t("s_defaultDurationDesc"), "60"], String(s.defaultDuration), (v) => {
				const minutes = parseInt(v, 10);
				if (!(minutes >= 15 && minutes <= 24 * 60)) return false;
				s.defaultDuration = minutes;
				return true;
			}),
		];
	}

	// ---- kinds of rows ------------------------------------------------------

	/** `set` stores the value, or returns false to leave the setting as it is. */
	private text([name, desc, placeholder = ""]: TextInfo, value: string, set: (v: string) => unknown, reindex = false): SettingRow {
		return {
			name,
			desc,
			render: (setting) =>
				void setting.addText((x) =>
					x
						.setPlaceholder(placeholder)
						.setValue(value)
						.onChange(async (v) => {
							if (set(v) !== false) await this.plugin.saveSettings(reindex);
						}),
				),
		};
	}

	private list(info: TextInfo, value: string[], set: (v: string[]) => void, reindex = false): SettingRow {
		return this.text(info, value.join(", "), (v) => void set(splitList(v)), reindex);
	}

	private toggle(name: string, desc: string, value: boolean, set: (v: boolean) => void): SettingRow {
		return {
			name,
			desc,
			render: (setting) =>
				void setting.addToggle((x) =>
					x.setValue(value).onChange(async (v) => {
						set(v);
						await this.plugin.saveSettings();
					}),
				),
		};
	}

	/** A read-only list of note paths with one action button per note. */
	private paths(name: string, desc: string, paths: () => string[], label: string, action: (path: string) => Promise<void>): SettingRow {
		return {
			name,
			desc,
			render: (setting) => {
				const list = belowSetting(setting, "mtm-path-list");
				if (!paths().length) list.createDiv({ cls: "mtm-path-empty", text: t("s_listEmpty") });
				for (const path of paths()) {
					const row = list.createDiv({ cls: "mtm-path-row" });
					row.createSpan({ text: path.replace(/\.md$/, "") });
					row.createEl("button", { text: label }).addEventListener(
						"click",
						run(async () => {
							await action(path);
							this.redraw();
						}),
					);
				}
			},
		};
	}

	private statusesRow(): SettingRow {
		return {
			name: t("s_statuses"),
			desc: t("s_statusesDesc"),
			render: (setting) => {
				this.renderStatuses(belowSetting(setting, "mtm-status-table"));
				setting
					.addButton((b) =>
						b.setButtonText(t("s_addStatus")).onClick(async () => {
							this.plugin.settings.statuses.push({ symbol: "", name: "", type: "todo", icon: "" });
							await this.plugin.saveSettings();
							this.redraw();
						}),
					)
					.addButton((b) =>
						b
							.setButtonText(t("s_resetStatuses"))
							.setClass("mod-warning")
							.onClick(async () => {
								this.plugin.settings.statuses = DEFAULT_STATUSES.map((x) => ({ ...x }));
								await this.plugin.saveSettings(true);
								this.redraw();
							}),
					);
			},
		};
	}

	private renderStatuses(wrap: HTMLElement): void {
		const s = this.plugin.settings;
		const save = () => this.plugin.saveSettings(true);
		const head = wrap.createDiv({ cls: "mtm-status-row mtm-status-head" });
		for (const k of ["s_symbol", "s_name", "s_type", "s_icon"] as const) head.createSpan({ text: t(k) });
		head.createSpan();

		s.statuses.forEach((status, i) => {
			const row = wrap.createDiv({ cls: "mtm-status-row" });

			const symbol = row.createEl("input", { type: "text", value: status.symbol, cls: "mtm-status-symbol" });
			symbol.maxLength = 1;
			symbol.addEventListener(
				"change",
				run(async () => {
					status.symbol = symbol.value.length ? symbol.value[0] : " ";
					await save();
				}),
			);

			const name = row.createEl("input", { type: "text", value: status.name });
			name.addEventListener(
				"change",
				run(async () => {
					status.name = name.value;
					await save();
				}),
			);

			const type = row.createEl("select", { cls: "dropdown" });
			for (const ty of ["todo", "in_progress", "done", "cancelled"] as const) {
				type.createEl("option", { value: ty, text: t(`type_${ty}`) });
			}
			type.value = status.type;
			type.addEventListener(
				"change",
				run(async () => {
					status.type = type.value as StatusType;
					await save();
				}),
			);

			const iconCell = row.createDiv({ cls: "mtm-status-icon-cell" });
			const icon = iconCell.createEl("input", { type: "text", value: status.icon, placeholder: "lucide id" });
			const iconPreview = iconCell.createSpan({ cls: "mtm-status-icon-preview" });
			const showIcon = () => {
				iconPreview.empty();
				if (status.icon) setIcon(iconPreview, status.icon);
			};
			showIcon();
			icon.addEventListener(
				"change",
				run(async () => {
					status.icon = icon.value.trim();
					showIcon();
					await save();
				}),
			);

			const del = row.createEl("button", { cls: "clickable-icon", attr: { "aria-label": t("remove") } });
			setIcon(del, "trash-2");
			del.addEventListener(
				"click",
				run(async () => {
					s.statuses.splice(i, 1);
					await save();
					this.redraw();
				}),
			);
		});
	}
}

function indent(row: SettingRow): SettingRow {
	return {
		...row,
		render: (setting) => {
			setting.setClass("mtm-setting-indent");
			row.render(setting);
		},
	};
}
