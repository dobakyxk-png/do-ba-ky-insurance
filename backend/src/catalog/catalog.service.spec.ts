import { CatalogService } from './catalog.service';

describe('CatalogService', () => {
  it('returns only approved seed products', () => {
    const service = new CatalogService();
    const products = service.list();
    expect(products.length).toBe(3);
    expect(products.every((product) => product.status === 'approved')).toBe(true);
  });

  it('filters products by category', () => {
    const service = new CatalogService();
    expect(service.list('health').map((product) => product.id)).toEqual(['health-plus']);
  });
});
