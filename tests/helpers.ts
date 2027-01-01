import { App, TFile } from "obsidian";
import { buildParserConfig, parseFile } from "../src/parser/TaskParser";
import { TaskIndex } from "../src/services/TaskIndex";
import { TaskWriter } from "../src/services/TaskWriter";
import { DEFAULT_SETTINGS } from "../src/defaults";
import { Task, TaskManagerSettings } from "../src/types";

export const settings = (over: Partial<TaskManagerSettings> = {}): TaskManagerSettings => ({ ...DEFAULT_SETTINGS, ...over });
export const cfg = buildParserConfig(settings());

/** A one-note vault with the real index and writer on top. */
export async function vault(content: string, over: Partial<TaskManagerSettings> = {}) {
	const s = settings(over);
	const file = new (TFile as unknown as new (path: string) => TFile)("Note.md");
	const state = { content };
	const app = {
		vault: {
			getMarkdownFiles: () => [file],
			getAbstractFileByPath: (p: string) => (p === file.path ? file : null),
			cachedRead: async () => state.content,
			read: async () => state.content,
			process: async (_f: TFile, fn: (data: string) => string) => (state.content = fn(state.content)),
		},
		metadataCache: { getFileCache: () => null },
	} as unknown as App;
	const index = new TaskIndex(app, () => s);
	await index.refreshFile(file.path);
	const writer = new TaskWriter(app, index, () => s);
	return { state, index, writer, task: (line = 0): Task => index.get(`Note.md:${line}`)! };
}

export const parse = (content: string): Task[] => parseFile("Note.md", content, cfg);
