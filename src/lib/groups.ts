import { getCollection } from 'astro:content';
import { getSettings } from './content';
import { findPlace } from './geo';
import { safeUrl } from './text';

export interface Group {
  name: string;
  town: string;
  lat: number | null;
  lng: number | null;
  link: string;
}

async function load(): Promise<Group[]> {
  const settings = await getSettings();
  const entries = await getCollection('groups');
  return Promise.all(
    entries.map(async ({ id, data }) => {
      let { latitude: lat, longitude: lng } = data;
      if (lat === null || lng === null) {
        // Network trouble throws and stops the build, so the live site stays as it was.
        const place =
          (data.postcode && (await findPlace(data.postcode))) || (data.town && (await findPlace(data.town))) || null;
        if (!place) console.warn(`[groups] No location found for "${id}". It won't be on the map.`);
        lat = place?.lat ?? null;
        lng = place?.lng ?? null;
      }
      return { name: data.name, town: data.town, lat, lng, link: safeUrl(data.whatsapp_link) || safeUrl(settings.whatsapp_link) };
    }),
  );
}

let cached: Promise<Group[]> | undefined;

/** Every local group, with its location worked out once per build. */
export const getGroups = () => (import.meta.env.DEV ? load() : (cached ??= load()));
