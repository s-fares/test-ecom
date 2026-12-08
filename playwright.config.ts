import { defineConfig, devices, chromium } from '@playwright/test';
import { existsSync } from 'node:fs';
import path from 'node:path';

function browserChannel(): 'chrome' | 'msedge' | undefined {
  const selected=process.env.WORKSHOP_BROWSER;
  if(selected==='chrome'||selected==='msedge') return selected;
  if(selected==='chromium'||existsSync(chromium.executablePath())) return undefined;
  // Branded browsers let the classroom ZIP run without downloading Chromium.
  const roots=[process.env.PROGRAMFILES,process.env['PROGRAMFILES(X86)'],process.env.LOCALAPPDATA].filter(Boolean) as string[];
  const edge=process.platform==='win32'?roots.map(r=>path.join(r,'Microsoft','Edge','Application','msedge.exe')):['/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'];
  const chrome=process.platform==='win32'?roots.map(r=>path.join(r,'Google','Chrome','Application','chrome.exe')):['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  if(edge.some(existsSync)) return 'msedge';
  if(chrome.some(existsSync)) return 'chrome';
  return undefined;
}
const channel=browserChannel();

export default defineConfig({
  testDir:'./tests',
  fullyParallel:true,
  workers:2,
  retries:0,
  timeout:30_000,
  expect:{timeout:5_000},
  reporter:[['list'],['html',{open:'never'}]],
  use:{baseURL:'http://127.0.0.1:4183',screenshot:'only-on-failure',trace:'retain-on-failure',serviceWorkers:'block'},
  webServer:{command:'node server.mjs',url:'http://127.0.0.1:4183',env:{PORT:'4183'},reuseExistingServer:false},
  projects:[
    {name:'desktop',use:{...devices['Desktop Chrome'],...(channel?{channel}:{})}},
    {name:'mobile',use:{...devices['Pixel 7'],...(channel?{channel}:{})}},
  ],
});
