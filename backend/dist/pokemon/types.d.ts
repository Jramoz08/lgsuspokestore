export type PokemonProduct = {
    id: number;
    name: string;
    image: string;
    price: number;
    category: string;
};
export type PokemonProductDetail = PokemonProduct & {
    imageAnimated: string;
    description: string;
    types: string[];
    stats: Array<{
        name: string;
        value: number;
    }>;
};
