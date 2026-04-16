import meow from 'meow';
import type { ICommand } from '../interfaces/ICommand';

/**
 * Orchestrates commands and generates CLI help automatically
 * @param {ICommand[]} commands - List of command instances
 */
export function createCli(commands: ICommand[]) {
  // Construimos el string de ayuda dinámicamente
  const helpText = `
    Usage
      $ cli <command> [options]

    Commands
    ${commands.map(cmd => `  ${cmd.name.padEnd(12)} ${cmd.description}`).join('\n')}

    Examples
    ${commands.map(cmd => `  $ ${cmd.usage}`).join('\n')}
  `;

  // Consolidamos todos los flags de todos los comandos
  const allFlags = commands.reduce((acc, cmd) => ({ ...acc, ...cmd.flags }), {});

  const cli = meow(helpText, {
    importMeta: import.meta,
    flags: allFlags as any
  });

  return cli;
}
