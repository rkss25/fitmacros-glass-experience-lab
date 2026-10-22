import {defineConfig,devices} from '@playwright/test';
export default defineConfig({
 testDir:'./tests',
 testMatch:['**/browser/*.spec.ts','**/e2e/*.spec.ts'],
 timeout:45000,
 expect:{timeout:12000},
 retries:process.env.CI?1:0,
 reporter:[['list'],['html',{open:'never'}]],
 use:{baseURL:'http://127.0.0.1:4173',trace:'retain-on-failure',screenshot:'only-on-failure',locale:'en-US',timezoneId:'Asia/Dubai'},
 projects:[
  {name:'desktop',use:{...devices['Desktop Chrome'],viewport:{width:1440,height:900}}},
  {name:'mobile',use:{...devices['iPhone 13'],browserName:'chromium'}}
 ],
 webServer:{command:'node scripts/serve-web.mjs',url:'http://127.0.0.1:4173',
  reuseExistingServer:!process.env.CI,timeout:30000}
});
