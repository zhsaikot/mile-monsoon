import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist']})
const base=process.env.URL||'http://127.0.0.1:8776/play.html'
try {
 const p=await browser.newPage({viewport:{width:1280,height:720}})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(base+'?lite')
 await p.evaluate(()=>localStorage.options=JSON.stringify({quality:'Low',sound:false}))
 await p.reload()
 await p.getByText('New Journey',{exact:true}).first().click()
 await p.waitForSelector('#hudCash',{timeout:90000})
 await p.keyboard.press('e')
 await p.getByTitle('Take photo',{exact:true}).click()
 await p.waitForSelector('#finder')
 const grid=p.getByRole('button',{name:'Grid',exact:true})
 await grid.focus()
 await p.keyboard.press('Enter')
 await p.waitForTimeout(700)
 const state=await p.evaluate(()=>({cameraOpen:!!document.querySelector('#finder'),gridOn:!!document.querySelector('#finder.gridOn')}))
 console.log('Focused Grid + Enter:',state)
 assert.deepEqual(state,{cameraOpen:true,gridOn:true})
 const adjust=p.getByRole('button',{name:'Adjust',exact:true})
 await adjust.focus();await p.keyboard.press('Space')
 await p.locator('#finder aside').waitFor({state:'visible',timeout:10000})
 const close=p.getByRole('button',{name:'Close camera'})
 await close.focus();await p.keyboard.press('Enter')
 await p.waitForSelector('#finder',{state:'detached'})
 // The same keyboard shortcut on the actual shutter still takes a photo.
 await p.getByTitle('Take photo',{exact:true}).click()
 await p.getByRole('button',{name:'Shutter'}).focus()
 await p.keyboard.press('Enter')
 await p.waitForSelector('#finder',{state:'detached',timeout:20000})
 const roll=await p.evaluate(()=>new Promise(resolve=>{
   const r=indexedDB.open('mile-monsoon')
   r.onsuccess=()=>{const q=r.result.transaction('trips').objectStore('trips').get('current');q.onsuccess=()=>resolve(JSON.parse(q.result).roll.length)}
 }))
 assert.equal(roll,1)
 assert.deepEqual(errors,[])
 console.log('Grid, Adjust, Close and Shutter keyboard activation passed; exactly one intentional capture.')
}finally{await browser.close()}
