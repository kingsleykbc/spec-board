# Questions and answers

## Is it free?

Yes. Spec Board is open source under the MIT licence. Claude Code itself needs a Claude plan or an API key, and any work Claude does counts toward that, whether you start it in a chat or from the board.

## What leaves my machine?

Spec Board has no account, no server of its own and no tracking. The board runs on your computer and accepts requests only from its own page.

Two things do use the network. Claude Code sends what it reads to Anthropic, the same as in any chat. And the board's page loads its typeface from Google Fonts; offline, it uses your system's font instead.

## Do I have to write the specs myself?

No. Describe what you want and Claude drafts the spec. You read it, change what's wrong and answer its questions.

## Can I edit a spec by hand?

Yes. It's a Markdown file. Edit it on the board, in your editor or through Claude, and the others catch up within about a second. [The format](writing-specs.md)

## Does it work with a project I've already started?

Yes. Setup looks for plans you already have, and can import them from Spec Kit, OpenSpec, or your own roadmap and plan documents.

## Do I need git?

No, but it's better with it: each step of the work gets its own commit, and sync can compare the board with the history. [Without git](project-setup.md#without-git)

## Can my team use it?

The specs can be kept in git, so everyone who pulls the repo sees the same cards on their own board. The board itself runs on each person's computer. There's no shared, hosted board.

## Can Claude do something I didn't approve?

A background run can use only the actions you approved, but it isn't a sandbox: your project's own tests and git hooks run with your permissions. Read [Safety](safety.md) before running a repo you don't trust.

## Is this made by Anthropic?

No. Spec Board is an independent project. It's not affiliated with or endorsed by Anthropic.
