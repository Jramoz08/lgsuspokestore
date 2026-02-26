import type { CartItem } from '../api/cart.api';

export function calcCartCount(items: CartItem[]): number {
  return items.reduce((acc, i) => acc + i.qty, 0);
}