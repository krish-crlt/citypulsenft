"use server";

import axios from "axios";
import { PulseActionResponse } from "@/lib/types";

const STABILITY_API_KEY = process.env.NEXT_STABILITY_API;
const PINATA_JWT = process.env.NEXT_PINATA_JWT;

/**
 * Single server action that:
 * 1. Generates image via Stability AI
 * 2. Uploads image to IPFS via Pinata
 * 3. Uploads metadata to IPFS via Pinata
 * 4. Returns only the small tokenURI string
 *
 * Base64 image data (~1-2MB) stays entirely server-side and is
 * never serialized back to the client, avoiding the "Maximum array
 * nesting exceeded" error from Next.js Server Action serialization.
 */
export async function synthesizeAndUpload(
    description: string,
    city: string
): Promise<PulseActionResponse> {
    if (!STABILITY_API_KEY) throw new Error("Stability API Key is missing");
    if (!PINATA_JWT) throw new Error("Pinata JWT is missing");

    // Step 1: Generate image via Stability AI
    let base64Image: string;
    try {
        const engineId = "stable-diffusion-xl-1024-v1-0";
        const url = `https://api.stability.ai/v1/generation/${engineId}/text-to-image`;

        const response = await axios.post(
            url,
            {
                text_prompts: [
                    {
                        text: `Urban moment, high fidelity, city life, cinematic, ${description}`,
                        weight: 1,
                    },
                ],
                cfg_scale: 7,
                height: 1024,
                width: 1024,
                steps: 30,
                samples: 1,
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    Authorization: `Bearer ${STABILITY_API_KEY}`,
                },
            }
        );

        if (response.status !== 200) {
            throw new Error(`Stability AI Error: ${response.statusText}`);
        }

        base64Image = response.data.artifacts[0].base64;
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error("AI Generation failed:", error.response?.data || error.message);
        } else {
            console.error("AI Generation failed:", error);
        }
        throw new Error("AI Synthesis failed. Check Urban frequency.");
    }

    // Step 2 & 3: Upload image and metadata to IPFS — entirely server-side
    try {
        // Upload image to Pinata
        const imageBuffer = Buffer.from(base64Image, "base64");
        const formData = new FormData();
        const blob = new Blob([imageBuffer], { type: "image/png" });
        formData.append("file", blob, "pulse.png");
        formData.append("pinataMetadata", JSON.stringify({ name: `CityPulse-${city}` }));

        const imgRes = await axios.post(
            "https://api.pinata.cloud/pinning/pinFileToIPFS",
            formData,
            {
                headers: {
                    Authorization: `Bearer ${PINATA_JWT}`,
                    "Content-Type": "multipart/form-data",
                },
            }
        );

        const imageUri = `ipfs://${imgRes.data.IpfsHash}`;

        // Upload metadata JSON to Pinata
        const metadata = {
            name: `CityPulse #${Date.now()}`,
            description: `Urban moment captured in ${city}`,
            image: imageUri,
            attributes: [
                { trait_type: "City", value: city },
                { trait_type: "Vibe", value: description.slice(0, 50) },
            ],
        };

        const jsonRes = await axios.post(
            "https://api.pinata.cloud/pinning/pinJSONToIPFS",
            metadata,
            {
                headers: {
                    Authorization: `Bearer ${PINATA_JWT}`,
                    "Content-Type": "application/json",
                },
            }
        );

        // Only return small strings, never the large base64 data
        return {
            imageUri,
            tokenUri: `ipfs://${jsonRes.data.IpfsHash}`,
        };
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error("IPFS Upload failed:", error.response?.data || error.message);
        } else {
            console.error("IPFS Upload failed:", error);
        }
        throw new Error("IPFS uplink failed. Urban cloud inaccessible.");
    }
}
