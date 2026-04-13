export interface NFTMetadata {
    name?: string;
    description?: string;
    image?: string;
    attributes?: {
        trait_type: string;
        value: string;
    }[];
}

export interface NFT {
    tokenId: number;
    tokenURI: string;
    city: string;
    timestamp: number;
    owner: string;
    metadata: NFTMetadata;
}

export interface PulseActionResponse {
    imageUri: string;
    tokenUri: string;
}
