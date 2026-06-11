import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle, MapPin, Mic, Shield, Navigation2, Volume2, AlertTriangle } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      {/* background */}
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-[radial-gradient(circle,var(--brand-2)_0%,transparent_60%)] opacity-20 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-medium mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--brand-2)] animate-pulse-ring" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--brand-2)]" />
            </span>
            Accessibility-first navigation, reimagined
          </motion.div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
            Navigate the World with{" "}
            <span className="text-gradient animate-gradient">Confidence.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            EcoPath empowers blind and visually impaired individuals with intelligent voice navigation,
            AI-powered obstacle detection, and real-time guidance designed for safer, more independent mobility.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button size="lg" className="h-12 px-7 rounded-full text-base bg-[var(--brand-2)] hover:bg-[var(--brand)] text-white brand-glow group">
              Get Started
              <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-7 rounded-full text-base border-[var(--brand-3)]/40 hover:bg-[var(--brand-3)]/10">
              <PlayCircle className="mr-1 size-5" /> Watch Demo
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {[0,1,2,3].map(i => (
                <div key={i} className="size-8 rounded-full border-2 border-background bg-gradient-to-br from-[var(--brand-2)] to-[var(--brand-3)]" />
              ))}
            </div>
            Trusted by 12,000+ early users worldwide
          </div>
        </motion.div>

        {/* Hero visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[520px]"
        >
          {/* Phone */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[560px] rounded-[44px] bg-gradient-to-b from-[var(--brand)] to-[#0B0820] p-3 brand-glow"
          >
            <div className="w-full h-full rounded-[34px] bg-[#0B0820] overflow-hidden relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,var(--brand-2)_0%,transparent_50%)] opacity-50" />
              <div className="relative p-5 text-white">
                <div className="flex items-center gap-2 text-xs opacity-80">
                  <Navigation2 className="size-3.5" /> Route active
                </div>
                <div className="mt-6">
                  <div className="text-xs opacity-60">Next instruction</div>
                  <div className="mt-1 text-xl font-semibold">In 30m, turn left onto Maple Ave.</div>
                </div>

                {/* animated route svg */}
                <svg viewBox="0 0 240 200" className="mt-6 w-full">
                  <defs>
                    <linearGradient id="rg" x1="0" x2="1">
                      <stop offset="0" stopColor="#8B7FFF" />
                      <stop offset="1" stopColor="#6D5EF3" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M20 180 Q 80 120 120 130 T 220 30"
                    stroke="url(#rg)" strokeWidth="4" fill="none" strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2.4, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
                  />
                  <circle cx="20" cy="180" r="6" fill="#8B7FFF" />
                  <circle cx="220" cy="30" r="6" fill="#16A34A" />
                </svg>

                {/* voice waves */}
                <div className="mt-6 flex items-end gap-1 h-12">
                  {Array.from({length: 24}).map((_, i) => (
                    <motion.span
                      key={i}
                      className="w-1.5 rounded-full bg-gradient-to-t from-[var(--brand-2)] to-[var(--brand-3)]"
                      animate={{ height: ["20%", "100%", "30%", "80%", "20%"] }}
                      transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.05, ease: "easeInOut" }}
                    />
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs opacity-70">
                  <Mic className="size-3.5" /> Listening for commands
                </div>
              </div>
            </div>
          </motion.div>

          {/* floating cards */}
          <FloatingCard delay={0} className="top-4 left-0" icon={<MapPin className="size-4" />} title="GPS Locked" sub="±2m accuracy" />
          <FloatingCard delay={0.4} className="top-20 right-0" icon={<Shield className="size-4 text-[var(--success)]" />} title="Safe route" sub="No hazards ahead" />
          <FloatingCard delay={0.8} className="bottom-16 left-0" icon={<AlertTriangle className="size-4 text-amber-500" />} title="Obstacle 4m" sub="Slight right" />
          <FloatingCard delay={1.2} className="bottom-4 right-4" icon={<Volume2 className="size-4" />} title="Voice guidance" sub="English · 1.0x" />
        </motion.div>
      </div>
    </section>
  );
}

function FloatingCard({
  className, icon, title, sub, delay,
}: { className: string; icon: React.ReactNode; title: string; sub: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 + delay, duration: 0.6 }}
      className={`absolute glass rounded-2xl p-3 pr-5 flex items-center gap-3 shadow-xl ${className}`}
      style={{ animation: `float-y 5s ease-in-out ${delay}s infinite` }}
    >
      <div className="size-9 rounded-xl bg-[var(--brand-2)]/15 grid place-items-center">{icon}</div>
      <div>
        <div className="text-sm font-semibold leading-tight">{title}</div>
        <div className="text-xs text-muted-foreground">{sub}</div>
      </div>
    </motion.div>
  );
}
