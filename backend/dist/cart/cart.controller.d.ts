import { CartService } from './cart.service';
type AddDto = {
    pokemonId: number;
    qty?: number;
};
type RemoveDto = {
    pokemonId: number;
};
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    getCart(req: any): Promise<import("./cart.service").CartItem[]>;
    add(req: any, dto: AddDto): Promise<import("./cart.service").CartItem[]>;
    remove(req: any, dto: RemoveDto): Promise<import("./cart.service").CartItem[]>;
    clear(req: any): Promise<import("./cart.service").CartItem[]>;
}
export {};
