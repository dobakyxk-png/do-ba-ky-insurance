import { Controller, Get } from '@nestjs/common';

@Controller('admin')
export class AdminController {
  @Get('readiness')
  readiness() {
    return {
      data: {
        catalog: 'seed-only',
        rateCards: 'not-configured',
        payment: 'not-configured',
        policyIssuance: 'not-configured',
        aiKnowledgeBase: 'not-configured',
      },
      meta: { warning: 'Không dùng endpoint này để cấp quyền vận hành hoặc phát hành hợp đồng.' },
    };
  }
}
