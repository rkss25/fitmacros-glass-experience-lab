import {defineConfig,devices} from '@playwright/test';
export default defineConfig({
 testDir:'./tests/e2e',
 fullyParallel:false,
 maxFailures:2,
 timeout:20000,
 retries:0,
 workers:process.env.CI?1:undefined,
 reporter:[['list'],['html',{outputFolder:'artifacts/playwright-report',open:'never'}]],
 use:{baseURL:'http://127.0.0.1:3000',trace:'retain-on-failure',screenshot:'only-on-failure'},
 projects:[
  {name:'desktop-1440',use:{...devices['Desktop Chrome'],viewport:{width:1440,height:900}}},
  {name:'desktop-1280',use:{...devices['Desktop Chrome'],viewport:{width:1280,height:800}}},
  {name:'tablet-768',use:{...devices['Desktop Chrome'],viewport:{width:768,height:1024}}},
  {name:'phone-390',use:{...devices['Desktop Chrome'],viewport:{width:390,height:844},isMobile:true,hasTouch:true}},
  {name:'phone-440',use:{...devices['Desktop Chrome'],viewport:{width:440,height:956},isMobile:true,hasTouch:true}}
 ],
 webServer:{command:'npm run build:web && python3 -m http.server 3000 --directory apps/web/out --bind 127.0.0.1',url:'http://127.0.0.1:3000',reuseExistingServer:!process.env.CI,timeout:180000}
});
