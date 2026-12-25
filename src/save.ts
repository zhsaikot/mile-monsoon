import { restore, type Trip } from './trip'
const db = new Promise<IDBDatabase>((resolve, reject) => {
  const r = indexedDB.open('mile-monsoon', 1)
  r.onupgradeneeded = () => r.result.createObjectStore('trips')
  r.onsuccess = () => resolve(r.result)
  r.onerror = () => reject(r.error)
})
export async function read(backup = false) {
  const d = await db
  for (const k of backup ? ['backup'] : ['current', 'backup']) {
    const raw = await new Promise<string>((ok, no) => {
      const r = d.transaction('trips').objectStore('trips').get(k)
      r.onsuccess = () => ok(r.result)
      r.onerror = no
    })
    if (raw)
      try {
        return restore(raw)
      } catch {}
  }
}
export async function write(t?: Trip) {
  const raw = JSON.stringify(t),
    d = await db
  return new Promise<void>((ok, no) => {
    const tx = d.transaction('trips', 'readwrite'),
      s = tx.objectStore('trips')
    tx.oncomplete = () => ok()
    tx.onabort = () => no(tx.error)
    if (!t) {
      s.clear()
      return
    }
    const prev = s.get('current')
    prev.onsuccess = () => {
      if (prev.result)
        try {
          restore(prev.result)
          s.put(prev.result, 'backup')
        } catch {}
      s.put(raw, 'current')
    }
  })
}
