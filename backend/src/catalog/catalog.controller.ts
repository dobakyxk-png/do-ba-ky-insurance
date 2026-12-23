import { Controller, Get, Param, Query } from '@nestjs/common';
import { CatalogProduct, CatalogService } from './catalog.service';

@Controller('catalog/products')
export class CatalogController {
  constructor(private readonly catalog: CatalogService) {}

  @Get()
  list(@Query('category') category?: CatalogProduct['category']) {
    return { data: this.catalog.list(category), meta: { source: 'approved-catalog-seed' } };
  }

  @Get(':id')
  detail(@Param('id') id: string) {
    return { data: this.catalog.findById(id), meta: { source: 'approved-catalog-seed' } };
  }
}
