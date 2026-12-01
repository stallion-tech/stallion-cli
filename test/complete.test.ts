import test from "node:test";
import assert from "node:assert/strict";
import "reflect-metadata";
import { complete } from "@/completion/complete";
import { CommandOptions, getCommands } from "@decorators/command.decorator";
import "@/command-line/command.registry";

const commandList: CommandOptions[] = [
  {
    name: "list-bundles",
    description: "List bundles",
    alias: "lb",
    options: [
      { name: "platform", description: "Platform", choices: ["android", "ios"] },
      { name: "limit", description: "Max rows" },
    ],
  },
  { name: "list-releases", description: "List releases", alias: "lr" },
  { name: "login", description: "Log in", alias: "li" },
  { name: "whoami", description: "Who am I", alias: "w" },
];
const fixture = new Map<string, CommandOptions>(commandList.map((c): [string, CommandOptions] => [c.name, c]));

const values = (words: string[], map = fixture) => complete(words, map).map((c) => c.value);

test("empty word lists all command names sorted", () => {
  assert.deepEqual(values([""]), ["list-bundles", "list-releases", "login", "whoami"]);
});

test("empty words array behaves like empty word", () => {
  assert.deepEqual(values([]), ["list-bundles", "list-releases", "login", "whoami"]);
});

test("prefix lists only matching names", () => {
  assert.deepEqual(values(["l"]), ["list-bundles", "list-releases", "login"]);
});

test("unique prefix returns one candidate with description", () => {
  assert.deepEqual(complete(["w"], fixture), [{ value: "whoami", description: "Who am I" }]);
});

test("aliases are never listed at command position", () => {
  assert.ok(!values(["l"]).includes("lb"));
  assert.deepEqual(values(["lb"]), []);
});

test("alias resolves to its command's flags", () => {
  assert.deepEqual(values(["lb", "--"]), ["--platform", "--limit", "--help"]);
});

test("partial flag completes", () => {
  assert.deepEqual(values(["list-bundles", "--pl"]), ["--platform"]);
});

test("flags already used are excluded", () => {
  assert.deepEqual(values(["list-bundles", "--platform", "ios", "--"]), ["--limit", "--help"]);
});

test("empty word after command lists flags plus --help", () => {
  assert.deepEqual(values(["list-bundles", ""]), ["--platform", "--limit", "--help"]);
});

test("flag with choices completes all choices", () => {
  assert.deepEqual(values(["list-bundles", "--platform", ""]), ["android", "ios"]);
});

test("flag with choices filters by prefix", () => {
  assert.deepEqual(values(["list-bundles", "--platform", "i"]), ["ios"]);
});

test("value position of flag without choices returns nothing", () => {
  assert.deepEqual(values(["list-bundles", "--limit", ""]), []);
});

test("unknown command returns nothing", () => {
  assert.deepEqual(values(["nope", ""]), []);
});

test("dash at command position gives --help and --version", () => {
  assert.deepEqual(values(["-"]), ["--help", "--version"]);
});

test("real metadata: list-bundles --platform offers android and ios", () => {
  assert.deepEqual(values(["list-bundles", "--platform", ""], getCommands()), ["android", "ios"]);
});
