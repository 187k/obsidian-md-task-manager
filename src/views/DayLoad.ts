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

/** The work of a day against its capacity, in words. */
export function renderLoadText(parent: HTMLElement, load: DayLoad, capacity: number): void {
	const total = load.open + load.done;
	const text = parent.createDiv({ cls: "mtm-load-text" });
	text.createSpan({ text: t("loadOf", { used: displayDuration(total), capacity: displayDuration(capacity) }) });
	if (total > capacity) text.createSpan({ cls: "mtm-load-over", text: t("loadOver", { n: displayDuration(total - capacity) }) });
	if (load.unestimated) text.createSpan({ cls: "mtm-muted", text: t("loadUnestimated", { n: load.unestimated }) });
}
