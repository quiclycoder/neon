import { Module } from '@nestjs/common';
import { CredentialsService } from './credentials.service';
import { CredentialsController } from './credentials.controller';
import { RelayerModule } from '../relayer/relayer.module';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [RelayerModule, PrismaModule],
    controllers: [CredentialsController],
    providers: [CredentialsService],
})
export class CredentialsModule { }
