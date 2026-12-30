import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Editors can leave optional boxes empty, which saves as '' or null, so both are allowed.
const text = z.union([z.string(), z.number()]).nullish().transform((v) => String(v ?? '').trim());
const coordinate = z.union([z.number(), z.string()]).nullish().transform((v) => {
  const n = v === '' || v == null ? NaN : Number(v);
  return Number.isFinite(n) ? n : null;
});
const day = z
  .union([z.date(), z.string()])
  .transform((v) => (v instanceof Date ? v.toISOString() : v).slice(0, 10))
  .refine((v) => /^\d{4}-\d{2}-\d{2}$/.test(v), 'Pick a date for this event.');

const load = (folder: string) => glob({ pattern: '**/*.yml', base: `./src/content/${folder}` });

export const collections = {
  pages: defineCollection({ loader: load('pages'), schema: z.record(z.string(), z.any()) }),
  events: defineCollection({
    loader: load('events'),
    schema: z.object({
      title: z.coerce.string(),
      date: day,
      place: text,
      image: text,
      image_alt: text,
      text,
      link: text,
      main_story: z.boolean().nullish().transform(Boolean),
    }),
  }),
  groups: defineCollection({
    loader: load('groups'),
    schema: z.object({
      name: z.coerce.string(),
      town: text,
      postcode: text,
      latitude: coordinate,
      longitude: coordinate,
      whatsapp_link: text,
    }),
  }),
  resources: defineCollection({
    loader: load('resources'),
    schema: z.object({ title: z.coerce.string(), text, file: text, order: coordinate }),
  }),
  settings: defineCollection({
    loader: glob({ pattern: 'settings.yml', base: './src/content' }),
    schema: z.object({
      whatsapp_link: text,
      whatsapp_qr: text,
      mailing_link: text,
      contact_email: text,
      footer_heading: text,
      footer_button: text,
      social_links: z.array(z.object({ label: text, url: text })).nullish().transform((v) => v ?? []),
    }),
  }),
};
