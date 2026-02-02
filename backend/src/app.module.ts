
import { Module } from '@nestjs/common';
// import { PrismaModule } from './prisma/prisma.module';
// import { OrganizationsModule } from './organizations/organizations.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
// import { VerificationModule } from './verification/verification.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { CredentialsModule } from './credentials/credentials.module';
import { RelayerModule } from './relayer/relayer.module';
import { PrismaModule } from './prisma/prisma.module';


@Module({
  imports: [DashboardModule, CredentialsModule, RelayerModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
