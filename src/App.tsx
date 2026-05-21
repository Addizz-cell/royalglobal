import { useState, useEffect, FormEvent } from "react";
import {
  Phone, MapPin, Clock, Star, MessageCircle, Plane, FileCheck, Globe2,
  GraduationCap, Briefcase, Map, ChevronRight, Mail, Facebook, Instagram,
  Twitter, Linkedin, Check, Loader2, Menu, X, ShieldCheck, Zap, Headphones, Award,
} from "lucide-react";

const PHONE = "+2348100478787";
const WA_BASE = "https://wa.me/2348100478787";

const services = [
  { icon: FileCheck, title: "Visa Application Support", desc: "End-to-end guidance for tourist, work, study & business visas." },
  { icon: Briefcase, title: "Visa Processing", desc: "Fast, accurate processing with embassy-level expertise." },
  { icon: Headphones, title: "Travel Consultancy", desc: "Tailored advisory for first-time and frequent travelers." },
  { icon: Plane, title: "Flight Booking", desc: "Best-fare flight reservations across global airlines." },
  { icon: GraduationCap, title: "Study Abroad Support", desc: "University placement, SEVIS & student visa assistance." },
  { icon: Map, title: "Tour Packages", desc: "Luxury, family & honeymoon packages to top destinations." },
];

const destinations = [
  { name: "Canada", img: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&w=900&q=80" },
  { name: "United Kingdom", img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80" },
  { name: "Dubai", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80" },
  { name: "United States", img: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=900&q=80" },
  { name: "Turkey", img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=80" },
  { name: "France", img: "https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=900&q=80" },
];

const steps = [
  { n: "01", title: "Consultation", desc: "Share your travel goals; we craft a clear roadmap." },
  { n: "02", title: "Documentation Review", desc: "We audit every form to maximize approval odds." },
  { n: "03", title: "Visa Processing", desc: "Embassy submission with real-time tracking." },
  { n: "04", title: "Travel Support", desc: "Pre-departure briefing & in-trip assistance." },
];

const reviews = [
  { name: "Ibrahim A.", text: "Professional and reliable visa support service." },
  { name: "Sandra O.", text: "Very smooth and stress-free processing experience." },
  { name: "Daniel K.", text: "Excellent customer service and guidance." },
];

const reasons = [
  { icon: Award, title: "Trusted Travel Professionals" },
  { icon: ShieldCheck, title: "Personalized Consultancy Services" },
  { icon: Zap, title: "Fast Response Time" },
  { icon: FileCheck, title: "Reliable Visa Support" },
  { icon: Headphones, title: "Professional Customer Service" },
];

function useCountUp(target: number, start: boolean, duration = 1800) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setVal(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return val;
}

function Stats() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = document.getElementById("stats");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShow(true), { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, []);
  const travelers = useCountUp(5200, show);
  const approvals = useCountUp(4800, show);
  const countries = useCountUp(45, show);
  return (
    <section id="stats" className="gradient-royal text-white py-16">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        {[
          { n: travelers, label: "Happy Travelers", suffix: "+" },
          { n: approvals, label: "Visa Approvals", suffix: "+" },
          { n: countries, label: "Countries Covered", suffix: "+" },
        ].map((s) => (
          <div key={s.label}>
            <div className="text-5xl md:text-6xl font-bold text-gradient-gold">{s.n.toLocaleString()}{s.suffix}</div>
            <div className="mt-2 text-white/80 tracking-wide uppercase text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["About", "#about"], ["Services", "#services"], ["Destinations", "#destinations"],
    ["Process", "#process"], ["Contact", "#contact"],
  ];
  return (
    <header className={`fixed top-0 inset-x-0 z-40 transition-all ${scrolled ? "bg-white/95 shadow-md backdrop-blur" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg gradient-royal flex items-center justify-center text-gold-400 font-bold text-xl">R</div>
          <div className={`leading-tight ${scrolled ? "text-royal-900" : "text-white"}`}>
            <div className="font-bold">Royal Global Tours</div>
            <div className="text-[10px] uppercase tracking-widest opacity-70">Visa & Travel</div>
          </div>
        </a>
        <nav className={`hidden md:flex items-center gap-8 font-medium ${scrolled ? "text-royal-900" : "text-white"}`}>
          {links.map(([l, h]) => <a key={h} href={h} className="hover:text-gold-500 transition">{l}</a>)}
        </nav>
        <a href="#consultation" className="hidden md:inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-royal-900 font-semibold px-5 py-2.5 rounded-full transition shadow-lg">
          Start Consultation <ChevronRight size={16} />
        </a>
        <button className={`md:hidden ${scrolled ? "text-royal-900" : "text-white"}`} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white shadow-lg border-t">
          <div className="px-6 py-4 flex flex-col gap-3 text-royal-900 font-medium">
            {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
            <a href="#consultation" onClick={() => setOpen(false)} className="bg-gold-500 text-royal-900 px-4 py-2 rounded-full text-center font-semibold">Start Consultation</a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center text-white overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80" alt="Airplane wing above clouds" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-royal-900/95 via-royal-800/85 to-royal-700/70" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-sm mb-6">
            <Star size={16} className="text-gold-400 fill-gold-400" /> 5.0 Google Rating · Abuja, Nigeria
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Your Trusted <span className="text-gradient-gold">Visa & Travel</span> Consultant
          </h1>
          <p className="mt-6 text-lg text-white/85 max-w-xl">
            Professional visa processing, travel consultancy, and international travel support tailored for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#consultation" className="bg-gold-500 hover:bg-gold-600 text-royal-900 font-semibold px-7 py-3.5 rounded-full transition shadow-xl inline-flex items-center gap-2">
              Start Consultation <ChevronRight size={18} />
            </a>
            <a href={`tel:${PHONE}`} className="glass hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-full transition inline-flex items-center gap-2">
              <Phone size={18} /> Call Now
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-white/80">
            {["Trusted Consultants", "Fast Processing", "5.0 Rated"].map(t => (
              <div key={t} className="flex items-center gap-2"><Check size={16} className="text-gold-400" />{t}</div>
            ))}
          </div>
        </div>
        <div className="hidden md:block animate-float">
          <div className="glass rounded-3xl p-8 max-w-md ml-auto">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center"><Plane className="text-royal-900" /></div>
              <div>
                <div className="font-semibold">Global Visa Network</div>
                <div className="text-sm text-white/70">45+ countries covered</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-6">
              {["🇨🇦","🇬🇧","🇦🇪","🇺🇸","🇹🇷","🇫🇷"].map(f => (
                <div key={f} className="aspect-square rounded-xl bg-white/10 flex items-center justify-center text-3xl">{f}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  const badges = ["Trusted Visa Consultants", "Reliable Travel Support", "Fast Processing Assistance", "Professional Consultancy"];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1 text-gold-500 mb-3">
            {[...Array(5)].map((_, i) => <Star key={i} size={22} className="fill-gold-500" />)}
            <span className="ml-2 font-semibold text-royal-900">5.0 Google Rating</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-royal-900">Trusted by Travelers Across Nigeria</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {badges.map(b => (
            <div key={b} className="border border-royal-100 rounded-xl p-5 text-center hover:border-gold-400 hover:shadow-lg transition">
              <ShieldCheck className="mx-auto text-gold-500 mb-2" />
              <div className="font-medium text-royal-900 text-sm">{b}</div>
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map(r => (
            <div key={r.name} className="bg-royal-50 rounded-2xl p-6 hover:shadow-xl transition">
              <div className="flex text-gold-500 mb-3">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-gold-500" />)}
              </div>
              <p className="text-royal-900/80 italic">"{r.text}"</p>
              <div className="mt-4 font-semibold text-royal-900">— {r.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 bg-royal-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img src="https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=1000&q=80" alt="Passport and travel documents" className="rounded-3xl shadow-2xl" />
        </div>
        <div>
          <div className="text-gold-500 font-semibold tracking-widest uppercase text-sm mb-3">About Us</div>
          <h2 className="text-3xl md:text-4xl font-bold text-royal-900 leading-tight">Abuja's Premier Visa & Travel Consultancy</h2>
          <p className="mt-6 text-royal-900/75 leading-relaxed">
            Royal Global Tours is a trusted Abuja-based visa consulting and travel support agency dedicated to helping individuals, students, and families navigate visa applications, processing, consultancy services, travel planning, and international travel support. With years of cross-embassy experience and a personalized approach, we turn complex paperwork into clear, confident journeys — from your first consultation to safe arrival at your destination.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              ["Embassy-grade expertise", FileCheck],
              ["Personalized roadmap", Globe2],
              ["End-to-end support", Headphones],
              ["High approval rate", Award],
            ].map(([t, Icon]: any) => (
              <div key={t} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-gold-500/15 flex items-center justify-center"><Icon className="text-gold-600" size={20} /></div>
                <div className="font-medium text-royal-900">{t}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-gold-500 font-semibold tracking-widest uppercase text-sm mb-3">Our Services</div>
          <h2 className="text-3xl md:text-4xl font-bold text-royal-900">Complete Visa & Travel Solutions</h2>
          <p className="mt-4 text-royal-900/70">Everything you need for a smooth international journey, under one roof.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group bg-white border border-royal-100 rounded-2xl p-7 hover:-translate-y-1 hover:shadow-2xl hover:border-gold-400 transition-all">
              <div className="w-14 h-14 rounded-xl gradient-royal flex items-center justify-center text-gold-400 group-hover:scale-110 transition">
                <Icon size={26} />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-royal-900">{title}</h3>
              <p className="mt-2 text-royal-900/70">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="py-24 gradient-royal text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="text-gold-400 font-semibold tracking-widest uppercase text-sm mb-3">Why Choose Us</div>
          <h2 className="text-3xl md:text-4xl font-bold">Built on Trust. Delivered with Excellence.</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {reasons.map(({ icon: Icon, title }) => (
            <div key={title} className="glass rounded-2xl p-6 text-center hover:bg-white/15 transition">
              <Icon className="mx-auto text-gold-400 mb-3" size={32} />
              <div className="font-semibold">{title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Destinations() {
  return (
    <section id="destinations" className="py-24 bg-royal-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-gold-500 font-semibold tracking-widest uppercase text-sm mb-3">Destinations</div>
          <h2 className="text-3xl md:text-4xl font-bold text-royal-900">Where Will You Go Next?</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map(d => (
            <div key={d.name} className="group relative overflow-hidden rounded-3xl shadow-lg cursor-pointer">
              <img src={d.img} alt={d.name} className="w-full h-72 object-cover group-hover:scale-110 transition duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-900/90 via-royal-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="text-2xl font-bold">{d.name}</div>
                <a href="#consultation" className="inline-flex items-center gap-1 text-gold-400 mt-1 text-sm font-medium">Apply for visa <ChevronRight size={14} /></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="text-gold-500 font-semibold tracking-widest uppercase text-sm mb-3">How It Works</div>
          <h2 className="text-3xl md:text-4xl font-bold text-royal-900">A Simple 4-Step Process</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(s => (
            <div key={s.n} className="relative bg-royal-50 rounded-2xl p-7 hover:shadow-xl transition">
              <div className="text-5xl font-bold text-gradient-gold">{s.n}</div>
              <h3 className="mt-3 text-xl font-semibold text-royal-900">{s.title}</h3>
              <p className="mt-2 text-royal-900/70 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ConsultationForm() {
  const [form, setForm] = useState({ name: "", phone: "", destination: "", service: "", date: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const onChange = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.phone || !form.destination || !form.service || !form.date) {
      setError("Please fill in all required fields."); return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false); setSuccess(true);
      const text = `Hello Royal Global Tours,\n\nI would like to make an inquiry.\n\nName: ${form.name}\nPhone: ${form.phone}\nDestination: ${form.destination}\nService Needed: ${form.service}\nPreferred Travel Date: ${form.date}\n\nMessage:\n${form.message || "(no message)"}\n\nPlease provide more information. Thank you.`;
      const url = `${WA_BASE}?text=${encodeURIComponent(text)}`;
      setTimeout(() => {
        window.open(url, "_blank");
        setSuccess(false);
      }, 900);
    }, 1100);
  };

  const input = "w-full rounded-xl border border-royal-100 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent bg-white text-royal-900";

  return (
    <section id="consultation" className="py-24 bg-gradient-to-br from-royal-50 to-white">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="text-gold-500 font-semibold tracking-widest uppercase text-sm mb-3">Get Started</div>
          <h2 className="text-3xl md:text-4xl font-bold text-royal-900 leading-tight">Book Your Free Visa Consultation</h2>
          <p className="mt-4 text-royal-900/70">Tell us a few details and we'll contact you on WhatsApp with a tailored plan within minutes.</p>
          <div className="mt-6 space-y-3 text-royal-900/80">
            <div className="flex items-center gap-3"><Phone className="text-gold-500" size={18} /> {PHONE}</div>
            <div className="flex items-center gap-3"><Clock className="text-gold-500" size={18} /> Closed · Opens 9 AM Friday</div>
            <div className="flex items-start gap-3"><MapPin className="text-gold-500 mt-1" size={18} /> Muktar El Yakub Place, Plot 1129 Zakaria Maimalari St, CBD, Abuja</div>
          </div>
        </div>
        <form onSubmit={submit} className="bg-white shadow-2xl rounded-3xl p-8 border border-royal-100">
          <div className="grid sm:grid-cols-2 gap-4">
            <input className={input} placeholder="Full Name *" value={form.name} onChange={onChange("name")} />
            <input className={input} placeholder="Phone Number *" value={form.phone} onChange={onChange("phone")} />
            <input className={input} placeholder="Destination Country *" value={form.destination} onChange={onChange("destination")} />
            <select className={input} value={form.service} onChange={onChange("service")}>
              <option value="">Service Needed *</option>
              <option>Visa Application</option>
              <option>Visa Processing</option>
              <option>Travel Consultancy</option>
              <option>Flight Booking</option>
              <option>Study Abroad</option>
              <option>Tour Packages</option>
            </select>
            <input type="date" className={`${input} sm:col-span-2`} value={form.date} onChange={onChange("date")} />
            <textarea rows={4} className={`${input} sm:col-span-2 resize-none`} placeholder="Message (optional)" value={form.message} onChange={onChange("message")} />
          </div>
          {error && <div className="mt-3 text-sm text-red-600">{error}</div>}
          <button disabled={loading || success} className="mt-5 w-full bg-gold-500 hover:bg-gold-600 disabled:opacity-80 text-royal-900 font-semibold py-3.5 rounded-xl inline-flex items-center justify-center gap-2 transition shadow-lg">
            {loading ? (<><Loader2 className="animate-spin" size={18} /> Processing...</>)
              : success ? (<><Check size={18} /> Opening WhatsApp...</>)
              : (<>Start Consultation <ChevronRight size={18} /></>)}
          </button>
          <p className="mt-3 text-xs text-center text-royal-900/60">By submitting, you agree to be contacted via WhatsApp.</p>
        </form>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10">
        <div>
          <div className="text-gold-500 font-semibold tracking-widest uppercase text-sm mb-3">Visit Us</div>
          <h2 className="text-3xl md:text-4xl font-bold text-royal-900">Get in Touch</h2>
          <div className="mt-8 space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl gradient-royal flex items-center justify-center text-gold-400"><MapPin /></div>
              <div>
                <div className="font-semibold text-royal-900">Address</div>
                <div className="text-royal-900/70">Muktar El Yakub Place, Plot 1129 Zakaria Maimalari St,<br />Central Business District, Abuja 900211, FCT, Nigeria</div>
              </div>
            </div>
            <a href={`tel:${PHONE}`} className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-xl gradient-royal flex items-center justify-center text-gold-400"><Phone /></div>
              <div>
                <div className="font-semibold text-royal-900">Phone</div>
                <div className="text-royal-900/70 group-hover:text-gold-600">{PHONE}</div>
              </div>
            </a>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl gradient-royal flex items-center justify-center text-gold-400"><Clock /></div>
              <div>
                <div className="font-semibold text-royal-900">Business Hours</div>
                <div className="text-royal-900/70">Closed · Opens 9 AM Friday</div>
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-2xl border border-royal-100 h-[420px]">
          <iframe
            title="Royal Global Tours location"
            src="https://www.google.com/maps?q=Muktar+El+Yakub+Place,+Plot+1129+Zakaria+Maimalari+St,+Central+Business+District,+Abuja&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-royal-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-lg bg-gold-500 flex items-center justify-center text-royal-900 font-bold text-xl">R</div>
            <div className="font-bold text-lg">Royal Global Tours</div>
          </div>
          <p className="text-white/70 max-w-md">For your Visa Application, Processing and Consultancy Services. Abuja's trusted visa and travel partner.</p>
          <div className="flex gap-3 mt-5">
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold-500 hover:text-royal-900 flex items-center justify-center transition"><Icon size={18} /></a>
            ))}
          </div>
        </div>
        <div>
          <div className="font-semibold mb-4 text-gold-400">Quick Links</div>
          <ul className="space-y-2 text-white/70">
            <li><a href="#about" className="hover:text-gold-400">About</a></li>
            <li><a href="#services" className="hover:text-gold-400">Services</a></li>
            <li><a href="#destinations" className="hover:text-gold-400">Destinations</a></li>
            <li><a href="#consultation" className="hover:text-gold-400">Consultation</a></li>
            <li><a href="#contact" className="hover:text-gold-400">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-4 text-gold-400">Contact</div>
          <ul className="space-y-3 text-white/70 text-sm">
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 text-gold-400" />{PHONE}</li>
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 text-gold-400" />info@royalglobaltours.ng</li>
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 text-gold-400" />Abuja, Nigeria</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-white/10 text-center text-white/60 text-sm">
        © {new Date().getFullYear()} Royal Global Tours. All rights reserved.
      </div>
    </footer>
  );
}

function FloatingButtons() {
  return (
    <>
      <a href={WA_BASE} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition animate-float">
        <MessageCircle size={26} />
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
      </a>
      <a href={`tel:${PHONE}`} aria-label="Call now"
        className="md:hidden fixed bottom-6 left-6 z-50 inline-flex items-center gap-2 bg-gold-500 text-royal-900 font-semibold px-5 h-14 rounded-full shadow-2xl">
        <Phone size={20} /> Call
      </a>
    </>
  );
}

export default function App() {
  return (
    <div className="bg-white text-royal-900">
      <Nav />
      <Hero />
      <Trust />
      <Stats />
      <About />
      <Services />
      <WhyUs />
      <Destinations />
      <Process />
      <ConsultationForm />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  );
}
