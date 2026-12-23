# Spec Board

A local board for the work you give Claude Code. Each piece of work is a spec: a plain Markdown file in your project that you see as a card. Claude builds from it, ticks off subtasks as it goes, and stops for your review before anything counts as done.

You need Node.js 22 or later. To install it, in a Claude Code chat:

```
/plugin install specboard --marketplace kingsleykbc/spec-board
```

Then open Claude Code in your project folder and run:

```
/specboard:setup
```

It looks for plans you already have, asks a few short questions, shows you the structure, and opens the board once you say OK.

- **Website:** https://kingsleykbc.github.io/spec-board/
- **Guide:** https://github.com/kingsleykbc/spec-board/tree/main/docs/guide
- **Safety, and what a run can do:** https://github.com/kingsleykbc/spec-board/blob/main/docs/guide/safety.md
- **Report a problem:** https://github.com/kingsleykbc/spec-board/issues

## What it runs

- `bin/specboard` is the board's local server and command line. It listens only on your own machine.
- One hook runs after Claude writes a file, to add an approximate token count to subtask logs. You can switch it off in the board's settings.
- Background runs start your own Claude Code, with only the actions you approved.

MIT licensed. The licences of the packages it includes are in `THIRD-PARTY-NOTICES.md`. Spec Board is an independent project, not affiliated with or endorsed by Anthropic.
