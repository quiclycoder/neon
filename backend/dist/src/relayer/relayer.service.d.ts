import { helpers } from '@ckb-lumos/lumos';
export declare class RelayerService {
    private readonly logger;
    private readonly rpcUrl;
    private readonly indexerUrl;
    private readonly rpc;
    private readonly privateKey;
    constructor();
    getCapacity(): Promise<string>;
    signAndSend(txSkeleton: helpers.TransactionSkeletonType): Promise<string>;
}
