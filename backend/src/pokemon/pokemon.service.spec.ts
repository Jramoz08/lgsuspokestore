import { PokemonService } from './pokemon.service';
import { HttpService } from '@nestjs/axios';

describe('PokemonService (unit)', () => {
  let service: PokemonService;

  beforeEach(() => {
    // no lo usamos en estos tests, pero Nest lo requiere en constructor
    const http = {} as unknown as HttpService;
    service = new PokemonService(http);
  });

  it('priceFromId debe ser estable y mayor que 0', () => {
    const s: any = service;
    const p1 = s.priceFromId(1);
    const p2 = s.priceFromId(1);
    const p25 = s.priceFromId(25);

    expect(p1).toBeGreaterThan(0);
    expect(p1).toBe(p2);          // estable
    expect(p25).toBeGreaterThan(0);
  });

  it('categoryFromTypes debe devolver categoria esperada', () => {
    const s: any = service;
    expect(s.categoryFromTypes(['fire'])).toBe('Fire');
    expect(s.categoryFromTypes(['water'])).toBe('Water');
    expect(s.categoryFromTypes(['grass'])).toBe('Nature');
    expect(s.categoryFromTypes(['dragon'])).toBe('Dragon');
    expect(s.categoryFromTypes(['unknown'])).toBe('Classic');
  });
});