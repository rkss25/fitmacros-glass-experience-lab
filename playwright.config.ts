import {defineConfig,devices} from '@playwright/test';
export default defineConfig({
 testDir:'./tests/browser',
 timeout:45000,
 retries:process.env.CI?1:0,
 reporter:'list',
 use:{baseURL:'http://127.0.0.1:4173',trace:'retain-on-failure',screenshot:'only-on-failure'},
 projects:[
  {name:'desktop',use:{...devices['Desktop Chrome'],viewport:{width:1440,height:900}}},
  {name:'mobile',use:{...devices['iPhone 13'],browserName:'chromium'}}
 ],
 webServer:{command:'npx serve -s dist -l 4173 --no-clipboard',port:4173,
   reuseExistingServer:!process.env.CI,timeout:30000}
});
