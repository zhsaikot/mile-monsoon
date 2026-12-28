import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader']})
const base=process.env.URL||'http://127.0.0.1:8779/play.html'
try{
 const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(base+'?lite')
 await p.evaluate(()=>localStorage.options=JSON.stringify({vehicle:999,quality:'garbage',speedUnit:'mph',keys:null,scale:900,engine:-25,fx:55,sound:false,paint:'not-a-colour'}))
 await p.reload()
 await p.getByRole('button',{name:'Settings',exact:true}).click()
 const state=await p.evaluate(()=>({tabs:document.querySelectorAll('.settings-tab').length,done:!!document.querySelector('.settings-footer .primary'),options:JSON.parse(localStorage.options),font:document.documentElement.style.fontSize}))
 console.log('Corrupt options recovery:',{tabs:state.tabs,done:state.done,scale:state.options.scale,keys:state.options.keys,vehicle:state.options.vehicle,errors})
 assert.equal(state.tabs,6);assert.equal(state.done,true);assert.equal(state.options.speedUnit,'mph');assert.equal(state.options.fx,55)
 assert.equal(state.options.vehicle,0);assert.equal(state.options.scale,100);assert.equal(state.options.quality,'Medium');assert.equal(state.options.keys.forward,'w');assert.deepEqual(errors,[])
 // A valid partial older settings object keeps custom controls and defaults absent keys.
 await p.evaluate(()=>localStorage.options=JSON.stringify({keys:{forward:'z'},scale:110,speedUnit:'mph',vehicle:2,quality:'High',engine:72}))
 await p.reload()
 const older=await p.evaluate(()=>JSON.parse(localStorage.options))
 assert.equal(older.keys.forward,'z');assert.equal(older.keys.back,'s');assert.equal(older.keys.brake,' ')
 assert.equal(older.speedUnit,'mph');assert.equal(older.engine,72);assert.equal(older.vehicle,2);assert.equal(older.scale,110)
 console.log('Malformed and legacy settings recover without discarding valid choices.')
}finally{await b.close()}
