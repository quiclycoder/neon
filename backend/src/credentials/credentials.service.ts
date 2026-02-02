import { Injectable } from '@nestjs/common';
import { RelayerService } from '../relayer/relayer.service';
import { helpers } from '@ckb-lumos/lumos';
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

@Injectable()
export class CredentialsService {
    constructor(
        private readonly relayerService: RelayerService,
        private readonly prisma: PrismaService
    ) { }

    async issue(dto: CreateCredentialDto): Promise<Credential> {
        // 1. Get or Create Default Organization (since frontend doesn't send issuerId)
        let organization = await this.prisma.organization.findFirst();
        if (!organization) {
            organization = await this.prisma.organization.create({
                data: {
                    name: 'Default Organization',
                    email: 'default@example.com',
                }
            });
        }

        // 2. Create Credential in DB (Pending)
        const credential = await this.prisma.credential.create({
            data: {
                title: dto.title,
                description: dto.description,
                recipientName: dto.recipientName,
                recipientEmail: dto.recipientEmail,
                issuerId: organization.id,
                credentialType: dto.credentialType,
                // STATUS uses default 'pending'
            }
        });

        try {
            // 3. Relay Transaction
            const txHash = await this.relayerService.signAndSend(helpers.TransactionSkeleton({}));

            // 4. Update Credential with Hash
            return await this.prisma.credential.update({
                where: { id: credential.id },
                data: {
                    txHash: txHash,
                    status: 'minted',
                }
            });
        } catch (error) {
            console.error("Minting failed", error);
            return credential; // Return pending credential
        }
    }

    async findAll(): Promise<Credential[]> {
        return this.prisma.credential.findMany();
    }

    async findOne(id: string): Promise<Credential | null> {
        return this.prisma.credential.findUnique({ where: { id } });
    }
}
