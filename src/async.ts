/** Wraps an async event handler for APIs that expect a callback returning nothing. Failures end up in the console. */
export function run<A extends unknown[]>(fn: (...args: A) => Promise<unknown>): (...args: A) => void {
	return (...args) => {
		fn(...args).catch((err) => console.error("[md-task-manager]", err));
	};
}
