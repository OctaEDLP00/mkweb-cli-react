import type { BuildConfig } from "bun";

/**
 * Shared build configuration for the CLI
 */
export const sharedConfig: BuildConfig = {
  entrypoints: ['./src/index.tsx'],
  outdir: './dist',
  minify: true,
  external: ['react-devtools-core'],
  naming: 'cli.js',
  tsconfig: './tsconfig.json',
  target: 'bun',
  banner: '#!/usr/bin/env bun',
};
