import { Link } from 'react-router-dom';
import { Gamepad2, Zap, Globe, Users, ChevronRight, Play } from 'lucide-react';
import Navbar from '../components/Navbar';
import { base44 } from '@/api/base44Client';

const stats = [
  { label: 'Worlds', value: '1M+' },
  { label: 'Players', value: '50K+' },
  { label: 'Games', value: '10K+' },
  { label: 'Online', value: '∞' },
];

const features = [
  { icon: Globe, title: 'Infinite Worlds', desc: 'Explore procedurally generated worlds across the cosmos.' },
  { icon: Zap, title: 'Lightning Fast', desc: 'Powered by next-gen servers for zero-lag gameplay.' },
  { icon: Users, title: 'Multiplayer', desc: 'Connect with thousands of players in real-time.' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg scan-line">
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background pointer-events-none" />
        
        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/5 blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-rajdhani font-semibold tracking-widest uppercase mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Beta V1.2 — Now Live
          </div>

          <h1 className="font-orbitron text-4xl sm:text-6xl md:text-7xl font-black text-foreground leading-tight mb-6">
            ZYRA<span className="text-primary text-glow-cyan">BLOCKS</span>
          </h1>
          <p className="font-rajdhani text-lg sm:text-xl text-muted-foreground mb-4 max-w-2xl mx-auto tracking-wide">
            Explore millions of worlds and experiences across the ZyraBlocks universe.
          </p>
          <p className="font-orbitron text-xs text-accent/60 tracking-widest uppercase mb-10">.BETA VERSION</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => base44.auth.redirectToLogin('/')} className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-orbitron text-sm font-bold tracking-wider uppercase rounded hover:bg-primary/80 transition-all glow-cyan">
              <Play className="w-4 h-4" />
              Get Started
            </button>
            <Link to="/games" className="flex items-center justify-center gap-2 px-8 py-4 border border-primary/40 text-primary font-orbitron text-sm font-bold tracking-wider uppercase rounded hover:bg-primary/10 transition-all">
              Browse Games
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map(({ label, value }) => (
              <div key={label} className="p-4 rounded-lg border border-primary/20 bg-card/50 backdrop-blur-sm">
                <div className="font-orbitron text-2xl font-black text-primary text-glow-cyan">{value}</div>
                <div className="font-rajdhani text-xs text-muted-foreground uppercase tracking-widest mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-orbitron text-3xl font-bold text-foreground mb-4">WHY <span className="text-primary">ZYRA</span>BLOCKS?</h2>
            <div className="w-24 h-0.5 bg-primary mx-auto glow-cyan" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-6 rounded-lg border border-border hover:border-primary/40 bg-card group transition-all hover:glow-cyan">
                <div className="w-12 h-12 rounded-lg border border-primary/30 bg-primary/10 flex items-center justify-center mb-4 group-hover:glow-cyan transition-all">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-orbitron text-sm font-bold text-foreground mb-2 uppercase tracking-wider">{title}</h3>
                <p className="font-rajdhani text-muted-foreground text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 grid-bg border-t border-primary/10">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-orbitron text-2xl font-bold text-foreground mb-4">READY TO <span className="text-primary">ENTER</span> THE GRID?</h2>
          <p className="font-rajdhani text-muted-foreground mb-8">Join thousands of players already exploring the ZyraBlocks universe.</p>
          <button onClick={() => base44.auth.redirectToLogin('/')} className="inline-flex items-center gap-2 px-10 py-4 bg-primary text-primary-foreground font-orbitron text-sm font-bold tracking-wider uppercase rounded hover:bg-primary/80 glow-cyan transition-all">
            <Gamepad2 className="w-5 h-5" />
            Join ZyraBlocks
          </button>
        </div>
      </section>
    </div>
  );
}