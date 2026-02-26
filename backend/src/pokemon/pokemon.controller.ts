import { Controller, Get, Param, Query } from '@nestjs/common';
import { PokemonService } from './pokemon.service';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Get()
  list(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ) {
    const l = limit ? Number(limit) : 20;
    const o = offset ? Number(offset) : 0;
    return this.pokemonService.list(l, o);
  }

  @Get(':id')
  detail(@Param('id') id: string) {
    return this.pokemonService.detail(Number(id));
  }
}