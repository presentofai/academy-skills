#!/usr/bin/env node
// Builds dist/ from skills/. No dependencies. Needs node 18+ and the system `zip` tool.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const MCP_URL = 'https://presentofai.com/academy/mcp';
const NAME = 'present-of-ai-academy';

// 1. Validate every skill against the Agent Skills spec (agentskills.io/specification).
//    The description limit is 200 characters (Claude's custom skill upload limit).
const skills = readdirSync(join(root, 'skills')).filter((d) => statSync(join(root, 'skills', d)).isDirectory()).sort();
const problems = [];

// Strict YAML parse with a real parser (Ruby Psych, else PyYAML). Never a regex, never lenient.
const YAML_RUBY = 'require "yaml"; require "json"; puts JSON.generate(YAML.safe_load(STDIN.read))';
const YAML_PY = 'import sys,json,yaml; print(json.dumps(yaml.safe_load(sys.stdin.read)))';
function parseYaml(src) {
  const tries = [['ruby', ['-e', YAML_RUBY]], ['python3', ['-I', '-c', YAML_PY]]];
  let lastErr = 'no strict YAML parser found (need ruby or python3 with PyYAML)';
  for (const [cmd, args] of tries) {
    try {
      return JSON.parse(execFileSync(cmd, args, { input: src, stdio: ['pipe', 'pipe', 'pipe'] }).toString());
    } catch (e) {
      if (e.code === 'ENOENT') continue;
      lastErr = (e.stderr?.toString().trim().split('\n')[0]) || e.message;
      if (/ModuleNotFound|No module/.test(lastErr)) continue;
      return { __error: lastErr };
    }
  }
  return { __error: lastErr };
}

for (const s of skills) {
  const text = readFileSync(join(root, 'skills', s, 'SKILL.md'), 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) { problems.push(`${s}: no front matter`); continue; }
  const fm = parseYaml(m[1]);
  if (fm?.__error) { problems.push(`${s}: front matter is not valid YAML: ${fm.__error}`); continue; }
  if (!fm || typeof fm !== 'object') { problems.push(`${s}: front matter is not a mapping`); continue; }
  const desc = typeof fm.description === 'string' ? fm.description.trim() : '';
  if (fm.name !== s) problems.push(`${s}: name must equal folder`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s) || s.length > 64) problems.push(`${s}: bad name`);
  if (!desc || desc.length > 200) problems.push(`${s}: description missing or over 200 characters (${desc.length})`);
  if (fm.metadata) for (const [k, v] of Object.entries(fm.metadata)) if (typeof v !== 'string') problems.push(`${s}: metadata.${k} must be a string`);
  if (text.split('\n').length > 500) problems.push(`${s}: over 500 lines`);
}

// Dash check over every text file that ships (skills, references, README, GEMINI.md, JSON). LICENSE is the unmodified licence text.
const textFiles = [];
const walk = (dir) => {
  for (const e of readdirSync(dir)) {
    if (['.git', 'dist', 'node_modules', 'plugin'].includes(e) || e === '.DS_Store' || e === 'LICENSE') continue;
    const p = join(dir, e);
    if (statSync(p).isDirectory()) walk(p); else if (/\.(md|json|mjs|txt|toml)$/.test(e)) textFiles.push(p);
  }
};
walk(root);
for (const f of textFiles) {
  const body = readFileSync(f, 'utf8');
  if (/[\u2013\u2014]/.test(body)) problems.push(`${f.slice(root.length + 1)}: contains an em or en dash`);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

// Connector check: warn only. The skills work without the connector.
try {
  const r = await fetch(MCP_URL, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 'academy-skills-build', version: '1.0.0' } } }), signal: AbortSignal.timeout(8000) });
  if (r.ok) console.log(`Connector check: ${MCP_URL} answered initialize (HTTP ${r.status}).`);
  else console.warn(`WARNING: connector ${MCP_URL} answered HTTP ${r.status}. The skills work without it, but do not publish connector wording until it is live.`);
} catch (e) {
  console.warn(`WARNING: connector ${MCP_URL} did not answer (${e.message}). The skills work without it.`);
}

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
const zip = (cwd, out, ...items) => execFileSync('zip', ['-qrX', out, ...items, '-x', '*.DS_Store'], { cwd });
const copySkills = (to) => cpSync(join(root, 'skills'), to, { recursive: true });
const copyCommon = (to) => { cpSync(join(root, 'LICENSE'), join(to, 'LICENSE')); };

// 2. One ZIP per skill (folder at the ZIP root) for Claude and Gemini upload.
mkdirSync(join(dist, 'skill-zips'));
for (const s of skills) {
  zip(join(root, 'skills'), join(dist, 'skill-zips', `${s}.zip`), s);
}
// A single ZIP with all skills for people who want one file.
zip(join(root, 'skills'), join(dist, 'skill-zips', 'all-skills.zip'), ...skills);

// 3. Claude plugin bundle: .claude-plugin/plugin.json, skills/, .mcp.json
// The committed plugin/ folder at the repo root is the clean plugin (no scripts); the marketplace points at it.
const claude = join(root, 'plugin');
rmSync(claude, { recursive: true, force: true });
mkdirSync(join(claude, '.claude-plugin'), { recursive: true });
cpSync(join(root, '.claude-plugin', 'plugin.json'), join(claude, '.claude-plugin', 'plugin.json'));
cpSync(join(root, '.claude-plugin', 'icon.png'), join(claude, '.claude-plugin', 'icon.png'));
cpSync(join(root, '.mcp.json'), join(claude, '.mcp.json'));
copySkills(join(claude, 'skills'));
copyCommon(claude);
cpSync(join(root, 'README.md'), join(claude, 'README.md'));
zip(root, join(dist, `${NAME}-claude-plugin.zip`), 'plugin');

// 4. ChatGPT plugin bundle. Only fields confirmed on OpenAI's submission page are written.
//    The MCP config file shape is NOT confirmed, so the server URL goes in the notes file.
const gpt = join(dist, 'chatgpt-plugin', NAME);
mkdirSync(gpt, { recursive: true });
copySkills(join(gpt, 'skills'));
copyCommon(gpt);
writeFileSync(join(gpt, 'plugin.json'), JSON.stringify({
  $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
  name: NAME,
  extensions: { 'com.openai': { interface: {
    displayName: 'Present of AI Academy',
    shortDescription: 'Study and work skills with public lookups.',
    longDescription: 'Eight skills for checking sources, exploring careers by tasks, planning a term, reading a course AI rule, spotting scams, studying, checking drafts and removing private details before pasting.',
    developerName: 'Present of AI',
    category: 'Education'
  } } }
}, null, 2) + '\n');
writeFileSync(join(gpt, 'CHATGPT-NOTES.md'), `# ChatGPT plugin: draft, not submittable yet

Confirmed on OpenAI's submission page (developers.openai.com/apps-sdk/deploy/submission): plugin.json at the ZIP root, skills/<name>/SKILL.md, a root mcp.json for the MCP server, one MCP server per plugin, listing fields under extensions.com.openai.interface, and four URLs (website, support, privacy, terms) plus a demo recording and test cases for MCP plugins.

Not confirmed: the content format of mcp.json and the exact subkeys of the interface block. They were not shown on the pages read, so this bundle does not guess them.

MCP server to connect: ${MCP_URL}

Before submitting: check the current plugin reference on developers.openai.com, add mcp.json, icons, the four URLs and the test cases. Submission needs the owner's approval and a verified OpenAI organisation.
`);
zip(join(dist, 'chatgpt-plugin'), join(dist, `${NAME}-chatgpt-plugin-draft.zip`), NAME);

// 5. Gemini CLI extension: gemini-extension.json, GEMINI.md, skills/
const gem = join(dist, 'gemini-extension', NAME);
mkdirSync(gem, { recursive: true });
cpSync(join(root, 'gemini-extension.json'), join(gem, 'gemini-extension.json'));
cpSync(join(root, 'GEMINI.md'), join(gem, 'GEMINI.md'));
copySkills(join(gem, 'skills'));
copyCommon(gem);
zip(join(dist, 'gemini-extension'), join(dist, `${NAME}-gemini-extension.zip`), NAME);

// 6. GitHub Copilot and Codex: skills in .agents/skills (both read it) plus config snippets.
const gh = join(dist, 'copilot-codex');
mkdirSync(join(gh, '.agents'), { recursive: true });
copySkills(join(gh, '.agents', 'skills'));
copyCommon(gh);
writeFileSync(join(gh, 'vscode-mcp.json.snippet'), JSON.stringify({ servers: { poaiac: { type: 'http', url: MCP_URL } } }, null, 2) + '\n');
writeFileSync(join(gh, 'codex-config.toml.snippet'), `[mcp_servers.poaiac]\nurl = "${MCP_URL}"\n`);
writeFileSync(join(gh, 'NOTES.md'), `# GitHub Copilot and Codex

Skills: copy .agents/skills into your repository. Copilot and Codex both read it (docs.github.com agent skills page; Codex skills page on learn.chatgpt.com, checked 10 Dec 2026). For personal use put the folders in ~/.agents/skills. Each skill is a folder with SKILL.md.

MCP, VS Code and Copilot: save vscode-mcp.json.snippet as .vscode/mcp.json. VS Code's MCP reference lists "type" as required for a remote server.

MCP, Codex: codex-config.toml.snippet goes in ~/.codex/config.toml (confirmed on OpenAI's Codex MCP page).

Every skill works without the connector.
`);
zip(dist, join(dist, 'present-of-ai-academy-copilot-codex.zip'), 'copilot-codex');

console.log(`Built ${skills.length} skills into ${dist}`);
