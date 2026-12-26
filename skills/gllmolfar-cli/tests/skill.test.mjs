// The version is written in several manifests and the skill names real commands: copies drift, so they are held together here.
// With GLLMOLFAR_BIN set to the program's bin.js, every command and flag of SKILL.md is looked for in its --help.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const root = new URL("../../../", import.meta.url), read = (p) => readFileSync(new URL(p, root), "utf8"), json = (p) => JSON.parse(read(p));
const skill = read("skills/gllmolfar-cli/SKILL.md"), { version } = json("skills/gllmolfar-cli/package.json");

test("one name and one version everywhere", () => {
  for (const p of ["plugin.json", "gemini-extension.json", ".claude-plugin/plugin.json"]) { assert.equal(json(p).version, version, p); assert.equal(json(p).name, "gllmolfar-cli", p); }
  for (const p of [".claude-plugin/marketplace.json", ".agents/plugins/marketplace.json"]) for (const x of json(p).plugins) assert.equal(x.version, version, p);
  assert.ok(skill.includes(`Version ${version}.`));
});
test("the frontmatter is what agents accept", () => {
  const [, head] = /^---\n([\s\S]*?)\n---\n/.exec(skill), description = /^description: (.*)$/m.exec(head)[1];
  assert.match(head, /^name: gllmolfar-cli$/m); assert.ok(description.length <= 1024, `${description.length} characters`); assert.doesNotMatch(description, /[<>]|: /);
});
test("the skill is written for the version of the program", { skip: !process.env.GLLMOLFAR_BIN }, () => {
  const v = spawnSync(process.execPath, [process.env.GLLMOLFAR_BIN, "--version"], { encoding: "utf8" }).stdout.trim();
  assert.ok(skill.includes(`Written for GLLmolfar CLI ${v}.`), `the program is ${v}`);
});
test("every check of the program is in the table, and the table names no other", { skip: !process.env.GLLMOLFAR_BIN }, () => {
  // an unknown name is refused with the list of all, before anything is asked of the site; twins cannot be used there
  const said = spawnSync(process.execPath, [process.env.GLLMOLFAR_BIN, "crawl", "http://127.0.0.1:9", "--quiet", "--fail-on", "zzz"], { encoding: "utf8", env: { ...process.env, NO_COLOR: "1" } }).stderr;
  const real = [...(/It takes (?:score:80, )?4xx, 5xx, noindex, ([a-z0-9, ]+)\./.exec(said)?.[1].split(", ") ?? []), "twins"].sort(); assert.ok(real.length > 15, said);
  const rows = skill.slice(skill.indexOf("| Check | Means |")).split("\n\n")[0].split("\n").slice(2), named = rows.flatMap((r) => [...r.split("|")[1].matchAll(/`([a-z0-9]+)`/g)].map((m) => m[1])).sort();
  assert.deepEqual(named, real);
});
test("every command and flag of the skill is known to the program", { skip: !process.env.GLLMOLFAR_BIN }, () => {
  const help = spawnSync(process.execPath, [process.env.GLLMOLFAR_BIN, "--help"], { encoding: "utf8", env: { ...process.env, NO_COLOR: "1" } }).stdout, code = [...skill.matchAll(/```sh\n([\s\S]*?)```/g)].map((m) => m[1]).join("\n");
  for (const [, c] of code.matchAll(/^gllmolfar (?:--on \S+ )?([a-z]+)/gm)) assert.match(help, new RegExp(`\\b${c}\\b`), c);
  // parsed by the program itself: an unknown flag is refused by name
  for (const f of new Set([...skill.matchAll(/ (--[a-z-]+)/g), ...skill.matchAll(/`(--[a-z-]+)/g)].map((m) => m[1]).filter((f) => f !== "--prefix"))) { const r = spawnSync(process.execPath, [process.env.GLLMOLFAR_BIN, "--help", f, "x"], { encoding: "utf8" }); assert.doesNotMatch(r.stderr, /Unknown option/, f); }
});
