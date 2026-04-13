"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import WalletConnect from "../../components/WalletConnect";
import PulseCard from "../../components/PulseCard";
import Loader from "../../components/Loader";
import { NFT } from "../../lib/types";

const FeedPage = () => {
    const [nfts, setNfts] = useState<NFT[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [cityStats, setCityStats] = useState<Record<string, number>>({});

    useEffect(() => {
        const loadFeed = async () => {
            setLoading(true);
            setError("");
            try {
                // Call the server-side API route — avoids CORS with Nero Chain RPC
                const res = await fetch("/api/feed");
                if (!res.ok) {
                    const body = await res.json().catch(() => ({}));
                    throw new Error((body as { error?: string }).error || `HTTP ${res.status}`);
                }
                const { nfts: data } = await res.json() as { nfts: NFT[] };
                setNfts(data);

                // Calculate city activity
                const stats: Record<string, number> = {};
                data.forEach((nft) => {
                    const city = (nft.city || "Unknown").toUpperCase();
                    stats[city] = (stats[city] || 0) + 1;
                });
                setCityStats(stats);
            } catch (err: unknown) {
                console.error("Feed loading failed:", err);
                setError(err instanceof Error ? err.message : "Urban frequency signal weak.");
            } finally {
                setLoading(false);
            }
        };

        loadFeed();
    }, []);

    const topCities = Object.entries(cityStats)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    return (
        <main className="min-h-screen flex flex-col items-center justify-between p-8 relative overflow-hidden">

            {/* Background ambient glow */}
            <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-accent-cyan/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] bg-accent-orange/5 rounded-full blur-[120px] pointer-events-none" />

            {/* Header */}
            <header className="w-full max-w-7xl flex flex-col sm:flex-row justify-between items-center z-10 gap-4 sm:gap-0">
                <div className="flex items-center gap-3">
                    <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                        <div className="w-10 h-10 border-2 border-accent-cyan rotate-45 flex items-center justify-center animate-pulse shadow-lg shadow-cyan-500/20">
                            <span className="text-accent-cyan -rotate-45 font-black text-xl">C</span>
                        </div>
                        <span className="text-2xl font-black italic tracking-tighter uppercase text-white">
                            CityPulse<span className="text-accent-orange">NFT</span>
                        </span>
                    </Link>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="/create" className="text-[10px] font-mono text-accent-cyan hover:text-accent-orange transition-colors uppercase tracking-[0.3em]">
                        Create Pulse
                    </Link>
                    <WalletConnect />
                </div>
            </header>

            {/* Feed Content */}
            <section className="flex flex-col items-center max-w-7xl w-full space-y-12 z-20 py-10">
                <div className="w-full grid grid-cols-1 lg:grid-cols-4 gap-12">

                    {/* Sidebar — City Activity */}
                    <aside className="lg:col-span-1 space-y-8 order-2 lg:order-1">
                        <div className="glass p-6 rounded-2xl border border-accent-cyan/10">
                            <h2 className="text-sm font-black text-accent-orange uppercase tracking-tighter mb-6 neon-orange">
                                Active Hubs
                            </h2>
                            <div className="space-y-4">
                                {topCities.length > 0 ? topCities.map(([city, count], idx) => (
                                    <div key={idx} className="flex justify-between items-center font-mono text-[10px] uppercase">
                                        <span className="text-white/80">{city}</span>
                                        <div className="flex items-center gap-3">
                                            <div className="h-[2px] w-12 bg-accent-cyan/20 relative">
                                                <div
                                                    className="absolute top-0 left-0 h-full bg-accent-cyan shadow-[0_0_8px_rgba(0,255,255,1)]"
                                                    style={{ width: `${Math.min(count * 25, 100)}%` }}
                                                />
                                            </div>
                                            <span className="text-accent-cyan">{count}</span>
                                        </div>
                                    </div>
                                )) : (
                                    <p className="text-[10px] text-accent-cyan/40 font-mono uppercase">
                                        {loading ? "Scanning..." : "No data yet"}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="glass p-6 rounded-2xl border border-accent-cyan/10 bg-accent-cyan/5">
                            <p className="text-[10px] font-mono uppercase text-accent-cyan leading-relaxed mb-4">
                                &quot;The city never sleeps. It dreams on the Nero Chain.&quot;
                            </p>
                            <div className="flex items-center justify-between">
                                <span className="text-[8px] font-bold text-accent-orange uppercase tracking-widest italic opacity-60">
                                    Frequency: {loading ? "Decoding..." : "Stable"}
                                </span>
                                <div className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
                            </div>
                        </div>

                        {/* Stats summary */}
                        <div className="glass p-4 rounded-xl border border-accent-cyan/10 text-center">
                            <p className="text-3xl font-black text-accent-cyan">{nfts.length}</p>
                            <p className="text-[9px] font-mono text-accent-cyan/50 uppercase tracking-widest mt-1">
                                Pulses On Chain
                            </p>
                        </div>
                    </aside>

                    {/* Main Feed Grid */}
                    <div className="lg:col-span-3 space-y-10 order-1 lg:order-2">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                            <div className="space-y-2">
                                <h1 className="text-5xl font-black italic tracking-tighter uppercase leading-none">
                                    Consciousness <span className="text-accent-cyan">Feed</span>
                                </h1>
                                <p className="text-[10px] text-accent-cyan/60 font-mono uppercase tracking-[0.2em]">
                                    Unfiltered urban transmissions from decentralized nodes
                                </p>
                            </div>
                            <div className="flex items-center gap-4 text-[10px] font-mono uppercase text-accent-cyan">
                                <span>Newest First</span>
                                <div className="w-px h-4 bg-accent-cyan/20" />
                                <span className="opacity-40">{nfts.length} Pulses</span>
                            </div>
                        </div>

                        {loading ? (
                            <div className="py-24 flex justify-center w-full">
                                <Loader message="Decrypting city frequencies from Nero Chain..." />
                            </div>
                        ) : error ? (
                            <div className="py-20 text-center glass rounded-3xl border border-red-500/20 p-10">
                                <p className="text-red-400 font-mono text-sm uppercase tracking-widest mb-2">
                                    Signal Lost
                                </p>
                                <p className="text-red-400/60 font-mono text-[10px] uppercase mb-6">{error}</p>
                                <button
                                    onClick={() => window.location.reload()}
                                    className="text-[10px] font-mono text-accent-cyan uppercase hover:text-accent-orange transition-colors border border-accent-cyan/30 px-6 py-2 rounded-full"
                                >
                                    Re-attempt uplink
                                </button>
                            </div>
                        ) : nfts.length === 0 ? (
                            <div className="py-40 text-center glass rounded-3xl border border-accent-cyan/10 p-12">
                                <p className="text-6xl mb-6">📡</p>
                                <p className="text-accent-cyan/40 font-mono text-sm uppercase tracking-widest mb-6">
                                    Zero pulse activity detected
                                </p>
                                <Link href="/create">
                                    <button className="px-8 py-3 bg-accent-orange text-black font-black uppercase text-[10px] tracking-widest rounded-full hover:scale-110 transition-all">
                                        Broadcast First Pulse
                                    </button>
                                </Link>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                                {nfts.map((nft, idx) => (
                                    <PulseCard key={idx} nft={nft} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="w-full max-w-7xl flex justify-between items-center py-6 text-[10px] text-accent-cyan/40 font-mono uppercase z-10 border-t border-accent-cyan/10 mt-10">
                <span>© 2026 NERO_NODE_01</span>
                <span className="text-accent-cyan animate-pulse">Frequency: Stable [1689]</span>
                <span>Uplink Status: Optimized</span>
            </footer>
        </main>
    );
};

export default FeedPage;
