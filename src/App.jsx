import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  MapPin,
  Calendar,
  Linkedin,
  Github,
  Twitter,
  Check,
  Layers,
  Smartphone,
  Cpu,
  Zap,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { getSiteData } from './siteData';
import { StarMark, BeadBand, BeadDot, BEAD } from './heritage';

import { AUDIT_CAP, AUDIT_PRICE, BOOKING_URL as CAL, WA, WA_AUDIT, MAIL_AUDIT } from './config';
import { outcomes } from './outcomes';
import Subscribe, { openSubscribe } from './Subscribe';
import { MAILCHIMP_URL } from './config';

// Official logos, see LOGO-SOURCES.md. Shown in uniform monochrome.
const clientLogos = [
  { name: 'Motus', src: '/logos/motus.svg', w: 173, h: 54 },
  { name: 'SANBI', src: '/logos/sanbi.webp', w: 366, h: 96 },
  { name: 'Goscor Group', src: '/logos/goscor.svg', w: 170, h: 55 },
  { name: 'USAASA', src: '/logos/usaasa.webp', w: 203, h: 96, maxH: '48px' },
  { name: 'Kusasa Cleaning', src: '/logos/kusasa.webp', w: 202, h: 76 },
  { name: 'Grandeur Listings', src: '/logos/grandeur.webp', w: 295, h: 96 },
];

const AUDIT_DELIVERABLES = [
  '3 to 5 prioritised opportunities in your Microsoft 365 tenant',
  'Rough ROI and effort for each one',
  'Clear next-step recommendations',
  'An implementation-phase recommendation to finish',
];

// Renders nothing until src/outcomes.js holds real, client-approved results.
const Outcomes = () => {
  if (!outcomes.length) return null;
  return (
    <section className="py-16 px-6 md:px-10" style={{ position: 'relative', zIndex: 2 }}>
      <div className="max-w-7xl mx-auto grid sm:grid-cols-3 gap-5">
        {outcomes.map((o, i) => (
          <div key={i} className="card p-8 rounded-2xl">
            <div className="display mono-num" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>{o.metric}</div>
            <div className="text-sm mt-2">{o.label}</div>
            <div className="text-xs uppercase mt-4" style={{ letterSpacing: '0.2em', color: 'var(--ink-faint)' }}>{o.context}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
const LI = 'https://www.linkedin.com/in/khwezi/';
const GBP = 'https://share.google/52brsCDKLHM62f9Lr';

const AutomationCalculator = () => {
  const [hours, setHours] = useState(2);
  const [frequency, setFrequency] = useState('weekly');
  const [hourlyRate, setHourlyRate] = useState(450);
  const freqMultiplier = { daily: 260, weekly: 52, monthly: 12 };
  const annualHours = hours * freqMultiplier[frequency];
  const annualSavings = annualHours * hourlyRate;

  return (
    <div className="mt-24 p-8 md:p-12 rounded-3xl border border-[var(--rule)] bg-white/40 backdrop-blur-sm" style={{ fontFamily: 'var(--tech-font)' }}>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h3 className="display mb-6" style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)' }}>
            What’s the <em className="ital">cost of the status quo?</em>
          </h3>
          <p className="text-sm mb-10 leading-relaxed text-[var(--ink-soft)] max-w-md">
            Input a repetitive task you do today. Most businesses save 150+ hours per year on just one automated workflow.
          </p>
          <div className="space-y-8">
            <div>
              <label className="text-xs uppercase block mb-3 tracking-widest text-[var(--ink-faint)]">Hours per task</label>
              <input type="range" min="0.5" max="20" step="0.5" value={hours} onChange={(e) => setHours(Number(e.target.value))} className="w-full accent-[var(--sienna)]" />
              <div className="flex justify-between mt-2 text-sm font-medium">
                <span>0.5h</span>
                <span className="text-[var(--sienna)]">{hours} hours</span>
                <span>20h</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase block mb-3 tracking-widest text-[var(--ink-faint)]">Frequency</label>
                <select value={frequency} onChange={(e) => setFrequency(e.target.value)} className="w-full bg-transparent border-b border-[var(--rule)] py-2 text-sm focus:outline-none focus:border-[var(--ink)]">
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase block mb-3 tracking-widest text-[var(--ink-faint)]">Hourly Rate (R)</label>
                <input type="number" value={hourlyRate} onChange={(e) => setHourlyRate(Number(e.target.value))} className="w-full bg-transparent border-b border-[var(--rule)] py-2 text-sm focus:outline-none focus:border-[var(--ink)]" />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[var(--ink)] text-[var(--bone)] p-10 rounded-2xl">
          <div className="mb-10">
            <div className="text-xs uppercase mb-2 opacity-50 tracking-widest">Annual Time Reclaimed</div>
            <div className="display text-5xl md:text-6xl text-[var(--sienna-soft)]">
              {Math.round(annualHours)}<span className="text-2xl ml-2 opacity-70">hrs</span>
            </div>
          </div>
          <div>
            <div className="text-xs uppercase mb-2 opacity-50 tracking-widest">Potential Yearly Savings</div>
            <div className="display text-5xl md:text-6xl">R{annualSavings.toLocaleString()}</div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/10">
            <p className="text-xs opacity-60 leading-relaxed mb-6">
              *Estimate based on standard working days and full automation of the task. The Quick-Win Audit identifies 3-5 of these opportunities.
            </p>
            <a href={WA_AUDIT} target="_blank" rel="noopener noreferrer" className="btn-on-dark w-full py-4 rounded-full text-sm font-medium inline-flex justify-center items-center gap-2">
              Book the audit to start saving <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [expandedProject, setExpandedProject] = useState(null);
  const { projects, services, packages, capabilities, experience, story, stats, methodology, proof, trustClients } = getSiteData({ Layers, Smartphone, Cpu, Zap });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const wide = { letterSpacing: '0.2em' };

  return (
    <div className="body-font grain" style={{ background: 'var(--bone)', color: 'var(--ink)', minHeight: '100vh', position: 'relative', overflowX: 'clip' }}>
      <nav className="fixed top-0 left-0 right-0 transition-all duration-500" style={{ zIndex: 50, background: scrolled ? 'rgba(242, 237, 227, 0.85)' : 'transparent', backdropFilter: scrolled ? 'blur(14px)' : 'none', WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none', borderBottom: scrolled ? '1px solid var(--rule)' : '1px solid transparent' }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5">
            <StarMark size={28} />
            <span className="display" style={{ fontSize: '1.6rem' }}>Khwezi Flatela</span>
            <span className="text-xs uppercase hidden sm:inline" style={{ ...wide, color: 'var(--ink-faint)' }}>· ZA</span>
          </a>
          <div className="hidden md:flex items-center gap-9 text-sm">
            <a href="#work" className="underline-grow">Work</a>
            <a href="#methodology" className="underline-grow">Methodology</a>
            <a href="#proof" className="underline-grow">Proof</a>
            <a href="#services" className="underline-grow">Services</a>
            <a href="#about" className="underline-grow">About</a>
            {CAL && <a href={CAL} target="_blank" rel="noopener noreferrer" className="underline-grow">Book a call</a>}
          </div>
          <a href="#audit" className="btn-primary px-4 py-2 text-sm rounded-full flex items-center gap-2 whitespace-nowrap">
            <span className="hidden sm:inline">Book the {AUDIT_PRICE} audit</span><span className="sm:hidden">{AUDIT_PRICE} audit</span> <ArrowRight size={14} />
          </a>
        </div>
      </nav>

      <section id="home" className="section relative pt-24 md:pt-40 pb-20 md:pb-28 px-6 md:px-10 overflow-hidden" style={{ minHeight: '100vh' }}>
        <div className="blob absolute" style={{ top: '12%', right: '-6%', width: 'min(80vw, 620px)', height: 'min(80vw, 620px)', borderRadius: '50%', background: 'radial-gradient(circle, var(--sienna) 0%, transparent 65%)', opacity: 0.22, filter: 'blur(40px)', zIndex: 0 }} />
        <div className="max-w-7xl mx-auto w-full relative" style={{ zIndex: 2 }}>
          <div className="grid grid-cols-12 gap-y-8 items-start">
            <div className="hidden md:block md:col-span-2 rise rise-1">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden border border-[var(--rule)] mb-4">
                <img src="/khwezi-hero.webp" alt="Khwezi Flatela" width="96" height="96" fetchpriority="high" className="w-full h-full object-cover" style={{ objectPosition: '50% 26%' }} />
              </div>
              <div className="text-xs uppercase" style={{ ...wide, color: 'var(--ink-faint)' }}>
                <div>Khwezi</div>
                <div>Flatela</div>
                <div className="mt-2">Benoni · ZA</div>
              </div>
            </div>
            <div className="col-span-12 md:col-span-10 rise rise-2">
              <h1 className="display hero-display">
                Power Platform <br />
                and AI <em className="ital">that pays</em>
                <br />
                for itself.
              </h1>
            </div>
            <div className="col-span-12 md:col-start-3 md:col-span-7 rise rise-3 mt-2">
              <p className="sm:hidden text-base leading-relaxed" style={{ color: 'var(--ink-soft)' }}>Power Platform and Microsoft 365 consultant in Benoni. 20 years building, from Vienna and Montpellier to Motus and Goscor Group.</p>
              <p className="hidden sm:block text-lg md:text-xl leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                I'm <strong style={{ color: 'var(--ink)' }}>Khwezi Flatela</strong>, a Power Platform and Microsoft 365 consultant based in Benoni. I automate the admin that eats a team's week, with the data kept safely in their own tenant. Twenty years of building, from a website deployed in Vienna to a Microsoft 365 rollout for 5,000+ users. New work is contracted through Flatela (Pty) Ltd.
              </p>
            </div>
            <div id="audit" className="col-span-12 md:col-start-3 md:col-span-9 rise rise-4 mt-4 card p-6 md:p-8 rounded-2xl" style={{ scrollMarginTop: '5rem' }}>
              <div className="text-xs uppercase mb-3" style={{ ...wide, color: 'var(--sienna)' }}>Start here · Limited to {AUDIT_CAP} audits per month</div>
              <h2 className="display mb-4" style={{ fontSize: 'clamp(1.7rem, 3vw, 2.4rem)' }}>AI Quick-Win Audit. {AUDIT_PRICE} fixed fee, one week.</h2>
              <p className="text-sm mb-3" style={{ color: 'var(--ink-soft)' }}>Guaranteed deliverable:</p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-6">
                {AUDIT_DELIVERABLES.map((d) => (
                  <li key={d} className="flex gap-2 text-sm"><Check size={15} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--sienna)' }} />{d}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 items-center">
                <a href={WA_AUDIT} target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-3.5 rounded-full text-sm flex items-center gap-2">
                  Book the audit on WhatsApp <ArrowRight size={14} />
                </a>
                {CAL && (
                  <a href={CAL} target="_blank" rel="noopener noreferrer" className="btn-ghost px-6 py-3.5 rounded-full text-sm flex items-center gap-2">
                    <Calendar size={14} /> Book a call
                  </a>
                )}
                <a href={MAIL_AUDIT} className="btn-ghost px-6 py-3.5 rounded-full text-sm flex items-center gap-2">
                  <Mail size={14} /> Email
                </a>
                <a href="/cv.html" target="_blank" className="text-sm underline-grow ml-1">View CV</a>
              </div>
            </div>
          </div>
          <div className="mt-16 md:mt-20 pt-6 border-t text-xs uppercase flex flex-wrap gap-x-6 gap-y-2" style={{ ...wide, color: 'var(--ink-faint)', borderColor: 'var(--rule)' }}>
            <span>20 years</span>
            <span>Motus · SANBI · Goscor Group · USAASA</span>
            <span>B-BBEE Level 1 EME</span>
            <span>CSD registered · MAAA1734821</span>
            <span>FLATELA (PTY) LTD 2026/291183/07</span>
          </div>
        </div>
      </section>

      <BeadBand id="bead-hero" height={14} style={{ position: 'relative', zIndex: 2 }} />

      <Outcomes />

      <section className="py-12 border-y" style={{ borderColor: 'var(--rule)', position: 'relative', zIndex: 2 }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 mb-6">
          <div className="text-xs uppercase" style={{ ...wide, color: 'var(--ink-faint)' }}>Selected engagements</div>
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-8 items-center" aria-label="Clients">
            {clientLogos.map((l) => (
              <li key={l.name} className="flex items-center justify-center h-12">
                <img src={l.src} alt={`${l.name} logo`} loading="lazy" decoding="async" width={l.w} height={l.h} className="client-logo" style={{ maxHeight: l.maxH || '40px', width: 'auto', maxWidth: '100%' }} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about" className="section py-24 md:py-32 px-6 md:px-10" style={{ position: 'relative', zIndex: 2 }}>
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-x-8 gap-y-12">
          <div className="col-span-12 md:col-span-3">
            <div className="text-xs uppercase flex items-center" style={{ ...wide, color: 'var(--ink-faint)' }}>
              <span className="num-badge mr-2">01</span> About
            </div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="display section-display mb-12">Twenty years deep <em className="ital">into the work</em>.</h2>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start mb-16">
              <div className="md:col-span-5 mb-8 md:mb-0 min-w-0">
                <div className="relative">
                  <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--rule)]">
                    <img src="/khwezi-about.webp" alt="Khwezi Flatela" loading="lazy" width="600" height="750" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" style={{ objectPosition: '50% 28%' }} />
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-[var(--sienna)] rounded-br-2xl opacity-40" />
                </div>
              </div>
              <div className="md:col-span-7 min-w-0">
                <div className="space-y-6 text-lg" style={{ color: 'var(--ink-soft)' }}>
                  <p>
                    I grew up in Daveyton on the East Rand and work from Benoni. My name, Khwezi, is the morning star in isiXhosa, which is where the mark on this site comes from.
                  </p>
                  <p>
                    Since 2006 I've built for a standards body in Vienna, a biodiversity institute in Cape Town, a research lab in Montpellier, and South African corporates like Motus and Goscor Group. The tools changed from PHP and Joomla to Microsoft 365, Power Platform and AI. The job stayed the same: get messy information into shape.
                  </p>
                  <p>
                    New work is invoiced through <strong style={{ color: 'var(--ink)' }}>Flatela (Pty) Ltd</strong> (2026/291183/07), B-BBEE Level 1 EME, CSD MAAA1734821.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-4">
              <div className="text-xs uppercase mb-10 flex items-center gap-3" style={{ ...wide, color: 'var(--ink-faint)' }}>
                <StarMark size={18} title="" /> Ibali lam · My story
              </div>
              <ol className="relative story-line">
                {story.map((c, i) => (
                  <li key={c.period} className="relative grid grid-cols-12 gap-x-6 pb-12 last:pb-0">
                    <div className="col-span-12 md:col-span-3 flex md:block items-center gap-3 mb-3 md:mb-0">
                      <span className="story-dot"><BeadDot color={i % 2 ? BEAD.turquoise : BEAD.ochre} size={14} /></span>
                      <div className="mono-num text-sm" style={{ color: 'var(--ink)' }}>{c.period}</div>
                      <div className="text-xs uppercase md:mt-1" style={{ ...wide, color: 'var(--ink-faint)' }}>{c.place}</div>
                    </div>
                    <div className="col-span-12 md:col-span-9">
                      <h3 className="display mb-3" style={{ fontSize: 'clamp(1.5rem, 2.2vw, 2rem)' }}>{c.title}</h3>
                      <p className="text-base leading-relaxed max-w-2xl" style={{ color: 'var(--ink-soft)' }}>{c.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 mt-16 pt-12" style={{ borderTop: '1px solid var(--rule)' }}>
              {stats.map((s, i) => (
                <div key={i}>
                  <div className="display mono-num" style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4rem)' }}>{s.num}</div>
                  <div className="text-xs uppercase mt-3" style={{ ...wide, color: 'var(--ink-faint)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="methodology" className="section py-24 md:py-32 px-6 md:px-10 border-t" style={{ borderColor: 'var(--rule)', position: 'relative', zIndex: 2 }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-12 gap-x-8 mb-20">
            <div className="col-span-12 md:col-span-3">
              <div className="text-xs uppercase flex items-center" style={{ ...wide, color: 'var(--ink-faint)' }}>
                <span className="num-badge mr-2">02</span> Methodology
              </div>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className="display section-display">The Transformation <em className="ital">Blueprint</em>.</h2>
              <p className="text-lg max-w-2xl mt-8" style={{ color: 'var(--ink-soft)' }}>
                Consulting isn’t just about the code — it’s about the process. I follow a disciplined framework designed to minimize risk and maximize ROI in every build.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-4 gap-x-8 gap-y-12">
            {methodology.map((m, i) => (
              <div key={i} className="flex flex-col">
                <div className="text-4xl display mb-6" style={{ color: 'var(--sienna-soft)' }}>{m.step}</div>
                <h3 className="display text-2xl mb-4">{m.title}</h3>
                <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--ink-soft)' }}>{m.desc}</p>
                <div className="mt-8 pt-6 border-t border-[var(--rule-soft)]">
                  <span className="text-[10px] uppercase tracking-widest opacity-50">Timeline</span>
                  <div className="text-sm font-medium mt-1" style={{ fontFamily: 'var(--tech-font)' }}>{m.duration}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="section py-24 md:py-32 px-6 md:px-10" style={{ background: 'var(--bone-deep)', position: 'relative', zIndex: 2 }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-12 gap-x-8 mb-16">
            <div className="col-span-12 md:col-span-3">
              <div className="text-xs uppercase flex items-center" style={{ ...wide, color: 'var(--ink-faint)' }}>
                <span className="num-badge mr-2">03</span> Selected work
              </div>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className="display section-display">A few <em className="ital">recent builds</em>.</h2>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {projects.map((p, i) => (
              <div key={i} onClick={() => setExpandedProject(expandedProject === i ? null : i)} className={`card group p-8 md:p-10 rounded-2xl block cursor-pointer transition-all duration-500 ${expandedProject === i ? 'md:col-span-2' : ''}`}>
                <div className="flex items-start justify-between mb-7">
                  <div className="text-xs uppercase flex items-center" style={{ ...wide, color: 'var(--ink-faint)' }}>
                    <span className="num-badge mr-2" style={{ fontSize: '1rem' }}>/{String(i + 1).padStart(2, '0')}</span>
                    {p.client} · {p.year}
                  </div>
                  <ArrowUpRight size={22} className={`transition-all ${expandedProject === i ? 'rotate-45 text-[var(--sienna)]' : 'opacity-30'}`} />
                </div>
                <h3 className="display mb-4" style={{ fontSize: 'clamp(1.7rem, 2.6vw, 2.4rem)' }}>{p.title}</h3>
                <p className="text-base mb-7 leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{p.blurb}</p>
                {expandedProject === i && (
                  <div className="mt-8 pt-8 border-t border-[var(--rule)] grid md:grid-cols-2 gap-8 rise">
                    <div>
                      <h4 className="text-xs uppercase mb-3 tracking-widest text-[var(--sienna)]" style={{ fontWeight: 600 }}>The Bottleneck</h4>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{p.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase mb-3 tracking-widest text-[var(--sienna)]" style={{ fontWeight: 600 }}>The Build</h4>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{p.solution}</p>
                      <a href={`mailto:khwezi@khwezi.online?subject=Requesting%20Case%20Study:%20${p.title}`} className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--ink)] hover:text-[var(--sienna)] transition-colors">
                        <FileText size={14} /> Request Full Case Study (PDF)
                      </a>
                    </div>
                  </div>
                )}
                <div className="flex flex-wrap gap-2 mt-8 mb-6">
                  {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
                <div className="flex justify-between items-center border-t border-[var(--rule-soft)] pt-5">
                  <div className="text-xs uppercase" style={{ ...wide, color: 'var(--sienna)' }}>{p.stage}</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">
                    {expandedProject === i ? 'Close details —' : 'View case study +'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="section py-24 md:py-32 px-6 md:px-10 border-t" style={{ borderColor: 'var(--rule)', position: 'relative', zIndex: 2 }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-12 gap-x-8 mb-16">
            <div className="col-span-12 md:col-span-3">
              <div className="text-xs uppercase flex items-center" style={{ ...wide, color: 'var(--ink-faint)' }}>
                <span className="num-badge mr-2">04</span> Named proof
              </div>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className="display section-display">Organisations I have <em className="ital">already served</em>.</h2>
              <p className="text-lg max-w-2xl mt-8" style={{ color: 'var(--ink-soft)' }}>
                No anonymous quotes. These are named roles and contracts from the CV — the years sit with me.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {proof.map((item, i) => (
              <div key={i} className="card p-8 rounded-2xl">
                <div className="text-xs uppercase mb-3" style={{ ...wide, color: 'var(--sienna)' }}>{item.period}</div>
                <h3 className="display mb-3" style={{ fontSize: 'clamp(1.5rem, 2.2vw, 2rem)' }}>{item.org}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{item.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section py-24 md:py-32 px-6 md:px-10" style={{ position: 'relative', zIndex: 2 }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-12 gap-x-8 mb-16">
            <div className="col-span-12 md:col-span-3">
              <div className="text-xs uppercase flex items-center" style={{ ...wide, color: 'var(--ink-faint)' }}>
                <span className="num-badge mr-2">05</span> Services
              </div>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className="display section-display mb-6">Audit, sprint, <em className="ital">then retainer</em>.</h2>
              <p className="text-lg max-w-2xl" style={{ color: 'var(--ink-soft)' }}>
                Every engagement starts with the audit. The sprint builds the top one or two items it finds. The retainer keeps the work improving.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <div key={i} className={`p-8 rounded-2xl flex flex-col ${s.featured ? 'card-dark' : 'card'}`} style={s.featured ? { boxShadow: '0 18px 60px -20px rgba(17,17,16,0.35)' } : {}}>
                <div className="text-xs uppercase mb-7" style={{ ...wide, color: s.featured ? 'var(--sienna-soft)' : 'var(--sienna)' }}>{s.tag}</div>
                <h3 className="display mb-3" style={{ fontSize: 'clamp(1.8rem, 2.4vw, 2.2rem)' }}>{s.name}</h3>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="display mono-num" style={{ fontSize: 'clamp(2.4rem, 3.5vw, 3.2rem)' }}>{s.price}</span>
                </div>
                <div className="text-sm mb-7" style={{ opacity: 0.7 }}>{s.cadence}</div>
                <p className="text-sm mb-8 leading-relaxed" style={{ opacity: 0.85 }}>{s.description}</p>
                <ul className="space-y-3 mb-9 flex-1">
                  {s.includes.map((inc) => (
                    <li key={inc} className="flex gap-3 text-sm">
                      <Check size={15} className="flex-shrink-0 mt-1" style={{ opacity: 0.6, color: s.featured ? 'var(--sienna-soft)' : 'var(--sienna)' }} />
                      <span style={{ opacity: 0.92 }}>{inc}</span>
                    </li>
                  ))}
                </ul>
                <a href={s.featured ? WA_AUDIT : WA} target="_blank" rel="noopener noreferrer" className={`px-5 py-3 rounded-full text-sm inline-flex items-center justify-center gap-2 ${s.featured ? 'btn-on-dark' : 'btn-ghost'}`}>
                  {s.cta} <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
          <div className="mt-16">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
              <h3 className="display" style={{ fontSize: 'clamp(1.6rem, 2.4vw, 2.2rem)' }}>Fixed-price builds</h3>
              <span className="text-xs uppercase" style={{ ...wide, color: 'var(--ink-faint)' }}>Rates from 1 January 2027 · excl. VAT</span>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--rule)', background: 'var(--rule)' }}>
              {packages.map((p) => (
                <li key={p.name} className="p-6" style={{ background: 'var(--bone)' }}>
                  <div className="text-sm mb-2" style={{ color: 'var(--ink-soft)' }}>{p.name}</div>
                  <div className="display mono-num mb-1" style={{ fontSize: '1.6rem' }}>{p.price}</div>
                  <div className="text-xs" style={{ color: 'var(--ink-faint)' }}>{p.note}</div>
                </li>
              ))}
            </ul>
            <p className="text-sm mt-5 max-w-2xl" style={{ color: 'var(--ink-soft)' }}>
              Final price is fixed in writing before work starts. 50% deposit, balance on sign-off. Hourly work from R700/h.
            </p>
          </div>
          <AutomationCalculator />
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 md:px-10" style={{ background: 'var(--ink)', color: 'var(--bone)', position: 'relative', zIndex: 2 }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-12 gap-x-8 mb-16">
            <div className="col-span-12 md:col-span-3">
              <div className="text-xs uppercase flex items-center" style={{ ...wide, opacity: 0.55 }}>
                <span className="num-badge num-badge-dark mr-2">06</span> Capabilities
              </div>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className="display section-display">The toolkit <em className="ital">behind the work</em>.</h2>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-14" style={{ fontFamily: 'var(--tech-font)' }}>
            <div className="md:col-span-2 p-8 md:p-10 rounded-2xl bg-[var(--sienna)] text-[var(--bone)] mb-8">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="p-4 bg-white/10 rounded-xl"><ShieldCheck size={40} className="text-[var(--bone)]" /></div>
                <div>
                  <h3 className="display text-3xl mb-4">Enterprise AI Security & Governance</h3>
                  <p className="text-base opacity-90 leading-relaxed max-w-3xl">
                    I build AI and automation solutions that live <strong className="text-white">inside your existing M365 tenant</strong>. Your data never leaves your secure environment, never trains public models, and remains fully compliant with POPIA and enterprise governance standards.
                  </p>
                  <div className="flex flex-wrap gap-x-8 gap-y-4 mt-8">
                    <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[var(--sienna-soft)]" /><span className="text-xs uppercase tracking-widest font-medium">Tenant-Native Execution</span></div>
                    <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[var(--sienna-soft)]" /><span className="text-xs uppercase tracking-widest font-medium">POPIA Compliant</span></div>
                    <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[var(--sienna-soft)]" /><span className="text-xs uppercase tracking-widest font-medium">Zero Public Model Training</span></div>
                  </div>
                </div>
              </div>
            </div>
            {capabilities.map((cap) => (
              <div key={cap.group}>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                  <cap.icon size={20} className="text-[var(--sienna-soft)]" />
                  <h3 className="display" style={{ fontSize: 'clamp(1.6rem, 2.2vw, 2rem)' }}>{cap.group}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cap.items.map((item) => <span key={item} className="chip chip-dark">{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 md:px-10" style={{ position: 'relative', zIndex: 2 }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-12 gap-x-8 mb-16">
            <div className="col-span-12 md:col-span-3">
              <div className="text-xs uppercase flex items-center" style={{ ...wide, color: 'var(--ink-faint)' }}>
                <span className="num-badge mr-2">07</span> Experience
              </div>
            </div>
            <div className="col-span-12 md:col-span-9">
              <h2 className="display section-display">Where I've <em className="ital">put in the hours</em>.</h2>
            </div>
          </div>
          <div>
            {experience.map((e, i) => (
              <div key={i} className="row-hover grid grid-cols-12 gap-x-8 py-9" style={{ borderTop: '1px solid var(--rule)', borderBottom: i === experience.length - 1 ? '1px solid var(--rule)' : 'none' }}>
                <div className="col-span-12 md:col-span-3 text-sm uppercase mono-num mb-3 md:mb-0" style={{ ...wide, color: 'var(--ink-faint)' }}>{e.period}</div>
                <div className="col-span-12 md:col-span-6">
                  <div className="display" style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.4rem)' }}>{e.role}</div>
                </div>
                <div className="col-span-12 md:col-span-3 text-base flex items-center md:justify-end mt-2 md:mt-0" style={{ color: 'var(--ink-soft)' }}>{e.org}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section py-24 md:py-32 px-6 md:px-10" style={{ background: 'var(--bone-deep)', position: 'relative', zIndex: 2 }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-xs uppercase mb-8 flex items-center" style={{ ...wide, color: 'var(--ink-faint)' }}>
            <span className="num-badge mr-2">08</span> Start a conversation
          </div>
          <h2 className="display big-display mb-16 max-w-5xl">Two doorways. <em className="ital">Pick yours</em>.</h2>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="card p-10 rounded-2xl">
              <div className="text-xs uppercase mb-5" style={{ ...wide, color: 'var(--sienna)' }}>For businesses</div>
              <h3 className="display mb-5" style={{ fontSize: 'clamp(1.9rem, 2.6vw, 2.4rem)' }}>Book the AI Quick-Win Audit.</h3>
              <p className="text-base mb-9 leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                {AUDIT_PRICE}. One week. 3 to 5 prioritised opportunities with rough ROI, effort and next steps, plus an implementation-phase recommendation. Limited to {AUDIT_CAP} audits per month.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={WA_AUDIT} target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-3 rounded-full text-sm inline-flex items-center gap-2">
                  Book the audit on WhatsApp <ArrowRight size={14} />
                </a>
                {CAL && (
                  <a href={CAL} target="_blank" rel="noopener noreferrer" className="btn-ghost px-6 py-3 rounded-full text-sm inline-flex items-center gap-2">
                    <Calendar size={14} /> Book a call
                  </a>
                )}
                <a href={MAIL_AUDIT} className="btn-ghost px-6 py-3 rounded-full text-sm inline-flex items-center gap-2">
                  <Mail size={14} /> Email
                </a>
              </div>
            </div>
            <div className="card p-10 rounded-2xl">
              <div className="text-xs uppercase mb-5" style={{ ...wide, color: 'var(--sienna)' }}>For employers & recruiters</div>
              <h3 className="display mb-5" style={{ fontSize: 'clamp(1.9rem, 2.6vw, 2.4rem)' }}>Reviewing me for a role?</h3>
              <p className="text-base mb-9 leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                Senior contract, Microsoft Specialist, or full-time engagements. CV available on request — happy to do a discovery call to understand fit.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="mailto:khwezi@khwezi.online?subject=Role%20enquiry" className="btn-ghost px-6 py-3 rounded-full text-sm inline-flex items-center gap-2">
                  <Mail size={14} /> Send an email
                </a>
                <a href="/cv.html" target="_blank" className="btn-ghost px-6 py-3 rounded-full text-sm inline-flex items-center gap-2">
                  <FileText size={14} /> View CV
                </a>
              </div>
            </div>
          </div>
          <div className="mt-20 grid md:grid-cols-3 gap-8 text-sm" style={{ borderTop: '1px solid var(--rule)', paddingTop: '2.5rem' }}>
            <div className="flex items-start gap-3">
              <Mail size={18} className="mt-0.5" style={{ opacity: 0.55 }} />
              <div>
                <div className="text-xs uppercase mb-1" style={{ ...wide, color: 'var(--ink-faint)' }}>Email</div>
                <a href="mailto:khwezi@khwezi.online" className="underline-grow">khwezi@khwezi.online</a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5" style={{ opacity: 0.55 }} />
              <div>
                <div className="text-xs uppercase mb-1" style={{ ...wide, color: 'var(--ink-faint)' }}>Based</div>
                <div>Benoni · Gauteng · South Africa</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar size={18} className="mt-0.5" style={{ opacity: 0.55 }} />
              <div>
                <div className="text-xs uppercase mb-1" style={{ ...wide, color: 'var(--ink-faint)' }}>WhatsApp</div>
                <a href="https://wa.me/27766311195" className="underline-grow">076 631 1195</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BeadBand id="bead-footer" height={14} style={{ position: 'relative', zIndex: 2 }} />
      <footer className="pt-14 pb-24 px-6 md:px-10" style={{ background: 'var(--ink)', color: 'var(--bone)', position: 'relative', zIndex: 2 }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <span className="rounded-2xl p-2" style={{ background: 'var(--bone)' }}><StarMark size={48} /></span>
              <div className="display" style={{ fontSize: 'clamp(2.6rem, 5vw, 4rem)' }}>Khwezi Flatela</div>
            </div>
            <div className="text-sm max-w-md" style={{ opacity: 0.65 }}>
              Personal practice. Power Platform, Microsoft 365 and AI automation for Gauteng teams. Work contracted through FLATELA (PTY) LTD 2026/291183/07 · B-BBEE Level 1 EME · CSD MAAA1734821.
            </div>
          </div>
          <div className="flex flex-col items-start md:items-end gap-5">
            {MAILCHIMP_URL && (
              <button type="button" onClick={openSubscribe} className="rounded-full px-5 py-2.5 text-sm font-medium" style={{ background: 'var(--bone)', color: 'var(--ink)' }}>
                Get the field notes
              </button>
            )}
            <div className="flex flex-wrap gap-3 text-xs mb-2">
              <a href={LI} target="_blank" rel="noopener noreferrer" className="underline-grow" style={{ opacity: 0.8 }}>LinkedIn</a>
              <a href={GBP} target="_blank" rel="noopener noreferrer" className="underline-grow" style={{ opacity: 0.8 }}>Google Business</a>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="underline-grow" style={{ opacity: 0.8 }}>WhatsApp</a>
            </div>
            <div className="flex gap-2.5">
              {[
                { Icon: Linkedin, href: LI, label: 'LinkedIn' },
                { Icon: Twitter, href: 'https://twitter.com/Khwestar', label: 'Twitter' },
                { Icon: Github, href: 'https://github.com/qwezzy', label: 'GitHub' },
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} className="w-10 h-10 rounded-full flex items-center justify-center transition-all" style={{ border: '1px solid rgba(242, 237, 227, 0.2)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bone)'; e.currentTarget.style.color = 'var(--ink)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--bone)'; }}>
                  <Icon size={15} />
                </a>
              ))}
            </div>
            <div className="text-xs" style={{ opacity: 0.45 }}>© 2026 · Khwezi Flatela · FLATELA (PTY) LTD 2026/291183/07 · All rights reserved</div>
          </div>
        </div>
      </footer>

      <a
        href={WA_AUDIT}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book the Quick-Win Audit on WhatsApp"
        className="fixed bottom-5 right-5 z-50 rounded-full px-5 py-3.5 text-sm font-medium flex items-center gap-2 shadow-lg"
        style={{ background: '#111110', color: '#F2EDE3' }}
      >
        {AUDIT_PRICE} audit · WhatsApp
        <ArrowUpRight size={14} />
      </a>

      <Subscribe />
    </div>
  );
}
