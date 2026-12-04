const { Vector3, Polygon, NavMesh } = require("..")

const point = (cache, x, z) => {
  const key = x + "," + z
  if (!cache.has(key)) cache.set(key, new Vector3(x, 0, z))
  return cache.get(key)
}

const quad = (cache, coords) => new Polygon().fromContour(coords.map((pair) => point(cache, pair[0], pair[1])))

const route = (floodIndex, cost) => {
  const cache = new Map()
  const parcels = [
    quad(cache, [[0, 0], [2, 0], [2, -2], [0, -2]]),
    quad(cache, [[2, 0], [4, 0], [4, -2], [2, -2]]),
    quad(cache, [[4, 0], [6, 0], [6, -2], [4, -2]]),
    quad(cache, [[0, -2], [2, -2], [2, -4], [0, -4]]),
    quad(cache, [[2, -2], [4, -2], [4, -4], [2, -4]]),
    quad(cache, [[4, -2], [6, -2], [6, -4], [4, -4]])
  ]
  parcels.forEach((parcel) => { parcel.cost = 1 })
  parcels[floodIndex].cost = cost
  const nav = new NavMesh()
  nav.mergeConvexRegions = false
  nav.fromPolygons(parcels)
  const path = nav.findPath(new Vector3(1, 0, -1), new Vector3(5, 0, -1))
  return path.map((p) => `${p.x},${p.y},${p.z}`).join(" | ")
}

console.log("干地", route(1, 1))
console.log("浅水", route(1, 1.5))
console.log("深水", route(1, 10))
console.log("南水", route(4, 10))
