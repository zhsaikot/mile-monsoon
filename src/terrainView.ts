import * as T from 'three'

// Keep one draw per ground strip and its original vertices, UVs and normals.
// Compact only the index buffer when the visible tile set changes.
export function terrainView(geo: T.BufferGeometry, columns: number) {
  const index = geo.index!,
    source = index.array.slice(),
    pos = geo.getAttribute('position')
  const rows = source.length / (columns * 6),
    width = 16,
    height = 10
  const tiles: { box: T.Box3; x: number; z: number; show: boolean }[] = []
  for (let z = 0; z < rows; z += height)
    for (let x = 0; x < columns; x += width) {
      const box = new T.Box3(),
        p = new T.Vector3()
      for (let j = z; j <= z + height; j++)
        for (let i = x; i <= x + width; i++) {
          box.expandByPoint(p.fromBufferAttribute(pos, j * (columns + 1) + i))
        }
      tiles.push({ box: box.expandByScalar(0.02), x, z, show: false })
    }
  index.setUsage(T.DynamicDrawUsage)
  let prevStart = -1,
    prevEnd = -1,
    count = 0
  return (
    view: T.Frustum,
    mirror: T.Frustum | null,
    first: number,
    last: number,
  ) => {
    let dirty = prevStart !== first || prevEnd !== last
    for (const t of tiles) {
      const show =
        t.z < last &&
        t.z + height > first &&
        (view.intersectsBox(t.box) || !!mirror?.intersectsBox(t.box))
      if (show !== t.show) {
        dirty = true
        t.show = show
      }
    }
    if (!dirty) return
    prevStart = first
    prevEnd = last
    count = 0
    for (const t of tiles) {
      if (!t.show) continue
      for (
        let row = Math.max(first, t.z);
        row < Math.min(last, t.z + height);
        row++
      ) {
        const offset = (row * columns + t.x) * 6
        index.array.set(source.subarray(offset, offset + 6 * width), count)
        count += 6 * width
      }
    }
    geo.setDrawRange(0, count)
    if (count) {
      index.clearUpdateRanges()
      index.addUpdateRange(0, count)
      index.needsUpdate = true
    }
  }
}
