import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { PokemonProduct, PokemonProductDetail } from './types';

type PokeListResponse = {
  results: Array<{ name: string; url: string }>;
};

type PokeDetailResponse = {
  id: number;
  name: string;
  sprites: {
    other?: {
      ['official-artwork']?: { front_default?: string };
    };
    front_default?: string;
    versions?: {
      ['generation-v']?: {
        ['black-white']?: {
          animated?: {
            front_default?: string;
          };
        };
      };
    };
  };
  types: Array<{ type: { name: string } }>;
  stats: Array<{ base_stat: number; stat: { name: string } }>;
  height: number;
  weight: number;
};

@Injectable()
export class PokemonService {
  private readonly baseUrl = 'https://pokeapi.co/api/v2';

  constructor(private readonly http: HttpService) {}

  // Regla estable para inventar precio (consistente y "tiene lógica")
  private priceFromId(id: number): number {
    // Precio base + variación con id (nunca 0)
    const base = 9900;
    const variable = (id % 25) * 700; // 0..16800
    return base + variable;
  }

  // Regla estable para inventar categoría
  private categoryFromTypes(types: string[]): string {
    if (types.includes('legendary')) return 'Legendary'; // (no siempre existirá, pero dejamos regla)
    if (types.includes('dragon')) return 'Dragon';
    if (types.includes('psychic')) return 'Mystic';
    if (types.includes('fire')) return 'Fire';
    if (types.includes('water')) return 'Water';
    if (types.includes('grass')) return 'Nature';
    if (types.includes('electric')) return 'Electric';
    return 'Classic';
  }

  private imageFromDetail(detail: PokeDetailResponse): string {
    return (
      detail.sprites?.other?.['official-artwork']?.front_default ??
      detail.sprites?.front_default ??
      ''
    );
  }

  private animatedImageFromDetail(detail: PokeDetailResponse): string {
    return (
      detail.sprites?.versions?.['generation-v']?.['black-white']?.animated
        ?.front_default ?? ''
    );
  }

  private toProduct(detail: PokeDetailResponse): PokemonProduct {
    const types = detail.types.map((t) => t.type.name);
    return {
      id: detail.id,
      name: detail.name,
      image: this.imageFromDetail(detail),
      price: this.priceFromId(detail.id),
      category: this.categoryFromTypes(types),
    };
  }

  async list(limit = 20, offset = 0): Promise<PokemonProduct[]> {
    const list$ = this.http.get<PokeListResponse>(
      `${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`,
    );
    const listRes = await firstValueFrom(list$);

    // Para convertir "listado" en productos, necesitamos el detalle de cada pokemon
    const detailPromises = listRes.data.results.map(async (p) => {
      const detail$ = this.http.get<PokeDetailResponse>(p.url);
      const detailRes = await firstValueFrom(detail$);
      return this.toProduct(detailRes.data);
    });

    return Promise.all(detailPromises);
  }

  async detail(id: number): Promise<PokemonProductDetail> {
    const detail$ = this.http.get<PokeDetailResponse>(
      `${this.baseUrl}/pokemon/${id}`,
    );
    const detailRes = await firstValueFrom(detail$);
    const d = detailRes.data;

    const base = this.toProduct(d);

    const types = d.types.map((t) => t.type.name);
    const stats = d.stats.map((s) => ({
      name: s.stat.name,
      value: s.base_stat,
    }));

    // Descripción inventada con datos reales (se siente “producto”)
    const description =
      `A ${types.join('/')} Pokémon with balanced power. ` +
      `Height: ${d.height}, Weight: ${d.weight}. ` +
      `Top stat: ${stats.sort((a, b) => b.value - a.value)[0]?.name ?? 'unknown'}.`;

    const imageAnimated = this.animatedImageFromDetail(d);

    return {
      ...base,
      imageAnimated: imageAnimated || base.image, // fallback a estática
      description,
      types,
      stats,
    };
  }
}
