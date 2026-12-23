import { Injectable } from '@nestjs/common';

export type CatalogProduct = {
  id: string;
  name: string;
  category: 'health' | 'auto' | 'home';
  insurer: string;
  status: 'draft' | 'approved' | 'archived';
  referencePremiumVnd: number;
  benefits: string[];
};

@Injectable()
export class CatalogService {
  private readonly products: CatalogProduct[] = [
    { id: 'health-plus', name: 'Sống khỏe chủ động', category: 'health', insurer: 'DBK Care', status: 'approved', referencePremiumVnd: 1890000, benefits: ['Bảo lãnh viện phí 24/7', 'Nội trú đến 500 triệu'] },
    { id: 'auto-smart', name: 'Ô tô an tâm toàn diện', category: 'auto', insurer: 'DBK Auto', status: 'approved', referencePremiumVnd: 1250000, benefits: ['Cứu hộ 24/7', 'Chọn gara yêu thích'] },
    { id: 'home-safe', name: 'Nhà mình bình an', category: 'home', insurer: 'DBK Home', status: 'approved', referencePremiumVnd: 690000, benefits: ['Bảo vệ tài sản đến 2 tỷ', 'Tư vấn khảo sát miễn phí'] },
  ];

  list(category?: CatalogProduct['category']) {
    return this.products.filter((product) => !category || product.category === category);
  }

  findById(id: string) {
    return this.products.find((product) => product.id === id) ?? null;
  }
}
