export const choices = {
  hair: ['Natural', 'Textured crop', 'Side sweep', 'Curls', 'Long waves'],
  beard: ['Natural', 'Clean shave', 'Moustache', 'Goatee', 'Full beard'],
  glasses: ['Natural', 'No frames', 'Round', 'Square', 'Sunglasses'],
  outfit: ['Journey outfit', 'Crew neck', 'Polo', 'Panjabi', 'Blazer'],
}
export const original = {
  name: 'Ziaul Hasan Saikot',
  image: '',
  points: [] as number[][],
  hair: 'Natural',
  beard: 'Natural',
  glasses: 'Natural',
  outfit: 'Journey outfit',
  skin: '#975f49',
  baseSkin: '#975f49',
  hairColor: '#201a19',
  shirt: '#67b7a6',
  pants: '#1d293c',
}
export type Look = typeof original
export const photographer = { ...original }
export const key = 'mm.photographer'
export function persist(next: Look) {
  localStorage.setItem(key, JSON.stringify(next))
  Object.assign(photographer, next)
}
try {
  const saved = JSON.parse(localStorage.getItem(key) ?? 'null')
  if (typeof saved?.name === 'string' && saved.name.trim()) {
    photographer.name = saved.name.slice(0, 64)
    if (
      typeof saved.image === 'string' &&
      /^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(saved.image)
    )
      photographer.image = saved.image
    for (const k of Object.keys(choices) as (keyof typeof choices)[])
      if (choices[k].includes(saved[k])) photographer[k] = saved[k]
    for (const k of [
      'skin',
      'baseSkin',
      'hairColor',
      'shirt',
      'pants',
    ] as const)
      if (/^#[0-9a-f]{6}$/i.test(saved[k])) photographer[k] = saved[k]
    if (
      Array.isArray(saved.points) &&
      saved.points.length === 16 &&
      saved.points.every(
        (p: unknown) =>
          Array.isArray(p) && p.length === 3 && p.every(Number.isFinite),
      )
    )
      photographer.points = saved.points
  }
} catch {}
export const blazer = (legacy: boolean, p = photographer) =>
  p.outfit === 'Journey outfit' ? legacy : p.outfit === 'Blazer'
export const fabric = (legacy: boolean, p = photographer) =>
  p.outfit === 'Journey outfit' && legacy ? '#363841' : p.shirt
