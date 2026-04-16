import { sharedConfig } from "./build.config.ts";

/**
 * Standard Build Script
 * Generates a minified JS bundle in the /dist folder
 */
console.log('🚀 Starting standard build...');

const result = await Bun.build(sharedConfig);

if (!result.success) {
  console.error('❌ Build failed:');
  result.logs.forEach(console.error);
  process.exit(1);
}

console.log(`✅ JS Bundle generated in ./dist/${sharedConfig.naming}`);
