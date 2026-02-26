"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PokemonService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
let PokemonService = class PokemonService {
    http;
    baseUrl = 'https://pokeapi.co/api/v2';
    constructor(http) {
        this.http = http;
    }
    priceFromId(id) {
        const base = 9900;
        const variable = (id % 25) * 700;
        return base + variable;
    }
    categoryFromTypes(types) {
        if (types.includes('legendary'))
            return 'Legendary';
        if (types.includes('dragon'))
            return 'Dragon';
        if (types.includes('psychic'))
            return 'Mystic';
        if (types.includes('fire'))
            return 'Fire';
        if (types.includes('water'))
            return 'Water';
        if (types.includes('grass'))
            return 'Nature';
        if (types.includes('electric'))
            return 'Electric';
        return 'Classic';
    }
    imageFromDetail(detail) {
        return (detail.sprites?.other?.['official-artwork']?.front_default ??
            detail.sprites?.front_default ??
            '');
    }
    animatedImageFromDetail(detail) {
        return (detail.sprites?.versions?.['generation-v']?.['black-white']?.animated
            ?.front_default ?? '');
    }
    toProduct(detail) {
        const types = detail.types.map((t) => t.type.name);
        return {
            id: detail.id,
            name: detail.name,
            image: this.imageFromDetail(detail),
            price: this.priceFromId(detail.id),
            category: this.categoryFromTypes(types),
        };
    }
    async list(limit = 20, offset = 0) {
        const list$ = this.http.get(`${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`);
        const listRes = await (0, rxjs_1.firstValueFrom)(list$);
        const detailPromises = listRes.data.results.map(async (p) => {
            const detail$ = this.http.get(p.url);
            const detailRes = await (0, rxjs_1.firstValueFrom)(detail$);
            return this.toProduct(detailRes.data);
        });
        return Promise.all(detailPromises);
    }
    async detail(id) {
        const detail$ = this.http.get(`${this.baseUrl}/pokemon/${id}`);
        const detailRes = await (0, rxjs_1.firstValueFrom)(detail$);
        const d = detailRes.data;
        const base = this.toProduct(d);
        const types = d.types.map((t) => t.type.name);
        const stats = d.stats.map((s) => ({
            name: s.stat.name,
            value: s.base_stat,
        }));
        const description = `A ${types.join('/')} Pokémon with balanced power. ` +
            `Height: ${d.height}, Weight: ${d.weight}. ` +
            `Top stat: ${stats.sort((a, b) => b.value - a.value)[0]?.name ?? 'unknown'}.`;
        const imageAnimated = this.animatedImageFromDetail(d);
        return {
            ...base,
            imageAnimated: imageAnimated || base.image,
            description,
            types,
            stats,
        };
    }
};
exports.PokemonService = PokemonService;
exports.PokemonService = PokemonService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], PokemonService);
//# sourceMappingURL=pokemon.service.js.map