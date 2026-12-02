import menuData from '../data/menu.json';

export type MenuItem = (typeof menuData)[number] & { slug: string; available: boolean };

export async function getMenu(): Promise<MenuItem[]> {
  return menuData.map((item) => ({ ...item, slug: item.id, available: true }));
}
