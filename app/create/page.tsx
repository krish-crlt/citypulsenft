"use client";

import React, { useState } from "react";
import Link from "next/link";
import WalletConnect from "../../components/WalletConnect";
import PulseForm from "../../components/PulseForm";

const CreatePulsePage = () => {
    const [mintedTx, setMintedTx] = useState<string | null>(null);

    return (
        <main className="min-h-screen flex flex-col items-center justify-between p-8 relative overflow-hidden">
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
                    <Link href="/feed" className="text-[10px] font-mono text-accent-cyan hover:text-accent-orange transition-colors uppercase tracking-[0.3em]">
                        View City Feed
                    </Link>
                    <WalletConnect />
                </div>
            </header>

            {/* Create Content */}
            <section className="flex flex-col items-center max-w-4xl w-full space-y-12 z-20 py-10">
                {!mintedTx ? (
                    <div className="w-full flex flex-col items-center space-y-8 animate-fade-in">
                        <div className="text-center space-y-2">
                            <h1 className="text-5xl font-black italic tracking-tighter uppercase leading-none">
                                Synthesis <span className="text-accent-cyan">Hub</span>
                            </h1>
                            <p className="text-[10px] text-accent-cyan/60 font-mono uppercase tracking-[0.2em]">
                                Broadcasting moments from world nodes to the Nero-Pulse network
                            </p>
                        </div>
                        <PulseForm 
                            onMintSuccess={(hash) => {
                                setMintedTx(hash);
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }} 
                        />
                    </div>
                ) : (
                    <div className="w-full max-w-xl glass p-10 rounded-3xl border-accent-orange/20 glow-orange animate-enter-success flex flex-col items-center text-center space-y-8">
                        <div className="w-24 h-24 rounded-full border-4 border-accent-orange flex items-center justify-center animate-pulse shadow-[0_0_20px_rgba(255,95,31,0.5)]">
                            <span className="text-5xl">⚡</span>
                        </div>
                        <div className="space-y-4">
                            <h2 className="text-4xl font-black italic tracking-tight uppercase text-accent-orange">
                                Pulse Emitted!
                            </h2>
                            <p className="text-sm font-mono text-accent-cyan/80 uppercase">
                                Your urban moment has been synthesized and broadcasted to the Nero Chain.
                            </p>
                        </div>
                        <div className="w-full h-px bg-accent-orange/20"></div>
                        <div className="flex flex-col gap-4 w-full">
                           <a 
                             href={`https://neroscan.io/tx/${mintedTx}`} 
                             target="_blank" 
                             className="text-[10px] font-mono text-accent-cyan hover:text-white transition-colors uppercase tracking-widest bg-accent-cyan/10 py-3 rounded-lg border border-accent-cyan/20"
                           >
                             View Transaction: {mintedTx.slice(0, 10)}...{mintedTx.slice(-10)}
                           </a>
                           <div className="flex gap-4">
                                <button 
                                    onClick={() => setMintedTx(null)}
                                    className="flex-1 py-4 glass border border-accent-orange text-accent-orange font-bold uppercase text-[10px] tracking-widest rounded-xl hover:bg-accent-orange/10 transition-all"
                                >
                                    New Synthesis
                                </button>
                                <Link href="/feed" className="flex-1">
                                    <button className="w-full py-4 bg-accent-cyan text-black font-black uppercase text-[10px] tracking-widest rounded-xl hover:scale-105 transition-all shadow-lg hover:shadow-cyan-500/30">
                                        View in Feed
                                    </button>
                                </Link>
                           </div>
                        </div>
                    </div>
                )}
            </section>

            {/* Footer */}
            <footer className="w-full max-w-7xl flex justify-between items-center py-6 text-[10px] text-accent-cyan/40 font-mono uppercase z-10 border-t border-accent-cyan/10 mt-10">
                <span>© 2026 NERO_NODE_01</span>
                <span className="text-accent-cyan animate-pulse">Connection: Active [1689]</span>
                <span>Powered by Stability AI & Pinata</span>
            </footer>

            <style jsx>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                @keyframes enter-success {
                    from { opacity: 0; scale: 0.9; }
                    to { opacity: 1; scale: 1; }
                }
                .animate-enter-success {
                    animation: enter-success 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
            `}</style>
        </main>
    );
};

export default CreatePulsePage;
