import { Body, Controller, Post } from '@nestjs/common';
import { IsString, MinLength } from 'class-validator';
import { ClaimsService } from './claims.service';

class CreateClaimDto {
  @IsString()
  policyNo!: string;

  @IsString()
  @MinLength(10)
  description!: string;
}

@Controller('claims')
export class ClaimsController {
  constructor(private readonly claims: ClaimsService) {}

  @Post()
  submit(@Body() body: CreateClaimDto) {
    return { data: this.claims.submit(body), meta: { status: 'received' } };
  }
}
