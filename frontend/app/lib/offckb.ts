import { ccc } from "@ckb-ccc/connector-react";

export const OFF_CKB_CONFIG = {
    rpcUrl: 'https://testnet.ckb.dev',
    indexerUrl: 'https://testnet.ckb.dev/indexer',
    network: 'testnet',
    prefix: 'ckt',
};

export class OffCKBClient extends ccc.ClientJsonRpc {
    constructor() {
        super(OFF_CKB_CONFIG.rpcUrl);
    }

    get addressPrefix(): string {
        return OFF_CKB_CONFIG.prefix;
    }

    async getKnownScript(
        name: ccc.KnownScript,
    ): Promise<ccc.ScriptInfo> {
        // For Devnet, we often need to fetch these or hardcode them from the genesis block
        // This is a placeholder default implementation using common Devnet values.
        if (name === ccc.KnownScript.Secp256k1Blake160) {
            return {
                codeHash: "0x9bd7e06f3ecf4be0f2fcd2188b23f1b9fcc88e5d4b65a8637b17723bbda3cce8",
                hashType: "type",
                cellDeps: [
                    {
                        cellDep: ccc.CellDep.from({
                            outPoint: {
                                txHash: "0xace5ea83c478bb866edf122ff5f743b3d1161f5a013c7a33fea2433017359556",
                                index: 0,
                            },
                            depType: "depGroup",
                        }),
                    },
                ],
            };
        }
        throw new Error(`Script ${name} not supported on OffCKB Devnet yet`);
    }
}
