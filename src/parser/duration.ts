/**
 * Durations as people type them: "45m", "1h", "1h30m", "1h 30m", "1.5h", "90" (minutes), "1ч 30м".
 * Returns whole minutes, or null when the text is not a duration.
 */
export function parseDuration(text: string): number | null {
	const s = text.trim().toLowerCase().replace(",", ".");
	if (!s) return null;
	const m = /^(?:(\d+(?:\.\d+)?)\s*(?:hours?|hrs?|h|часов|часа|час|ч))?\s*(?:(\d+)\s*(?:minutes?|mins?|m|минут|мин|м)?)?$/.exec(s);
	if (!m || (m[1] === undefined && m[2] === undefined)) return null;
	const total = Math.round(Number(m[1] ?? 0) * 60 + Number(m[2] ?? 0));
	return total > 0 && total <= 99 * 60 ? total : null;
}

/** Language-neutral form written to notes: "45m", "2h", "1h30m". */
export function serializeDuration(minutes: number): string {
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	return `${h ? `${h}h` : ""}${m || !h ? `${m}m` : ""}`;
}
