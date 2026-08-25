import { DuaItem } from '@/types/dua';
import { manasikItems } from './manasik';
import { adhkarItems } from './adhkar';

export const duaItems: DuaItem[] = [...manasikItems, ...adhkarItems];

export function getItemsByCategory(categoryId: string): DuaItem[] {
  return duaItems
    .filter((item) => item.categoryId === categoryId)
    .filter((item) => item.contentStatus === 'verified')
    .sort((a, b) => a.order - b.order);
}

export function getDuaItem(itemId: string): DuaItem | undefined {
  const item = duaItems.find((entry) => entry.id === itemId);
  if (!item || item.contentStatus !== 'verified') return undefined;
  return item;
}

export function getSiblingItems(categoryId: string, itemId: string) {
  const items = getItemsByCategory(categoryId);
  const index = items.findIndex((item) => item.id === itemId);
  return {
    items,
    index,
    previous: index > 0 ? items[index - 1] : null,
    next: index >= 0 && index < items.length - 1 ? items[index + 1] : null,
  };
}
