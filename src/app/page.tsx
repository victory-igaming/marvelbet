"use client";

import {
  ShieldCheck,
  Scale,
  FileCheck,
  Users,
  Lock,
  CheckCircle2,
  ChevronRight,
  Menu,
  Wallet,
  Play,
  Search,
} from "lucide-react";

import { useEffect, useState } from "react";
 

const trustCards = [
  {
    icon: Scale,
    title: "Licensed Platform",
    desc: "Marvel Bet follows structured operational standards with compliance-focused frameworks and modern digital infrastructure.",
  },
  {
    icon: ShieldCheck,
    title: "Advanced Tools",
    desc: "Built with performance-first architecture, optimized interfaces, and responsive systems for modern devices.",
  },
  {
    icon: FileCheck,
    title: "Original Content",
    desc: "Our editorial reviews and informational breakdowns are crafted for transparency and clarity.",
  },
  {
    icon: Users,
    title: "Professional Team",
    desc: "A dedicated team continuously monitors platform standards, user experience, and fair-use systems.",
  },
];

const values = [
  {
    title: "Security",
    icon: Lock,
    desc: "Multi-layer protection systems with modern encryption standards.",
  },
  {
    title: "Transparency",
    icon: CheckCircle2,
    desc: "Clear informational structures and open operational guidelines.",
  },
  {
    title: "Fairness",
    icon: ShieldCheck,
    desc: "Balanced systems focused on responsible digital entertainment.",
  },
];

const steps = [
  {
    number: "1",
    title: "Choose Play Mode",
    desc: "Select your Ludo room and match type.",
    screen: "home",
  },
  {
    number: "2",
    title: "Join Real Players",
    desc: "Match with active community players.",
    screen: "players",
  },
  {
    number: "3",
    title: "Set Entry Details",
    desc: "Choose table, amount, and game format.",
    screen: "entry",
  },
  {
    number: "4",
    title: "Confirm Securely",
    desc: "Verify details before starting the game.",
    screen: "secure",
  },
  {
    number: "5",
    title: "Start Match",
    desc: "Play live Ludo with smooth gameplay.",
    screen: "match",
  },
  {
    number: "6",
    title: "Track Result",
    desc: "View result, rewards, and history.",
    screen: "result",
  },
];



function PhoneScreen({
  icon,
  title,
  desc,
  button,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  button: string;
}) {
  return (
    <div className="min-h-[420px]">
      <div className="mb-5 grid aspect-square grid-cols-2 gap-3 rounded-2xl bg-[#123b35] p-4">
        <div className="rounded-xl bg-red-500" />
        <div className="rounded-xl bg-green-500" />
        <div className="rounded-xl bg-blue-500" />
        <div className="rounded-xl bg-yellow-400" />
      </div>

      <div className="rounded-2xl border bg-neutral-50 p-5 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-white">
          {icon}
        </div>

        <h3 className="text-xl font-black">{title}</h3>

        <p className="mt-3 text-sm leading-6 text-neutral-500">{desc}</p>

        <button className="mt-5 w-full rounded-xl bg-red-600 py-3 text-sm font-black text-white"
         onClick={() => window.open("https://indno1g.com/?menuId=fishing", "_blank", "noopener,noreferrer")}
        >
          {button}
        </button>
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-xl border bg-white px-4 py-3">
        <CheckCircle2 className="text-emerald-600" size={18} />
        <span className="text-sm font-semibold text-neutral-600">
          Secure community gameplay
        </span>
      </div>
    </div>
  );
}


export default function Home() {


    const [active, setActive] = useState(0);

useEffect(() => {
  const delay = active === steps.length - 1 ? 10000 : 4000;

  const timer = setTimeout(() => {
    setActive((prev) => {
      if (prev === steps.length - 1) {
        return 0;
      }

      return prev + 1;
    });
  }, delay);

  return () => clearTimeout(timer);
}, [active]);

  return (
    <main className="min-h-screen bg-black text-white scroll-smooth">
      
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-red-500/10 bg-black/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          
          {/* LOGO */}
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-red-600" />

            <h1 className="text-2xl font-black tracking-wide text-red-600">
              MARVEL BET
            </h1>
          </div>

          {/* NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-zinc-300">
            <a
              href="#home"
              className="transition hover:text-amber-500"
            >
              Home
            </a>

            <a
              href="#about"
              className="transition hover:text-amber-500"
            >
              About Us
            </a>

            <a
              href="#how-to-play"
              className="transition hover:text-amber-500"
            >
              Play Guide
            </a>

            <a
              href="#licensing"
              className="transition hover:text-amber-500"
            >
              Licensing
            </a>
          </nav>

          {/* ACTIONS */}
          <div className="flex items-center gap-3">
            <button className="hidden md:flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
              <Search size={18} />
            </button>

            <button className="hidden md:flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
              <Menu size={18} />
            </button>

 <a 
              href="https://indno1.com?popup=login" 
              target="_blank" 
              rel="noopener noreferrer"              
              title="MARVEL BET PLAY Join"
            >
            <button className="rounded-xl bg-amber-500 px-5 py-3 text-sm font-black text-black shadow-[0_0_30px_rgba(245,158,11,0.25)] transition hover:scale-105">
              JOIN NOW
            </button></a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative overflow-hidden border-b border-white/5 bg-black"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.12),transparent_30%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 py-24 lg:grid-cols-2">
          
          {/* PHONE MOCKUP */}
          <div className="relative flex justify-center">
            
            <div className="absolute h-[420px] w-[420px] rounded-full bg-amber-500/10 blur-3xl" />

            <div className="relative rounded-[40px] border border-amber-500/20 bg-neutral-900 p-5 shadow-2xl">
              
              <div className="rounded-[32px] border border-white/10 bg-black p-5">
                
                <div className="mb-5 flex items-center justify-between rounded-2xl bg-red-600 px-4 py-3">
                  <span className="font-black text-white">
                    MARVEL BET
                  </span>

                  <div className="rounded-xl bg-black/20 px-3 py-1 text-xs font-bold">
                    LIVE
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    ["Cricket Exchange", "1.82"],
                    ["Live Casino", "HOT"],
                    ["Teen Patti", "24/7"],
                    ["VIP Lobby", "LIVE"],
                  ].map((item) => (
                    <div
                      key={item[0]}
                      className="flex items-center justify-between rounded-2xl border border-white/5 bg-neutral-900 p-5"
                    >
                      <div>
                        <p className="font-semibold">
                          {item[0]}
                        </p>

                        <p className="text-xs text-zinc-500">
                          Premium Network
                        </p>
                      </div>

                      <div className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-black text-black">
                        {item[1]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FLOATING MEDAL */}
            <div className="absolute -right-3 top-10 rounded-full border border-amber-500/30 bg-amber-500 px-5 py-5 shadow-[0_0_40px_rgba(245,158,11,0.3)]">
              <ShieldCheck className="h-8 w-8 text-black" />
            </div>
          </div>

          {/* TEXT SIDE */}
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-amber-500">
              Premium Trust & Information
            </p>

            <h2 className="text-5xl font-black leading-tight md:text-7xl">
              MARVELBET:
              <span className="block text-amber-500">
                Licensed, Legal,
              </span>
              and Regulated
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
              Marvel Bet is built around modern informational transparency,
              secure digital infrastructure, and premium user-focused systems.
              Our platform experience combines advanced interface technology
              with structured compliance-first operational standards.
            </p>
 <a 
              href="https://indno1.com?popup=login" 
              target="_blank" 
              rel="noopener noreferrer"              
              title="MARVEL BET Explore Platform"
            >
            <button className="mt-10 rounded-2xl bg-amber-500 px-8 py-4 font-black text-black shadow-[0_0_40px_rgba(245,158,11,0.25)] transition hover:scale-105">
              Explore Platform
            </button></a>
          </div>
        </div>
      </section>

      {/* TRUST GRID */}
      <section
        id="about"
        className="bg-white py-24 text-neutral-900"
      >
        <div className="mx-auto max-w-7xl px-6">
          
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-600">
              Detailed Overview
            </p>

            <h2 className="text-5xl font-black">
              Transparent, Detailed Breakdown
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {trustCards.map((card) => (
              <div
                key={card.title}
                className="rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 text-red-600">
                  <card.icon className="h-8 w-8" />
                </div>

                <h3 className="text-3xl font-black">
                  {card.title}
                </h3>

                <p className="mt-5 leading-8 text-neutral-600">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section
        id="licensing"
        className="border-y border-white/5 bg-black py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-amber-500">
              Editorial Standards
            </p>

            <h2 className="text-5xl font-black">
              Original Content
            </h2>

            <div className="mx-auto mt-5 h-[2px] w-28 bg-amber-500" />
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {values.map((item) => (
              <div
                key={item.title}
                className="rounded-[32px] border border-amber-500/20 bg-white/5 p-10 backdrop-blur-xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-500">
                  <item.icon className="h-8 w-8" />
                </div>

                <h3 className="text-3xl font-black">
                  {item.title}
                </h3>

                <p className="mt-5 leading-8 text-zinc-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


       {/* How to Play */}
       <section
      id="how-to-play"
      className="bg-gradient-to-br from-[#effffb] via-white to-[#e9fff7] py-24 text-neutral-900"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        
        {/* LEFT CONTENT */}
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
            The Community Play
          </p>

          <h2 className="text-5xl font-black leading-tight md:text-6xl">
            Play Ludo With Real Players in Simple Steps
          </h2>

          <p className="mt-5 max-w-xl text-base leading-8 text-neutral-600">
            Follow the step-by-step guide and see the mobile screen change as
            you move through each stage of the gameplay flow.
          </p>

          <button className="mt-8 rounded-full bg-[#06433d] px-7 py-3 text-sm font-black text-white shadow-lg">
            PLAY MATCH NOW
          </button>

          <div className="mt-14">
            <h3 className="mb-8 text-2xl font-black">Use Steps</h3>

            <div className="relative space-y-6">
              <div className="absolute left-5 top-4 h-[calc(100%-32px)] w-px bg-emerald-800/20" />

              {steps.map((step, index) => (
                <button
                  key={step.number}
                  onClick={() => setActive(index)}
                  className="relative flex w-full gap-5 text-left"
                >
                  <div
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm font-black transition ${
                      active === index
                        ? "border-emerald-700 bg-emerald-700 text-white"
                        : "border-emerald-700/30 bg-white text-emerald-700"
                    }`}
                  >
                    {step.number}
                  </div>

                  <div
                    className={`rounded-2xl px-4 py-3 transition ${
                      active === index
                        ? "bg-white shadow-xl"
                        : "bg-transparent"
                    }`}
                  >
                    <h4 className="font-black">{step.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-neutral-500">
                      {step.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PHONE */}
        <div className="relative flex justify-center">
          <div className="absolute h-[520px] w-[520px] rounded-full bg-red-400/20 blur-3xl" />

          <div className="relative w-full max-w-[360px] rounded-[42px] bg-neutral-900 p-4 shadow-2xl">
            <div className="overflow-hidden rounded-[34px] bg-white">
              
              {/* Phone Header */}
              <div className="bg-red-600 px-5 py-4 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm">☰</span>
                  <h3 className="font-black">MARVEL BET</h3>
                  <span className="text-sm">●</span>
                </div>
              </div>

              {/* Dynamic Screen */}
              <div className="p-5">

                {active === 0 && (
                  <PhoneScreen
                    icon={<Play />}
                    title="Select Game Mode"
                    desc="Choose Classic, Fast Ludo, Tournament, or Team Mode."
                    button="Choose Mode"
                  />
                )}

                {active === 1 && (
                  <PhoneScreen
                    icon={<Users />}
                    title="Real Player Room"
                    desc="Join active players from the community instantly."
                    button="Find Players"
                  />
                )}

                {active === 2 && (
                  <div>
                    <div className="mb-5 grid aspect-square grid-cols-2 gap-3 rounded-2xl bg-[#123b35] p-4">
                      <div className="rounded-xl bg-red-500" />
                      <div className="rounded-xl bg-green-500" />
                      <div className="rounded-xl bg-blue-500" />
                      <div className="rounded-xl bg-yellow-400" />
                    </div>

                    <label className="text-xs font-bold text-neutral-500">
                      Table Name
                    </label>
                    <div className="mt-2 rounded-xl border px-4 py-3 text-sm">
                      Classic Ludo Room
                    </div>

                    <label className="mt-4 block text-xs font-bold text-neutral-500">
                      Entry Amount
                    </label>
                    <div className="mt-2 rounded-xl border px-4 py-3 text-sm">
                      🪙 20 Coins
                    </div>
            <a 
              href="https://indno1.com?popup=login" 
              target="_blank" 
              rel="noopener noreferrer"              
              title="Marvel Bet Continue"
            >
                    <button className="mt-5 w-full rounded-xl bg-amber-400 py-3 font-black text-black"
                     onClick={() => window.open("https://indno1g.com/?menuId=crash", "_blank", "noopener,noreferrer")}
                    >
                      Continue
                    </button></a>
                  </div>
                )}

                {active === 3 && (
                  <PhoneScreen
                    icon={<ShieldCheck />}
                    title="Secure Confirmation"
                    desc="Check your room, entry amount, and player details."
                    button="Confirm"
                  />
                )}

                {active === 4 && (
                  <PhoneScreen
                    icon={<Play />}
                    title="Match Started"
                    desc="Roll dice, move tokens, and compete live."
                    button="Playing..."
                  />
                )}

                {active === 5 && (
                  <PhoneScreen
                    icon={<Wallet />}
                    title="Rewards Updated"
                    desc="Track your result, coins, and game history."
                    button="View History"
                  />
                )}
              </div>

              {/* Bottom Actions */}
              <div className="grid grid-cols-2 gap-3 border-t bg-neutral-50 p-5">
                <button className="rounded-xl bg-neutral-300 py-3 text-sm font-black">
                  Back
                </button>
                
               
                <button 
                    className="rounded-xl bg-amber-400 py-3 text-sm font-black text-black"
                    onClick={() => window.open("https://indno1g.com/?menuId=crash", "_blank", "noopener,noreferrer")}
                  >
                    Play Now
                  </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* EDITORIAL BREAKDOWN */}
      <section
        id="guide"
        className="bg-black py-24"
      >
        <div className="mx-auto max-w-5xl px-6">
          
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-600">
            Behind the Scenes
          </p>

          <h2 className="text-5xl font-black leading-tight">
            How We Ensure Fair Play
          </h2>

          <div className="mt-16 space-y-12">
            
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-amber-500">
                The Gameplan
              </p>

              <p className="text-lg leading-9 text-zinc-400">
                Marvel Bet focuses on delivering structured digital
                entertainment systems supported by advanced monitoring tools,
                interface optimization frameworks, and transparent editorial
                standards. Every informational article, platform overview,
                and technology breakdown undergoes detailed review processes
                to maintain consistency and accuracy.
              </p>
            </div>

            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-amber-500">
                Infrastructure
              </p>

              <p className="text-lg leading-9 text-zinc-400">
                Our platform ecosystem is designed around responsive mobile
                architecture, high-speed rendering systems, and scalable
                digital layouts to ensure a seamless informational experience
                across all modern devices and screen sizes.
              </p>
            </div>

            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-amber-500">
                Compliance
              </p>

              <p className="text-lg leading-9 text-zinc-400">
                We prioritize transparency, informational clarity, and
                structured operational guidance through detailed content
                systems and continuously updated educational resources.
              </p>
            </div>
          </div>

           <a 
              href="https://indno1.com?popup=promotions" 
              target="_blank" 
              rel="noopener noreferrer"              
              title="Marvel Bet Continue"
            >
          <button className="mt-14 rounded-2xl border border-amber-500/30 px-8 py-4 font-bold text-amber-500 transition hover:bg-amber-500 hover:text-black">
            Learn More
          </button></a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-neutral-900 py-20">
        <div className="mx-auto max-w-7xl px-6">
          
          {/* PAYMENT METHODS */}
          <div className="mb-16 grid gap-4 md:grid-cols-5">
            {[
              "VISA",
              "MASTERCARD",
              "UPI",
              "PAYTM",
              "CRYPTO",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-amber-500/20 bg-black px-5 py-5 text-center text-sm font-black text-amber-500"
              >
                {item}
              </div>
            ))}
          </div>

          {/* LINKS */}
          <div className="grid gap-10 md:grid-cols-3">
            
            <div>
              <h3 className="text-xl font-black text-white">
                Quick Links
              </h3>

              <div className="mt-5 space-y-3 text-zinc-400">
                <p>Home</p>
                <p>About Us</p>
                <p>Play Guide</p>
                <p>Licensing</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black text-white">
                Regulatory Body
              </h3>

              <div className="mt-5 space-y-3 text-zinc-400">
                <p>Platform Guidelines</p>
                <p>Operational Standards</p>
                <p>Compliance Policies</p>
                <p>Responsible Gaming</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black text-white">
                Terms
              </h3>

              <div className="mt-5 space-y-3 text-zinc-400">
                <p>Terms & Conditions</p>
                <p>Privacy Policy</p>
                <p>Cookie Policy</p>
                <p>Disclaimer</p>
              </div>
            </div>
          </div>

          {/* COPYRIGHT */}
          <div className="mt-16 border-t border-white/10 pt-8 text-center">
            
            <h2 className="text-4xl font-black tracking-widest text-red-600">
              MARVEL BET
            </h2>

            <p className="mt-5 text-sm text-zinc-500">
              © 2026 MARVEL BET. All rights reserved. Informational gaming
              platform layout for users 18+ only.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}