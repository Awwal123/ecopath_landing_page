import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  Construction,
  Car,
  AlertOctagon,
  ShieldAlert,
  TrafficCone,
  Mic,
  Brain,
  LifeBuoy,
  MapPin,
  Navigation2,
  Volume2,
  Bell,
  Bookmark,
  WifiOff,
  Sparkles,
  Accessibility,
  Route,
  Cpu,
  Radio,
  Watch,
  Headphones,
  Users,
  Languages,
  ChevronDown,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: "easeOut" as const },
  }),
};

function SectionHeader({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-16">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[var(--brand-2)] mb-4"
      >
        {eyebrow}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight"
      >
        {title}
      </motion.h2>
      {sub && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-5 text-lg text-muted-foreground"
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}

/* ───────── Problem ───────── */
export function Problem() {
  const items = [
    {
      icon: Construction,
      title: "Potholes",
      desc: "Sudden drops and uneven pavement that risk falls.",
    },
    {
      icon: Car,
      title: "Moving Vehicles",
      desc: "Approaching cars and bikes that demand fast reaction.",
    },
    {
      icon: AlertOctagon,
      title: "Unsafe Walkways",
      desc: "Damaged or blocked sidewalks force unsafe detours.",
    },
    {
      icon: ShieldAlert,
      title: "Unexpected Obstacles",
      desc: "Scooters, signs and construction in the path.",
    },
    {
      icon: TrafficCone,
      title: "Crossing Busy Roads",
      desc: "Loud, complex intersections without audio cues.",
    },
  ];
  return (
    <section className="py-28 relative">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="The Problem"
          title={
            <>
              Every Journey Comes with{" "}
              <span className="text-gradient">Challenges</span>
            </>
          }
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              custom={i}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 group cursor-default"
            >
              <div className="size-12 rounded-xl bg-gradient-to-br from-[var(--brand-2)]/20 to-[var(--brand-3)]/10 grid place-items-center mb-4 group-hover:scale-110 transition-transform">
                <it.icon className="size-5 text-[var(--brand-2)]" />
              </div>
              <div className="font-semibold mb-1">{it.title}</div>
              <div className="text-sm text-muted-foreground">{it.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Solution ───────── */
export function Solution() {
  const cards = [
    {
      icon: Mic,
      title: "Smart Voice Navigation",
      desc: "Natural turn-by-turn voice guidance that speaks your language.",
      tint: "from-[var(--brand-2)]/30 to-transparent",
    },
    {
      icon: Brain,
      title: "AI Obstacle Detection",
      desc: "On-device vision detects hazards before they become dangerous.",
      tint: "from-[var(--brand-3)]/30 to-transparent",
    },
    {
      icon: LifeBuoy,
      title: "Emergency Assistance",
      desc: "One-tap SOS shares your live location with trusted contacts.",
      tint: "from-rose-400/25 to-transparent",
    },
  ];
  return (
    <section className="py-28 relative bg-gradient-to-b from-transparent via-[var(--brand-2)]/[0.04] to-transparent">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="The Solution"
          title={
            <>
              Meet <span className="text-gradient">EcoPath</span>
            </>
          }
          sub="Three pillars that make safe, independent travel effortless."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="relative rounded-3xl p-8 glass overflow-hidden group"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${c.tint} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />
              <div className="relative">
                <div className="size-14 rounded-2xl bg-[var(--brand)] text-white grid place-items-center mb-6 group-hover:rotate-6 transition-transform">
                  <c.icon className="size-6" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{c.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {c.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── How it works ───────── */
export function HowItWorks() {
  const steps = [
    {
      title: "Detect User Location",
      desc: "Pinpoint your position with high-precision GPS and sensors.",
    },
    {
      title: "Analyze Environment",
      desc: "AI scans surroundings, identifying vehicles, people and obstacles.",
    },
    {
      title: "Generate Safe Route",
      desc: "Calculate the safest, most accessible path to your destination.",
    },
    {
      title: "Guide with Voice",
      desc: "Clear, natural voice cues describe each turn and hazard.",
    },
    {
      title: "Arrive Safely",
      desc: "Confirm your safe arrival and share it with loved ones.",
    },
  ];
  return (
    <section className="py-28 relative">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="How it works"
          title={
            <>
              From first step to{" "}
              <span className="text-gradient">safe arrival</span>
            </>
          }
        />
        <div className="relative max-w-4xl mx-auto">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute left-6 md:left-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[var(--brand-2)] via-[var(--brand-3)] to-transparent"
          />
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className={`relative grid md:grid-cols-2 gap-6 mb-12 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div
                className={`pl-16 md:pl-0 ${i % 2 ? "md:pl-16" : "md:pr-16 md:text-right"}`}
              >
                <div className="text-xs font-semibold tracking-widest text-[var(--brand-2)] mb-2">
                  STEP {i + 1}
                </div>
                <h3 className="text-2xl font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground">{s.desc}</p>
              </div>
              <div className="hidden md:block" />
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-2 size-12 rounded-full glass grid place-items-center font-bold text-[var(--brand-2)] brand-glow">
                {i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Features ───────── */
export function Features() {
  const features = [
    { icon: MapPin, title: "GPS Navigation" },
    { icon: Mic, title: "Voice Commands" },
    { icon: Brain, title: "AI Obstacle Detection" },
    { icon: Car, title: "Vehicle Alerts" },
    { icon: Bell, title: "Emergency SOS" },
    { icon: Bookmark, title: "Saved Places" },
    { icon: WifiOff, title: "Offline Support" },
    { icon: Sparkles, title: "Real-Time Guidance" },
    { icon: Accessibility, title: "Accessibility First" },
    { icon: Route, title: "Smart Route Assistance" },
  ];
  return (
    <section className="py-28 relative">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="Core features"
          title={
            <>
              Everything you need to{" "}
              <span className="text-gradient">move freely</span>
            </>
          }
        />
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i % 5}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group glass rounded-2xl p-6 text-center relative overflow-hidden"
            >
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-[var(--brand-2)]/0 via-[var(--brand-3)]/0 to-[var(--brand-2)]/0 group-hover:from-[var(--brand-2)]/20 group-hover:to-[var(--brand-3)]/10 transition-all duration-500" />
              <div className="relative">
                <div className="size-12 mx-auto rounded-xl bg-[var(--brand-2)]/10 grid place-items-center mb-3 group-hover:bg-[var(--brand-2)] group-hover:text-white transition-colors">
                  <f.icon className="size-5" />
                </div>
                <div className="font-medium text-sm">{f.title}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── App showcase ───────── */
export function AppShowcase() {
  const screens = [
    {
      title: "Onboarding",
      lines: ["Welcome to EcoPath", "Let's set you up", "Voice preferences"],
    },
    {
      title: "Navigation",
      lines: ["Heading to Library", "320m remaining", "Turn left in 50m"],
    },
    {
      title: "Voice Assistant",
      lines: ["“Take me home”", "Listening…", "Route ready"],
    },
    {
      title: "Route Guidance",
      lines: ["Crossing ahead", "Wait for signal", "Safe to walk"],
    },
    {
      title: "SOS",
      lines: ["Hold to call help", "Location shared", "Help is on the way"],
    },
  ];
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="container mx-auto px-6 relative">
        <SectionHeader
          eyebrow="App showcase"
          title={
            <>
              A beautiful, <span className="text-gradient">accessible</span>{" "}
              experience
            </>
          }
          sub="Designed mobile-first with audio, haptics and clear contrast at its core."
        />
        <div className="flex gap-6 overflow-x-auto md:overflow-visible md:grid md:grid-cols-5 pb-6 snap-x">
          {screens.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="snap-center shrink-0 w-[200px] md:w-auto"
              style={{
                animation: `float-y 6s ease-in-out ${i * 0.4}s infinite`,
              }}
            >
              <div className="rounded-[28px] bg-gradient-to-b from-[var(--brand)] to-[#0B0820] p-2 brand-glow">
                <div className="rounded-[22px] bg-[#0B0820] aspect-[9/19] p-4 text-white overflow-hidden relative">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--brand-2)_0%,transparent_60%)] opacity-40" />
                  <div className="relative">
                    <div className="text-[10px] opacity-60">EcoPath</div>
                    <div className="font-semibold mt-2 mb-3 text-sm">
                      {s.title}
                    </div>
                    <div className="space-y-2">
                      {s.lines.map((l) => (
                        <div
                          key={l}
                          className="text-xs glass rounded-lg px-3 py-2"
                        >
                          {l}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Roadmap ───────── */
export function Roadmap() {
  const items = [
    { icon: Construction, title: "Pothole Detection" },
    { icon: Radio, title: "Traffic Light Recognition" },
    { icon: Cpu, title: "Smart Cane Integration" },
    { icon: Watch, title: "Wearable Support" },
    { icon: Headphones, title: "Spatial Audio Guidance" },
    { icon: Users, title: "Caregiver Tracking" },
    { icon: Languages, title: "Multi-Language Voice" },
  ];
  return (
    <section className="py-28 relative">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="Future of mobility"
          title={
            <>
              Building the future of{" "}
              <span className="text-gradient">accessible navigation</span>
            </>
          }
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={i % 4}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 relative overflow-hidden group"
            >
              <div className="absolute top-3 right-3 text-[10px] font-semibold tracking-widest text-[var(--brand-3)]">
                SOON
              </div>
              <div className="size-12 rounded-xl bg-gradient-to-br from-[var(--brand-2)] to-[var(--brand-3)] text-white grid place-items-center mb-4">
                <it.icon className="size-5" />
              </div>
              <div className="font-semibold">{it.title}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Impact stats ───────── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const mv = useMotionValue(0);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setVal(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, to, mv]);
  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

export function Impact() {
  const stats = [
    { value: 250000, suffix: "+", label: "Safer journeys" },
    { value: 1200000, suffix: "+", label: "Routes guided" },
    { value: 8500000, suffix: "+", label: "Obstacles detected" },
    { value: 45000000, suffix: "+", label: "Voice commands processed" },
  ];
  return (
    <section className="py-28 relative">
      <div className="container mx-auto px-6">
        <div className="rounded-[36px] p-12 md:p-16 bg-[var(--brand)] text-white relative overflow-hidden brand-glow">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,var(--brand-2)_0%,transparent_50%),radial-gradient(circle_at_80%_80%,var(--brand-3)_0%,transparent_50%)] opacity-50" />
          <div className="relative">
            <SectionHeader
              eyebrow="Impact"
              title={
                <>
                  Measurable steps toward{" "}
                  <span className="text-gradient">independence</span>
                </>
              }
            />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-gradient">
                    <Counter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-2 text-sm text-white/70">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Testimonials ───────── */
export function Testimonials() {
  const items = [
    {
      name: "Amara Singh",
      role: "Student",
      quote:
        "EcoPath gave me the courage to walk to class on my own. The voice guidance feels like a friend beside me.",
    },
    {
      name: "Marcus Lee",
      role: "Software Engineer",
      quote:
        "Obstacle detection is uncanny — it warned me about a parked scooter before my cane even touched it.",
    },
    {
      name: "Priya Devi",
      role: "Teacher",
      quote:
        "I cross the busiest street in town daily. EcoPath has made it feel completely safe.",
    },
    {
      name: "Daniel Roberts",
      role: "Musician",
      quote:
        "The SOS feature gave my family peace of mind. I finally feel truly independent.",
    },
  ];
  return (
    <section className="py-28 relative">
      <div className="container mx-auto px-6">
        <SectionHeader
          eyebrow="Loved by the community"
          title={
            <>
              Stories of <span className="text-gradient">independence</span>
            </>
          }
        />
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {items.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -4 }}
              className="glass rounded-3xl p-8"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-4 fill-[var(--brand-3)] text-[var(--brand-3)]"
                  />
                ))}
              </div>
              <p className="text-lg leading-relaxed mb-6">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div
                  className="size-11 rounded-full bg-gradient-to-br from-[var(--brand-2)] to-[var(--brand-3)]"
                  aria-hidden
                />
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
export function FAQ() {
  const qa = [
    {
      q: "How does EcoPath work?",
      a: "EcoPath combines GPS, on-device AI vision and natural voice guidance to give blind and visually impaired users real-time, turn-by-turn navigation with obstacle awareness.",
    },
    {
      q: "Does it work offline?",
      a: "Yes — core navigation and obstacle detection run on-device. You can pre-download routes for full offline use.",
    },
    {
      q: "How accurate is obstacle detection?",
      a: "Our vision models detect common hazards (vehicles, poles, scooters, holes) with high recall, and combine sensors for added confidence.",
    },
    {
      q: "Is EcoPath available worldwide?",
      a: "EcoPath is launching in select regions first, with global availability rolling out as we expand our map coverage.",
    },
    {
      q: "Does EcoPath support multiple languages?",
      a: "We support English, Spanish, French, Hindi and German today, with more languages on the roadmap.",
    },
  ];

  return (
    <section className="py-28 relative">
      <div className="container mx-auto px-6 max-w-3xl">
        <SectionHeader
          eyebrow="FAQ"
          title={
            <>
              Questions, <span className="text-gradient">answered</span>
            </>
          }
        />
        <Accordion multiple={false} className="space-y-3">
          {qa.map((item, i) => (
            <motion.div
              key={item.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <AccordionItem
                value={`q${i}`}
                className="glass rounded-2xl px-6 border-none"
              >
                <AccordionTrigger className="text-left text-base md:text-lg font-medium hover:no-underline py-5">
                  {item.q}
                </AccordionTrigger>

                <AccordionContent className="text-muted-foreground text-base pb-5">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ───────── Final CTA ───────── */
export function FinalCTA() {
  return (
    <section className="py-28 relative">
      <div className="container mx-auto px-6">
        <div className="relative rounded-[40px] overflow-hidden p-12 md:p-20 text-center bg-gradient-to-br from-[var(--brand)] via-[#241456] to-[#0B0820] text-white">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,var(--brand-2)_0%,transparent_60%)] opacity-50 blur-3xl" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative text-5xl md:text-7xl font-bold tracking-tight"
          >
            Move Freely. <span className="text-gradient">Move Safely.</span>
          </motion.h2>
          <p className="relative mt-5 text-lg md:text-xl text-white/70 max-w-xl mx-auto">
            Join the future of accessible navigation.
          </p>
          <div className="relative mt-10 flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              className="h-14 px-8 rounded-full bg-white text-[var(--brand)] hover:bg-white/90 text-base font-semibold"
            >
              Download for Android
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 rounded-full text-base border-white/30 bg-white/5 text-white hover:bg-white/10"
            >
              Download for iOS
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
