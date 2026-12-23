import { BadRequestException, Injectable } from '@nestjs/common';

export type QuoteRequest = { productId: string; answers: Record<string, string | number | boolean> };

@Injectable()
export class QuoteService {
  create(request: QuoteRequest) {
    if (!request.productId) throw new BadRequestException('productId is required');
    return {
      status: 'needs_review',
      productId: request.productId,
      premiumVnd: null,
      currency: 'VND',
      message: 'Chưa có biểu phí đã phê duyệt cho môi trường này; chuyển chuyên viên xác nhận.',
      source: 'no-approved-rate-card',
    };
  }
}
