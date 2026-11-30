// Refreshes vendor/ with a packed build of icode-design-tokens at one commit.
// Usage: node scripts/vendor-tokens.mjs <commit-sha>
// The tokens repository is private, so CI installs this tarball rather than a
// git dependency. vendor/TOKENS_COMMIT records which commit it was built from.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const sha = process.argv[2];
if (!/^[0-9a-f]{40}$/.test(sha ?? "")) {
  console.error("Pass the full 40-character commit SHA of icode-design-tokens.");
  process.exit(1);
}
const dir = mkdtempSync(join(tmpdir(), "tokens-"));
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: "inherit" });
run("git", ["clone", "-q", "https://github.com/IcodeNet/icode-design-tokens", dir]);
run("git", ["checkout", "-q", sha], dir);
for (const old of readdirSync("vendor").filter((f) => f.endsWith(".tgz"))) rmSync(join("vendor", old));
run("npm", ["pack", "--pack-destination", resolve("vendor")], dir);
const tarball = readdirSync("vendor").find((f) => f.endsWith(".tgz"));
writeFileSync("vendor/TOKENS_COMMIT", sha + "\n");
run("npm", ["install", "./vendor/" + tarball]);
