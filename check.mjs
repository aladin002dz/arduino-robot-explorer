import {chromium} from 'playwright'
import {createServer} from 'vite'
const server=await createServer({server:{host:'127.0.0.1',port:5184}});await server.listen()
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
const page=await browser.newPage({viewport:{width:1200,height:780}})
page.on('pageerror',console.log)
await page.goto('http://127.0.0.1:5184/')
await page.waitForSelector('.row',{timeout:12000})
async function snap(name){
 await page.waitForTimeout(1100)
 await page.screenshot({path:name+'.test.png'})
}
await page.click('#demo')
await snap('drive')
for(const phase of ['Obstacle detected','Scanning left','Scanning right','Turning left','Driving']){
 await page.click('#step')
 await page.waitForFunction(name=>document.querySelector('#phase').textContent===name&&document.querySelector('#pause').textContent==='Resume',phase,{timeout:20000})
 console.log(await page.locator('#lesson').innerText().then(s=>s.slice(0,240)))
 if(phase==='Turning left')await snap('turn')
}
await page.click('#demo')
await page.click('#demo')
await page.check('#mirror')
await page.waitForFunction(()=>document.querySelector('#phase').textContent==='Turning right',null,{timeout:35000})
await page.click('#pause')
console.log('Mirrored',await page.locator('#left').textContent(),await page.locator('#right').textContent())
await page.click('#demo')
await snap('first')
for(const id of ['explode','xray','spin','plus','minus','home','explode'])await page.click('#'+id)
await page.click('.row button')
await snap('open')
await page.click('#home')
await page.setViewportSize({width:390,height:844})
await snap('mobile')
await browser.close();await server.close()



