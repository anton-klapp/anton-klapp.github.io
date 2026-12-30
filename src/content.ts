import { getCollection } from 'astro:content';

const newest = (a: any, b: any) => b.data.date - a.data.date;

export const getProjects = async () =>
  (await getCollection('projects')).sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || newest(a, b));
export const getInsights = async () => (await getCollection('insights')).sort(newest);
export const getTools = async () => (await getCollection('tools')).sort((a, b) => a.data.order - b.data.order);

// A section and its menu item exist only when there is something in it.
export const getMenu = async () => [
  (await getProjects()).length && { label: 'Projects', href: '/#projects', path: '/projects/' },
  (await getInsights()).length && { label: 'Insights', href: '/#insights', path: '/insights/' },
  (await getTools()).length && { label: 'Toolbox', href: '/#toolbox', path: '/toolbox/' },
  { label: 'About', href: '/#about', path: '/about/' },
].filter((x) => !!x);
