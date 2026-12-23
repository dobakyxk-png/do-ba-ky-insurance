import { BadRequestException, Injectable } from '@nestjs/common';

export type OrderInput = { quoteId: string; customerEmail: string };

@Injectable()
export class OrdersService {
  create(input: OrderInput) {
    if (!input.quoteId || !input.customerEmail) {
      throw new BadRequestException('quoteId and customerEmail are required');
    }
    return {
      orderId: `ORD-${Date.now()}`,
      quoteId: input.quoteId,
      customerEmail: input.customerEmail,
      status: 'awaiting_payment',
      payment: { status: 'not_configured', provider: null },
      policy: { status: 'blocked_until_verified_payment' },
    };
  }
}
