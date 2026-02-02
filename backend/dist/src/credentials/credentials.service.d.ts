import { RelayerService } from '../relayer/relayer.service';
import { PrismaService } from '../prisma/prisma.service';
import { Credential } from '@prisma/client';
export interface CreateCredentialDto {
    title: string;
    description: string;
    recipientName: string;
    recipientEmail: string;
    credentialType: string;
    signature?: string;
    issuerAddress?: string;
}
export declare class CredentialsService {
    private readonly relayerService;
    private readonly prisma;
    constructor(relayerService: RelayerService, prisma: PrismaService);
    issue(dto: CreateCredentialDto): Promise<Credential>;
    findAll(): Promise<Credential[]>;
    findOne(id: string): Promise<Credential | null>;
}
