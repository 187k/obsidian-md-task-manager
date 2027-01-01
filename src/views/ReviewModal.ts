import { Modal, setIcon } from "obsidian";
import { t } from "../i18n";
import type TaskManagerPlugin from "../main";
import { addDays, daysFromToday, displayDate, today } from "../parser/dates";
import { isStuck, loadByDay } from "../services/planning";
import { effectiveDate, hideNestedSubtasks, isInbox, isOpen, sortTasks } from "../services/query";
import { basename } from "../services/TaskIndex";
import { Task } from "../types";
import { renderLoadText, displayDuration } from "./DayLoad";
import { DatePickerModal } from "./modals";
import { plainText, renderProjectMarker } from "./render";

const ESTIMATES = [15, 30, 60, 120];

interface Action {
	key: string;
	label: string;
	icon: string;
	cta?: boolean;
	run: (task: Task) => Promise<unknown>;
}

/**
 * "Plan my day": goes through overdue tasks, today's tasks and undated inbox tasks one at a time.
 * Every answer is written to the note right away, and the line on top says how full today gets.
 */
export class ReviewModal extends Modal {
	private queue: Task[];
	private pos = 0;
	private busy = false;

	constructor(private plugin: TaskManagerPlugin) {
		super(plugin.app);
		const { index, settings } = plugin;
		const now = today();
		const open = index.all().filter(isOpen);
		const due = open.filter((x) => (effectiveDate(x) ?? "9") <= now);
		const inbox = open.filter((x) => !effectiveDate(x) && isInbox(x, settings, index));
		this.queue = [...sortTasks(hideNestedSubtasks(due), "smart"), ...sortTasks(hideNestedSubtasks(inbox), "file")];
	}

	onOpen(): void {
		this.modalEl.addClass("mtm-review-modal");
		this.titleEl.setText(t("reviewDay"));
		this.modalEl.tabIndex = -1;
		this.modalEl.addEventListener("keydown", (e) => this.onKey(e));
		this.render();
		// Obsidian focuses the first button of a new modal; here Enter would then clear the estimate.
		window.setTimeout(() => this.modalEl.focus({ preventScroll: true }), 0);
	}

	onClose(): void {
		this.contentEl.empty();
	}

	// ---- queue --------------------------------------------------------------

	/** Finds a queued task again: lines move when an earlier answer adds a subtask or the next occurrence. */
	private resolve(task: Task): Task | undefined {
		const same = this.plugin.index.inFile(task.path).filter((x) => x.originalLine === task.originalLine);
		same.sort((a, b) => Math.abs(a.line - task.line) - Math.abs(b.line - task.line));
		return same[0];
	}

	private current(): Task | undefined {
		// A task that was deleted or edited elsewhere meanwhile is skipped.
		while (this.pos < this.queue.length) {
			const task = this.resolve(this.queue[this.pos]);
			if (task) return (this.queue[this.pos] = task);
			this.queue.splice(this.pos, 1);
		}
		return undefined;
	}

	/** Runs one edit at a time; the task keeps its line, so its new text is read back from the index. */
	private async edit(task: Task, run: (task: Task) => Promise<unknown>, advance: boolean): Promise<void> {
		if (this.busy) return;
		this.busy = true;
		try {
			if ((await run(task)) === false) return;
			const fresh = this.plugin.index.get(task.id);
			if (fresh) this.queue[this.pos] = fresh;
			if (advance) this.pos++;
		} finally {
			this.busy = false;
			this.render();
		}
	}

	private actions(): Action[] {
		const { writer, settings } = this.plugin;
		const now = today();
		const cancelled = settings.statuses.find((s) => s.type === "cancelled");
		const list: Action[] = [
			{ key: "1", label: t("today"), icon: "calendar-check", cta: true, run: async (x) => effectiveDate(x) === now || writer.reschedule(x, now) },
			{ key: "2", label: t("tomorrow"), icon: "sunrise", run: (x) => writer.reschedule(x, addDays(now, 1)) },
			{ key: "3", label: t("setDateNextWeek"), icon: "calendar-plus", run: (x) => writer.reschedule(x, addDays(now, 7)) },
			{ key: "4", label: t("setDatePick"), icon: "calendar-days", run: (x) => this.pickDate(x) },
			{ key: "5", label: t("noDate"), icon: "calendar-x", run: (x) => writer.reschedule(x, null) },
			{ key: "6", label: t("done"), icon: "check", run: (x) => writer.toggle([x]) },
		];
		if (cancelled) list.push({ key: "7", label: t("reviewDrop"), icon: "x", run: (x) => writer.setStatus([x], cancelled.symbol) });
		return list;
	}

	/** Resolves to false when the picker is closed without an answer, so the card stays. */
	private pickDate(task: Task): Promise<boolean> {
		return new Promise((done) => {
			const modal = new DatePickerModal(this.app, effectiveDate(task), (date) => {
				picked = true;
				void this.plugin.writer.reschedule(task, date).then(done, () => done(false));
			});
			let picked = false;
			const close = modal.onClose.bind(modal);
			modal.onClose = () => {
				close();
				if (!picked) done(false);
			};
			modal.open();
		});
	}

	private onKey(e: KeyboardEvent): void {
		if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).matches("input")) return;
		const task = this.current();
		const action = task && this.actions().find((a) => a.key === e.key);
		if (task && action) void this.edit(task, action.run, true);
		else if (task && e.key === "ArrowRight") this.go(1);
		else if (e.key === "ArrowLeft") this.go(-1);
		else return;
		e.preventDefault();
	}

	private go(delta: number): void {
		if (this.busy) return;
		this.pos = Math.max(0, Math.min(this.queue.length, this.pos + delta));
		this.render();
	}

	// ---- rendering ----------------------------------------------------------

	private render(): void {
		const { contentEl, plugin } = this;
		const { settings, index } = plugin;
		contentEl.empty();
		const task = this.current();

		if (settings.dailyCapacity > 0) {
			const load = loadByDay(index.all(), today(), settings.defaultDuration).get(today());
			renderLoadText(contentEl, load ?? { open: 0, done: 0, unestimated: 0 }, settings.dailyCapacity);
		}
		if (!task) {
			const end = contentEl.createDiv({ cls: "mtm-empty" });
			setIcon(end.createDiv({ cls: "mtm-empty-icon" }), "party-popper");
			end.createDiv({ text: t(this.queue.length ? "reviewFinished" : "reviewEmpty") });
			const close = end.createEl("button", { cls: "mod-cta mtm-review-close", text: t("close") });
			close.addEventListener("click", () => this.close());
			close.focus();
			return;
		}

		const card = contentEl.createDiv({ cls: "mtm-review-card" });
		card.createDiv({ cls: "mtm-review-progress", text: `${this.pos + 1} / ${this.queue.length}` });
		card.createDiv({ cls: "mtm-review-title", text: plainText(task.title) || "—" });
		const meta = card.createDiv({ cls: "mtm-review-meta" });
		const date = effectiveDate(task);
		const dateEl = meta.createSpan({ cls: "mtm-chip mtm-date" });
		dateEl.toggleClass("is-overdue", !!date && daysFromToday(date) < 0);
		setIcon(dateEl.createSpan(), "calendar");
		dateEl.createSpan({ text: date ? displayDate(date, settings.dateDisplayFormat) : t("noDate") });
		const source = meta.createSpan({ cls: "mtm-chip" });
		const project = index.projectOf(task.path);
		if (project) renderProjectMarker(source, settings, project);
		else setIcon(source.createSpan(), "file-text");
		source.createSpan({ text: basename(task.path) });
		for (const tag of task.tags) meta.createSpan({ cls: "mtm-chip", text: `#${tag}` });

		const est = card.createDiv({ cls: "mtm-review-estimates" });
		est.createSpan({ cls: "mtm-muted", text: t("estimate") });
		const values = task.estimate && !ESTIMATES.includes(task.estimate) ? [task.estimate, ...ESTIMATES].sort((a, b) => a - b) : ESTIMATES;
		for (const minutes of values) {
			const b = est.createEl("button", { cls: "mtm-review-estimate", text: displayDuration(minutes) });
			const active = task.estimate === minutes;
			b.toggleClass("is-active", active);
			b.setAttr("aria-pressed", String(active));
			b.addEventListener("click", () => void this.edit(task, (x) => plugin.writer.setEstimate([x], active ? null : minutes), false));
		}

		if (isStuck(task)) {
			const stuck = card.createDiv({ cls: "mtm-review-stuck" });
			stuck.createDiv({ text: t("reviewStuck", { n: task.postponed }) });
			const input = stuck.createEl("input", { type: "text", attr: { placeholder: t("reviewFirstStep") } });
			input.addEventListener("keydown", (e) => {
				const title = input.value.trim();
				if (e.key !== "Enter" || e.isComposing || !title) return;
				e.preventDefault();
				void this.edit(task, (x) => plugin.writer.addSubtask(x, title), false);
			});
		}
		const children = task.childIds.map((id) => index.get(id)).filter((x): x is Task => !!x && isOpen(x));
		if (children.length) {
			const list = card.createEl("ul", { cls: "mtm-review-subtasks" });
			for (const child of children) list.createEl("li", { text: plainText(child.title) });
		}

		const actions = contentEl.createDiv({ cls: "mtm-review-actions" });
		for (const a of this.actions()) {
			const b = actions.createEl("button", { cls: a.cta ? "mod-cta" : "" });
			setIcon(b.createSpan({ cls: "mtm-review-icon" }), a.icon);
			b.createSpan({ text: a.label });
			b.createEl("kbd", { text: a.key });
			b.addEventListener("click", () => void this.edit(task, a.run, true));
		}
		const nav = contentEl.createDiv({ cls: "mtm-review-nav" });
		const back = nav.createEl("button", { text: `← ${t("back")}` });
		back.disabled = this.pos === 0;
		back.addEventListener("click", () => this.go(-1));
		nav.createEl("button", { text: `${t("skip")} →` }).addEventListener("click", () => this.go(1));
		// Keep number keys working after the clicked button is gone.
		this.modalEl.focus({ preventScroll: true });
	}
}
