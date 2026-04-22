import React from 'react';
import { Shield, Target, Cpu, Activity, Zap, Award, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { TiltCard } from './TiltCard';

export const IntroSlide = () => (
  <div className="text-center space-y-16">
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
      className="inline-flex items-center gap-2 px-8 py-2.5 rounded-full bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_4px_12px_rgba(0,0,0,0.03)]"
    >
      <Shield className="w-3.5 h-3.5 text-blue-500" />
      <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-zinc-500">Quarterly Assessment</span>
    </motion.div>
    
    <div className="space-y-8 perspective-1000">
      <motion.h1 
        className="text-[10vw] md:text-[8vw] font-bold tracking-tighter leading-[0.8] text-zinc-900"
        initial={{ opacity: 0, y: 80, rotateX: 45, z: -200 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, z: 0 }}
        transition={{ delay: 0.2, duration: 1.8, ease: [0.19, 1, 0.22, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      >
        CYBER<span className="text-blue-500 italic font-serif italic text-[11vw] md:text-[9vw] inline-block -translate-y-2">Cube</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 0.8, duration: 1.5 }}
        className="text-sm md:text-base font-medium tracking-[0.5em] uppercase text-zinc-400"
      >
        Portfolio of Performance — 2026
      </motion.p>
    </div>

    <div className="flex flex-col md:flex-row items-center justify-center gap-20 pt-20">
      <div className="text-center md:text-left">
        <div className="text-[9px] uppercase tracking-[0.4em] text-blue-500 mb-3 font-bold">Consultant</div>
        <div className="text-4xl md:text-5xl font-serif italic text-zinc-800">Riya Gaur</div>
      </div>
      <div className="h-20 w-[1px] bg-zinc-100 hidden md:block" />
      <div className="text-center md:text-left">
        <div className="text-[9px] uppercase tracking-[0.4em] text-blue-500 mb-3 font-bold">Architecture</div>
        <div className="text-4xl md:text-5xl font-serif italic text-zinc-800">Compliance</div>
      </div>
    </div>
  </div>
);

export const ContextSlide = () => (
  <div className="grid lg:grid-cols-2 gap-24 items-center">
    <div className="space-y-12">
      <div className="space-y-4">
        <span className="text-[10px] uppercase tracking-[0.4em] text-blue-500 font-bold">Mission Statement</span>
        <h2 className="text-6xl md:text-8xl font-bold leading-[0.85] text-zinc-900 tracking-tighter">
          Engineering <br/> <span className="italic font-serif text-blue-500">Security</span> Trust
        </h2>
      </div>
      <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed font-light max-w-xl">
        At CyberCube, we don’t just manage risk. We architect <span className="text-zinc-900 font-medium italic">digital fortresses</span> that enable innovation to thrive in a high-compliance world.
      </p>
      <div className="grid grid-cols-2 gap-8 pt-4">
        {[
          { label: "ISO Assessments", value: "Strategic Compliance" },
          { label: "Risk Drift", value: "Real-time Monitoring" },
          { label: "Audit Logic", value: "Automated Evidence" },
          { label: "PII Security", value: "Privacy by Design" },
        ].map((item, i) => (
          <div key={i} className="space-y-1">
            <div className="text-[9px] uppercase tracking-[0.3em] text-blue-500 font-bold">{item.label}</div>
            <div className="text-lg font-medium text-zinc-700">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
    <div className="relative animate-float">
      <div className="aspect-[4/5] rounded-[4rem] bg-white shadow-[0_40px_100px_rgba(0,0,0,0.06)] border border-white/60 p-16 flex items-center justify-center overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 opacity-[0.03]"
        >
          <div className="w-full h-full border-[100px] border-dotted border-blue-500 rounded-full" />
        </motion.div>
        <Shield className="w-48 h-48 text-blue-100/50 absolute" />
        <Zap className="w-24 h-24 text-blue-500 relative z-10" />
      </div>
    </div>
  </div>
);

export const TimelineSlide = () => (
  <div className="space-y-24">
    <div className="text-center space-y-6">
      <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-400 font-bold">Operational History</span>
      <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-zinc-900">Quarter <span className="font-serif italic text-blue-500">Timeline</span></h2>
    </div>
    <div className="grid md:grid-cols-4 gap-8 px-4">
      {[
        { 
          month: "Month 1", 
          title: "Inception", 
          desc: "Immersion into internal frameworks and multi-tenant compliance infrastructure.",
          details: ["Mastered ISO 27001 logic", "Onboarded 3 key clients", "Shadowed senior audits"]
        },
        { 
          month: "Month 2", 
          title: "Execution", 
          desc: "Deployment of ISO assessments for Tier-1 architectural fin-tech clients.",
          details: ["Led 5 risk workstreams", "Identified 12 critical gaps", "Streamlined evidence logs"]
        },
        { 
          month: "Month 3", 
          title: "Refinement", 
          desc: "Optimization of evidence-collection cycles, reducing audit time by 18%.",
          details: ["Automated 4 manual tasks", "Client NPS score of 9/10", "Internal tech-talk lead"]
        },
        { 
          month: "Month 4", 
          title: "Authority", 
          desc: "Led compliance strategy for high-velocity SaaS scale-ups.",
          details: ["Direct stakeholder management", "SOC2 readiness champion", "Drafted Q2 roadmap"]
        },
      ].map((step, i) => (
        <TiltCard key={i}>
          <motion.div 
            whileHover="hover"
            className="group relative p-10 rounded-[3rem] bg-white border border-white/60 shadow-[0_10px_30px_rgba(0,0,0,0.02)] transition-all duration-700 h-full flex flex-col overflow-hidden"
          >
            <div className="relative z-10 flex flex-col h-full">
              <div>
                <div className="text-[10px] font-bold text-blue-500/40 mb-8 uppercase tracking-[0.4em]">{step.month}</div>
                <h3 className="text-3xl font-bold mb-6 text-zinc-900 tracking-tight">{step.title}</h3>
                <p className="text-base text-zinc-400 leading-relaxed font-light">{step.desc}</p>
              </div>

              <motion.div 
                variants={{
                  initial: { height: 0, opacity: 0, marginTop: 0 },
                  hover: { height: "auto", opacity: 1, marginTop: 32 }
                }}
                initial="initial"
                transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
                className="overflow-hidden border-t border-zinc-50 pt-8"
              >
                <div className="text-[9px] font-bold text-blue-500 uppercase tracking-widest mb-4">Key Milestones</div>
                <ul className="space-y-3">
                  {step.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-zinc-500 font-light">
                      <div className="w-1 h-1 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <div className="mt-auto pt-10">
                <motion.div 
                  variants={{
                    initial: { scale: 1, backgroundColor: "rgba(244, 244, 245, 1)" },
                    hover: { scale: 1.5, backgroundColor: "rgba(59, 130, 246, 1)" }
                  }}
                  className="w-1.5 h-1.5 rounded-full" 
                />
              </div>
            </div>
          </motion.div>
        </TiltCard>
      ))}
    </div>
  </div>
);

export const AchievementsSlide = () => (
  <div className="grid lg:grid-cols-2 gap-24 items-center">
    <div className="space-y-16">
      <div className="space-y-4">
        <span className="text-[10px] uppercase tracking-[0.4em] text-blue-500 font-bold">Impact Metrics</span>
        <h2 className="text-7xl md:text-9xl font-bold text-zinc-900 tracking-tighter leading-[0.8]">Tangible <br/> <span className="font-serif italic text-blue-500">Value.</span></h2>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <TiltCard>
          <div className="p-12 rounded-[4rem] bg-white border border-white/60 shadow-[0_20px_50px_rgba(0,0,0,0.03)] h-full flex flex-col justify-between">
            <div className="text-9xl font-bold text-zinc-900 tracking-tighter">15<span className="text-4xl align-top">+</span></div>
            <div className="space-y-4">
              <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-blue-500">Framework Audits</div>
              <p className="text-zinc-400 text-sm font-light italic leading-relaxed">Achieving zero-drift posture across healthcare and retail sectors.</p>
            </div>
          </div>
        </TiltCard>
        <TiltCard>
          <div className="p-12 rounded-[4rem] bg-zinc-900 text-white shadow-[0_30px_60px_rgba(0,0,0,0.1)] h-full flex flex-col justify-between">
            <div className="text-9xl font-bold text-blue-500 tracking-tighter shrink-0">A<span className="text-4xl align-top italic">+</span></div>
            <div className="space-y-4">
              <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400">Client Sentiment</div>
              <p className="text-zinc-500 text-sm font-light italic leading-relaxed">Exceeding stakeholder expectations in technical communication.</p>
            </div>
          </div>
        </TiltCard>
      </div>
    </div>
    <div className="space-y-10">
      <div className="p-12 rounded-[3.5rem] bg-white border border-white/60 shadow-sm space-y-10">
        <span className="text-[10px] font-bold uppercase text-zinc-400 tracking-[0.4em]">Recognition</span>
        <div className="space-y-10">
          {[
            { icon: Award, title: "Rising Star Nomination", desc: "Team Performance Q1", color: "text-rose-400 bg-rose-50" },
            { icon: CheckCircle2, title: "ISO Architect Cert", desc: "Internal Excellence Path", color: "text-blue-500 bg-blue-50" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-6">
              <div className={cn("p-4 rounded-2xl", item.color)}><item.icon className="w-6 h-6" /></div>
              <div>
                <div className="text-xl font-bold text-zinc-800 italic font-serif tracking-tight">{item.title}</div>
                <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-1">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const FutureSlide = () => (
  <div className="text-center max-w-5xl mx-auto space-y-24">
    <div className="space-y-6">
      <span className="text-[10px] uppercase tracking-[0.4em] text-blue-500 font-bold">Roadmap</span>
      <h2 className="text-7xl md:text-9xl font-bold tracking-tighter text-zinc-900 leading-[0.8]">The Next <span className="font-serif italic font-normal text-blue-500">Perspective.</span></h2>
    </div>
    <div className="grid gap-8">
      {[
        "Scaling SOC2 automation across global medical vertical.",
        "Architecting predictive risk engines for audit monitoring.",
        "Attaining CISM credentials via specialist focus path.",
        "Bridging Compliance-as-Code for engineering scale."
      ].map((goal, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1, duration: 1 }}
          className="flex items-center gap-10 p-10 rounded-[3rem] bg-white border border-white/60 shadow-sm hover:shadow-xl transition-all duration-700 text-left group"
        >
          <div className="text-5xl font-serif italic text-blue-100 group-hover:text-blue-500 transition-colors duration-700 font-bold">{i+1}</div>
          <div className="text-2xl font-medium text-zinc-700 tracking-tight leading-relaxed">{goal}</div>
        </motion.div>
      ))}
    </div>
  </div>
);

export const ClosingSlide = () => (
  <div className="text-center space-y-20 relative">
    <div className="relative inline-block perspective-2000">
      <motion.div
        animate={{ 
          scale: [1, 1.3, 1], 
          rotate: [0, 5, -5, 0],
          opacity: [0.1, 0.2, 0.1] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-x-[-50%] inset-y-[-30%] bg-blue-500/10 blur-[140px] rounded-full z-0"
      />
      <h2 className="text-[15vw] md:text-[12vw] font-bold tracking-tighter relative z-10 text-zinc-900 leading-none">THANKS<span className="font-serif italic text-blue-500 font-normal">.</span></h2>
    </div>
    <div className="space-y-12 relative z-10">
      <div className="h-px w-32 bg-zinc-100 mx-auto" />
      <p className="text-xl md:text-2xl text-zinc-400 font-serif italic tracking-tight">Forwarding Cyber Resilience at CyberCube</p>
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 pt-8">
        <a href="#" className="text-[10px] font-bold tracking-[0.5em] uppercase text-zinc-400 hover:text-blue-500 transition-all duration-500 ornament-link">
          linkedin/riyagaur
        </a>
        <a href="#" className="text-[10px] font-bold tracking-[0.5em] uppercase text-zinc-400 hover:text-blue-500 transition-all duration-500 ornament-link">
          cybercube.ai/team
        </a>
      </div>
    </div>
  </div>
);
