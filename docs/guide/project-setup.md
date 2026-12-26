# Project setup in detail

[Getting started](getting-started.md) is the short version. This page covers what `/specboard:setup` does, git, and using Spec Board without the plugin.

## What setup does

Setup treats anything you wrote with the command as notes about the project. It goes through these steps, one question at a time:

1. **Where.** Which folder. If it already has a `.specboard/` folder, it tells you and offers `/specboard:structure`, an import or a sync instead.
2. **Look first.** It searches the folder for plans you already have: Spec Kit, OpenSpec, or roadmap and plan documents.
3. **Import or start fresh.** If it found plans it asks which. If not, it starts from scratch.
4. **Setup questions.** What you're building, the stack, must-have features, design references, phases ([milestones](writing-specs.md#milestones)), tests and docs after each spec, commits, and whether to keep the specs in git. Each has a suggested answer, and "skip" takes it. Questions your request already answers are skipped.
5. **Preview.** It shows the specs it would make as a tree, and waits for your OK or changes. Nothing is written before that.
6. **Set up.** It creates `.specboard/` and writes the specs as drafts.
7. **Old plan files.** After an import it asks whether to keep them or move them to `.specboard/imported/`. It never deletes them, and warns you that deleting `.specboard` later deletes the moved files too.
8. **Background runs.** It shows the actions a background run may use, and asks whether to turn runs on. If you say no, the board still works, and gives you commands to copy instead (see [When Claude isn't connected](running-specs.md#when-claude-isnt-connected)).
9. **Finish.** It summarises what it did and opens the board in your browser.

The questions are short, and each has a suggested answer. Say "skip" to take the suggestion.

If Claude is in plan mode, it puts the tree in the plan and writes nothing until you approve it.

## Without git

Git is optional. Without a git repo, or with `commits: false` in `.specboard/config.md`, a run makes no commits. Each log lists the files changed instead of a commit. Sync still works. It just can't use the git history.

## .specboard and git

When the project has a git repo, setup asks **Keep the specs in git?** (suggested: yes). Your answer goes in `.specboard/config.md` as `specs_in_git`. Either way, Claude's code commits hold only the code; it never adds `.specboard/` to them.

- **Yes** (`specs_in_git: true`). The specs are pushed with your code, so your team sees them. Claude commits `.specboard/` in a commit of its own, with only `.specboard/` in it, for example `Spec Board: T-001 to Review`. It makes one at the end of a run that moves a spec to Review, in a chat or in the background, and at the end of a command you ran in a chat that changed the specs (planning, importing, writing or moving specs, a sync, a refresh). Changes you made on the board go into the next one. It never pushes. With `commits: false` it makes no board commits either.
- **No** (`specs_in_git: false`). The specs stay on this machine. Setup adds `.specboard/` to the repo's local exclude file (`.git/info/exclude`), so git doesn't see the folder and it never shows in `git status`. It doesn't touch `.gitignore`, and the exclude file is never shared.

A project set up before this choice existed has no `specs_in_git`, and works as before: no board commits and nothing hidden. Your own commits are up to you.

To change your mind later, edit `specs_in_git` in `.specboard/config.md`, then ask Claude to run `specboard init --specs-in-git yes "<project folder>"` (or `no`). On a project that's already set up, that command only updates the exclude file: `no` adds `.specboard/`, and `yes` takes it out again. If `.specboard/` was committed before you switch to no, git keeps tracking those files until you remove them from the repo with `git rm -r --cached .specboard`.

## Without the plugin

You can also use Spec Board with no plugin. Spec Board isn't published to npm, so run its commands from a copy of the repo:

```
npm install
npm run specboard -- init "<your project folder>"
npm run board -- "<your project folder>"
```

Use a real path in place of `<your project folder>`, without the `<` and `>`. A git repo is best, because a run makes one commit per subtask (see [Without git](project-setup.md#without-git)).

`init` does these things:

1. Creates `.specboard/` in your project, which holds your specs.
2. Copies Spec Board's commands to `.claude/skills/`, so `/plan-project`, `/run-spec` and the others work in a Claude chat there. (They have no `specboard:` prefix this way.)
3. Shows the actions a background run may use, and asks you to approve them. It doesn't write `.claude/settings.json`.
4. Adds the board's list of projects and your approvals to `~/.specboard/`, outside the repo.

Then open a chat in the project folder and run `/plan-project`. It asks a few questions, writes `.specboard/config.md` and suggests your first specs as drafts.

Two things to know about this route:

- **No token counts.** They come from a hook in the plugin. A project set up with plain `init` doesn't have it.
- **`init` has options** for scripts: `--yes` (skip the questions), `--runs yes` or `--runs no` (answer the background-runs question), `--specs-in-git yes` or `--specs-in-git no` (hide `.specboard/` from git on this machine, or stop hiding it; see [.specboard and git](project-setup.md#specboard-and-git)), `--no-skills` (don't copy commands into the project) and `--force-skills` (replace the copied commands with the current ones).

## Where your files live

| Location | What's there | Commit it? |
|---|---|---|
| `.specboard/` in your project | Specs, subtask logs, images, overview, config, settings | Yes |
| `.claude/skills/` in your project | Copies of Spec Board's commands (terminal route only) | Your choice |
| `~/.specboard/` in your home folder | The list of projects and the actions approved for background runs | No, it's outside the repo |

To get newer commands into a terminal-route project after updating Spec Board, run `init` on it again with `--force-skills`. Without that flag, `init` keeps any copy that differs from the current one, because you may have edited it. Plugin users update the plugin instead.
