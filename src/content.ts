import { getCollection, type CollectionEntry } from 'astro:content';
import { areas, site } from './site';

export const getWork = async (area?: string) =>
  (await getCollection('work', (w) => !area || w.data.area === area)).sort((a, b) => +b.data.ready - +a.data.ready || b.data.date.getTime() - a.data.date.getTime());

export const areaOf = (id: string) => areas.find((a) => a.id === id)!;

// What an area without anything in it shows
export const soonRow = [{ title: '', label: site.soon }];

// One line in a list. Without a page of its own there is no link.
export const toItem = ({ id, data: d }: CollectionEntry<'work'>) => ({
  title: d.title, label: d.status ?? (d.ready ? d.play && 'Play' : site.soon), out: !!d.link,
  href: d.link ?? (d.ready ? `/${d.area}/${id}/` : undefined),
});
