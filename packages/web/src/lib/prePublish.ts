// Spec Board isn't on npm, so `specboard` isn't on the PATH when run from a copy of the repo: hints there use the repo's
// scripts. Plugin users have `specboard` only inside Claude Code, so their hints ask Claude to do it.
import { isPluginMode } from './mode';

const projectPath = (root?: string): string => (root ? `"${root}"` : '<project path>');
const fromRepo = (command: string): string => `Run \`npm run specboard -- ${command}\` from your copy of the Spec Board repo.`;
const SETUP_AGAIN = 'Ask Claude to run /specboard:setup again to update the allowed commands';

/** The line under a rule offered by `specboard allow`. */
export const allowHint = (root?: string, plugin = isPluginMode()): string =>
  plugin
    ? `${SETUP_AGAIN}, or ask Claude to run \`specboard init --yes --no-skills --runs yes ${projectPath(root)}\`.`
    : fromRepo(`allow "<rule>" ${projectPath(root)}`);

/** The not-approved toast's sub-line. */
export const initHint = (root?: string, plugin = isPluginMode()): string =>
  plugin ? `${SETUP_AGAIN}.` : fromRepo(`init ${projectPath(root)}`);
