import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";

const root = path.resolve(__dirname, "..");

test("__complete does not delete stallion-temp files in cwd", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "stallion-entry-"));
  const tmpFile = path.join(tmpDir, "stallion-temp-1.zip");
  fs.writeFileSync(tmpFile, "");
  try {
    const res = spawnSync(
      process.execPath,
      [
        "-r",
        require.resolve("ts-node/register"),
        "-r",
        require.resolve("tsconfig-paths/register"),
        path.join(root, "src/index.ts"),
        "__complete",
        "l",
      ],
      {
        cwd: tmpDir,
        encoding: "utf8",
        env: { ...process.env, TS_NODE_PROJECT: path.join(root, "tsconfig.json") },
      }
    );
    assert.equal(res.status, 0, res.stderr);
    assert.match(res.stdout, /login/);
    assert.ok(fs.existsSync(tmpFile), "temp file was deleted");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
