import { CHENGANNUR_LOCAL_BODIES, type StaticLocalBody } from '@kerala-civic/shared';

export interface ReverseGeoResult {
  displayName: string;
  matchedLocalBodySlug: string;
  matchedLocalBodyName: string;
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

export function findNearestChengannurLocalBody(lat: number, lng: number): StaticLocalBody {
  let best = CHENGANNUR_LOCAL_BODIES[0];
  let bestDist = Infinity;
  for (const lb of CHENGANNUR_LOCAL_BODIES) {
    const d = haversineKm(lat, lng, lb.lat, lb.lng);
    if (d < bestDist) {
      bestDist = d;
      best = lb;
    }
  }
  return best;
}

export async function reverseGeocodeNominatim(lat: number, lng: number): Promise<ReverseGeoResult> {
  const nearest = findNearestChengannurLocalBody(lat, lng);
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
      matchedLocalBodyName: matched.name,
    };
  } catch {
    return {
      displayName: `Near ${nearest.name}, Chengannur Taluk (${lat.toFixed(5)}, ${lng.toFixed(5)})`,
      matchedLocalBodySlug: nearest.slug,
      matchedLocalBodyName: nearest.name,
    };
  }
}
