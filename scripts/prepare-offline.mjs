import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const require=createRequire(new URL('../package.json',import.meta.url));
let cli;
try {cli=path.join(path.dirname(require.resolve('playwright/package.json')),'cli.js');}
catch {console.error('Run npm ci while connected, or use the supplied classroom ZIP.');process.exit(1);}
console.log(`Preparing Chromium for ${process.platform}-${process.arch}. This step needs internet.`);
const child=spawn(process.execPath,[cli,'install','chromium'],{cwd:root,stdio:'inherit',env:{...process.env,PLAYWRIGHT_BROWSERS_PATH:path.join(root,'.browsers')}});
child.on('error',error=>{console.error(error.message);process.exitCode=1;});
child.on('exit',code=>{process.exitCode=code??1;if(code===0)console.log('Ready. Zip this entire folder, including node_modules and .browsers. Share only with machines using this same OS and architecture.');});
