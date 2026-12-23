# Getting started

Your first project on the board takes about five minutes.

## What you need

- [Claude Code](https://code.claude.com/docs), logged in
- Node.js 22 or later
- git, if you want a commit for each step of the work ([it's optional](project-setup.md#without-git))

## 1. Install the plugin

In a terminal:

```
claude plugin install specboard --marketplace kingsleykbc/spec-board
```

Or in a Claude Code chat:

```
/plugin install specboard --marketplace kingsleykbc/spec-board
```

If a Claude chat was already open, run `/reload-plugins` in it so it sees the new commands.

On a Claude Code version older than 2.1.275, install in two steps instead, in a chat: `/plugin marketplace add kingsleykbc/spec-board`, then `/plugin install specboard@spec-board`.

## 2. Set up your project

Open a Claude chat in your project folder, new or existing, and run:

```
/specboard:setup
```

Or just say what you want to build:

```
use spec-board to plan a project that lets customers book a time slot
```

Claude looks for plans you already have, asks a few short questions (say "skip" to take the suggested answer), and shows you the specs it would make. Nothing is written until you say OK. Then the board opens in your browser.

One question is about **background runs**. Say yes if you want the board's buttons to start Claude for you. If you say no, the buttons give you a command to paste into your chat instead.

## 3. Run your first spec

1. Click a card in **To-do** to open it. If it has a required question, answer it there.
2. Press **Run with Claude**. Or press **Copy run command** and paste the command into your chat.
3. Watch the card. It moves to **Doing**, and its subtasks tick off as Claude finishes them.
4. When it reaches **Review**, open it and go through **To review**. Press **Pass** or **Fail** on each check. If something failed, **Fix review issues** sends it back to Claude.
5. Happy with it? Move the card to **Done**. Only you can do that.

## 4. Add more work

```
/specboard:create-spec A page where customers can book a time slot
```

To open the board again later, ask Claude to "open the board" in your project folder.

## Next

- [Using the board](using-the-board.md): views, Simple mode, the Overview and the header.
- [Running a spec](running-specs.md): your chat or the background, tokens, and sync.
- [Specs and questions](writing-specs.md): what goes in a spec.
- [Troubleshooting](troubleshooting.md), if something doesn't work.
