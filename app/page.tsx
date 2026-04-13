"use client";

import React from "react";
import Link from "next/link";
import WalletConnect from "../components/WalletConnect";

const LandingPage = () => {
    return (
        <main className="min-h-screen flex flex-col items-center justify-between p-8 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-[5px] bg-linear-to-r from-accent-orange via-accent-cyan to-accent-orange animate-pulse opacity-50"></div>
            <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-accent-cyan/10 rounded-full blur-[100px] animate-float opacity-30"></div>
            <div className="absolute bottom-[20%] left-[-10%] w-[400px] h-[400px] bg-accent-orange/10 rounded-full blur-[100px] animate-float opacity-30"></div>

            {/* Header */}
            <header className="w-full max-max-7l flex flex-col sm:flex-row justify-between items-center z-10 gap-4 sm:gap-0">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 border-2 border-accent-cyan rotate-45 flex items-center justify-center animate-pulse shadow-lg shadow-cyan-500/20">
                        <span className="text-accent-cyan -rotate-45 font-black text-xl">C</span>
                    </div>
                    <span className="text-2xl font-black italic tracking-tighter uppercase text-white hover:text-accent-cyan transition-colors">
                        CityPulse<span className="text-accent-orange">NFT</span>
                    </span>
                </div>
                <WalletConnect />
            </header>

            {/* Hero Section */}
            <section className="flex flex-col items-center text-center max-w-4xl space-y-12 z-20 py-20">
                <div className="space-y-6">
                    <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter leading-none uppercase">
                        Urban Moments.<br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-accent-cyan via-accent-orange to-accent-cyan bg-size-[200%_auto] animate-pulse">On Chain.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-accent-cyan/80 font-mono uppercase tracking-[0.2em] max-w-2xl mx-auto">
                        Synthesizing city frequencies into permanent digital artifacts on Nero Chain.
                    </p>
                </div>

                <div className="w-full h-px bg-linear-to-r from-transparent via-accent-cyan/30 to-transparent"></div>

                {/* Pipeline Flow */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 w-full">
                    {[
                        { step: "01", title: "Describe", desc: "Input your urban moment description." },
                        { step: "02", title: "Synthesize", desc: "Stability AI creates your visual masterpiece." },
                        { step: "03", title: "Uplink", desc: "Permanent pinning on IPFS cloud protocol." },
                        { step: "04", title: "Emit", desc: "Pulse broadcasting to the Nero Chain." }
                    ].map((item, idx) => (
                        <div key={idx} className="group glass p-6 rounded-2xl border-accent-cyan/10 hover:border-accent-cyan/40 transition-all hover:scale-105">
                            <span className="text-3xl font-black text-accent-orange/40 group-hover:text-accent-orange transition-colors">{item.step}</span>
                            <h3 className="text-lg font-bold uppercase mt-2">{item.title}</h3>
                            <p className="text-[10px] uppercase font-mono text-cyan-200/50 mt-2">{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="flex gap-6 pt-10">
                    <Link href="/create">
                        <button className="px-10 py-5 bg-accent-orange text-black font-black uppercase tracking-[0.4em] rounded-full hover:scale-110 transition-all hover:shadow-[0_0_30px_rgba(255,95,31,0.5)] active:scale-95 group relative overflow-hidden">
                           <span className="relative z-10">Create Pulse</span>
                           <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20 group-hover:h-full transition-all duration-300"></div>
                        </button>
                    </Link>
                    <Link href="/feed">
                        <button className="px-10 py-5 glass border border-accent-cyan text-accent-cyan font-black uppercase tracking-[0.4em] rounded-full hover:bg-accent-cyan/10 transition-all active:scale-95 neon-cyan">
                            View Feed
                        </button>
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="w-full max-w-7xl flex justify-between items-center py-6 text-[10px] text-accent-cyan/40 font-mono uppercase z-10 border-t border-accent-cyan/10 mt-10">
                <span>© 2026 NERO_NODE_01</span>
                <span className="text-accent-cyan animate-pulse">Connection: Active [1689]</span>
                <span>Powered by Stability AI & Pinata</span>
            </footer>
        </main>
    );
};

export default LandingPage;
