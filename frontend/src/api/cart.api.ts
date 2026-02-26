import { http } from './http';

export type CartItem = {
  pokemonId: number;
  qty: number;
};

export async function getCart() {
  const res = await http.get<CartItem[]>('/cart');
  return res.data;
}

export async function addToCart(pokemonId: number, qty = 1) {
  const res = await http.post<CartItem[]>('/cart/add', { pokemonId, qty });
  return res.data;
}

export async function removeFromCart(pokemonId: number) {
  const res = await http.post<CartItem[]>('/cart/remove', { pokemonId });
  return res.data;
}

export async function clearCart() {
  const res = await http.post<CartItem[]>('/cart/clear');
  return res.data;
}