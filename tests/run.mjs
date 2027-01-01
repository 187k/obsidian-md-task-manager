// Bundles each test with the Obsidian stub and runs it with Node's test runner.
import { build } from "esbuild";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const out = mkdtempSync(join(tmpdir(), "mtm-tests-"));
let status = 1;
try {
	const entryPoints = readdirSync("tests").filter((f) => f.endsWith(".test.ts")).map((f) => join("tests", f));
	await build({
		entryPoints,
		outdir: out,
		outExtension: { ".js": ".cjs" },
		bundle: true,
		platform: "node",
		format: "cjs",
		sourcemap: "inline",
		logLevel: "warning",
		alias: { obsidian: resolve("tests/obsidian-stub.ts") },
	});
	const files = readdirSync(out).map((f) => join(out, f));
	status = spawnSync(process.execPath, ["--enable-source-maps", "--test", ...files], { stdio: "inherit" }).status ?? 1;
} finally {
	rmSync(out, { recursive: true, force: true });
}
process.exit(status);
