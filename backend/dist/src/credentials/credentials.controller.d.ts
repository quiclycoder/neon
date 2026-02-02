import { CredentialsService, CreateCredentialDto } from './credentials.service';
export declare class CredentialsController {
    private readonly credentialsService;
    constructor(credentialsService: CredentialsService);
    issue(dto: CreateCredentialDto): Promise<{
        success: boolean;
        message: string;
        credential: {
            id: string;
            title: string;
            description: string;
            recipientName: string;
            recipientEmail: string;
            cotaId: string | null;
            ipfsHash: string | null;
            issuerId: string;
            createdAt: Date;
            updatedAt: Date;
            txHash: string | null;
            credentialType: string;
            status: string;
        };
    }>;
    findAll(): Promise<{
        id: string;
        title: string;
        description: string;
        recipientName: string;
        recipientEmail: string;
        cotaId: string | null;
        ipfsHash: string | null;
        issuerId: string;
        createdAt: Date;
        updatedAt: Date;
        txHash: string | null;
        credentialType: string;
        status: string;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        title: string;
        description: string;
        recipientName: string;
        recipientEmail: string;
        cotaId: string | null;
        ipfsHash: string | null;
        issuerId: string;
        createdAt: Date;
        updatedAt: Date;
        txHash: string | null;
        credentialType: string;
        status: string;
    } | null>;
}
