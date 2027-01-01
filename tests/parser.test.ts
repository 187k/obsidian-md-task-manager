import assert from "node:assert/strict";
import { test } from "node:test";
import { parseDuration, serializeDuration } from "../src/parser/duration";
import { parseQuickAdd } from "../src/parser/quickAdd";
import { buildTaskLine, parseTaskLine, setDate, setEstimate, setPostponed, setTitle } from "../src/parser/TaskParser";
import { cfg, parse } from "./helpers";

test("durations", () => {
	const cases: [string, number | null][] = [
		["45m", 45], ["1h", 60], ["1h30m", 90], ["1h 30m", 90], ["1.5h", 90], ["1,5h", 90], ["90", 90], ["20 min", 20],
		["1ч 30м", 90], ["", null], ["abc", null], ["0m", null], ["h", null],
	];
	for (const [text, want] of cases) assert.equal(parseDuration(text), want, text);
	for (const m of [5, 60, 90, 600]) assert.equal(parseDuration(serializeDuration(m)), m);
});

test("titles drop metadata, including several tokens in a row", () => {
	const title = (body: string) => parseTaskLine(`- [ ] ${body}`, cfg)!.title;
	assert.equal(title("Write report #work #dev ⏫ 📅 2026-08-03"), "Write report");
	assert.equal(title("Ask #alice about [due:: 2026-08-03] the plan ^id1"), "Ask about the plan");
	assert.equal(title("10:00 - 11:30 Deep work 🔁 every week 📅 2026-08-03"), "Deep work");
	assert.equal(title("C# and issue a#b"), "C# and issue a#b");
});

test("setTitle keeps tags from the middle of the old text", () => {
	assert.equal(setTitle("- [ ] Ask #alice about it 📅 2026-08-03", "Call her"), "- [ ] Call her #alice 📅 2026-08-03");
	assert.equal(setTitle("- [ ] A [estimate:: 30m] 📅 2026-08-03", "B"), "- [ ] B [estimate:: 30m] 📅 2026-08-03");
});

test("own fields go before the metadata the Tasks plugin reads from the end", () => {
	const line = "- [ ] 10:00 Write #work ⏫ 📅 2026-08-03 ^id1";
	const withEstimate = setEstimate(line, 90);
	assert.equal(withEstimate, "- [ ] 10:00 Write [estimate:: 1h30m] #work ⏫ 📅 2026-08-03 ^id1");
	assert.equal(parseTaskLine(withEstimate, cfg)!.estimate, 90);
	assert.equal(setEstimate(setEstimate(line, 30), 45), setEstimate(line, 45));
	assert.equal(setEstimate(withEstimate, null), line);
	const both = setPostponed(withEstimate, 2);
	assert.equal(parseTaskLine(both, cfg)!.postponed, 2);
	assert.equal(parseTaskLine(both, cfg)!.estimate, 90);
	assert.equal(setPostponed(both, 0), withEstimate);
	assert.match(setDate(both, "due", "2026-09-01", cfg), /📅 2026-09-01 \^id1$/);
});

test("quick add understands an estimate", () => {
	const spec = parseQuickAdd("Report ~1h30m #work !high 2026-08-03", cfg);
	assert.equal(spec.estimate, 90);
	assert.equal(buildTaskLine(spec, cfg), "- [ ] Report [estimate:: 1h30m] #work ⏫ 📅 2026-08-03");
	assert.equal(parseQuickAdd("Costs ~ten euros", cfg).title, "Costs ~ten euros");
});

test("files: nesting, notes, code blocks", () => {
	const tasks = parse("# H\n- [ ] A\n\tnote\n\t- [ ] B\n```\n- [ ] code\n```\n- [x] C");
	assert.deepEqual(tasks.map((x) => x.title), ["A", "B", "C"]);
	assert.equal(tasks[1].parentId, tasks[0].id);
	assert.deepEqual(tasks[0].notes, ["note"]);
});
