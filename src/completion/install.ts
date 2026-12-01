import { appendFileSync, existsSync, readFileSync } from "fs";
import { homedir } from "os";
import { basename, join } from "path";
import { ui } from "@/ui";

export function installCompletion(): void {
  const shell = basename(process.env.SHELL ?? "");
  let rc: string;
  if (shell === "zsh") {
    rc = join(process.env.ZDOTDIR || homedir(), ".zshrc");
  } else if (shell === "bash") {
    rc = join(homedir(), process.platform === "darwin" ? ".bash_profile" : ".bashrc");
  } else {
    ui.status.fail(
      `Unsupported shell. Add manually: if command -v stallion >/dev/null; then eval "$(stallion completion zsh)"; fi (or bash)`,
    );
    process.exitCode = 1;
    return;
  }

  if (existsSync(rc) && readFileSync(rc, "utf8").includes("stallion completion")) {
    ui.status.info(`Completion already installed in ${rc}`);
    return;
  }
  appendFileSync(
    rc,
    `\n# stallion-cli completion\nif command -v stallion >/dev/null; then eval "$(stallion completion ${shell})"; fi\n`,
  );
  ui.status.ok(`Completion installed in ${rc}`);
  ui.hint(`Restart your shell or run: source ${rc}`);
}
