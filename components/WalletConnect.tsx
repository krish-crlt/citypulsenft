"use client";

import React, { useState, useEffect, useCallback } from "react";
import { connectWallet, truncateAddress, NERO_CHAIN_ID } from "../lib/ethers";

const WalletConnect = () => {
    const [address, setAddress] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");
    const [wrongNetwork, setWrongNetwork] = useState<boolean>(false);
    const [mounted, setMounted] = useState(false); // prevents SSR/client hydration mismatch

    // ── Silently restore an existing MetaMask session ─────────────────────
    const restoreSession = useCallback(async () => {
        if (typeof window === "undefined" || !window.ethereum) {
            setLoading(false);
            return;
        }
        try {
            // eth_accounts returns granted accounts WITHOUT prompting the user
            const accounts = await window.ethereum.request({ method: "eth_accounts" }) as string[];
            if (accounts && accounts.length > 0) {
                const chainId = await window.ethereum.request({ method: "eth_chainId" }) as string;
                if (chainId !== NERO_CHAIN_ID) {
                    setWrongNetwork(true);
                } else {
                    setWrongNetwork(false);
                    setAddress(accounts[0]);
                }
            }
        } catch {
            // If we can't read accounts, just stay disconnected
        } finally {
            setLoading(false);
        }
    }, []);

    // ── Handle explicit connect button click ──────────────────────────────
    const handleConnect = async () => {
        setLoading(true);
        setError("");
        setWrongNetwork(false);
        try {
            const { address: userAddress } = await connectWallet();
            setAddress(userAddress);
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : "Failed to connect";
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    // ── Listen for MetaMask events  ───────────────────────────────────────
    useEffect(() => {
        // Mark as mounted first so SSR mismatch is prevented
        setMounted(true);
        // Restore on mount
        restoreSession();

        if (typeof window === "undefined" || !window.ethereum) return;

        const handleAccountsChanged = (...args: unknown[]) => {
            const accounts = args[0] as string[];
            if (!accounts || accounts.length === 0) {
                // User disconnected from MetaMask
                setAddress("");
                setWrongNetwork(false);
            } else {
                setAddress(accounts[0]);
            }
        };

        const handleChainChanged = (...args: unknown[]) => {
            const chainId = args[0] as string;
            if (chainId !== NERO_CHAIN_ID) {
                setWrongNetwork(true);
                setAddress("");
            } else {
                setWrongNetwork(false);
                // Re-read address after network switch
                restoreSession();
            }
        };

        window.ethereum.on("accountsChanged", handleAccountsChanged);
        window.ethereum.on("chainChanged", handleChainChanged);

        return () => {
            window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
            window.ethereum.removeListener("chainChanged", handleChainChanged);
        };
    }, [restoreSession]);

    // ── Render ─────────────────────────────────────────────────────────────
    // Before mount: render the same static UI on server and client to avoid hydration mismatch
    if (!mounted) {
        return (
            <button
                disabled
                className="glass px-6 py-2 rounded-full border border-accent-cyan/20 text-accent-cyan/30 font-bold uppercase tracking-wider text-[10px]"
            >
                Connect Urban Node
            </button>
        );
    }

    if (loading) {
        return (
            <div className="glass px-5 py-2 rounded-full border border-accent-cyan/20 animate-pulse">
                <span className="text-[10px] font-mono text-accent-cyan/40 uppercase tracking-widest">
                    Detecting node...
                </span>
            </div>
        );
    }

    if (wrongNetwork) {
        return (
            <button
                onClick={handleConnect}
                className="glass px-5 py-2 rounded-full border border-accent-orange text-accent-orange text-[10px] font-bold uppercase tracking-wider hover:bg-accent-orange/10 transition-all animate-pulse"
            >
                ⚠ Switch to Nero Chain
            </button>
        );
    }

    if (address) {
        return (
            <div className="flex items-center gap-3 glass px-4 py-2 rounded-full border border-accent-orange/30">
                <div className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse shadow-[0_0_8px_rgba(0,255,255,0.8)]" />
                <span className="font-mono text-sm text-accent-cyan tracking-tight">
                    {truncateAddress(address)}
                </span>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-end gap-1">
            <button
                onClick={handleConnect}
                disabled={loading}
                className="glass px-6 py-2 rounded-full border border-accent-cyan text-accent-cyan font-bold uppercase tracking-wider hover:bg-accent-cyan/10 transition-all duration-300 active:scale-95 disabled:opacity-50 neon-cyan"
            >
                Connect Urban Node
            </button>
            {error && (
                <span className="text-[9px] text-red-400 font-mono uppercase px-1">{error}</span>
            )}
        </div>
    );
};

export default WalletConnect;
