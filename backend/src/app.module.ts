import { Module } from '@nestjs/common';
import { CatalogModule } from './catalog/catalog.module';
import { QuoteModule } from './quote/quote.module';
import { ClaimsModule } from './claims/claims.module';
import { AdminModule } from './admin/admin.module';
import { OrdersModule } from './orders/orders.module';
import { AiModule } from './ai/ai.module';
import { HealthController } from './health.controller';

@Module({ imports: [CatalogModule, QuoteModule, ClaimsModule, AdminModule, OrdersModule, AiModule], controllers: [HealthController] })
export class AppModule {}
