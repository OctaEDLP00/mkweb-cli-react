import type { ICommand } from '../interfaces/ICommand';

interface HelloFlags {
  name: string;
}

/**
 * Command to greet the user
 */
export class HelloCommand implements ICommand<HelloFlags> {
  name = 'hello';
  description = 'Greets the user with a custom name';
  usage = 'cli hello --name <name>';

  flags = {
    name: {
      type: 'string' as const,
      shortFlag: 'n',
      default: 'Stranger'
    }
  };

  run(flags: { name: string }) {
    console.log(`Hello, ${flags.name}!`);
  }
}
