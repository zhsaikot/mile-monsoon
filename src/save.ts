import { restore, type Trip } from './trip'
export type ImagePair = { original: string; print: string }
const db = new Promise<IDBDatabase>((resolve, reject) => {
  const r = indexedDB.open('mile-monsoon', 1)
  r.onupgradeneeded = () => r.result.createObjectStore('trips')
  r.onerror = () => reject(r.error)
  r.onsuccess = () => {
    const d = r.result,
      tx = d.transaction('trips', 'readwrite'),
      s = tx.objectStore('trips')
    // Split both generations of the legacy shared slot in one transaction.
    for (const key of ['current', 'backup']) {
      const req = s.get(key)
      req.onsuccess = () => {
        if (!req.result) return
        try {
          const state = restore(req.result)
          if (state.free) {
            const dest = key === 'current' ? 'ride' : 'rideBackup'
            const old = s.get(dest)
            old.onsuccess = () => {
              if (!old.result) s.put(req.result, dest)
              s.delete(key)
            }
          }
        } catch {}
      }
    }
    tx.oncomplete = () => resolve(d)
    tx.onabort = () => reject(tx.error)
  }
})
async function get(key: string) {
  const d = await db
  return new Promise<any>((resolve, reject) => {
    const r = d.transaction('trips').objectStore('trips').get(key)
    r.onsuccess = () => resolve(r.result)
    r.onerror = () => reject(r.error)
  })
}
export const picture = (id: string): Promise<ImagePair | undefined> =>
  get('image:' + id)
const keys = (free: boolean) =>
  free ? ['ride', 'rideBackup'] : ['current', 'backup']
export async function read(backup = false, free = false) {
  for (const k of keys(free).slice(backup ? 1 : 0)) {
    const raw = await get(k)
    if (raw)
      try {
        const trip = restore(raw)
        if (trip.free === free) return trip
      } catch {}
  }
}
export async function write(
  t?: Trip,
  images: Record<string, ImagePair> = {},
  free = false,
) {
  const raw = JSON.stringify(t),
    [current, backup] = keys(t?.free ?? free),
    d = await db
  return new Promise<void>((ok, no) => {
    const tx = d.transaction('trips', 'readwrite'),
      s = tx.objectStore('trips')
    tx.oncomplete = () => ok()
    tx.onabort = () => no(tx.error)
    const prev = s.get(current),
      old = s.get(backup)
    old.onsuccess = () => {
      const parse = (str: string) => {
        try {
          return restore(str)
        } catch {
          return undefined
        }
      }
      const last = parse(prev.result),
        prior = parse(old.result)
      const keep = new Set(
        [...(t?.roll ?? []), ...(t ? (last?.roll ?? []) : [])].map((f) => f.id),
      )
      for (const f of [...(prior?.roll ?? []), ...(last?.roll ?? [])])
        if (!keep.has(f.id)) s.delete('image:' + f.id)
      if (!t) {
        s.delete(current)
        s.delete(backup)
        return
      }
      if (last) s.put(prev.result, backup)
      for (const [id, img] of Object.entries(images)) s.put(img, 'image:' + id)
      s.put(raw, current)
    }
  })
}
