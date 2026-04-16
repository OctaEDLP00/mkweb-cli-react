import { HelloCommand } from './commands/Hello';
import { PaletteCommand } from './commands/Palette';
import { createCli } from './lib/CommandHandler';

const commands = [
  new HelloCommand(),
  new PaletteCommand(),
];

const cli = createCli(commands);
const [commandName] = cli.input;

const targetCommand = commands.find(c => c.name === commandName);

if (targetCommand) {
  targetCommand.run(cli.flags as any);
} else {
  cli.showHelp();
}
