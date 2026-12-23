import { Body, Controller, Post } from '@nestjs/common';
import { IsString, MinLength } from 'class-validator';
import { AiService } from './ai.service';

class AskAiDto {
  @IsString()
  @MinLength(3)
  question!: string;
}

@Controller('ai')
export class AiController {
  constructor(private readonly ai: AiService) {}

  @Post('advisor/messages')
  ask(@Body() body: AskAiDto) {
    return { data: this.ai.answer(body.question), meta: { grounded: false } };
  }
}
