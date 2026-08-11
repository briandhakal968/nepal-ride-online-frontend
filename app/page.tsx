import type { ReactNode } from "react";
import { Reveal } from "./_components/Reveal";
import { NewsletterForm } from "./_components/NewsletterForm";
import { Popup } from "./_components/Popup";

const Icon = {
  Phone: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.58l2.2-2.21c.28-.27.36-.66.25-1.01C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z" />
    </svg>
  ),
  Mail: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  ),
  Globe: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  Key: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
    </svg>
  ),
  Check: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Shield: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Clock: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Link: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  ),
  Map: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Users: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  UserPlus: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="8.5" cy="7" r="4" />
      <line x1="20" y1="8" x2="20" y2="14" />
      <line x1="23" y1="11" x2="17" y2="11" />
    </svg>
  ),
  Truck: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  ),
  Plug: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 2v6" />
      <path d="M15 2v6" />
      <path d="M6 8h12v4a6 6 0 0 1-12 0z" />
      <path d="M12 18v4" />
    </svg>
  ),
  Star: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Arrow: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  ),
  Whatsapp: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
      <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.523.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.195 2.105 3.195 5.1 4.485.714.3 1.27.48 1.704.629.714.227 1.365.195 1.88.121.574-.091 1.767-.721 2.016-1.426.255-.705.255-1.29.18-1.425-.074-.135-.27-.21-.57-.345m-5.446 7.443h-.016c-1.77 0-3.524-.48-5.055-1.38l-.36-.214-3.75.975 1.005-3.645-.239-.375a9.869 9.869 0 0 1-1.516-5.26c0-5.445 4.455-9.885 9.942-9.885 2.654 0 5.145 1.035 7.021 2.91 1.875 1.859 2.909 4.35 2.909 6.99-.004 5.444-4.46 9.885-9.935 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652a12.062 12.062 0 0 0 5.71 1.447h.006c6.585 0 11.946-5.336 11.949-11.896 0-3.176-1.24-6.165-3.495-8.411" />
    </svg>
  ),
  Coin: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v12" />
      <path d="M15 9.5C15 8 13.5 7 12 7s-3 .8-3 2 1 2 3 2 3 .8 3 2-1.5 2-3 2-3-1-3-2" />
    </svg>
  ),
  Car: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-1L19 11.5l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2" />
      <circle cx="6.5" cy="16.5" r="2.5" />
      <circle cx="16.5" cy="16.5" r="2.5" />
    </svg>
  ),
  Bike: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18.5" cy="17.5" r="3.5" />
      <circle cx="5.5" cy="17.5" r="3.5" />
      <circle cx="15" cy="5" r="1" />
      <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
    </svg>
  ),
  Package: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16.5 9.4 7.55 4.24" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  ),
};

const Logo = ({ size = 36 }: { size?: number }) => (
  // ponytail: JPEG swap; object-contain so the photo (no transparency) fits the rounded orange box
  <img src="/logo.jpeg" alt="Nepal Ride" width={size} height={size} className="object-contain rounded-lg" />
);

const SectionLabel = ({ children }: { children: ReactNode }) => (
  <p className="text-[11px] tracking-[0.25em] font-medium text-orange uppercase mb-3">{children}</p>
);

const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`bg-card border border-border rounded-xl p-6 ${className}`}>{children}</div>
);

const FLEET_FORM_URL =
  "https://forms.fleet.yango.com/forms?ref_id=39ae7b3184a04a18b7525a113cd25f31";

const ButtonPrimary = ({
  children,
  className = "",
  href,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
}) => {
  const cls = `inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-orange text-white font-semibold hover:bg-orange-soft transition glow-orange ${className}`;
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return <button className={cls}>{children}</button>;
};

const ButtonGhost = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <button className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border bg-card text-text font-medium hover:bg-card-2 transition ${className}`}>
    {children}
  </button>
);

const HeaderShell = () => (
  <div className="sticky top-0 z-40 reveal-hero">
    <div className="border-b border-border/60 bg-bg/85 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center gap-6 text-xs text-text-dim">
        <a href="tel:+977015223104" className="flex items-center gap-2 hover:text-text transition-colors duration-200">
          <Icon.Phone /> +977-01-5223104
        </a>
        <a href="mailto:info@nepalride.online" className="flex items-center gap-2 hover:text-text transition-colors duration-200">
          <Icon.Mail /> info@nepalride.online
        </a>
      </div>
    </div>
    <header className="bg-bg/85 backdrop-blur border-b border-border/60 reveal-hero-d1">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo size={48} />
          <span className="hidden md:inline text-2xl font-bold tracking-tight">
            Nepal<span className="text-orange">Ride</span>
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a className="hover:text-orange transition-colors duration-200" href="#home">Home</a>
          <a className="hover:text-orange transition-colors duration-200" href="#about">About Us</a>
          <a className="hover:text-orange transition-colors duration-200" href="#services">Our Services</a>
          <a className="hover:text-orange transition-colors duration-200" href="#packages">Tour Packages</a>
          <a className="hover:text-orange transition-colors duration-200" href="#join">Join Us</a>
        </nav>
        <a
          href={FLEET_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-orange text-white font-semibold text-sm hover:bg-orange-soft hover:-translate-y-0.5 transition-all duration-300 glow-orange blink-register"
        >
          <span className="blink-icon"><Icon.UserPlus /></span>
          Register Now
        </a>
      </div>
    </header>
  </div>
);

const FleetMap = () => {
  const dots = [
    { x: 22, y: 28, c: "#22d3ee", s: 4 },
    { x: 18, y: 42, c: "#f97316", s: 5 },
    { x: 32, y: 38, c: "#22d3ee", s: 3 },
    { x: 45, y: 22, c: "#22d3ee", s: 4 },
    { x: 52, y: 48, c: "#f97316", s: 6 },
    { x: 58, y: 30, c: "#22d3ee", s: 3 },
    { x: 62, y: 56, c: "#22d3ee", s: 4 },
    { x: 68, y: 38, c: "#f97316", s: 5 },
    { x: 74, y: 22, c: "#22d3ee", s: 3 },
    { x: 82, y: 50, c: "#22d3ee", s: 4 },
    { x: 12, y: 58, c: "#22d3ee", s: 3 },
    { x: 38, y: 62, c: "#22d3ee", s: 4 },
    { x: 28, y: 72, c: "#22d3ee", s: 3 },
    { x: 56, y: 70, c: "#22d3ee", s: 4 },
    { x: 72, y: 64, c: "#22d3ee", s: 3 },
    { x: 88, y: 38, c: "#22d3ee", s: 4 },
    { x: 90, y: 56, c: "#22d3ee", s: 3 },
    { x: 50, y: 80, c: "#22d3ee", s: 4 },
    { x: 70, y: 78, c: "#22d3ee", s: 3 },
  ];
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="peakGrad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points="35,5 45,25 50,15 55,28 65,5 60,40 40,40" fill="url(#peakGrad)" opacity="0.7" />
      <polygon points="40,40 60,40 75,28 82,48 65,55 50,50" fill="#1a1f3a" opacity="0.5" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.s / 2} fill={d.c} opacity="0.85" />
      ))}
    </svg>
  );
};

const Hero = () => (
  <section id="home" className="relative overflow-hidden">
    <div className="absolute inset-0 hero-grid" />
    <div className="relative max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
      <div>
        <span className="reveal-hero-d1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange/40 bg-orange/10 text-orange text-xs font-medium mb-6 transition-transform duration-300 hover:scale-105">
          <span className="w-1.5 h-1.5 rounded-full bg-orange live-dot" />
          Official Yango Fleet Partner
        </span>
        <h1 className="reveal-hero-d2 text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-6">
          Top Ride-Sharing Platforms —{" "}
          <span className="text-orange">Nationwide Operations</span> Across All Nepal
        </h1>
        <p className="reveal-hero-d3 text-text-dim text-lg max-w-xl mb-8">
          Nepal's largest fleet management company connecting riders, drivers, and food delivery
          partners across every corner of Nepal.
        </p>
        <div className="reveal-hero-d3 flex flex-wrap gap-3">
          <ButtonPrimary href={FLEET_FORM_URL}>
            Join Nepal's Largest Fleet Today <Icon.Arrow />
          </ButtonPrimary>
        </div>
      </div>

      <div className="reveal-hero-r rounded-2xl bg-card border border-border p-6 shadow-2xl shadow-black/40 hover-lift">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[10px] tracking-[0.2em] text-text-mute uppercase">Live Fleet Dashboard</p>
            <h3 className="text-lg font-semibold mt-1">Nepal Ride Ops</h3>
          </div>
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-medium border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 live-dot" />
            Live
          </span>
        </div>
        <div className="aspect-[16/10] rounded-lg bg-bg overflow-hidden">
          <FleetMap />
        </div>
        <div className="flex items-center gap-4 mt-3 text-xs text-text-dim">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-orange" /> Taxi
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400" /> Bike
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-sky-400" /> Delivery
          </span>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-border">
          <div>
            <p className="text-2xl font-bold text-orange">1,247</p>
            <p className="text-xs text-text-mute mt-1">Active Now</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-orange">89%</p>
            <p className="text-xs text-text-mute mt-1">Utilization</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-orange flex items-center gap-1">
              4.8 <Icon.Star />
            </p>
            <p className="text-xs text-text-mute mt-1">Avg Rating</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Stats = () => {
  const items = [
    { value: "5,000+", label: "Taxi Drivers", icon: Icon.Car, color: "text-orange" },
    { value: "30,000+", label: "Ride Riders", icon: Icon.Bike, color: "text-cyan-400" },
    { value: "6,000+", label: "Food Delivery Riders", icon: Icon.Package, color: "text-sky-400" },
    { value: "All Nepal", label: "Nationwide", icon: Icon.Map, color: "text-emerald-400" },
  ];
  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((it, i) => (
          <Reveal key={it.label} delay={i * 120}>
            <div className="bg-card border border-border rounded-xl p-6 text-center hover-lift">
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-bg mb-3 ${it.color} transition-transform duration-300 group-hover:scale-110`}>
                <it.icon />
              </div>
              <p className={`text-2xl font-bold ${it.color}`}>{it.value}</p>
              <p className="text-sm font-semibold text-text mt-1">Trusted {it.label.replace(/s$/, "")}s</p>
              <p className="text-xs text-text-mute mt-1">{it.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

const About = () => (
  <section id="about" className="relative">
    <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-start">
      <Reveal variant="left">
        <div>
          <SectionLabel>About Us</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Nepal's Leading Fleet Management Company
          </h2>
          <p className="text-text-dim leading-relaxed mb-4">
            <strong className="text-text">Nepal Ride</strong> is the leading fleet management company in
            Nepal, specializing in ride-sharing operations. With a massive network of vehicles and
            drivers, we bridge the gap between drivers and platforms to create a seamless mobility
            ecosystem.
          </p>
          <p className="text-text-dim leading-relaxed mb-8">
            As an official fleet management partner of <span className="text-orange">Yango</span>, we
            ensure high-quality service, efficient operations, and reliable support for both drivers
            and passengers.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Icon.Shield, label: "Official Yango Partner" },
              { icon: Icon.Clock, label: "24/7 Driver Support" },
              { icon: Icon.Link, label: "Seamless Platform Integration" },
              { icon: Icon.Map, label: "Nationwide Coverage" },
            ].map((p, i) => (
              <Reveal key={p.label} delay={i * 100} variant="up">
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-card border border-border text-sm hover-lift">
                  <span className="text-orange"><p.icon /></span>
                  {p.label}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal variant="right">
        <Card className="space-y-6 hover-lift p-8">
          <div className="flex items-center gap-3 pb-5 border-b border-border">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-orange/15 text-orange">
              <Icon.Shield />
            </span>
            <div>
              <p className="font-semibold text-orange text-base">Official Partner</p>
              <p className="text-xs text-text-mute">Yango Fleet Management</p>
            </div>
          </div>
          <ul className="space-y-3.5 text-sm">
            {[
              "Verified & Vetted Drivers",
              "Full Insurance Coverage",
              "Real-time Fleet Tracking",
              "Professional Training Programs",
              "Background & License Verification",
              "24/7 Dedicated Driver Helpline",
              "Weekly Performance Analytics",
              "Priority Ride Allocation",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-text-dim">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400">
                  <Icon.Check />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-border">
            {[
              { v: "99.7%", l: "Service Reliability" },
              { v: "24/7", l: "Support Available" },
              { v: "7", l: "Provinces Covered" },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <p className="text-2xl font-bold text-orange">{s.v}</p>
                <p className="text-[11px] text-text-mute mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </Card>
      </Reveal>
    </div>
  </section>
);

const Services = () => {
  const items = [
    {
      icon: Icon.Truck,
      title: "Fleet Management",
      body: "We handle complete fleet operations — from onboarding to daily management, so drivers and partners can focus on earning.",
    },
    {
      icon: Icon.UserPlus,
      title: "Driver Onboarding & Support",
      body: "We recruit, train, and support drivers to ensure high performance and customer satisfaction.",
    },
    {
      icon: Icon.Car,
      title: "Vehicle Management",
      body: "From documentation to maintenance coordination, we manage vehicles efficiently and professionally.",
    },
    {
      icon: Icon.Plug,
      title: "Platform Integration",
      body: "Connect drivers & vehicles with leading platforms like Yango for maximum utilization and income.",
    },
  ];
  return (
    <section id="services" className="relative">
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <Reveal variant="up">
          <SectionLabel>Our Services</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">Complete fleet solutions</h2>
          <p className="text-text-dim max-w-2xl mx-auto mb-12">
            From onboarding to daily management — everything you need to run a successful ride-sharing
            operation.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
          {items.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <div className="bg-card border border-border rounded-xl p-6 hover-lift h-full group">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-orange/10 text-orange mb-4 transition-all duration-300 group-hover:bg-orange group-hover:text-white group-hover:rotate-[-6deg]">
                  <s.icon />
                </div>
                <h3 className="font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-text-dim leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const Packages = () => {
  const items = [
    {
      title: "Pashupatinath Darshan Package",
      sub: "Kathmandu's Pilgrimage",
      emoji: "🕉️",
      img: "pashupatinath.jpg",
      accent: "from-orange to-orange-soft",
      ring: "shadow-orange/40",
      icon: (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden>
          <defs>
            <linearGradient id="g-temple" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
          <path d="M100 25 L70 80 L130 80 Z" fill="url(#g-temple)" />
          <rect x="55" y="80" width="90" height="60" fill="url(#g-temple)" />
          <rect x="75" y="140" width="50" height="35" fill="url(#g-temple)" opacity="0.85" />
          <rect x="92" y="150" width="16" height="25" fill="#050816" />
          <line x1="100" y1="25" x2="100" y2="10" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" />
          <circle cx="100" cy="8" r="3" fill="#fbbf24" />
          <circle cx="80" cy="100" r="4" fill="#050816" opacity="0.5" />
          <circle cx="120" cy="100" r="4" fill="#050816" opacity="0.5" />
        </svg>
      ),
    },
    {
      title: "Pokhara Tour Package",
      sub: "City of Lakes & Views",
      emoji: "🏔️",
      img: "pokhara.jpg",
      accent: "from-cyan-400 to-sky-500",
      ring: "shadow-cyan-400/40",
      icon: (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden>
          <defs>
            <linearGradient id="g-mountain" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
            <linearGradient id="g-lake" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#1e40af" />
            </linearGradient>
          </defs>
          <circle cx="150" cy="50" r="20" fill="#fde047" />
          <path d="M10 110 L60 50 L95 95 L130 35 L190 110 Z" fill="url(#g-mountain)" />
          <path d="M95 95 L130 35 L165 95 Z" fill="#e0f2fe" opacity="0.6" />
          <path d="M10 110 L190 110 L190 165 Q100 145 10 165 Z" fill="url(#g-lake)" />
          <path d="M30 130 Q70 125 110 130 T180 130" stroke="#67e8f9" strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M30 145 Q70 140 110 145 T180 145" stroke="#67e8f9" strokeWidth="2" fill="none" opacity="0.5" />
        </svg>
      ),
    },
    {
      title: "Muktinath Darsan Package",
      sub: "Sacred Himalayan Journey",
      emoji: "🙏",
      img: "muktinath.jpg",
      accent: "from-sky-400 to-indigo-500",
      ring: "shadow-sky-400/40",
      icon: (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden>
          <defs>
            <linearGradient id="g-peak" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#bae6fd" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
          <path d="M20 150 L70 60 L100 105 L145 40 L180 150 Z" fill="url(#g-peak)" />
          <path d="M70 60 L100 105 L85 90 Z" fill="#e0f2fe" opacity="0.7" />
          <path d="M145 40 L180 150 L155 110 Z" fill="#e0f2fe" opacity="0.7" />
          <g strokeWidth="2" strokeLinecap="round">
            <line x1="35" y1="100" x2="55" y2="85" stroke="#ef4444" />
            <line x1="45" y1="85" x2="65" y2="70" stroke="#f97316" />
            <line x1="55" y1="70" x2="75" y2="55" stroke="#eab308" />
            <line x1="65" y1="55" x2="85" y2="40" stroke="#22c55e" />
            <line x1="125" y1="55" x2="145" y2="40" stroke="#22c55e" />
            <line x1="135" y1="40" x2="155" y2="25" stroke="#3b82f6" />
            <line x1="145" y1="25" x2="165" y2="10" stroke="#a855f7" />
          </g>
        </svg>
      ),
    },
    {
      title: "Sauraha Tour Package",
      sub: "Chitwan Jungle Safari",
      emoji: "🐘",
      img: "sauraha.jpg",
      accent: "from-emerald-400 to-orange",
      ring: "shadow-emerald-400/40",
      icon: (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden>
          <defs>
            <radialGradient id="g-sun" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="60%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#f97316" />
            </radialGradient>
            <linearGradient id="g-hill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#065f46" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="75" r="35" fill="url(#g-sun)" />
          <g stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" opacity="0.9">
            <line x1="100" y1="20" x2="100" y2="35" />
            <line x1="100" y1="115" x2="100" y2="130" />
            <line x1="45" y1="75" x2="60" y2="75" />
            <line x1="140" y1="75" x2="155" y2="75" />
            <line x1="60" y1="35" x2="72" y2="47" />
            <line x1="128" y1="103" x2="140" y2="115" />
            <line x1="60" y1="115" x2="72" y2="103" />
            <line x1="128" y1="47" x2="140" y2="35" />
          </g>
          <path d="M0 140 L40 100 L80 130 L130 80 L200 140 L200 200 L0 200 Z" fill="url(#g-hill)" />
          <path d="M0 160 L50 130 L100 155 L160 125 L200 150 L200 200 L0 200 Z" fill="#065f46" opacity="0.7" />
        </svg>
      ),
    },
  ];

  return (
    <section id="packages" className="relative">
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <Reveal variant="up">
          <SectionLabel>Nepal Ride Tour Packages</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">Explore Nepal with Our Most Trusted Drivers</h2>
          <p className="text-text-dim max-w-2xl mx-auto mb-12">
            Premium tour packages available nationwide with our verified and professional drivers.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((p, i) => (
            <Reveal key={p.title} delay={i * 120} variant="scale">
              <a
                href="https://wa.me/9779813122022"
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden rounded-2xl text-left hover-lift cursor-pointer group h-full flex flex-col bg-card border border-border"
              >
                <div className={`relative w-full aspect-[4/4] bg-gradient-to-br ${p.accent} overflow-hidden`}>
                  <img src={`/${p.img}`} alt={p.title} className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="relative z-10 p-5 flex flex-col flex-1">
                  <h3 className="font-semibold text-white text-base leading-snug mb-1">
                    {p.title}
                  </h3>
                  <p className="text-xs text-text-dim mb-3">{p.sub}</p>
                  <span className="inline-flex items-center gap-1 text-orange text-xs font-semibold transition-transform duration-300 group-hover:translate-x-1 self-start">
                    Book Now <Icon.Arrow />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const BikeService = () => (
  <section id="bike-service" className="relative">
    <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
      <Reveal variant="left">
        <div>
          <SectionLabel>Bike Rental</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Don't have a bike?{" "}
            <span className="text-orange">We provide the bike.</span>
          </h2>
          <p className="text-text-dim mb-6 leading-relaxed">
            No vehicle? No problem. Nepal Ride partners with verified rental providers across
            Nepal to get you on the road fast. Pick from scooters, commuters, or adventure bikes
            — all insured, road-ready, and delivered to your doorstep.
          </p>
          <ul className="space-y-3 mb-8">
            {[
              { icon: Icon.Bike, t: "Daily, weekly & monthly rental plans" },
              { icon: Icon.Shield, t: "Fully insured with roadside assistance" },
              { icon: Icon.Map, t: "Available in Kathmandu, Pokhara & all major cities" },
              { icon: Icon.Clock, t: "Same-day pickup — ready in under 2 hours" },
            ].map((r, i) => (
              <Reveal key={r.t} delay={i * 100}>
                <li className="flex items-center gap-3 text-sm">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-orange/15 text-orange transition-transform duration-300 hover:scale-110">
                    <r.icon />
                  </span>
                  {r.t}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </Reveal>
      <Reveal variant="right">
        <div className="relative aspect-square max-w-md mx-auto rounded-3xl bg-gradient-to-br from-card via-bg-soft to-card border border-border overflow-hidden hover-lift">
          <div className="absolute inset-0 hero-grid opacity-50" />
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-orange/20 blur-3xl" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-cyan-400/20 blur-3xl" />
          <img
            src="/bike-rental.jpeg"
            alt="Bike available for rental"
            className="relative w-full h-full object-cover"
          />
          <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange/20 border border-orange/40 text-orange text-[10px] font-semibold tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-orange live-dot" />
            Available Now
          </span>
        </div>
      </Reveal>
    </div>
  </section>
);

const JoinFleet = () => {
  const reasons = [
    { icon: Icon.Coin, t: "Higher earnings with platform integration" },
    { icon: Icon.Clock, t: "Flexible working hours — drive when you want" },
    { icon: Icon.Shield, t: "Hassle-free documentation & onboarding" },
    { icon: Icon.Check, t: "Get verified within 24 hours" },
  ];
  const bars = [
    { l: "Active Drivers", v: "30,000+", p: 90 },
    { l: "Monthly Earnings (Avg)", v: "NPR 60,000+", p: 85 },
    { l: "Driver Satisfaction", v: "4.8 / 5.0", p: 96 },
  ];
  return (
    <section id="join" className="relative">
      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal variant="left">
          <div>
            <SectionLabel>Join Our Fleet</SectionLabel>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Drive with Nepal Ride & Maximize Your Earnings
            </h2>
            <p className="text-text-dim mb-6">
              Join thousands of drivers already earning with Nepal's largest fleet network. Register
              your vehicle today and get connected to leading ride-sharing platforms.
            </p>
            <ul className="space-y-3 mb-8">
              {reasons.map((r, i) => (
                <Reveal key={r.t} delay={i * 120}>
                  <li className="flex items-center gap-3 text-sm">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-orange/15 text-orange transition-transform duration-300 hover:scale-110">
                      <r.icon />
                    </span>
                    {r.t}
                  </li>
                </Reveal>
              ))}
            </ul>
            <ButtonPrimary href={FLEET_FORM_URL}>
              Join Nepal's Largest Fleet Today <Icon.Arrow />
            </ButtonPrimary>
          </div>
        </Reveal>
        <Reveal variant="right">
          <Card className="hover-lift">
            <p className="text-[10px] tracking-[0.2em] text-text-mute uppercase mb-4">
              ★ Why Drivers Choose Us
            </p>
            <p className="text-text-dim text-sm leading-relaxed mb-6">
              Thousands of drivers across Nepal trust us because we put their growth first. From
              higher daily earnings and same-day onboarding to 24/7 human support and instant
              payouts — every feature is built around helping drivers earn more, stress less, and
              stay in control of their schedule. Join a nationwide community that celebrates every
              milestone, from your first ride to your ten-thousandth.
            </p>
            <div className="space-y-5">
              {bars.map((b) => (
                <div key={b.l}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span>{b.l}</span>
                    <span className="font-semibold text-orange">{b.v}</span>
                  </div>
                  <div className="h-2 bg-bg rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange to-orange-soft rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${b.p}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-text-mute mt-6 pt-5 border-t border-border leading-relaxed">
              Real numbers from real drivers. Verified monthly through our partnership dashboards
              and quarterly driver surveys across all 7 provinces.
            </p>
          </Card>
        </Reveal>
      </div>
    </section>
  );
};

const SocialIcon = {
  Facebook: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v4.8c4.56-.93 8-4.96 8-9.8z" />
    </svg>
  ),
  Instagram: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  Twitter: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  Linkedin: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.063 2.063 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  Tiktok: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.91a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.34z" />
    </svg>
  ),
};

const Footer = () => (
  <Reveal as="footer" variant="up" className="relative border-t border-border bg-bg-soft overflow-hidden">
    <div className="absolute -top-32 left-1/4 w-96 h-96 rounded-full bg-orange/10 blur-3xl pointer-events-none" />
    <div className="absolute -bottom-32 right-1/4 w-96 h-96 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

    <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-10">
      <div className="grid lg:grid-cols-3 gap-10 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <Logo size={52} />
            <span className="text-2xl font-bold tracking-tight">Nepal<span className="text-orange">Ride</span></span>
          </div>
          <p className="text-sm text-text-dim leading-relaxed mb-6">
            Connecting riders, drivers, and food delivery partners across Nepal. Nepal's most
            trusted fleet management and ride-sharing platform.
          </p>
          <div className="flex items-center gap-2 mb-6">
            {[
              { Icon: SocialIcon.Facebook, label: "Facebook" },
              { Icon: SocialIcon.Instagram, label: "Instagram" },
              { Icon: SocialIcon.Twitter, label: "Twitter" },
              { Icon: SocialIcon.Linkedin, label: "LinkedIn" },
              { Icon: SocialIcon.Tiktok, label: "TikTok" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                aria-label={label}
                href="#"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-border bg-card text-text-dim hover:text-orange hover:border-orange/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                <Icon />
              </a>
            ))}
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 live-dot" />
            <span className="text-xs text-emerald-400 font-medium">All systems operational</span>
          </div>
        </div>

        <div className="lg:ml-[50px]">
          <h4 className="font-semibold mb-5 text-sm tracking-wider uppercase text-text">Quick Links</h4>
          <ul className="space-y-3 text-sm text-text-dim">
            {[
              ["#home", "Home"],
              ["#about", "About Us"],
              ["#services", "Services"],
              ["#packages", "Tour Packages"],
              ["#join", "Join Fleet"],
            ].map(([href, label]) => (
              <li key={label}>
                <a className="inline-flex items-center gap-1.5 hover:text-orange transition-colors duration-200 group" href={href}>
                  <span className="text-text-mute group-hover:text-orange transition-transform duration-200 group-hover:translate-x-0.5">
                    <Icon.Arrow />
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-5 text-sm tracking-wider uppercase text-text">Contact</h4>
          <ul className="space-y-3 text-sm text-text-dim">
            <li>
              <a href="tel:+977015223104" className="flex items-start gap-2.5 hover:text-text transition-colors duration-200">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-orange/10 text-orange shrink-0 mt-0.5">
                  <Icon.Phone />
                </span>
                <span>
                  <span className="block text-xs text-text-mute">Phone</span>
                  +977-01-5223104
                </span>
              </a>
            </li>
            <li>
              <a href="mailto:info@nepalride.online" className="flex items-start gap-2.5 hover:text-text transition-colors duration-200">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-orange/10 text-orange shrink-0 mt-0.5">
                  <Icon.Mail />
                </span>
                <span>
                  <span className="block text-xs text-text-mute">Email</span>
                  info@nepalride.online
                </span>
              </a>
            </li>
            <li>
              <a href="https://nepalride.online" className="flex items-start gap-2.5 hover:text-text transition-colors duration-200">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-orange/10 text-orange shrink-0 mt-0.5">
                  <Icon.Globe />
                </span>
                <span>
                  <span className="block text-xs text-text-mute">Website</span>
                  nepalride.online
                </span>
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-orange/10 text-orange shrink-0 mt-0.5">
                <Icon.Map />
              </span>
              <span>
                <span className="block text-xs text-text-mute">Headquarters</span>
                Kathmandu, Nepal
              </span>
            </li>
          </ul>
        </div>

      </div>
    </div>

    <div className="relative border-t border-border bg-bg/40">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-text-mute">
        <span>© 2026 Nepal Ride. All rights reserved.</span>
        <div className="flex items-center gap-5">
          <a href="#" className="hover:text-text transition-colors duration-200">Privacy Policy</a>
          <a href="#" className="hover:text-text transition-colors duration-200">Terms of Service</a>
          <span className="hidden md:inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange" />
            Official Fleet Partner of Yango in Nepal
          </span>
        </div>
      </div>
    </div>
  </Reveal>
);

export default function Home() {
  return (
    <>
      <HeaderShell />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Packages />
        <BikeService />
        <JoinFleet />
      </main>
      <Footer />
      <a
        href="https://yango.com/en_np"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Yango"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 flex items-center justify-center transition-all duration-300 wa-float"
      >
        <img src="/yango.png" alt="Yango" className="w-14 h-14 object-contain" />
      </a>
      <Popup />
    </>
  );
}
