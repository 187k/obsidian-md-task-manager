import { getLanguage } from "obsidian";
import type { StatusDef } from "../types";
import { de } from "./de";
import { en, I18nKey, Strings } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { ja } from "./ja";
import { ko } from "./ko";
import { pt } from "./pt";
import { ru } from "./ru";
import { zh } from "./zh";

const STRINGS = { en, zh, es, de, fr, pt, ja, ko, it, ru };

export type Language = keyof typeof STRINGS;

/** Each language in its own words, for the language setting. */
export const LANGUAGE_NAMES: Record<Language, string> = {
	en: "English",
	zh: "简体中文",
	es: "Español",
	de: "Deutsch",
	fr: "Français",
	pt: "Português (Brasil)",
	ja: "日本語",
	ko: "한국어",
	it: "Italiano",
	ru: "Русский",
};

let current: Strings = en;

/** "pt-BR" → "pt"; languages without a translation fall back to English. */
export function resolveLanguage(code: string): Language {
	const base = code.toLowerCase().split("-")[0];
	return base in STRINGS ? (base as Language) : "en";
}

export function setLanguage(lang: "auto" | Language): void {
	current = STRINGS[resolveLanguage(lang === "auto" ? getLanguage() : lang)];
}

export function t(key: I18nKey, vars?: Record<string, string | number>): string {
	let s = current[key];
	if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
	return s;
}

const STATUS_KEYS: Record<string, I18nKey> = {
	"To do": "type_todo",
	"In progress": "type_in_progress",
	Review: "status_review",
	Important: "status_important",
	Rescheduled: "status_rescheduled",
	Done: "type_done",
	Cancelled: "type_cancelled",
};

/** Statuses keep the name from the settings; the default names are translated. */
export function statusName(status: StatusDef): string {
	const key = STATUS_KEYS[status.name];
	return key ? t(key) : status.name;
}
