import { Injectable } from '@nestjs/common';
import { promises as fs } from 'fs';
import * as path from 'path';

export type CartItem = { pokemonId: number; qty: number };
export type CartsDb = Record<string, CartItem[]>; 

@Injectable()
export class CartService {
  private readonly cartsFilePath = path.join(process.cwd(), 'data', 'carts.json');

  private async readDb(): Promise<CartsDb> {
    const raw = await fs.readFile(this.cartsFilePath, 'utf-8');
    return JSON.parse(raw) as CartsDb;
  }

  private async writeDb(db: CartsDb): Promise<void> {
    await fs.writeFile(this.cartsFilePath, JSON.stringify(db, null, 2), 'utf-8');
  }

  async getCart(userId: string): Promise<CartItem[]> {
    const db = await this.readDb();
    return db[userId] ?? [];
  }

  async addItem(userId: string, pokemonId: number, qty = 1): Promise<CartItem[]> {
    const db = await this.readDb();
    const cart = db[userId] ?? [];

    const existing = cart.find(i => i.pokemonId === pokemonId);
    if (existing) existing.qty += qty;
    else cart.push({ pokemonId, qty });

    db[userId] = cart;
    await this.writeDb(db);
    return cart;
  }

  async removeItem(userId: string, pokemonId: number): Promise<CartItem[]> {
    const db = await this.readDb();
    const cart = (db[userId] ?? []).filter(i => i.pokemonId !== pokemonId);

    db[userId] = cart;
    await this.writeDb(db);
    return cart;
  }

  async clear(userId: string): Promise<CartItem[]> {
    const db = await this.readDb();
    db[userId] = [];
    await this.writeDb(db);
    return [];
  }
}