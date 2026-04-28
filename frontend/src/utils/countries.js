const COUNTRY_DATA = [
  { name: 'United States', code: 'US', lat: 37.09, lon: -95.71 },
  { name: 'Canada', code: 'CA', lat: 56.13, lon: -106.35 },
  { name: 'United Kingdom', code: 'GB', lat: 55.38, lon: -3.44 },
  { name: 'Germany', code: 'DE', lat: 51.17, lon: 10.45 },
  { name: 'France', code: 'FR', lat: 46.23, lon: 2.21 },
  { name: 'Italy', code: 'IT', lat: 41.87, lon: 12.57 },
  { name: 'Spain', code: 'ES', lat: 40.46, lon: -3.75 },
  { name: 'Portugal', code: 'PT', lat: 39.4, lon: -8.22 },
  { name: 'Netherlands', code: 'NL', lat: 52.13, lon: 5.29 },
  { name: 'Belgium', code: 'BE', lat: 50.5, lon: 4.47 },
  { name: 'Sweden', code: 'SE', lat: 60.13, lon: 18.64 },
  { name: 'Norway', code: 'NO', lat: 60.47, lon: 8.47 },
  { name: 'Denmark', code: 'DK', lat: 56.26, lon: 9.5 },
  { name: 'Finland', code: 'FI', lat: 61.92, lon: 25.75 },
  { name: 'Poland', code: 'PL', lat: 51.92, lon: 19.15 },
  { name: 'Ukraine', code: 'UA', lat: 48.38, lon: 31.17 },
  { name: 'Russia', code: 'RU', lat: 61.52, lon: 105.32 },
  { name: 'China', code: 'CN', lat: 35.86, lon: 104.2 },
  { name: 'Japan', code: 'JP', lat: 36.2, lon: 138.25 },
  { name: 'South Korea', code: 'KR', lat: 35.91, lon: 127.77 },
  { name: 'India', code: 'IN', lat: 20.59, lon: 78.96 },
  { name: 'Australia', code: 'AU', lat: -25.27, lon: 133.78 },
  { name: 'New Zealand', code: 'NZ', lat: -40.9, lon: 174.89 },
  { name: 'Brazil', code: 'BR', lat: -14.24, lon: -51.93 },
  { name: 'Argentina', code: 'AR', lat: -38.42, lon: -63.62 },
  { name: 'Chile', code: 'CL', lat: -35.68, lon: -71.54 },
  { name: 'Colombia', code: 'CO', lat: 4.57, lon: -74.3 },
  { name: 'Mexico', code: 'MX', lat: 23.63, lon: -102.55 },
  { name: 'South Africa', code: 'ZA', lat: -30.56, lon: 22.94 },
  { name: 'Nigeria', code: 'NG', lat: 9.08, lon: 8.68 },
  { name: 'Egypt', code: 'EG', lat: 26.82, lon: 30.8 },
  { name: 'Morocco', code: 'MA', lat: 31.79, lon: -7.09 },
  { name: 'Kenya', code: 'KE', lat: -0.02, lon: 37.91 },
  { name: 'Ghana', code: 'GH', lat: 7.95, lon: -1.02 },
  { name: 'Gambia', code: 'GM', lat: 13.44, lon: -15.31 },
  { name: 'Senegal', code: 'SN', lat: 14.5, lon: -14.45 },
  { name: 'Ethiopia', code: 'ET', lat: 9.15, lon: 40.49 },
  { name: 'Tanzania', code: 'TZ', lat: -6.37, lon: 34.89 },
  { name: 'Turkey', code: 'TR', lat: 38.96, lon: 35.24 },
  { name: 'Saudi Arabia', code: 'SA', lat: 23.89, lon: 45.08 },
  { name: 'United Arab Emirates', code: 'AE', lat: 23.42, lon: 53.85 },
  { name: 'Israel', code: 'IL', lat: 31.05, lon: 34.85 },
  { name: 'Iran', code: 'IR', lat: 32.43, lon: 53.69 },
  { name: 'Pakistan', code: 'PK', lat: 30.38, lon: 69.35 },
  { name: 'Bangladesh', code: 'BD', lat: 23.68, lon: 90.36 },
  { name: 'Indonesia', code: 'ID', lat: -0.79, lon: 113.92 },
  { name: 'Malaysia', code: 'MY', lat: 4.21, lon: 108.96 },
  { name: 'Thailand', code: 'TH', lat: 15.87, lon: 100.99 },
  { name: 'Vietnam', code: 'VN', lat: 14.06, lon: 108.28 },
  { name: 'Philippines', code: 'PH', lat: 12.88, lon: 121.77 },
  { name: 'Singapore', code: 'SG', lat: 1.35, lon: 103.82 },
  { name: 'Switzerland', code: 'CH', lat: 46.82, lon: 8.23 },
  { name: 'Austria', code: 'AT', lat: 47.52, lon: 14.55 },
  { name: 'Czech Republic', code: 'CZ', lat: 49.82, lon: 15.47 },
  { name: 'Hungary', code: 'HU', lat: 47.16, lon: 19.5 },
  { name: 'Romania', code: 'RO', lat: 45.94, lon: 24.97 },
  { name: 'Greece', code: 'GR', lat: 39.07, lon: 21.82 },
  { name: 'Venezuela', code: 'VE', lat: 6.42, lon: -66.59 },
  { name: 'Peru', code: 'PE', lat: -9.19, lon: -75.02 },
  { name: 'Cuba', code: 'CU', lat: 21.52, lon: -77.78 },
]

function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function getNearestCountry(lat, lon) {
  let nearest = null
  let minDist = Infinity

  for (const country of COUNTRY_DATA) {
    const dist = haversineDistance(lat, lon, country.lat, country.lon)
    if (dist < minDist) {
      minDist = dist
      nearest = country
    }
  }

  return nearest
}
