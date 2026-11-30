// Refreshes vendor/ with a packed build of icode-design-tokens at one commit.
// Usage: node scripts/vendor-tokens.mjs <commit-sha>
// The tokens repository is private, so CI installs this tarball rather than a
// git dependency. vendor/TOKENS_COMMIT records which commit it was built from.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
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
run("npm", ["pack", "--pack-destination", resolve("vendor")], dir);
writeFileSync("vendor/TOKENS_COMMIT", sha + "\n");
run("npm", ["install", "./vendor/icodenet-icode-design-tokens-0.1.0.tgz"]);
