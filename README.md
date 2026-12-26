# Spec Board

**A board for the work you give Claude Code.**

Spec Board brings spec-driven development to Claude Code. You agree on a spec first: a Markdown file in your project that you see as a card. Claude builds from it, ticks off subtasks as it goes, and stops for your review before anything counts as done.

[Website](https://kingsleykbc.github.io/spec-board/) · [Getting started](docs/guide/getting-started.md) · [Safety](docs/guide/safety.md) · [Changelog](https://github.com/kingsleykbc/spec-board/blob/main/CHANGELOG.md)

## Install

You need [Claude Code](https://code.claude.com/docs) and Node.js 22 or later. In a terminal:

```
claude plugin install specboard --marketplace kingsleykbc/spec-board
```

Then open a Claude chat in your project folder, new or existing, and run:

```
/specboard:setup
```

Claude looks for plans you already have, asks a few short questions and shows you the specs it would make. Nothing is written until you say OK. Then the board opens in your browser.

On an older Claude Code, or if you'd rather install from a chat, see [Getting started](docs/guide/getting-started.md).

## What you get

- **See the whole project at a glance.** To-do, Doing, Review and Done, with urgency, categories and what's blocking what. Or a table of every spec.
- **Claude asks instead of guessing.** Decisions become questions on the card, and you answer them there.
- **You check the work before it's done.** Each card lists what to check and how. Pass it, or fail it with a reason and send it back to Claude.
- **A record of what happened.** Every subtask gets a log, with its commit, the pull request if there is one, and roughly how many tokens it used.
- **Room for big projects.** Group specs into milestones, or import plans from Spec Kit and OpenSpec.
- **Your files are the only source of truth.** There's no database and no account. Edit a spec on the board, in your editor or through Claude, and the others catch up within about a second.

Start work from the board with **Run with Claude**, or copy a command and paste it into your own chat.

## Before you run it on a repo you don't trust

A run isn't a sandbox: a project's own tests and git hooks run with your permissions. [Safety](docs/guide/safety.md) explains what a run can and can't do.

## Documentation

- [Getting started](docs/guide/getting-started.md): install, set up a project and run your first spec.
- [Using the board](docs/guide/using-the-board.md): views, Simple mode and the Overview.
- [Running a spec](docs/guide/running-specs.md): your chat or the background, tokens, sync and archiving.
- [Specs and questions](docs/guide/writing-specs.md): the file format, milestones, questions and To review.
- [Commands](docs/guide/commands.md): every Claude and terminal command.
- [Project setup](docs/guide/project-setup.md): what setup does, git, and using Spec Board without the plugin.
- [Safety](docs/guide/safety.md)
- [Troubleshooting](docs/guide/troubleshooting.md)
- [Updating and removing](docs/guide/updating-and-removing.md)
- [Questions and answers](docs/guide/faq.md)

The board shows these same pages: open the menu under the logo and choose **Documentation**.

## Contributing

Bug reports and ideas are welcome in [issues](https://github.com/kingsleykbc/spec-board/issues). To work on Spec Board itself, see [CONTRIBUTING.md](https://github.com/kingsleykbc/spec-board/blob/main/CONTRIBUTING.md).

## Licence

[MIT](https://github.com/kingsleykbc/spec-board/blob/main/LICENSE). Spec Board is an independent project, not affiliated with or endorsed by Anthropic.
