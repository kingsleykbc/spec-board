# Troubleshooting

## The `/specboard:` commands don't show up

Run `/reload-plugins` in the chat, or close it and open a new one. To check that the plugin is installed and on, run `claude plugin list` in a terminal.

## "node" isn't found, or the board doesn't open

The board needs Node.js 22 or later on your PATH. Check with `node --version`. After installing or updating Node, restart the terminal (or the desktop app) you use Claude in.

If Claude says the board is open but no browser window appeared, open the address it printed yourself. It's usually http://127.0.0.1:4949.

## The board opened on a different port

Something else is using port 4949, so the board took a free one and printed its address. To choose a port, ask Claude to open the board with `--port 5000`.

## "Claude isn't connected to the board"

The board works, but it can't start Claude in the background. Hover the "not connected" icon in the header to see the reason:

- **Claude Code isn't installed, or isn't logged in.** Run `claude` in a terminal and log in.
- **Background runs aren't approved for this project.** Ask Claude to turn them on, or run `/specboard:setup`.

You can carry on without it: each greyed-out button gives you a command to paste into your chat. [More](running-specs.md#when-claude-isnt-connected)

## A run stopped because something wasn't allowed

A background run can only use the actions you approved, and it can't ask for more. The card shows what was refused. Either approve it, or paste the run command into your chat, where Claude can ask you. [More](running-specs.md#when-claude-stops)

## Tests fail in the background but work in my terminal

Background runs leave out tools that live inside a project folder, such as an activated `.venv`. Use a relative path in the project's test command, like `.venv\Scripts\pytest`. [Why](safety.md#what-the-background-run-doesnt-protect-against)

## A card says Claude is working, but nothing is running

The board can't tell when a chat is closed. Open the card and press **Not running? Clear**.

## A card has a red dot or a file problem

Its `spec.md` has a formatting mistake, often after a hand edit. Open the card to see what's wrong, and press **Ask Claude to fix**, or fix the file yourself.

## The board and the code don't match

Choose **Sync with code** in the logo menu. It shows what it would change and waits for your OK. [More](running-specs.md#sync-with-code)

## The board looks old after an update

An older board may still be running. Ask Claude to open the board: it replaces the old one, unless Claude is working in it. [Updating](updating-and-removing.md)

## Something else

[Open an issue](https://github.com/kingsleykbc/spec-board/issues) with your Spec Board version, your operating system and what you saw.
