"use client";

import React, { useState, useEffect } from "react";
import { synthesizeAndUpload } from "../app/actions";
import { mintPulse } from "../lib/contract";
import Loader from "./Loader";
import PulsePreview from "./PulsePreview";

type Phase = "form" | "synthesizing" | "preview" | "minting";

interface SynthesisResult {
    imageUri: string;
    tokenUri: string;
}

const PulseForm = ({ onMintSuccess }: { onMintSuccess?: (txHash: string) => void }) => {
    const [description, setDescription] = useState("");
    const [city, setCity] = useState("");
    const [phase, setPhase] = useState<Phase>("form");
    const [statusMsg, setStatusMsg] = useState("");
    const [result, setResult] = useState<SynthesisResult | null>(null);
    const [error, setError] = useState("");
    const [walletConnected, setWalletConnected] = useState(false);

    // Silently check if wallet is already connected (no prompt)
    useEffect(() => {
        const checkWallet = async () => {
            if (typeof window === "undefined" || !window.ethereum) return;
            try {
                const accounts = await window.ethereum.request({ method: "eth_accounts" }) as string[];
                setWalletConnected(accounts && accounts.length > 0);
            } catch {
                setWalletConnected(false);
            }
        };
        checkWallet();

        if (typeof window !== "undefined" && window.ethereum) {
            window.ethereum.on("accountsChanged", (...args: unknown[]) => {
                const accounts = args[0] as string[];
                setWalletConnected(accounts && accounts.length > 0);
            });
        }
    }, []);

    // Phase 1: Generate image + upload both to IPFS
    const handleSynthesize = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!description || !city) return;

        setPhase("synthesizing");
        setError("");
        setStatusMsg("Generating urban visual via Stability AI...");

        try {
            const data = await synthesizeAndUpload(description, city);
            setResult(data);
            setPhase("preview");
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Synthesis failed";
            setError(msg);
            setPhase("form");
        }
    };

    // Phase 2: Mint the already-uploaded tokenURI on-chain
    const handleMint = async () => {
        if (!result) return;
        setPhase("minting");
        setError("");

        try {
            const tx = await mintPulse(result.tokenUri, city);
            if (onMintSuccess && tx) onMintSuccess(tx.hash || "");
        } catch (err: unknown) {
            const msg = err instanceof Error ? err.message : "Minting failed";
            setError(msg);
            setPhase("preview"); // Go back to preview so user can retry mint
        }
    };

    const handleDiscard = () => {
        setResult(null);
        setPhase("form");
        setError("");
    };

    // ── Synthesizing loader ──────────────────────────────────────────────────
    if (phase === "synthesizing") {
        return (
            <div className="w-full max-w-xl glass p-12 rounded-3xl border border-accent-cyan/10 flex flex-col items-center space-y-6">
                <Loader message={statusMsg} />
                <div className="space-y-2 text-center">
                    <p className="text-[10px] font-mono text-accent-cyan/40 uppercase tracking-widest">
                        Generating → Pinning image to IPFS → Pinning metadata to IPFS
                    </p>
                </div>
            </div>
        );
    }

    // ── Image preview + confirm mint ─────────────────────────────────────────
    if ((phase === "preview" || phase === "minting") && result) {
        return (
            <div className="w-full max-w-xl">
                {error && (
                    <div className="mb-4 glass px-4 py-3 rounded-xl border border-red-500/30">
                        <p className="text-[10px] font-mono text-red-400 uppercase tracking-widest">{error}</p>
                    </div>
                )}
                <PulsePreview
                    imageUri={result.imageUri}
                    city={city}
                    description={description}
                    onConfirm={handleMint}
                    onDiscard={handleDiscard}
                    isMinting={phase === "minting"}
                />
            </div>
        );
    }

    // ── Input form ───────────────────────────────────────────────────────────
    return (
        <form onSubmit={handleSynthesize} className="w-full max-w-xl space-y-8 glass p-8 rounded-3xl border border-accent-cyan/10 glow-cyan">
            <h2 className="text-3xl font-bold text-accent-cyan uppercase tracking-tighter neon-cyan">
                Capture Urban Frequency
            </h2>

            <div className="space-y-4">
                <div className="flex flex-col gap-2">
                    <label className="text-[10px] text-accent-orange font-mono uppercase tracking-[0.2em] ml-1">
                        Urban Moment Description
                    </label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="e.g., Rainfall on neon streets, midnight traffic at the intersection..."
                        className="w-full bg-background/50 border border-accent-cyan/20 rounded-xl p-4 text-sm focus:outline-none focus:border-accent-cyan transition-all min-h-[120px] shadow-inner resize-none"
                        required
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-[10px] text-accent-orange font-mono uppercase tracking-[0.2em] ml-1">
                        City
                    </label>
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g., Tokyo, Mumbai, New York"
                        className="w-full bg-background/50 border border-accent-cyan/20 rounded-xl p-4 text-sm focus:outline-none focus:border-accent-cyan transition-all uppercase"
                        required
                    />
                </div>
            </div>

            {error && (
                <p className="text-[10px] font-mono text-red-400 uppercase tracking-widest px-1">{error}</p>
            )}

            {!walletConnected && (
                <div className="flex items-center gap-3 glass p-3 rounded-xl border border-accent-orange/30 bg-accent-orange/5">
                    <span className="text-accent-orange text-sm">⚠</span>
                    <p className="text-[10px] font-mono text-accent-orange/80 uppercase tracking-wider">
                        Connect your wallet before generating — required to mint on Nero Chain
                    </p>
                </div>
            )}

            <div className="flex flex-col items-center gap-4">
                <button
                    type="submit"
                    disabled={!description || !city || !walletConnected}
                    className="w-full py-4 bg-accent-orange text-black font-black uppercase tracking-[0.3em] rounded-xl hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,95,31,0.4)] transition-all active:scale-95 disabled:grayscale disabled:opacity-50"
                >
                    ✦ Generate Pulse
                </button>
                <p className="text-[10px] text-accent-cyan/40 font-mono text-center max-w-xs leading-relaxed">
                    Your urban moment is synthesized by Stability AI, pinned to IPFS, then minted on Nero Chain.
                </p>
            </div>
        </form>
    );
};

export default PulseForm;
