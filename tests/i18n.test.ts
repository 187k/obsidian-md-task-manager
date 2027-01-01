import assert from "node:assert/strict";
import { test } from "node:test";
import { LANGUAGE_NAMES, Language, resolveLanguage, setLanguage, t } from "../src/i18n";
import { en, I18nKey } from "../src/i18n/en";
import { addDays, today } from "../src/parser/dates";
import { parseQuickAdd } from "../src/parser/quickAdd";
import { cfg } from "./helpers";

const keys = Object.keys(en) as I18nKey[];
const tokens = (s: string) => (s.match(/\{\w+\}|\[[\w ]+::[^\]]*\]|#task|✅|➕|📅|⏫|YYYY|10:00/g) ?? []).filter((x) => x !== "YYYY").sort();

test("every translation keeps placeholders, fields and examples", () => {
	for (const lang of Object.keys(LANGUAGE_NAMES) as Language[]) {
		setLanguage(lang);
		for (const key of keys) {
			assert.ok(t(key).trim(), `${lang}.${key} is empty`);
			assert.deepEqual(tokens(t(key)), tokens(en[key]), `${lang}.${key}`);
		}
	}
});

test("the word for tomorrow in the quick add hint works", () => {
	for (const lang of Object.keys(LANGUAGE_NAMES) as Language[]) {
		setLanguage(lang);
		const word = t("tomorrow").toLowerCase();
		assert.ok(t("addTaskPlaceholder").includes(word), lang);
		assert.equal(parseQuickAdd(`X ${word}`, cfg).due, addDays(today(), 1), lang);
	}
	setLanguage("en");
});

test("Obsidian language codes", () => {
	assert.equal(resolveLanguage("pt-BR"), "pt");
	assert.equal(resolveLanguage("zh"), "zh");
	assert.equal(resolveLanguage("nl"), "en");
});
