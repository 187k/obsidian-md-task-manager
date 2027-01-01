/** The few parts of the Obsidian API that the parser and services touch, for running them in Node. */
import momentLib from "moment";

export const moment = momentLib;
export class Events {
	trigger(): void {}
}
export class Notice {}
export class TFile {
	constructor(public path: string) {}
}
export const normalizePath = (path: string): string => path;
export const getLanguage = (): string => "en";
export const getAllTags = (): string[] => [];
export const debounce = (fn: () => unknown): (() => unknown) => fn;
