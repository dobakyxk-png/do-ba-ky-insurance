import { Body, Controller, Post } from '@nestjs/common';
import { IsObject, IsString } from 'class-validator';
import { QuoteRequest, QuoteService } from './quote.service';

class CreateQuoteDto implements QuoteRequest {
  @IsString()
  productId!: string;

  @IsObject()
  answers!: Record<string, string | number | boolean>;
}

@Controller('quotes')
export class QuoteController {
  constructor(private readonly quotes: QuoteService) {}

  @Post()
  create(@Body() body: CreateQuoteDto) {
    return { data: this.quotes.create(body), meta: { calculation: 'server-side-only' } };
  }
}
