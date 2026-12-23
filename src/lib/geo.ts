// Used at build time (to place groups) and in the browser (to place the visitor).
const API = 'https://api.postcodes.io';

export interface Place {
  label: string;
  lat: number;
  lng: number;
}

async function get(path: string, signal?: AbortSignal): Promise<any | null> {
  const res = await fetch(API + path, { signal });
  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) throw new Error(`postcodes.io answered ${res.status}`);
  return (await res.json()).result;
}

const SIZE: Record<string, number> = { City: 5, Town: 4, 'Other Settlement': 2, 'Suburban Area': 2, Village: 1 };
const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** Finds a UK postcode, the first half of a postcode, or a town. Returns null if there is no match. */
export async function findPlace(query: string, signal?: AbortSignal): Promise<Place | null> {
  const q = query.trim();
  const code = q.replace(/\s+/g, '').toUpperCase();

  if (/^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(code)) {
    const r = await get(`/postcodes/${code}`, signal);
    return r && r.latitude != null ? { label: r.postcode, lat: r.latitude, lng: r.longitude } : null;
  }
  if (/^[A-Z]{1,2}\d[A-Z\d]?$/.test(code)) {
    const r = await get(`/outcodes/${code}`, signal);
    if (r && r.latitude != null) return { label: r.outcode, lat: r.latitude, lng: r.longitude };
    // Some districts, like SW1, only exist with a letter on the end (SW1A), so use the first postcode there.
    const near = (await get(`/postcodes?limit=1&q=${code}`, signal))?.[0];
    return near && near.latitude != null ? { label: code, lat: near.latitude, lng: near.longitude } : null;
  }

  // "Newport, Wales": search the town, then prefer results in that area.
  const [town, ...rest] = q.split(',');
  const area = clean(rest.join(' '));
  const wanted = clean(town);
  if (!wanted) return null;
  const results: any[] = (await get(`/places?limit=100&q=${encodeURIComponent(town.trim())}`, signal)) ?? [];

  // Welsh places can be listed under their Welsh name first.
  const english = (r: any): string => (r.name_2 && r.name_2_lang === 'eng' ? r.name_2 : r.name_1);

  // Many UK places share a name, so prefer exact names and bigger places.
  const score = (r: any) => {
    const names = [clean(r.name_1), clean(r.name_2 ?? '')];
    const where = clean([r.county_unitary, r.district_borough, r.region, r.country].filter(Boolean).join(' '));
    const match = names.includes(wanted) ? 3 : names.some((n) => n.startsWith(wanted)) ? 1.5 : 0;
    return match + (SIZE[r.local_type] ?? 0) + (area && where.includes(area) ? 10 : 0);
  };
  const spread = (r: any) => (r.max_eastings - r.min_eastings) * (r.max_northings - r.min_northings);
  const best = results.sort((a, b) => score(b) - score(a) || spread(b) - spread(a))[0];
  if (!best) return null;

  const county = String(best.county_unitary || best.region || '').split(' - ').pop();
  const name = english(best);
  const label = county && !clean(county).includes(clean(name)) ? `${name}, ${county}` : name;
  return { label, lat: best.latitude, lng: best.longitude };
}

/** Straight-line distance in miles. */
export function milesBetween(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}
