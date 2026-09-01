import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  BarChart3,
  Camera,
  CheckCircle2,
  ChevronRight,
  CloudSun,
  Leaf,
  MessageCircle,
  Shirt,
  ShoppingBag,
  Sparkles,
  Wand2,
  Zap
} from 'lucide-react';

const features = [
  ['AI Wardrobe Creation', 'Upload clothes and detect category, color, pattern, brand hints, style type, and season suitability.', <Shirt size={24} />],
  ['Smart Outfit Generator', 'Build looks for college, office, party, wedding, date night, travel, festive events, and more.', <Wand2 size={24} />],
  ['Virtual Try-On', 'Preview selected tops, bottoms, dresses, jackets, footwear, and accessories on a full-body photo.', <Camera size={24} />],
  ['Daily Outfit Planner', 'Use weather, occasion, calendar context, and preferences for morning recommendations.', <CloudSun size={24} />],
  ['AI Fashion Stylist', 'Ask natural questions like what to wear today, how to match sneakers, or how to dress for interviews.', <MessageCircle size={24} />],
  ['Shopping Assistant', 'Detect wardrobe gaps, avoid duplicate purchases, and recommend budget-friendly additions.', <ShoppingBag size={24} />],
  ['Trend Intelligence', 'Blend current trend signals with your personal style profile instead of copying everyone.', <Zap size={24} />],
  ['Sustainability', 'Encourage outfit recycling and track the impact saved by wearing what you already own.', <Leaf size={24} />],
  ['Wardrobe Analytics', 'Track most worn items, least worn pieces, outfit history, seasonal usage, and cost per wear.', <BarChart3 size={24} />]
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#0b0d10] text-white">
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-[#0b0d10]/90 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center bg-[#ff6b6b]">
              <Sparkles size={22} />
            </span>
            <span className="text-lg font-black">VibeCheck AI</span>
          </Link>
          <div className="hidden items-center gap-7 text-sm text-white/60 md:flex">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#ecosystem" className="hover:text-white">Ecosystem</a>
            <a href="#monetization" className="hover:text-white">Monetization</a>
          </div>
          <Link to="/app" className="bg-white px-4 py-2 text-sm font-bold text-black">
            Open App
          </Link>
        </nav>
      </header>

      <main>
        <section className="relative min-h-screen overflow-hidden pt-16">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1800&q=80"
            alt="Modern wardrobe styling"
            className="absolute inset-0 h-full w-full object-cover opacity-58"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 md:grid-cols-[1fr_430px] md:px-8">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 bg-white px-3 py-2 text-xs font-bold text-black">
                <Sparkles size={16} />
                AI-powered virtual wardrobe
              </div>
              <h1 className="text-5xl font-black leading-none md:text-7xl">VibeCheck AI</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/82">
                A premium Gen-Z fashion assistant that digitizes your closet, creates outfits, previews virtual try-ons, tracks wardrobe value, and helps you shop less but style more.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/app" className="flex items-center justify-center gap-2 bg-[#17c3b2] px-6 py-4 font-bold text-black">
                  Launch mobile app <ChevronRight size={18} />
                </Link>
                <a href="#features" className="flex items-center justify-center border border-white/20 px-6 py-4 font-bold text-white">
                  View features
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="hidden border border-white/15 bg-[#111418] p-3 shadow-2xl md:block">
              <div className="overflow-hidden bg-[#171b21]">
                <div className="flex items-center justify-between border-b border-white/10 p-4">
                  <div>
                    <p className="text-xs text-[#17c3b2]">Today</p>
                    <p className="text-xl font-black">College presentation</p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center bg-[#ff6b6b]">
                    <Sparkles size={20} />
                  </span>
                </div>
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80"
                  alt="Outfit suggestion"
                  className="h-96 w-full object-cover"
                />
                <div className="space-y-3 p-4">
                  {['Style score 91', 'CO2 saved 8.4 kg', 'Trend score 76'].map(item => (
                    <div key={item} className="flex items-center gap-2 border border-white/10 bg-white/[0.04] p-3">
                      <CheckCircle2 size={18} className="text-[#17c3b2]" />
                      <span className="text-sm font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-4 py-20 md:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-bold text-[#17c3b2]">Core features</p>
            <h2 className="mt-2 text-4xl font-black md:text-5xl">One smart fashion ecosystem.</h2>
            <p className="mt-4 text-white/62">
              VibeCheck AI combines wardrobe management, styling recommendations, virtual try-on, shopping intelligence, trend analysis, and sustainability tracking in one mobile-first experience.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {features.map(([title, description, icon]) => (
              <article key={String(title)} className="border border-white/10 bg-white/[0.04] p-5">
                <div className="mb-4 text-[#f7d154]">{icon}</div>
                <h3 className="text-xl font-black">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="ecosystem" className="border-y border-white/10 bg-white/[0.03] px-4 py-20 md:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
            <ValueBlock title="For daily decisions" text="College students and young professionals get occasion-ready outfits without morning confusion." />
            <ValueBlock title="For smarter shopping" text="Online shoppers see wardrobe gaps, avoid duplicates, and buy pieces that unlock more outfits." />
            <ValueBlock title="For personal style" text="Fashion enthusiasts get a style profile across minimalist, streetwear, formal, smart casual, ethnic, trendy, and classic." />
          </div>
        </section>

        <section id="monetization" className="mx-auto max-w-7xl px-4 py-20 md:px-8">
          <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-sm font-bold text-[#17c3b2]">Business model</p>
              <h2 className="mt-2 text-4xl font-black">Freemium with premium AI depth.</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {['Premium AI stylist', 'Advanced virtual try-on', 'Fashion analytics', 'Affiliate shopping partnerships'].map(item => (
                <div key={item} className="border border-white/10 bg-white/[0.04] p-5">
                  <CheckCircle2 className="mb-4 text-[#17c3b2]" size={22} />
                  <p className="font-bold">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function ValueBlock({ title, text }: { title: string; text: string }) {
  return (
    <article className="border border-white/10 bg-[#0b0d10] p-6">
      <h3 className="text-2xl font-black">{title}</h3>
      <p className="mt-3 leading-relaxed text-white/62">{text}</p>
    </article>
  );
}
