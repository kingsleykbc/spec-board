# Using the board

Setup opens it for you. To open it again, ask Claude to "open the board" in your project folder. Claude runs `specboard` for you, a command that is on its PATH while the plugin is on. The board opens in your browser and remembers each project, so you can switch between them from the project menu.

## Board and table

The board and table icons at the left of the filter bar show the same specs two ways. The board has four columns. The table has one row per spec, with its status, progress and tokens, and each row opens to show its subtasks. Filters apply to both. For a project with milestones, the board has a milestone picker, shown like the project name with its done and total counts ("Basics · 2/3"), that starts on the current milestone; the table shows every milestone in its own section, with the columns lined up across them. The **Show archived** count follows the filters you've set, and the switch hides when nothing archived matches. Every card's ⋯ menu has **Archive** (or **Unarchive** on an archived card).

## A card's detail

Click a card to open it. The top row has the ID, the file path, the status and the ⋯ menu; the row below holds the actions, such as **Run with Claude** and **Sync**. Then come the spec, **Attachments** (images for Claude to look at), the open questions, the subtasks and **To review**, the checks for you to tick once the work is done ([more](writing-specs.md#to-review)).

## Simple mode

Turn on **Simple mode** in the header (in the logo menu on a small screen) for a quieter view. Each card shows only its ID, title, the start of its description, subtask progress and what Claude is doing right now. Everything else is one click away:

- **On a card:** press **⋯** to see whether it's blocked or has a file problem, whether it's waiting on your review, and its urgency, categories and dependencies, plus **Archive**. A red dot on **⋯** means the card is blocked or its file has a problem.
- **Above the board:** the "to review", "questions for you" and "blocked" counts move behind **⋯** on the right. A dot on it means something is waiting on you.
- **In a card's detail:** urgency, categories and dependencies move behind **⋯** next to the status. You can still change them there.
- **In the header:** References and Overview move into the logo menu. Logs stays at the right end of the header.

The board remembers your choice in this browser, for every project.

## The header and the logo menu

- A small dot next to the project name shows the connection: green is connected, amber is reconnecting, red is disconnected. In the project list, a green dot means that project's folder can be reached and grey means it can't.
- **References**, **Overview** and **Logs** each have an icon. **Overview** shows a summary, the counts, the total tokens used and a table of every spec. **Logs** shows every subtask log in the project, newest first, with a search box. **References** lists the documents the project points Claude at. From left to right, the header has the "not connected" icon (when it shows), **References**, **Overview**, the **Simple mode** switch and **Logs**. Logs is always the last button on the right.
- If Claude can't run in the background for this project, a small "not connected" icon sits in the header. Hover it (or focus it with the keyboard, or tap it on a phone) to see **Claude isn't connected to the board** and why. The buttons that would start Claude are greyed out then; hover or press one to get the command to paste into your chat ([more](running-specs.md#when-claude-isnt-connected)).
- The menu under the logo holds **Documentation**, **Take the tour**, **Sync with code** (and **Sync proposal waiting** when one is waiting) and **Settings**. In Simple mode, and on small screens, it also holds References and Overview, and on small screens the **Simple mode** switch. **Theme** is last: **Light**, **Dark** or **System** (the default, which follows your computer's setting).
- Buttons that show only an icon name themselves when you hover or focus them. Icons that carry information, such as a warning on a log or a waiting marker, open a small popup when you hover them or focus them with the keyboard, and on a tap on phones.
- On a small screen the board scrolls sideways one column at a time, the card detail fills the screen, and the header's extra buttons join the logo menu. Category, urgency and **Blocked only** move into a **Filters** button above the board (its badge counts the active ones), and menus open as panels from the bottom of the screen.

## The Overview

**Overview** in the header opens a page about the whole project: its name and description, a progress ring, the counts per column, the tokens used (when token tracking is on), a **Summary** and a **Tasks** table of every spec.

- **The summary** is a quick status report in plain words, one to three short paragraphs: what the project is, what has been done, what is in progress, what comes next, and anything waiting on you (questions to answer, work to review, checks that failed). It names the work, not card IDs or files. **Refresh** asks Claude to write it again from the current specs ([how it runs](running-specs.md#the-other-claude-buttons-on-the-board)).
- **Out of sync.** While it refreshes the summary, Claude also checks, without changing anything, whether the board and the code still agree, the same way [Sync with code](running-specs.md#sync-with-code) does. When they don't, a warning box at the bottom of the summary says what looks off, for example "Two cards look further along in the code than on the board.", with a **Sync** button. It does exactly what **Sync with code** in the logo menu does. Once a whole-project sync is applied, the warning goes away. Without git, or when the check can't run, there is no warning.
- **Export .md** downloads the overview as a Markdown file.
