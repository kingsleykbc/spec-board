# Updating and removing

## Update

In a terminal:

```
claude plugin marketplace update spec-board
claude plugin update specboard@spec-board
```

Then restart Claude Code, or run `/reload-plugins` in an open chat, and ask Claude to open the board. If an older board is still running, the new one replaces it (unless Claude is working in the old one).

Your specs aren't touched by an update. [The changelog](https://github.com/kingsleykbc/spec-board/blob/main/CHANGELOG.md) says what's new.

If you use Spec Board [without the plugin](project-setup.md#without-the-plugin), update your copy of the repo, run `npm install`, then run `init` again with `--force-skills` to replace the copied commands.

## Remove it from one project

Delete the project's `.specboard/` folder. That deletes the specs, logs and images in it, and any old plan files you moved into `.specboard/imported/`. To keep a copy, move the folder somewhere else first.

Spec Board writes nothing else in your project, with two exceptions:

- without the plugin, `init` copies its commands into `.claude/skills/`;
- if you chose not to keep the specs in git, setup added a `.specboard/` line to `.git/info/exclude`, which does no harm if it stays.

## Remove the plugin

```
claude plugin uninstall specboard@spec-board
```

Then delete `.specboard/` in your home folder. It holds the list of projects and the actions you approved for background runs.
