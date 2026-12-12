import { CHENGANNUR_LOCAL_BODIES, type StaticLocalBody } from '@kerala-civic/shared';

export interface ReverseGeoResult {
  displayName: string;
  matchedLocalBodySlug: string;
  matchedLocalBodyName: string;
  isWithinLiveZone: boolean;
  detectedDistrictName: string | null;
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findNearestChengannurLocalBody(lat: number, lng: number): {
  localBody: StaticLocalBody;
  distanceKm: number;
} {
  let best = CHENGANNUR_LOCAL_BODIES[0];
  let bestDist = Infinity;
  for (const lb of CHENGANNUR_LOCAL_BODIES) {
    const d = haversineKm(lat, lng, lb.lat, lb.lng);
    if (d < bestDist) {
      bestDist = d;
      best = lb;
    }
  }
  return { localBody: best, distanceKm: bestDist };
}

export async function reverseGeocodeNominatim(lat: number, lng: number): Promise<ReverseGeoResult> {
  const { localBody: nearest, distanceKm } = findNearestChengannurLocalBody(lat, lng);
  const isWithinLiveZone = distanceKm <= 20;
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=16&addressdetails=1`,
      {
        headers: {
          Accept: 'application/json',
        },
      }
    );
    if (!res.ok) throw new Error('Nominatim error');
    const data = await res.json();
    const addr = data.address || {};
    const rawPlace = (
      addr.village ||
      addr.town ||
      addr.city ||
      addr.suburb ||
      addr.county ||
      ''
    ).toLowerCase();

    const matched =
      CHENGANNUR_LOCAL_BODIES.find((lb) =>
        rawPlace.includes(lb.name.replace(' Grama Panchayat', '').replace(' Municipality', '').toLowerCase())
      ) || nearest;

    return {
      displayName: data.display_name || `${lat.toFixed(5)}, ${lng.toFixed(5)}`,
      matchedLocalBodySlug: matched.slug,
      matchedLocalBodyName: isWithinLiveZone
        ? matched.name
        : addr.city || addr.town || addr.village || addr.state_district || 'Outside Live Zone',
      isWithinLiveZone,
      detectedDistrictName: addr.state_district || addr.county || null,
    };
  } catch {
    return {
      displayName: isWithinLiveZone
        ? `Near ${nearest.name}, Chengannur Taluk (${lat.toFixed(5)}, ${lng.toFixed(5)})`
        : `${lat.toFixed(5)}, ${lng.toFixed(5)}`,
      matchedLocalBodySlug: nearest.slug,
      matchedLocalBodyName: isWithinLiveZone ? nearest.name : 'Outside Live Zone',
      isWithinLiveZone,
      detectedDistrictName: null,
    };
  }
}
