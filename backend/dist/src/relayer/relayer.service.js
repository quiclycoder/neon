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
var RelayerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.RelayerService = void 0;
const common_1 = require("@nestjs/common");
const lumos_1 = require("@ckb-lumos/lumos");
const common_scripts_1 = require("@ckb-lumos/common-scripts");
let RelayerService = RelayerService_1 = class RelayerService {
    logger = new common_1.Logger(RelayerService_1.name);
    rpcUrl = 'https://testnet.ckb.dev';
    indexerUrl = 'https://testnet.ckb.dev/indexer';
    rpc;
    privateKey = '0x6c9ed03816e31ddade38006e2329e69bd4645bbd230669f603a5f478a99258c0';
    constructor() {
        this.rpc = new lumos_1.RPC(this.rpcUrl);
    }
    async getCapacity() {
        try {
            const tip = await this.rpc.getTipHeader();
            return tip.number;
        }
        catch (error) {
            this.logger.error('Failed to connect to CKB node', error);
            return '0';
        }
    }
    async signAndSend(txSkeleton) {
        txSkeleton = common_scripts_1.common.prepareSigningEntries(txSkeleton);
        const message = txSkeleton.get("signingEntries").get(0)?.message;
        if (!message) {
            throw new Error("No signing entries found");
        }
        const signature = lumos_1.hd.key.signRecoverable(message, this.privateKey);
        const sealedTx = lumos_1.helpers.sealTransaction(txSkeleton, [signature]);
        const txHash = await this.rpc.sendTransaction(sealedTx, "passthrough");
        this.logger.log(`Relayed transaction: ${txHash}`);
        return txHash;
    }
};
exports.RelayerService = RelayerService;
exports.RelayerService = RelayerService = RelayerService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], RelayerService);
//# sourceMappingURL=relayer.service.js.map