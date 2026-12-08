import { defineConfig } from '@playwright/test';
import base from './playwright.config';

export default defineConfig({...base,testDir:'./solutions',outputDir:'solution-results',reporter:[['list'],['html',{outputFolder:'solution-report',open:'never'}]]});
