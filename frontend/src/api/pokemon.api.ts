import { http } from './http';

export type PokemonProduct = {
  id: number;
  name: string;
  image: string;
  price: number;
  category: string;
};

export type PokemonDetail = {
  id: number;
  name: string;
  image: string;
  imageAnimated: string;
  price: number;
  category: string;
  description: string;
  types: string[];
  stats: Array<{ name: string; value: number }>;
};

export async function getPokemons(limit = 20, offset = 0) {
  const res = await http.get<PokemonProduct[]>(
    `/pokemon?limit=${limit}&offset=${offset}`
  );
  return res.data;
}

export async function getPokemonDetail(id: number) {
  const res = await http.get<PokemonDetail>(`/pokemon/${id}`);
  return res.data;
}