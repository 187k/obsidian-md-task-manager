import { t } from "../i18n";
import { DayLoad } from "../services/planning";

/** "1h 30m" / "1 ч 30 мин" for display. Notes always store the language-neutral form. */
export function displayDuration(minutes: number): string {
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	const parts: string[] = [];
	if (h) parts.push(`${h}${t("hourShort")}`);
	if (m || !h) parts.push(`${m}${t("minuteShort")}`);
	return parts.join(" ");
}

export function isOverloaded(load: DayLoad, capacity: number): boolean {
	return capacity > 0 && load.open + load.done > capacity;
}

/** Short "4h 30m" label for day headers; the tooltip compares it with the capacity. */
export function renderLoadChip(parent: HTMLElement, load: DayLoad | undefined, capacity: number): HTMLElement | null {
	const total = load ? load.open + load.done : 0;
	if (!load || !total || capacity <= 0) return null;
	const chip = parent.createSpan({
		cls: "mtm-load-chip",
		text: displayDuration(total),
		attr: { "aria-label": t("loadOf", { used: displayDuration(total), capacity: displayDuration(capacity) }) },
	});
	chip.toggleClass("is-over", isOverloaded(load, capacity));
	return chip;
}

/** Bar with the done / open work of a day against its capacity, and a line that says it in words. */
export function renderLoadBar(parent: HTMLElement, load: DayLoad, capacity: number): void {
	const total = load.open + load.done;
	const scale = Math.max(total, capacity);
	const wrap = parent.createDiv({ cls: "mtm-load" });
	wrap.toggleClass("is-over", isOverloaded(load, capacity));
	const track = wrap.createDiv({
		cls: "mtm-load-track",
		attr: { role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(capacity), "aria-valuenow": String(total) },
	});
	const segment = (cls: string, minutes: number) => {
		if (minutes > 0) track.createDiv({ cls }).style.setProperty("--mtm-load-size", `${(minutes / scale) * 100}%`);
	};
	segment("mtm-load-done", load.done);
	segment("mtm-load-open", load.open);
	const text = wrap.createDiv({ cls: "mtm-load-text" });
	text.createSpan({ text: t("loadOf", { used: displayDuration(total), capacity: displayDuration(capacity) }) });
	if (total > capacity) text.createSpan({ cls: "mtm-load-over", text: t("loadOver", { n: displayDuration(total - capacity) }) });
	if (load.unestimated) text.createSpan({ cls: "mtm-muted", text: t("loadUnestimated", { n: load.unestimated }) });
}
