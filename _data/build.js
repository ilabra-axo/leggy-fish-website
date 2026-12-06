// Build identity. Builds are keyed by commit, so nothing here may depend on
// wall-clock time: the same commit must always produce the same files.
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function git(...args) {
  try {
    return execFileSync("git", args, { cwd: siteRoot, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
  } catch {
    return "";
  }
}

function commitFromGit() {
  // Only trust git when the site is the top of its own repository; otherwise
  // we would stamp the commit of whatever repo happens to contain this folder.
  if (path.resolve(git("rev-parse", "--show-toplevel") || "/") !== siteRoot) return "";
  return git("rev-parse", "HEAD");
}

const env = process.env.LEGGY_ENV === "preview" ? "preview" : "production";

export default {
  env,
  preview: env === "preview",
  // SOURCE_COMMIT: proposed reserved variable from the hosting service's build
  // executor. LEGGY_COMMIT: manual override. Otherwise the local checkout.
  commit: process.env.SOURCE_COMMIT || process.env.LEGGY_COMMIT || commitFromGit() || "uncommitted",
  // Shown on preview builds so nobody mistakes a preview for the live site.
  proposal: process.env.LEGGY_PROPOSAL_TITLE || "",
  proposalUrl: process.env.LEGGY_PROPOSAL_URL || "",
};
