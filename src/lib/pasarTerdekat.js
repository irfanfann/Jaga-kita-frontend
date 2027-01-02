export function jarakKm(lat1, lon1, lat2, lon2) {
  const rad = x => x * Math.PI / 180
  const a = Math.sin(rad(lat2-lat1)/2)**2 +
    Math.cos(rad(lat1))*Math.cos(rad(lat2))*Math.sin(rad(lon2-lon1)/2)**2
  return 6371 * 2 * Math.asin(Math.sqrt(Math.min(1,Math.max(0,a))))
}

export function pasarTerdekat(pasar, lat, lon) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null
  return pasar.reduce((best,p) => {
    if (!Number.isFinite(p.lat) || !Number.isFinite(p.lon)) return best
    const km = jarakKm(lat,lon,p.lat,p.lon)
    return !best || km < best.km ? { pasar: p, km } : best
  }, null)
}
