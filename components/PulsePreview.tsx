"use client";

import React from "react";
import Image from "next/image";

interface PulsePreviewProps {
    imageUri: string; // ipfs:// URI
    city: string;
    description: string;
    onConfirm: () => void;
    onDiscard: () => void;
    isMinting: boolean;
}

const PulsePreview = ({ imageUri, city, description, onConfirm, onDiscard, isMinting }: PulsePreviewProps) => {
    // Convert ipfs:// to a public gateway URL for display
    const gatewayUrl = imageUri.startsWith("ipfs://")
        ? `https://gateway.pinata.cloud/ipfs/${imageUri.replace("ipfs://", "")}`
        : imageUri;

    return (
        <div className="w-full max-w-xl flex flex-col items-center space-y-6 animate-[pulse-in_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]">
            <div className="text-center space-y-1">
                <h2 className="text-3xl font-black italic tracking-tighter uppercase text-accent-cyan neon-cyan">
                    Visual Synthesized
                </h2>
                <p className="text-[10px] font-mono text-accent-cyan/50 uppercase tracking-widest">
                    Confirm to broadcast on Nero Chain
                </p>
            </div>

            {/* Image Preview */}
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-accent-cyan/30 shadow-[0_0_30px_rgba(0,255,255,0.15)] group">
                <Image
                    src={gatewayUrl}
                    alt={`Urban pulse of ${city}`}
                    fill
                    className="object-cover"
                    unoptimized
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />

                {/* City Badge */}
                <div className="absolute top-4 left-4 glass px-4 py-2 rounded-full border border-accent-orange/50 shadow-[0_0_15px_rgba(255,95,31,0.3)]">
                    <span className="text-[11px] font-black text-accent-orange uppercase tracking-[0.3em]">
                        📍 {city}
                    </span>
                </div>

                {/* IPFS Badge */}
                <div className="absolute top-4 right-4 glass px-3 py-1.5 rounded-full border border-accent-cyan/30">
                    <span className="text-[9px] font-mono text-accent-cyan uppercase tracking-widest">
                        IPFS ✓
                    </span>
                </div>

                {/* Bottom Description */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-white/80 text-sm font-mono line-clamp-2 leading-relaxed">
                        {description}
                    </p>
                    <div className="mt-2 h-px bg-linear-to-r from-accent-cyan/40 to-transparent" />
                </div>

                {/* Scan line animation */}
                <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,255,255,0.02)_2px,rgba(0,255,255,0.02)_4px)]" />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 w-full">
                <button
                    onClick={onDiscard}
                    disabled={isMinting}
                    className="flex-1 py-4 glass border border-accent-cyan/30 text-accent-cyan/70 font-bold uppercase text-[10px] tracking-[0.2em] rounded-xl hover:bg-accent-cyan/5 hover:border-accent-cyan/60 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    Discard & Retry
                </button>
                <button
                    onClick={onConfirm}
                    disabled={isMinting}
                    className="flex-1 py-4 bg-accent-orange text-black font-black uppercase text-[10px] tracking-[0.2em] rounded-xl hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(255,95,31,0.5)] transition-all active:scale-95 disabled:grayscale disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
                >
                    {isMinting ? (
                        <span className="animate-pulse">Minting on Nero...</span>
                    ) : (
                        "⚡ Mint to Nero Chain"
                    )}
                </button>
            </div>

            <p className="text-[9px] font-mono text-accent-cyan/30 uppercase tracking-widest text-center">
                Image already pinned to IPFS · Minting is irreversible
            </p>

            <style jsx>{`
                @keyframes pulse-in {
                    from { opacity: 0; transform: scale(0.95) translateY(10px); }
                    to { opacity: 1; transform: scale(1) translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default PulsePreview;
