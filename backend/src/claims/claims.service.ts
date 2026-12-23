import { Injectable } from '@nestjs/common';

@Injectable()
export class ClaimsService {
  submit(input: { policyNo: string; description: string }) {
    return {
      claimNo: `CLM-${Date.now()}`,
      policyNo: input.policyNo,
      status: 'submitted',
      nextStep: 'Nhân viên DBK sẽ kiểm tra hồ sơ và yêu cầu bổ sung chứng từ nếu cần.',
      documents: [],
    };
  }
}
