import { CommandOptions } from "@decorators/command.decorator";

export interface Candidate {
  value: string;
  description?: string;
}

const GLOBAL_FLAGS: Candidate[] = [
  { value: "--help", description: "Display help for command" },
  { value: "--version", description: "Output the version number" },
];

function startingWith(candidates: Candidate[], prefix: string): Candidate[] {
  return candidates.filter((c) => c.value.startsWith(prefix));
}

export function complete(words: string[], commands: Map<string, CommandOptions>): Candidate[] {
  const cur = words.length ? words[words.length - 1] : "";

  if (words.length <= 1) {
    if (cur.startsWith("-")) return startingWith(GLOBAL_FLAGS, cur);
    return startingWith(
      [...commands.values()].map((c) => ({ value: c.name, description: c.description })),
      cur
    ).sort((a, b) => (a.value < b.value ? -1 : a.value > b.value ? 1 : 0));
  }

  const command = commands.get(words[0]) ?? [...commands.values()].find((c) => c.alias === words[0]);
  if (!command) return [];

  const options = command.options ?? [];
  const prev = words[words.length - 2];
  if (!cur.startsWith("-")) {
    const flag = options.find((o) => `--${o.name}` === prev);
    if (flag) return (flag.choices ?? []).filter((v) => v.startsWith(cur)).map((value) => ({ value }));
  }

  const flags: Candidate[] = [
    ...options.map((o) => ({ value: `--${o.name}`, description: o.description })),
    { value: "--help", description: "Display help for command" },
  ];
  return startingWith(flags, cur).filter((f) => !words.slice(1, -1).includes(f.value));
}
