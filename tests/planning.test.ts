import assert from "node:assert/strict";
import { test } from "node:test";
import { addDays, today } from "../src/parser/dates";
import { isPostponement, isStuck, loadByDay } from "../src/services/planning";
import { parse, vault } from "./helpers";

const now = today();
const tomorrow = addDays(now, 1);
const yesterday = addDays(now, -1);

test("day load: blocks, estimates, overdue and finished work", () => {
	const loads = loadByDay(
		parse(
			[
				`- [ ] 10:00 - 11:30 Block 📅 ${now}`,
				`- [ ] 15:00 Start only 📅 ${now}`,
				`- [ ] Late [estimate:: 30m] 📅 ${yesterday}`,
				`- [ ] No idea 📅 ${now}`,
				`- [x] Finished [estimate:: 1h] 📅 ${yesterday} ✅ ${now}`,
				`- [-] Cancelled [estimate:: 5h] 📅 ${now}`,
				`- [ ] Next [estimate:: 2h] 📅 ${tomorrow}`,
				`- [ ] Undated [estimate:: 2h]`,
			].join("\n"),
		),
		now,
		60,
	);
	assert.deepEqual(loads.get(now), { open: 90 + 60 + 30, done: 60, unestimated: 1 });
	assert.deepEqual(loads.get(tomorrow), { open: 120, done: 0, unestimated: 0 });
	assert.equal(loads.size, 2);
});

test("a parent's estimate covers its subtasks", () => {
	const load = (parent: string) =>
		loadByDay(parse(`- [ ] P ${parent} 📅 ${now}\n\t- [ ] A [estimate:: 30m] 📅 ${now}\n\t- [ ] B [estimate:: 1h] 📅 ${tomorrow}`), now, 60);
	assert.equal(load("[estimate:: 2h]").get(now)!.open, 120);
	assert.equal(load("[estimate:: 2h]").get(tomorrow)!.open, 60);
	assert.equal(load("").get(now)!.open, 30);
});

test("what counts as a postponement", () => {
	assert.ok(isPostponement(now, tomorrow, now));
	assert.ok(isPostponement(yesterday, tomorrow, now));
	assert.ok(!isPostponement(yesterday, now, now));
	assert.ok(!isPostponement(tomorrow, addDays(now, 5), now));
	assert.ok(!isPostponement(undefined, tomorrow, now));
	assert.ok(!isPostponement(now, undefined, now));
});

test("rescheduling counts up until the task is stuck", async () => {
	const v = await vault(`- [ ] Taxes 📅 ${now}\n`);
	for (let i = 1; i <= 3; i++) {
		await v.writer.reschedule(v.task(), now);
		await v.writer.reschedule(v.task(), tomorrow);
		assert.equal(v.state.content, `- [ ] Taxes [postponed:: ${i}] 📅 ${tomorrow}\n`);
	}
	assert.ok(isStuck(v.task()));
	await v.writer.resetPostponed([v.task()]);
	assert.equal(v.state.content, `- [ ] Taxes 📅 ${tomorrow}\n`);
});

test("counting can be turned off", async () => {
	const v = await vault(`- [ ] Taxes 📅 ${now}\n`, { trackPostponed: false });
	await v.writer.setDate([v.task()], "due", tomorrow);
	assert.equal(v.state.content, `- [ ] Taxes 📅 ${tomorrow}\n`);
});

test("reschedule moves the date the task is planned by", async () => {
	const v = await vault(`- [ ] A ⏳ ${tomorrow}\n`);
	await v.writer.reschedule(v.task(), now);
	assert.equal(v.state.content, `- [ ] A ⏳ ${now}\n`);
	await v.writer.reschedule(v.task(), null);
	assert.equal(v.state.content, "- [ ] A\n");
});

test("the next occurrence keeps the estimate but not the counter", async () => {
	const v = await vault(`- [ ] Water [estimate:: 15m] [postponed:: 4] 🔁 every day 📅 ${now}\r\n- [ ] Other\r\n`);
	await v.writer.toggle([v.task()]);
	assert.equal(
		v.state.content,
		`- [ ] Water [estimate:: 15m] 🔁 every day 📅 ${tomorrow}\r\n- [x] Water [estimate:: 15m] [postponed:: 4] 🔁 every day 📅 ${now} ✅ ${now}\r\n- [ ] Other\r\n`,
	);
});

test("a write is refused when the line changed on disk", async () => {
	const v = await vault("- [ ] A\n- [ ] B\n");
	const task = v.task();
	v.state.content = "- [ ] Changed\n- [ ] B\n";
	assert.equal(await v.writer.setEstimate([task], 30), false);
	assert.equal(v.state.content, "- [ ] Changed\n- [ ] B\n");
});
