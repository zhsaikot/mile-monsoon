// Authored location coordinates from the original 7.6 km itinerary.
// Longer connecting roads preserve the exact scale of the settlements,
// river banks, docks and off-road features close to their local landmarks.
export const legacyStations = [0,390,660,1120,1470,1770,2500,3350,4300,5250,6350,7000,7550]
export const addedRoad = 450
const local = 122
const segments = legacyStations.slice(0,-1).map((s,i)=> ({
  a:s+local, b:legacyStations[i+1]-local, shift:i*addedRoad,
}))
const mapped = new Map<number,number>()
export function routeMark(d: number): number {
  const known = mapped.get(d)
  if (known !== undefined) return known
  const result = map(d)
  if (Number.isInteger(d) && mapped.size < 512) mapped.set(d,result)
  return result
}
function map(d: number): number {
  for (const {a,b,shift} of segments) {
    if (d <= a) return d+shift
    if (d < b) return d+shift+Math.round(addedRoad*(d-a)/(b-a))
  }
  return d+(legacyStations.length-1)*addedRoad
}
// Inverse for the continuous road/landform: local geometry retains its scale,
// while the extra kilometres have a continuous, gently graded road.
export function legacyMark(d: number): number {
  for (const {a,b,shift} of segments) {
    if (d <= a+shift) return d-shift
    if (d < b+shift+addedRoad) return a+(d-a-shift)*(b-a)/(b-a+addedRoad)
  }
  return d-(legacyStations.length-1)*addedRoad
}
