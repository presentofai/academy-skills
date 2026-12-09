# Present of AI Academy skills

Eight skills for study and work, written in the Agent Skills format (a folder with a SKILL.md file). Every skill works without the connector. The optional Present of AI Academy connector (poaiac) is live at https://presentofai.com/academy/mcp (docs: https://presentofai.com/academy/connector). The skills use it for public lookups from Crossref, PubMed, doi.org, Open Library, Wikiquote, and bundled O*NET and BLS data.

Licence: CC BY 4.0, attribution "Present of AI". Current install steps and updates: https://presentofai.com/academy

## What each skill does

| Skill | What it does | Connector tools it can use |
|---|---|---|
| source-checker | Looks up each reference, quotation or statistic in public records and logs it as found and matching, found but different, or not found | check_reference, check_reference_list, get_work_record, find_quote |
| field-scout | Explores a job by its official task list, compares a chatbot's list with it, asks four questions of a jobs headline | search_occupations, get_occupation_tasks, compare_task_list, get_occupation_outlook |
| semester-planner | Builds one dated table from course outlines, rechecks weekdays and counts, makes a calendar file | check_dates, build_calendar_file |
| course-rule-card | Quotes a course's AI rule word for word, fills a rule card, starts a process log, drafts a disclosure or a question to the instructor | get_template |
| scam-check | Ticks the signs of a scam, applies the one rule (confirm on a channel you already had), gives steps and the official place to report | check_scam_signs, lookup_official_contact, get_template |
| study-tutor | One question at a time, hint first, practice quizzes from Academy modules | list_academy_courses, get_academy_module, get_practice_quiz, check_quiz_answer |
| work-check | Compares a draft with its source for changed names, numbers, dates, promises and lost "not" words | none |
| strip-before-paste | Finds and covers private details before text is pasted anywhere | none |

## Privacy and honesty rules built into every skill

- Strip names, IDs, grades and other private data before any lookup.
- Never send a learner's drafts, syllabi or files to any tool. Comparisons happen in the chat.
- Students follow each course's AI rule. The skills never write graded work.
- Every skill has fallback steps for when the connector is missing.

## Build

```
node scripts/build.mjs
```

Needs Node 18 or later, the system `zip` command and `ruby` or `python3` with PyYAML for the strict YAML parse. The build also warns if the connector URL does not answer; that is only a warning. The script checks every skill against the Agent Skills rules (name equals folder, strict YAML front matter, description 200 characters or fewer, no dashes, under 500 lines), then writes dist/:

| Output | For |
|---|---|
| dist/skill-zips/<skill>.zip and all-skills.zip | Claude upload and Gemini app upload |
| dist/present-of-ai-academy-claude-plugin.zip | Claude plugin (skills plus .mcp.json) |
| dist/present-of-ai-academy-chatgpt-plugin-draft.zip | ChatGPT plugin draft (skills plus plugin.json; see its notes) |
| dist/present-of-ai-academy-gemini-extension.zip | Gemini CLI extension |
| dist/present-of-ai-academy-copilot-codex.zip | GitHub Copilot and Codex: .agents/skills and config snippets |

## Install, by platform (topic level)

- **Claude, one skill:** in Claude, open Plugins in the sidebar, then Add, then Upload plugin (older layout: Customize, Skills, Create skill, Upload a skill) and choose a ZIP from dist/skill-zips. Needs Code execution and file creation turned on in Settings, Capabilities.
- **Claude Code, plugin:** add the plugin folder from dist/claude-plugin, or once the repository is public: `/plugin install present-of-ai-academy --marketplace <owner>/<repo>` (the repository holds .claude-plugin/marketplace.json). Check it with `claude plugin validate`.
- **ChatGPT:** custom GPTs are being replaced by plugins. The ChatGPT bundle is a draft; submission needs the owner's approval and a verified organisation. Until then, paste a skill's text into a chat, or add the connector URL as a custom connector.
- **Gemini app:** upload a skill's SKILL.md in the web app or the Mac app. Zip upload was not confirmed.
- **Gemini CLI:** install the extension folder from dist/gemini-extension. Gemini CLI was replaced by Antigravity CLI on 18 June 2026 for unpaid and Google One users; these extension steps apply to Gemini CLI only.
- **GitHub Copilot and Codex:** copy .agents/skills into the repository (Copilot and Codex both read it), and add the connector snippets from dist/copilot-codex: vscode-mcp.json.snippet as .vscode/mcp.json, codex-config.toml.snippet in ~/.codex/config.toml.
- **Anything else:** open a skill's SKILL.md and paste it into the chat as instructions. Every skill works that way.

## Format details

Confirmed on maker pages (checked 10 Dec 2026):
- Claude: the skill ZIP holds the skill folder at its root. `.mcp.json` uses the `mcpServers` wrapper with `"type": "http"` and `url`. Skill descriptions are limited to 200 characters for upload.
- Gemini CLI: `httpUrl` is the streamable HTTP key.
- VS Code: a remote server needs `"type": "http"` under a top-level `servers` key in .vscode/mcp.json.
- Copilot and Codex both read skills from .agents/skills (repository) and ~/.agents/skills (personal). Codex MCP config is TOML in ~/.codex/config.toml.
- Agent Skills spec (name and description limits, optional fields) was read on agentskills.io on 10 Dec 2026.

Not confirmed:
- ChatGPT: the content format of mcp.json and the subkeys of the interface block.
- Gemini app: ZIP upload. Only SKILL.md upload is confirmed.

Nothing here has been tested on every platform yet. Treat each platform as not yet tested until its steps on presentofai.com/academy say otherwise.
