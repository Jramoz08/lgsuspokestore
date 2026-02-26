import { HttpService } from '@nestjs/axios';
import { PokemonProduct, PokemonProductDetail } from './types';
export declare class PokemonService {
    private readonly http;
    private readonly baseUrl;
    constructor(http: HttpService);
    private priceFromId;
    private categoryFromTypes;
    private imageFromDetail;
    private animatedImageFromDetail;
    private toProduct;
    list(limit?: number, offset?: number): Promise<PokemonProduct[]>;
    detail(id: number): Promise<PokemonProductDetail>;
}
