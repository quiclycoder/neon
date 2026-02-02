import { Injectable, Logger } from '@nestjs/common';
import { Indexer, helpers, RPC, Transaction, Cell, Script, hd } from '@ckb-lumos/lumos';
import { common } from '@ckb-lumos/common-scripts';

@Injectable()
export class RelayerService {
    private readonly logger = new Logger(RelayerService.name);
    private readonly rpcUrl = 'http://127.0.0.1:8114';
    private readonly indexerUrl = 'http://127.0.0.1:8114'; // OffCKB bundles indexer? Or use RPC
    private readonly rpc: RPC;

    // Default OffCKB Account 1 (miner/funded) - Standard Devnet Key
    private readonly privateKey = '0x6c9ed03816e31ddade38006e2329e69bd4645bbd230669f603a5f478a99258c0';

    constructor() {
        this.rpc = new RPC(this.rpcUrl);
    }

    async getCapacity(): Promise<string> {
        try {
            const tip = await this.rpc.getTipHeader();
            return tip.number;
        } catch (error) {
            this.logger.error('Failed to connect to CKB node', error);
            return '0';
        }
    }

    async signAndSend(txSkeleton: helpers.TransactionSkeletonType): Promise<string> {
        // 1. Prepare to sign
        txSkeleton = common.prepareSigningEntries(txSkeleton);

        // 2. Sign the transaction
        const message = txSkeleton.get("signingEntries").get(0)?.message;
        if (!message) {
            throw new Error("No signing entries found");
        }

        // 3. Sign with Relayer Private Key
        const signature = hd.key.signRecoverable(message, this.privateKey);
        const sealedTx = helpers.sealTransaction(txSkeleton, [signature]);

        // 4. Send transaction
        const txHash = await this.rpc.sendTransaction(sealedTx, "passthrough");
        this.logger.log(`Relayed transaction: ${txHash}`);
        return txHash;
    }
}
