import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { HealthModule } from './health/health.module';
import { FirmModule } from './firm/firm.module';
import { OrdersModule } from './orders/orders.module';
import { ArtworksModule } from './artworks/artworks.module';
import { InstallationsModule } from './installations/installations.module';
import { AssembliesModule } from './assemblies/assemblies.module';
import { MouldingsModule } from './mouldings/mouldings.module';
import { DashboardModule } from './dashboard/dashboard.module';

@Module({
  imports: [
    PrismaModule,
    HealthModule,
    AuthModule,
    FirmModule,
    OrdersModule,
    ArtworksModule,
    InstallationsModule,
    AssembliesModule,
    MouldingsModule,
    DashboardModule,
  ],
})
export class AppModule {}
