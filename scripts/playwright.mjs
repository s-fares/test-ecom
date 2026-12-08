import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(new URL('../package.json', import.meta.url));
let cli;
try { cli = path.join(path.dirname(require.resolve('playwright/package.json')), 'cli.js'); }
catch { console.error('Playwright is missing. Use the classroom ZIP, or run npm ci while online before class.'); process.exit(1); }
const env = { ...process.env };
if (existsSync(path.join(root,'.browsers'))) env.PLAYWRIGHT_BROWSERS_PATH=path.join(root,'.browsers');
const child = spawn(process.execPath,[cli,...process.argv.slice(2)],{cwd:root,stdio:'inherit',env});
child.on('error', error=>{console.error(error.message);process.exitCode=1;});
child.on('exit', code=>{process.exitCode=code??1;});
for (const signal of ['SIGINT','SIGTERM']) process.on(signal,()=>child.kill(signal));
