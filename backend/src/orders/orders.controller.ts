import { Body, Controller, Post } from '@nestjs/common';
import { IsEmail, IsString } from 'class-validator';
import { OrderInput, OrdersService } from './orders.service';

class CreateOrderDto implements OrderInput {
  @IsString()
  quoteId!: string;

  @IsEmail()
  customerEmail!: string;
}

@Controller('orders')
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Post()
  create(@Body() body: CreateOrderDto) {
    return { data: this.orders.create(body), meta: { issuance: 'payment-required' } };
  }
}
