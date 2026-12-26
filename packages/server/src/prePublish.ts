// Spec Board isn't on npm, so `specboard` isn't on the PATH when run from a copy of the repo: hints there use the repo's
// scripts, as in packages/web/src/lib/prePublish.ts. The plugin's bundle has `specboard` on Claude's PATH, so its wording
// points at Claude instead.
import { isBundled } from './paths.js';

const projectPath = (root?: string): string => (root ? `"${root}"` : '<project path>');

/** How to set a project up, for CLI output. */
export const initHint = (root?: string, bundled = isBundled()): string =>
  bundled
    ? `Ask Claude to run /specboard:setup, or to run \`specboard init --yes --no-skills --runs yes ${projectPath(root)}\`.`
    : `Run \`npm run specboard -- init ${projectPath(root)}\` from your copy of the Spec Board repo.`;

/** How to open the board, for CLI output. */
export const boardCommand = (root: string, bundled = isBundled()): string => (bundled ? `specboard ${projectPath(root)}` : `npm run board -- ${projectPath(root)}`);

/** The last line of a finished `init`: how to open the board. */
export const nextLine = (root: string, bundled = isBundled()): string =>
  bundled ? `Open the board with \`${boardCommand(root, true)}\`.` : `Next, from the Spec Board repo, open the board: ${boardCommand(root, false)}`;
