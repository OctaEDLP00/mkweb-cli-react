import { sharedConfig } from "./build.config.ts";

/**
 * Standalone Compilation Script
 * Dynamically reads from sharedConfig to avoid duplication
 */
console.log('📦 Compiling to standalone executable...');

// Extraemos los valores de la configuración compartida
const entry = sharedConfig.entrypoints[0];
const isMinify = sharedConfig.minify ? '--minify' : '';
const target = sharedConfig.target as string;
const external = sharedConfig.external?.[0] ?? '';

const proc = Bun.spawn([
  'bun',
  'build',
  entry,
  '--compile',
  isMinify,
  '--target', target,
  '--external', external,
  '--outfile', 'cli.exe'
].filter(Boolean)); // .filter(Boolean) elimina strings vacíos si minify es false

const exitCode = await proc.exited;

if (exitCode !== 0) {
  console.error('❌ Compilation failed');
  process.exit(exitCode);
}

console.log('✅ Executable created: my-cli.exe using shared config.');
