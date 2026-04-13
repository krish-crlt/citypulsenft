"use client";

import React from "react";
import Image from "next/image";
import { NFT } from "../lib/types";

const PulseCard = ({ nft }: { nft: NFT }) => {
    const { tokenId, city, timestamp, metadata } = nft;

    // API route already resolves ipfs:// → https://, but handle both just in case
    const rawImage = metadata?.image ?? "";
    const imageUrl = rawImage.startsWith("ipfs://")
        ? `https://gateway.pinata.cloud/ipfs/${rawImage.replace("ipfs://", "")}`
        : rawImage || "";

    const date = timestamp ? new Date(timestamp * 1000).toLocaleString() : "Unknown";

    return (
        <div className="group relative overflow-hidden glass rounded-2xl border border-accent-cyan/10 hover:border-accent-cyan/40 transition-all duration-500 hover:-translate-y-2 glow-cyan/10">
            {/* Image Container */}
            <div className="aspect-square w-full overflow-hidden relative bg-black/40">
                {imageUrl ? (
                    <Image
                        src={imageUrl}
                        alt={`CityPulse #${tokenId}`}
                        fill
                        unoptimized
                        className="object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-4xl opacity-20">📡</span>
                    </div>
                )}
                {/* Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-60"></div>

                {/* City Tag */}
                <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full border border-accent-orange/30">
                    <span className="text-[10px] font-bold text-accent-orange uppercase tracking-widest">{city}</span>
                </div>

                {/* ID Tag */}
                <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full border border-accent-cyan/30">
                    <span className="text-[10px] font-mono text-accent-cyan uppercase italic">#{tokenId}</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-5 space-y-3">
                <h3 className="text-sm font-bold text-foreground/90 uppercase tracking-tight line-clamp-1">
                    {metadata?.name || `CityPulse #${tokenId}`}
                </h3>
                <p className="text-[10px] text-accent-cyan/70 font-mono uppercase tracking-wider mb-2">
                    Synced: {date}
                </p>
                <div className="h-px w-full bg-linear-to-r from-accent-cyan/20 to-transparent"></div>
                <div className="flex justify-between items-center text-[10px] uppercase font-mono text-accent-orange/80">
                    <span className="tracking-tighter neon-orange">Stability-XL Node</span>
                    <span className="animate-pulse">Active</span>
                </div>
            </div>
            
            {/* Bottom Glow */}
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-cyan shadow-[0_0_15px_rgba(0,255,255,1)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
    );
};

export default PulseCard;
