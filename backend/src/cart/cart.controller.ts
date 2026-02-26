import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/jwt.guard';

type AddDto = { pokemonId: number; qty?: number };
type RemoveDto = { pokemonId: number };

@Controller('cart')
@UseGuards(JwtAuthGuard)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(@Req() req: any) {
    return this.cartService.getCart(req.user.userId);
  }

  @Post('add')
  add(@Req() req: any, @Body() dto: AddDto) {
    return this.cartService.addItem(req.user.userId, dto.pokemonId, dto.qty ?? 1);
  }

  @Post('remove')
  remove(@Req() req: any, @Body() dto: RemoveDto) {
    return this.cartService.removeItem(req.user.userId, dto.pokemonId);
  }

  @Post('clear')
  clear(@Req() req: any) {
    return this.cartService.clear(req.user.userId);
  }
}