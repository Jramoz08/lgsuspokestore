"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const fs_1 = require("fs");
const path = __importStar(require("path"));
let CartService = class CartService {
    cartsFilePath = path.join(process.cwd(), 'data', 'carts.json');
    async readDb() {
        const raw = await fs_1.promises.readFile(this.cartsFilePath, 'utf-8');
        return JSON.parse(raw);
    }
    async writeDb(db) {
        await fs_1.promises.writeFile(this.cartsFilePath, JSON.stringify(db, null, 2), 'utf-8');
    }
    async getCart(userId) {
        const db = await this.readDb();
        return db[userId] ?? [];
    }
    async addItem(userId, pokemonId, qty = 1) {
        const db = await this.readDb();
        const cart = db[userId] ?? [];
        const existing = cart.find(i => i.pokemonId === pokemonId);
        if (existing)
            existing.qty += qty;
        else
            cart.push({ pokemonId, qty });
        db[userId] = cart;
        await this.writeDb(db);
        return cart;
    }
    async removeItem(userId, pokemonId) {
        const db = await this.readDb();
        const cart = (db[userId] ?? []).filter(i => i.pokemonId !== pokemonId);
        db[userId] = cart;
        await this.writeDb(db);
        return cart;
    }
    async clear(userId) {
        const db = await this.readDb();
        db[userId] = [];
        await this.writeDb(db);
        return [];
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)()
], CartService);
//# sourceMappingURL=cart.service.js.map