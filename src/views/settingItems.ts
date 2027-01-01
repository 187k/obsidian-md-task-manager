import { Setting } from "obsidian";

/**
 * One row of settings. The shape matches Obsidian's `SettingDefinitionRender`, so the same rows are
 * used by the declarative settings of Obsidian 1.13+, by older versions and by the plugin's own modals.
 */
export interface SettingRow {
	name: string;
	desc?: string;
	/** `false` keeps rows that are data, such as a list of notes, out of the settings search. */
	searchable?: boolean;
	render: (setting: Setting) => void;
}

/** Draws rows without the declarative API. */
export function renderRows(el: HTMLElement, rows: SettingRow[]): void {
	for (const row of rows) {
		const setting = new Setting(el).setName(row.name);
		if (row.desc) setting.setDesc(row.desc);
		row.render(setting);
	}
}

/**
 * A full-width area under the name and description of a row. Obsidian 1.13+ renders into the same
 * row again when the settings are updated, so the area of the previous render is replaced.
 */
export function belowSetting(setting: Setting, cls: string): HTMLElement {
	setting.settingEl.addClass("mtm-setting-wide");
	setting.settingEl.querySelector(`:scope > .${cls}`)?.remove();
	return setting.settingEl.createDiv({ cls });
}

export function splitList(text: string): string[] {
	return text
		.split(",")
		.map((x) => x.trim())
		.filter(Boolean);
}

/** Rounded checkboxes next to each other. */
export function renderChecks(
	setting: Setting,
	items: { label: string; checked: boolean; onChange: (checked: boolean) => Promise<unknown> }[],
	empty: string,
): void {
	const list = belowSetting(setting, "mtm-check-list");
	if (!items.length) list.createDiv({ cls: "mtm-path-empty", text: empty });
	for (const item of items) {
		const row = list.createEl("label", { cls: "mtm-check-row" });
		const box = row.createEl("input", { type: "checkbox" });
		box.checked = item.checked;
		row.toggleClass("is-checked", item.checked);
		row.createSpan({ text: item.label });
		box.addEventListener("change", () => {
			row.toggleClass("is-checked", box.checked);
			void item.onChange(box.checked);
		});
	}
}
