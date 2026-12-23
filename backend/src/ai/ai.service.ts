import { Injectable } from '@nestjs/common';

@Injectable()
export class AiService {
  answer(question: string) {
    return {
      answer: 'Tôi chưa có tài liệu sản phẩm đã phê duyệt để trả lời chắc chắn câu hỏi này. Tôi sẽ chuyển bạn tới chuyên viên DBK.',
      citations: [],
      handoff: { required: true, reason: 'approved-knowledge-base-not-configured' },
      question,
    };
  }
}
