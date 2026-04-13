import { ethers } from "ethers";
import { cityPulseNFTAbi } from "./abi";

export const CONTRACT_ADDRESS = "0x9d8709A48470AeCA9681297aAEE16301cEebEc56";
const NERO_RPC = "https://rpc-testnet.nerochain.io"; // Testnet — contract deployed here

export const getContract = async (signerOrProvider: ethers.Signer | ethers.Provider) => {
    return new ethers.Contract(CONTRACT_ADDRESS, cityPulseNFTAbi, signerOrProvider);
};

export const mintPulse = async (tokenURI: string, city: string) => {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = await getContract(signer);

    const tx = await contract.mintPulse(tokenURI, city);
    return await tx.wait();
};

export const getTimestamp = async (tokenId: number) => {
    const provider = new ethers.JsonRpcProvider("https://rpc-testnet.nerochain.io");
    const contract = await getContract(provider);

    return await contract.getTimestamp(tokenId);
};

export const getCity = async (tokenId: number) => {
    const provider = new ethers.JsonRpcProvider("https://rpc-testnet.nerochain.io");
    const contract = await getContract(provider);

    return await contract.getCity(tokenId);
};

export const getCityMintCount = async (city: string) => {
    const provider = new ethers.JsonRpcProvider("https://rpc-testnet.nerochain.io");
    const contract = await getContract(provider);

    return await contract.cityMintCount(city);
};

export const getTokenCounter = async () => {
    const provider = new ethers.JsonRpcProvider(NERO_RPC);
    const contract = await getContract(provider);
    return await contract.tokenCounter();
};

export const fetchAllNFTs = async () => {
    const provider = new ethers.JsonRpcProvider(NERO_RPC);
    const contract = await getContract(provider);

    const totalCounter = await contract.tokenCounter();
    const total = Number(totalCounter);
    const nfts = [];

    // Iterating up to 50 for now or total (basic iteration as requested)
    for (let i = 1; i <= total; i++) {
        try {
            const uri = await contract.tokenURI(i);
            const city = await contract.getCity(i);
            const timestamp = await contract.getTimestamp(i);
            const owner = await contract.ownerOf(i);

            // Fetch metadata from URI (if JSON)
            let metadata = {};
            if (uri.startsWith('ipfs://')) {
                const cid = uri.replace('ipfs://', '');
                const response = await fetch(`https://gateway.pinata.cloud/ipfs/${cid}`);
                metadata = await response.json();
            }

            nfts.push({
                tokenId: i,
                tokenURI: uri,
                city,
                timestamp: Number(timestamp),
                owner,
                metadata
            });
        } catch (e) {
            console.error(`Error fetching token ${i}:`, e);
        }
    }

    return nfts.reverse(); // Newest first
};
