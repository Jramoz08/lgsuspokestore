import { PokemonService } from './pokemon.service';
export declare class PokemonController {
    private readonly pokemonService;
    constructor(pokemonService: PokemonService);
    list(limit?: string, offset?: string): Promise<import("./types").PokemonProduct[]>;
    detail(id: string): Promise<import("./types").PokemonProductDetail>;
}
