// Original, live heading-up navigation drawn directly from game coordinates.
// This is intentionally a lightweight 2D canvas, not a second WebGL renderer.
import { chapters, earned, frontier, boundary, locate } from './assignments'
import { base, road, channel, fork, spurAt, trailX, fuelStops, km, routeStart, routeEnd, type Trip } from './trip'
const size = 256
const radius = size / 2
const metres = 112
const scale = (radius - 9) / metres
let lastCanvas: HTMLCanvasElement | undefined
let lastDraw = -Infinity
export function drawMinimap(canvas: HTMLCanvasElement, t: Trip) {
  const now = performance.now()
  if (canvas === lastCanvas && now - lastDraw < 90) return
  lastCanvas = canvas
  lastDraw = now
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const driving = t.mode === 'drive'
  const x = driving ? t.x : t.px, d = driving ? t.d : t.pd
  const a = driving ? t.a : t.pa
  const sin = Math.sin(a), cos = Math.cos(a)
  const point = (xx:number,dd:number): [number,number] => {
    const dx=xx-x, dz=dd-d
    return [radius+(dx*cos-dz*sin)*scale,radius-(dx*sin+dz*cos)*scale]
  }
  const dot = (xx:number,dd:number,col:string,r=5, edge=false) => {
    let [u,v]=point(xx,dd)
    const gap=Math.hypot(u-radius,v-radius),limit=radius-19
    if(gap>limit){
      if(!edge)return
      u=radius+(u-radius)*limit/gap; v=radius+(v-radius)*limit/gap
    }
    ctx.beginPath();ctx.arc(u,v,r,0,Math.PI*2);ctx.fillStyle=col;ctx.fill()
    ctx.strokeStyle='#122522';ctx.lineWidth=2;ctx.stroke()
  }
  ctx.clearRect(0,0,size,size)
  ctx.save();ctx.beginPath();ctx.arc(radius,radius,radius-2,0,Math.PI*2);ctx.clip()
  ctx.fillStyle='rgba(20,43,38,.92)';ctx.fillRect(0,0,size,size)
  // A faint distance ring makes the map readable without clutter.
  ctx.strokeStyle='#a3bd9c18';ctx.lineWidth=1
  for(const r of [metres/2*scale,metres*scale]){ctx.beginPath();ctx.arc(radius,radius,r,0,Math.PI*2);ctx.stroke()}
  const lo=Math.max(routeStart,Math.floor((d-metres-40)/3)*3)
  const hi=Math.min(routeEnd,d+metres+40)
  function line(path:(d:number)=>number,col:string,width:number,enabled:(d:number)=>boolean=()=>true){
    ctx!.beginPath();let active=false
    for(let at=lo;at<=hi;at+=3){
      if(!enabled(at)){active=false;continue}
      const [u,v]=point(path(at),at)
      if(active)ctx!.lineTo(u,v);else ctx!.moveTo(u,v)
      active=true
    }
    ctx!.strokeStyle=col;ctx!.lineWidth=width;ctx!.lineCap='round';ctx!.lineJoin='round';ctx!.stroke()
  }
  // Draw actual river banks, including the wider haor/swamp.
  for(let at=lo;at<hi;at+=3){
    const b=channel(at), next=channel(at+3)
    if(!b||!next)continue
    ctx.beginPath();ctx.moveTo(...point(b.near,at));ctx.lineTo(...point(b.far,at))
    ctx.lineTo(...point(next.far,at+3));ctx.lineTo(...point(next.near,at+3));ctx.closePath()
    ctx.fillStyle='#437d85';ctx.fill()
  }
  line(base,'#b19f75',7,fork)
  line(trailX,'#8c9974',6,at=>!!spurAt(at))
  line(road,'#0a1b19',13)
  line(road,'#c7c4a4',8)
  if(t.gps>=0)line(road,'#ffbc6a',5,at=>at>=Math.min(t.gps,d)&&at<=Math.max(t.gps,d))
  for(const at of km)dot(road(at),at,'#d5e5d0',4)
  for(const at of fuelStops)dot(road(at)+8,at,'#8ee1aa',5)
  if(!t.free && frontier(t)<km.length){
    const z=frontier(t),done=earned(t,z)
    for(const [i,s] of chapters[z].entries()){
      if(done.some(f=>f.task===i))continue
      const target=locate(s,t)
      dot(target.x,target.d,'#f6d185',5.5)
    }
    const edge=boundary(t)
    if(Number.isFinite(edge)&&Math.abs(edge-d)<metres+30){
      ctx.beginPath();ctx.moveTo(...point(road(edge)-7,edge));ctx.lineTo(...point(road(edge)+7,edge))
      ctx.lineWidth=5;ctx.strokeStyle='#ff8580';ctx.stroke()
    }
  }
  if(t.gps>=0)dot(road(t.gps),t.gps,'#ffbc6a',7,true)
  // North follows the real compass as the player turns; the driver arrow stays
  // at the centre and points into the view.
  const [nx,ny]=point(x,d+(metres-10))
  ctx.fillStyle='#f8eed6';ctx.font='bold 19px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillText('N',nx,ny)
  ctx.beginPath();ctx.moveTo(radius,radius-13);ctx.lineTo(radius-9,radius+9);ctx.lineTo(radius,radius+5);ctx.lineTo(radius+9,radius+9);ctx.closePath()
  ctx.fillStyle='#f8f1d9';ctx.strokeStyle='#102320';ctx.lineWidth=3;ctx.stroke();ctx.fill()
  ctx.restore()
}
