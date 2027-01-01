import { toMinutes } from "../parser/time";
import { Task } from "../types";

/**
 * Pure planning logic: how long tasks take, how full a day is, and which tasks keep being put off.
 * No DOM and no Obsidian API, so it is unit-testable.
 */

/** A task put off this many times is "stuck". */
export const STUCK_AFTER = 3;

export interface DayLoad {
	/** Minutes of open work. */
	open: number;
	/** Minutes of work finished that day. */
	done: number;
	/** Open tasks that have neither an estimate nor a time. */
	unestimated: number;
}

function isOpen(task: Task): boolean {
	return task.status.type === "todo" || task.status.type === "in_progress";
}

export function isStuck(task: Task): boolean {
	return isOpen(task) && task.postponed >= STUCK_AFTER;
}

/** Minutes a task takes: its time block, then its estimate, then the default length if only a start time is set. */
export function taskMinutes(task: Task, defaultDuration: number): number | undefined {
	if (task.time?.end) {
		const length = toMinutes(task.time.end) - toMinutes(task.time.start);
		if (length > 0) return length;
	}
	return task.estimate ?? (task.time ? defaultDuration : undefined);
}

/** The day whose capacity the task uses. Overdue work has to fit into today; finished work counts where it was done. */
function loadDay(task: Task, now: string): string | undefined {
	if (task.status.type === "done") return task.dates.done;
	if (!isOpen(task)) return undefined;
	const date = task.dates.due ?? task.dates.scheduled ?? task.dates.start;
	return date && date < now ? now : date;
}

/**
 * Work per day. A subtask is skipped when a parent counted on the same day already has a length:
 * the parent's estimate covers its parts.
 */
export function loadByDay(tasks: Task[], now: string, defaultDuration: number): Map<string, DayLoad> {
	const byId = new Map(tasks.map((x) => [x.id, x]));
	const out = new Map<string, DayLoad>();
	for (const task of tasks) {
		const day = loadDay(task, now);
		if (!day) continue;
		let covered = false;
		for (let p = task.parentId ? byId.get(task.parentId) : undefined; p; p = p.parentId ? byId.get(p.parentId) : undefined) {
			if (loadDay(p, now) === day && taskMinutes(p, defaultDuration) !== undefined) {
				covered = true;
				break;
			}
		}
		if (covered) continue;
		let load = out.get(day);
		if (!load) out.set(day, (load = { open: 0, done: 0, unestimated: 0 }));
		const minutes = taskMinutes(task, defaultDuration);
		if (isOpen(task)) {
			if (minutes === undefined) load.unestimated++;
			else load.open += minutes;
		} else {
			load.done += minutes ?? 0;
		}
	}
	return out;
}

/**
 * Whether a date change puts the task off: it was due today or earlier and is now due in the future.
 * Re-planning something that was not due yet does not count.
 */
export function isPostponement(before: string | undefined, after: string | undefined, now: string): boolean {
	return !!before && !!after && before <= now && after > now;
}
