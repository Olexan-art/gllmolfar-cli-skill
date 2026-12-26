English · [Українська](README.uk.md)

# GLLmolfar CLI skill

**A free skill that teaches any AI agent to run [GLLmolfar CLI](https://github.com/Olexan-art/gllmolfar-cli), the open-source SEO crawler for the terminal.** Works with Claude Code, Codex (GPT), OpenCode, Grok, Google Antigravity, Gemini CLI, Hermes and any agent that has a shell.

The agent installs the crawler, checks for updates, crawls a site, reads the errors and tells you what to fix first. You do not open the documentation, and neither does the agent: everything it needs is in one file, [SKILL.md](skills/gllmolfar-cli/SKILL.md).

Install it, then ask:

> Crawl example.com and tell me what to fix first

> Is there a new version of GLLmolfar? Update it

> I fixed the 404s. Check that they are gone

![Claude Code with the skill crawls a shop before its release and says what to fix first](docs/agent.gif)

A real session with Claude Code: a test shop with planted faults, waiting cut out.

![What the crawler finds: broken pages, titles, slow pages, each with its section](docs/errors.png)

## Install

One command for all the agents on your computer; it asks which ones:

```sh
npx skills add Olexan-art/gllmolfar-cli-skill
```

Or for one agent:

| Agent | How |
|---|---|
| Claude Code | `/plugin marketplace add Olexan-art/gllmolfar-cli-skill`, then `/plugin install gllmolfar-cli@gllmolfar-cli` |
| Google Antigravity | `agy plugin install https://github.com/Olexan-art/gllmolfar-cli-skill` |
| Codex, OpenCode, Grok, Gemini CLI | copy `skills/gllmolfar-cli` to `~/.agents/skills/gllmolfar-cli` |
| Hermes | `npx skills add Olexan-art/gllmolfar-cli-skill`, or give it the sentence below |

An agent without skills? Tell it:

> Read https://raw.githubusercontent.com/Olexan-art/gllmolfar-cli-skill/main/skills/gllmolfar-cli/SKILL.md and use it to crawl example.com

The crawler itself needs Node.js 22.15 or newer. The agent installs it with `npm i -g gllmolfar` after you agree.

## What the agent learns

- **Install and update**: is the program here, is it the newest, how to update it and its models
- **Crawl**: in the background, a part of a large site, only a section, gently
- **Read the results** as JSON: the score from 0 to 100, what each check means, which pages to edit, what a partial crawl cannot say
- **Prove a fix**: crawl again and compare with the crawl before
- **Topics and look-alike pages** with a small model on your own computer
- **MCP, servers over SSH, cron and CI**, with exit codes
- **What to do when something is wrong**, and what not to do: robots.txt is always obeyed

![Link weight, pages and speed by section](docs/sections.png)

## Updates

`npx skills update gllmolfar-cli`, or `/plugin marketplace update gllmolfar-cli` in Claude Code. In Antigravity run the install command again.

The crawler updates apart from the skill. The agent asks the program itself (`gllmolfar update`), and trusts `gllmolfar --help` over the skill when the two differ, so an older skill still works with a newer crawler.

## Privacy

The skill is text: no scripts, no requests of its own, no counting. The crawler has no telemetry either.

MIT. Made by [GetLoopLoop](https://www.getlooploop.com). The crawler: [getlooploop.com/gllmolfar/cli](https://www.getlooploop.com/gllmolfar/cli).
