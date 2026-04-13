import { NextResponse } from "next/server";
import { ethers } from "ethers";
import { cityPulseNFTAbi } from "@/lib/abi";

const CONTRACT_ADDRESS = "0x9d8709A48470AeCA9681297aAEE16301cEebEc56";
const NERO_RPC = "https://rpc-testnet.nerochain.io"; // Testnet — contract deployed here
const PINATA_GATEWAY = "https://gateway.pinata.cloud/ipfs";

function resolveIpfs(uri: string): string {
    if (!uri) return "";
    if (uri.startsWith("ipfs://")) {
        return `${PINATA_GATEWAY}/${uri.replace("ipfs://", "")}`;
    }
    return uri;
}

export async function GET() {
    try {
        // Server-side provider — no CORS restriction
        const provider = new ethers.JsonRpcProvider(NERO_RPC);
        const contract = new ethers.Contract(CONTRACT_ADDRESS, cityPulseNFTAbi, provider);

        const totalCounter = await contract.tokenCounter();
        const total = Number(totalCounter);

        if (total === 0) {
            return NextResponse.json({ nfts: [] });
        }

        const ids = Array.from({ length: total }, (_, i) => i + 1); // 1-indexed

        const nfts = await Promise.all(
            ids.map(async (tokenId) => {
                try {
                    const [tokenURI, city, timestamp, owner] = await Promise.all([
                        contract.tokenURI(tokenId),
                        contract.getCity(tokenId),
                        contract.getTimestamp(tokenId),
                        contract.ownerOf(tokenId),
                    ]);

                    // Resolve IPFS metadata server-side
                    let metadata: Record<string, unknown> = {};
                    const metadataUrl = resolveIpfs(tokenURI as string);
                    if (metadataUrl) {
                        try {
                            const res = await fetch(metadataUrl, {
                                next: { revalidate: 3600 }, // Cache metadata for 1hr
                            });
                            if (res.ok) {
                                metadata = await res.json();
                            }
                        } catch {
                            // If metadata fetch fails, continue with empty metadata
                        }
                    }

                    // Resolve image URI within the metadata
                    const rawImage = metadata.image as string | undefined;
                    const imageUrl = resolveIpfs(rawImage ?? "");

                    return {
                        tokenId,
                        tokenURI: tokenURI as string,
                        city: city as string,
                        timestamp: Number(timestamp),
                        owner: owner as string,
                        metadata: {
                            ...metadata,
                            image: imageUrl, // Return HTTP URL, not ipfs://
                        },
                    };
                } catch (err) {
                    console.error(`Error fetching token ${tokenId}:`, err);
                    return null;
                }
            })
        );

        // Filter out failed tokens and reverse for newest-first
        const validNfts = nfts.filter(Boolean).reverse();

        return NextResponse.json({ nfts: validNfts });
    } catch (err) {
        console.error("Feed API error:", err);
        return NextResponse.json(
            { error: "Failed to fetch feed from Nero Chain" },
            { status: 500 }
        );
    }
}
