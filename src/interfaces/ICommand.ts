import type { AnyFlags } from 'meow';

/**
 * Base structure for CLI commands with Generic Flags
 * @template T - The shape of the flags object
 */
export interface ICommand<T = any> {
  name: string;
  description: string;
  usage: string;
  flags?: AnyFlags;
  run: (flags: T) => void | Promise<void>;
}
