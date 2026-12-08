// In the order the tour visits them. `at` is the city's spot on the 720 × 800 map
// of India (placed from its latitude and longitude); `card` is where its photo opens.
export const OFFICES = [
  { id: 'delhi', name: 'Delhi', note: '650 km from HQ', place: 'Cyber Hub, Gurugram', street: 'Cyber Hub, Gurugram', region: 'Delhi NCR 122002', at: [227, 235], card: [270, 150] },
  { id: 'indore', name: 'Indore', note: 'Headquarters', place: 'Vijay Nagar', street: '901 Cliffton Corporate Park, 11/6, AB Road, Sector A, Aranya Nagar, VijayNagar', region: 'Indore, MP 452010', at: [199, 379], card: [248, 285] },
  { id: 'mumbai', name: 'Mumbai', note: '520 km from HQ', place: 'Bandra Kurla Complex', street: 'BKC, Bandra Kurla Complex', region: 'Mumbai, Maharashtra 400051', at: [130, 471], card: [-20, 505] },
  { id: 'hyderabad', name: 'Hyderabad', note: '640 km from HQ', place: 'HITEC City', street: 'HITEC City, Madhapur', region: 'Hyderabad, Telangana', at: [256, 511], card: [300, 435] },
  { id: 'bengaluru', name: 'Bengaluru', note: '1100 km from HQ', place: 'Karnataka', street: 'Brigade International Financial Center, Block 14, Zone-1, GIFT City', region: 'Bengaluru, Karnataka', at: [238, 623], card: [282, 555] },
]

// A smooth curve through the cities, one piece per leg.
const points = OFFICES.map((office) => office.at)
const control = (point, before, after, sign) => [0, 1].map((i) => (point[i] + (sign * (after[i] - before[i])) / 6).toFixed(1))
export const LEGS = points.slice(1).map((end, i) => {
  const start = points[i]
  return `C${control(start, points[i - 1] ?? start, end, 1)} ${control(end, start, points[i + 2] ?? end, -1)} ${end}`
})
export const START = `M${points[0]}`
