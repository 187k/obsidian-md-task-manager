import { moment as obsidianMoment } from "obsidian";

type Unit = "day" | "days" | "week" | "weeks" | "month" | "months" | "year" | "years";

/** The parts of a Moment date that the plugin uses. */
export interface DateTime {
	add(amount: number, unit: Unit): DateTime;
	subtract(amount: number, unit: Unit): DateTime;
	startOf(unit: "day" | "month"): DateTime;
	endOf(unit: "day" | "month"): DateTime;
	diff(other: DateTime, unit: Unit): number;
	format(format?: string): string;
	isValid(): boolean;
	minutes(): number;
	hours(): number;
	/** 0 = Sunday. */
	day(): number;
	isoWeek(): number;
	month(): number;
	year(): number;
}

interface MomentFactory {
	(): DateTime;
	(input: string, format: string, strict?: boolean): DateTime;
}

/**
 * Obsidian's Moment with its own small type. The types of `obsidian` take Moment from a package that
 * is not resolved in every setup (the directory's review is one), and every call would be untyped there.
 */
export const moment = obsidianMoment as unknown as MomentFactory;
