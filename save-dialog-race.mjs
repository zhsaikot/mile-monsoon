import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader']})
const base=process.env.URL||'http://127.0.0.1:8780/play.html'
try {
 const p=await browser.newPage({viewport:{width:390,height:844}})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(base+'?lite')
 await p.getByRole('button',{name:'Settings',exact:true}).click()
 await p.getByRole('tab',{name:'Saves',exact:true}).click()
 // Simulate slow storage reads, without changing data or requesting a reset.
 await p.evaluate(()=>{
   const original=IDBObjectStore.prototype.get
   IDBObjectStore.prototype.get=function(...args){
     const r=original.apply(this,args)
     const late={result:undefined,onsuccess:null,onerror:null}
     r.onsuccess=e=>{late.result=r.result;setTimeout(()=>late.onsuccess?.(e),450)}
     r.onerror=e=>late.onerror?.(e)
     return late
   }
 })
 await p.evaluate(()=>{
   document.querySelector('.save-tile').click()
   if(document.querySelector('#choices h2').textContent!=='Local saves') throw Error('Expected save dialog')
   document.querySelector('#close').click()
 })
 await p.getByRole('heading',{name:'Settings'}).waitFor()
 await p.waitForTimeout(1300)
 const leaked=await p.locator('#choices').getByRole('button',{name:'Reset journey',exact:true}).count()
 console.log('Late save actions leaked into Settings:',leaked)
 assert.equal(leaked,0)
 assert.equal(await p.locator('#choices').getByRole('button',{name:'Import journey',exact:true}).count(),0)
 assert.deepEqual(errors,[])
 console.log('Save dialog cancellation prevents stale actions.')
}finally{await browser.close()}
