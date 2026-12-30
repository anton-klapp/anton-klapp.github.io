import { getCollection } from 'astro:content';
import { areas, site } from './site';

export const getWork = async (area?: string) =>
  (await getCollection('work', (w) => !area || w.data.area === area)).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

export const areaOf = (id: string) => areas.find((a) => a.id === id)!;

// The small label on the right: how many are ready, or else what is happening.
export const getAreas = async () => Promise.all(areas.map(async (a) => {
  const all = await getWork(a.id), ready = all.filter((w) => w.data.ready).length;
  return { title: a.name, href: `/${a.id}/`, image: a.image, label: ready ? String(ready) : all[0]?.data.status ?? site.soon };
}));
