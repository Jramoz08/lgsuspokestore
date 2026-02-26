export type CartItem = {
    pokemonId: number;
    qty: number;
};
export type CartsDb = Record<string, CartItem[]>;
export declare class CartService {
    private readonly cartsFilePath;
    private readDb;
    private writeDb;
    getCart(userId: string): Promise<CartItem[]>;
    addItem(userId: string, pokemonId: number, qty?: number): Promise<CartItem[]>;
    removeItem(userId: string, pokemonId: number): Promise<CartItem[]>;
    clear(userId: string): Promise<CartItem[]>;
}
