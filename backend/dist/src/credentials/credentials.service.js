"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CredentialsService = void 0;
const common_1 = require("@nestjs/common");
const relayer_service_1 = require("../relayer/relayer.service");
const lumos_1 = require("@ckb-lumos/lumos");
const prisma_service_1 = require("../prisma/prisma.service");
let CredentialsService = class CredentialsService {
    relayerService;
    prisma;
    constructor(relayerService, prisma) {
        this.relayerService = relayerService;
        this.prisma = prisma;
    }
    async issue(dto) {
        let organization = await this.prisma.organization.findFirst();
        if (!organization) {
            organization = await this.prisma.organization.create({
                data: {
                    name: 'Default Organization',
                    email: 'default@example.com',
                }
            });
        }
        const credential = await this.prisma.credential.create({
            data: {
                title: dto.title,
                description: dto.description,
                recipientName: dto.recipientName,
                recipientEmail: dto.recipientEmail,
                issuerId: organization.id,
                credentialType: dto.credentialType,
            }
        });
        try {
            const txHash = await this.relayerService.signAndSend(lumos_1.helpers.TransactionSkeleton({}));
            return await this.prisma.credential.update({
                where: { id: credential.id },
                data: {
                    txHash: txHash,
                    status: 'minted',
                }
            });
        }
        catch (error) {
            console.error("Minting failed", error);
            return credential;
        }
    }
    async findAll() {
        return this.prisma.credential.findMany();
    }
    async findOne(id) {
        return this.prisma.credential.findUnique({ where: { id } });
    }
};
exports.CredentialsService = CredentialsService;
exports.CredentialsService = CredentialsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [relayer_service_1.RelayerService,
        prisma_service_1.PrismaService])
], CredentialsService);
//# sourceMappingURL=credentials.service.js.map