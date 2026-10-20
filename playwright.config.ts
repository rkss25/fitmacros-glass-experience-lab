import {defineConfig} from '@playwright/test';
export default defineConfig({
 testDir:'./tests/e2e',timeout:45000,expect:{timeout:12000},retries:1,reporter:[['list'],['html',{open:'never'}]],
 use:{baseURL:'http://127.0.0.1:4173',trace:'retain-on-failure',screenshot:'only-on-failure'},
 projects:[{name:'desktop-chromium',use:{viewport:{width:1280,height:800}}},
  {name:'mobile-chromium',use:{viewport:{width:390,height:844},isMobile:true,hasTouch:true}}],
 webServer:{command:'node scripts/serve-web.mjs',url:'http://127.0.0.1:4173',timeout:30000,reuseExistingServer:false},
 outputDir:'test-results'
});
