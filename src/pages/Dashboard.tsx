import React, { useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  Bell,
  CalendarDays,
  Camera,
  Check,
  ChevronRight,
  CloudSun,
  Heart,
  Home,
  Leaf,
  MessageCircle,
  Moon,
  Plus,
  Search,
  Shirt,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  Upload,
  Wand2,
  Zap
} from 'lucide-react';
import { motion } from 'motion/react';

type AppTab = 'home' | 'wardrobe' | 'stylist' | 'tryon' | 'insights';
type Occasion = 'Casual' | 'College' | 'Office' | 'Party' | 'Wedding' | 'Date Night' | 'Travel' | 'Festive';
type WardrobeCategory = 'Top' | 'Bottom' | 'Dress' | 'Jacket' | 'Footwear' | 'Accessory';

type WardrobePiece = {
  id: string;
  name: string;
  category: WardrobeCategory;
  color: string;
  pattern: string;
  brand: string;
  style: string;
  season: string;
  image: string;
  wears: number;
  cost: number;
};

type ChatMessage = {
  role: 'user' | 'assistant';
  text: string;
};

const occasions: Occasion[] = ['Casual', 'College', 'Office', 'Party', 'Wedding', 'Date Night', 'Travel', 'Festive'];

const starterWardrobe: WardrobePiece[] = [
  {
    id: 'linen-shirt',
    name: 'Ivory Linen Shirt',
    category: 'Top',
    color: 'Ivory',
    pattern: 'Solid',
    brand: 'H&M',
    style: 'Smart Casual',
    season: 'Summer',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80',
    wears: 18,
    cost: 38
  },
  {
    id: 'denim-jeans',
    name: 'Straight Blue Denim',
    category: 'Bottom',
    color: 'Indigo',
    pattern: 'Washed',
    brand: 'Levi Strauss',
    style: 'Classic',
    season: 'All Season',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80',
    wears: 31,
    cost: 72
  },
  {
    id: 'black-blazer',
    name: 'Black Tailored Blazer',
    category: 'Jacket',
    color: 'Black',
    pattern: 'Solid',
    brand: 'Zara',
    style: 'Formal',
    season: 'Winter',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80',
    wears: 9,
    cost: 96
  },
  {
    id: 'white-sneakers',
    name: 'White Court Sneakers',
    category: 'Footwear',
    color: 'White',
    pattern: 'Minimal',
    brand: 'Nike',
    style: 'Streetwear',
    season: 'All Season',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80',
    wears: 44,
    cost: 84
  },
  {
    id: 'satin-dress',
    name: 'Emerald Satin Dress',
    category: 'Dress',
    color: 'Emerald',
    pattern: 'Satin',
    brand: 'Mango',
    style: 'Party',
    season: 'Festive',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80',
    wears: 4,
    cost: 110
  },
  {
    id: 'silver-hoops',
    name: 'Silver Hoop Earrings',
    category: 'Accessory',
    color: 'Silver',
    pattern: 'Metallic',
    brand: 'Local Studio',
    style: 'Minimalist',
    season: 'All Season',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=700&q=80',
    wears: 23,
    cost: 22
  }
];

const styleScores = [
  { label: 'Color harmony', value: 92 },
  { label: 'Occasion fit', value: 88 },
  { label: 'Trend score', value: 76 },
  { label: 'Re-wear value', value: 94 }
];

const trendSignals = ['Butter yellow accents', 'Relaxed tailoring', 'Metallic accessories', 'Monochrome neutrals'];

function classifyUpload(fileName: string, image: string): WardrobePiece {
  const lower = fileName.toLowerCase();
  const category: WardrobeCategory = lower.includes('shoe') || lower.includes('sneaker')
    ? 'Footwear'
    : lower.includes('dress')
      ? 'Dress'
      : lower.includes('jean') || lower.includes('pant') || lower.includes('skirt')
        ? 'Bottom'
        : lower.includes('jacket') || lower.includes('blazer')
          ? 'Jacket'
          : lower.includes('bag') || lower.includes('earring') || lower.includes('watch')
            ? 'Accessory'
            : 'Top';

  return {
    id: `${Date.now()}-${fileName}`,
    name: fileName.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ') || 'New Wardrobe Item',
    category,
    color: lower.includes('black') ? 'Black' : lower.includes('white') ? 'White' : lower.includes('blue') ? 'Blue' : 'AI detected',
    pattern: lower.includes('stripe') ? 'Striped' : lower.includes('print') ? 'Printed' : 'Solid',
    brand: 'Brand scan pending',
    style: category === 'Jacket' ? 'Formal' : category === 'Footwear' ? 'Streetwear' : 'Smart Casual',
    season: category === 'Jacket' ? 'Winter' : 'All Season',
    image,
    wears: 0,
    cost: 0
  };
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [selectedOccasion, setSelectedOccasion] = useState<Occasion>('College');
  const [wardrobe, setWardrobe] = useState<WardrobePiece[]>(starterWardrobe);
  const [selectedIds, setSelectedIds] = useState<string[]>(['linen-shirt', 'denim-jeans', 'white-sneakers', 'silver-hoops']);
  const [chat, setChat] = useState<ChatMessage[]>([
    { role: 'assistant', text: 'Try asking me: "What goes with white sneakers?" or "Suggest an interview outfit."' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isDark = theme === 'dark';
  const selectedItems = wardrobe.filter(item => selectedIds.includes(item.id));
  const leastWorn = [...wardrobe].sort((a, b) => a.wears - b.wears).slice(0, 2);
  const totalWears = wardrobe.reduce((sum, item) => sum + item.wears, 0);
  const avgCostPerWear = wardrobe.reduce((sum, item) => sum + item.cost / Math.max(item.wears, 1), 0) / wardrobe.length;

  const outfitSummary = useMemo(() => {
    if (selectedOccasion === 'Wedding' || selectedOccasion === 'Festive') {
      return 'Emerald satin dress, silver hoops, and white court sneakers for a young festive mix. Add a structured clutch to elevate it.';
    }

    if (selectedOccasion === 'Office') {
      return 'Ivory linen shirt, black tailored blazer, straight denim, and clean sneakers. Smart, breathable, and presentation-ready.';
    }

    return 'Ivory linen shirt, straight denim, white sneakers, and silver hoops. Easy Gen-Z polish with a high re-wear score.';
  }, [selectedOccasion]);

  const addUploadedItems = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        setWardrobe(prev => [classifyUpload(file.name, String(reader.result)), ...prev]);
      };
      reader.readAsDataURL(file);
    });
    event.target.value = '';
  };

  const generateOutfit = () => {
    const dress = wardrobe.find(item => item.category === 'Dress');
    const blazer = wardrobe.find(item => item.category === 'Jacket');
    const top = wardrobe.find(item => item.category === 'Top');
    const bottom = wardrobe.find(item => item.category === 'Bottom');
    const shoes = wardrobe.find(item => item.category === 'Footwear');
    const accessory = wardrobe.find(item => item.category === 'Accessory');

    const next = selectedOccasion === 'Wedding' || selectedOccasion === 'Festive'
      ? [dress, shoes, accessory]
      : selectedOccasion === 'Office'
        ? [top, blazer, bottom, shoes, accessory]
        : [top, bottom, shoes, accessory];

    setSelectedIds(next.filter(Boolean).map(item => item!.id));
  };

  const toggleItem = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id]);
  };

  const sendChat = () => {
    if (!chatInput.trim()) return;
    const answer = chatInput.toLowerCase().includes('sneaker')
      ? 'White sneakers work best with cropped denim, a crisp shirt, and one metallic accessory. Keep the palette to two main colors so they feel intentional.'
      : chatInput.toLowerCase().includes('interview')
        ? 'For an interview, use the black blazer, ivory shirt, straight denim if the workplace is casual, or add tailored trousers as your next wardrobe gap.'
        : 'I would start with your highest re-wear pieces, then add one statement texture. For today, your linen shirt plus denim is the safest stylish base.';

    setChat(prev => [...prev, { role: 'user', text: chatInput }, { role: 'assistant', text: answer }]);
    setChatInput('');
  };

  return (
    <div className={isDark ? 'min-h-screen bg-[#0b0d10] text-white' : 'min-h-screen bg-[#f6f4ef] text-[#151515]'}>
      <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-5 px-4 py-4 md:flex-row md:px-8 md:py-8">
        <aside className="hidden w-64 shrink-0 flex-col justify-between border border-white/10 bg-white/[0.04] p-4 md:flex">
          <BrandMark />
          <nav className="mt-8 space-y-2">
            <TabButton icon={<Home size={18} />} label="Today" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
            <TabButton icon={<Shirt size={18} />} label="Wardrobe" active={activeTab === 'wardrobe'} onClick={() => setActiveTab('wardrobe')} />
            <TabButton icon={<MessageCircle size={18} />} label="AI Stylist" active={activeTab === 'stylist'} onClick={() => setActiveTab('stylist')} />
            <TabButton icon={<Camera size={18} />} label="Try-On" active={activeTab === 'tryon'} onClick={() => setActiveTab('tryon')} />
            <TabButton icon={<BarChart3 size={18} />} label="Insights" active={activeTab === 'insights'} onClick={() => setActiveTab('insights')} />
          </nav>
          <div className="space-y-3">
            <ThemeSwitch theme={theme} setTheme={setTheme} />
            <div className="border border-white/10 bg-[#17c3b2]/15 p-3">
              <p className="text-xs font-semibold">Premium AI stylist</p>
              <p className="mt-1 text-xs opacity-60">Advanced try-on, trend radar, and deep analytics.</p>
            </div>
          </div>
        </aside>

        <section className="flex-1">
          <div className="mx-auto max-w-[430px] overflow-hidden border border-white/10 bg-[#111418] shadow-2xl md:max-w-none">
            <Header theme={theme} setTheme={setTheme} />

            <div className={isDark ? 'min-h-[720px] bg-[#111418] p-4' : 'min-h-[720px] bg-[#fbfaf7] p-4'}>
              {activeTab === 'home' && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <HeroCard />
                  <WeatherPlanner selectedOccasion={selectedOccasion} setSelectedOccasion={setSelectedOccasion} generateOutfit={generateOutfit} />
                  <OutfitCard items={selectedItems} summary={outfitSummary} />
                  <div className="grid grid-cols-2 gap-3">
                    <MetricCard icon={<Zap size={18} />} label="Style score" value="91" tone="coral" />
                    <MetricCard icon={<Leaf size={18} />} label="CO2 saved" value="8.4 kg" tone="mint" />
                  </div>
                </motion.div>
              )}

              {activeTab === 'wardrobe' && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <SectionTitle eyebrow="AI wardrobe creation" title="Your digital closet" action="Scan item" onAction={() => fileInputRef.current?.click()} />
                  <input ref={fileInputRef} className="hidden" type="file" accept="image/*" multiple onChange={addUploadedItems} />
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                    {wardrobe.map(item => (
                      <WardrobeCard key={item.id} item={item} selected={selectedIds.includes(item.id)} onClick={() => toggleItem(item.id)} />
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'stylist' && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <SectionTitle eyebrow="AI fashion stylist" title="Ask VibeCheck" />
                  <div className="space-y-3">
                    {chat.map((message, index) => (
                      <div key={`${message.role}-${index}`} className={message.role === 'assistant' ? 'mr-8 border border-white/10 bg-white/[0.06] p-3' : 'ml-8 bg-[#ff6b6b] p-3 text-white'}>
                        <p className="text-sm leading-relaxed">{message.text}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2 border border-white/10 bg-white/[0.05] p-2">
                    <input
                      value={chatInput}
                      onChange={event => setChatInput(event.target.value)}
                      onKeyDown={event => event.key === 'Enter' && sendChat()}
                      placeholder="Match this black shirt..."
                      className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none"
                    />
                    <button onClick={sendChat} className="flex h-10 w-10 items-center justify-center bg-[#17c3b2] text-black" aria-label="Send stylist message">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                  <SuggestionGrid />
                </motion.div>
              )}

              {activeTab === 'tryon' && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <SectionTitle eyebrow="Virtual try-on" title="Fit preview" action="Upload photo" onAction={() => fileInputRef.current?.click()} />
                  <TryOnPreview items={selectedItems} />
                  <div className="grid grid-cols-3 gap-2">
                    {selectedItems.slice(0, 6).map(item => (
                      <img key={item.id} src={item.image} alt={item.name} className="aspect-square w-full object-cover" />
                    ))}
                  </div>
                  <p className="border border-white/10 bg-white/[0.05] p-3 text-xs leading-relaxed opacity-70">
                    Real implementation path: use the uploaded body photo plus selected garment masks for model-preserving try-on, cloth draping, and category-aware placement.
                  </p>
                </motion.div>
              )}

              {activeTab === 'insights' && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                  <SectionTitle eyebrow="Analytics dashboard" title="Wardrobe intelligence" />
                  <div className="grid grid-cols-2 gap-3">
                    <MetricCard icon={<Shirt size={18} />} label="Items" value={String(wardrobe.length)} tone="mint" />
                    <MetricCard icon={<CalendarDays size={18} />} label="Total wears" value={String(totalWears)} tone="coral" />
                    <MetricCard icon={<ShoppingBag size={18} />} label="Cost per wear" value={`$${avgCostPerWear.toFixed(1)}`} tone="sun" />
                    <MetricCard icon={<Heart size={18} />} label="Style profile" value="Smart Casual" tone="mint" />
                  </div>
                  <ScoreList />
                  <InsightPanel title="Wardrobe gaps" items={['Tailored charcoal trousers', 'Weatherproof white layer', 'Compact festive clutch']} icon={<Search size={18} />} />
                  <InsightPanel title="Least worn remix" items={leastWorn.map(item => `${item.name}: pair with ${item.category === 'Dress' ? 'sneakers and hoops' : 'linen shirt base'}`)} icon={<Leaf size={18} />} />
                  <InsightPanel title="Trend radar" items={trendSignals} icon={<Star size={18} />} />
                </motion.div>
              )}
            </div>

            <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </section>
      </main>
    </div>
  );
}

function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center bg-[#ff6b6b] text-white">
        <Sparkles size={23} />
      </div>
      <div>
        <p className="text-lg font-bold">VibeCheck AI</p>
        <p className="text-xs opacity-55">Virtual Wardrobe</p>
      </div>
    </div>
  );
}

function Header({ theme, setTheme }: { theme: 'dark' | 'light'; setTheme: (theme: 'dark' | 'light') => void }) {
  return (
    <header className="flex items-center justify-between border-b border-white/10 bg-[#0f1216] p-4 text-white">
      <BrandMark />
      <div className="flex items-center gap-2">
        <button className="flex h-10 w-10 items-center justify-center border border-white/10" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <ThemeSwitch theme={theme} setTheme={setTheme} compact />
      </div>
    </header>
  );
}

function ThemeSwitch({ theme, setTheme, compact = false }: { theme: 'dark' | 'light'; setTheme: (theme: 'dark' | 'light') => void; compact?: boolean }) {
  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className={compact ? 'flex h-10 w-10 items-center justify-center border border-white/10' : 'flex w-full items-center justify-between border border-white/10 p-3 text-sm'}
      aria-label="Toggle color theme"
    >
      {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
      {!compact && <span>{theme === 'dark' ? 'Dark mode' : 'Light mode'}</span>}
    </button>
  );
}

function TabButton({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={active ? 'flex w-full items-center gap-3 bg-white p-3 text-left text-black' : 'flex w-full items-center gap-3 p-3 text-left opacity-60 hover:opacity-100'}>
      {icon}
      <span className="text-sm font-semibold">{label}</span>
    </button>
  );
}

function MobileNav({ activeTab, setActiveTab }: { activeTab: AppTab; setActiveTab: (tab: AppTab) => void }) {
  const tabs: Array<[AppTab, React.ReactNode, string]> = [
    ['home', <Home size={19} />, 'Today'],
    ['wardrobe', <Shirt size={19} />, 'Closet'],
    ['stylist', <MessageCircle size={19} />, 'Stylist'],
    ['tryon', <Camera size={19} />, 'Try'],
    ['insights', <BarChart3 size={19} />, 'Stats']
  ];

  return (
    <nav className="grid grid-cols-5 border-t border-white/10 bg-[#0f1216] text-white md:hidden">
      {tabs.map(([tab, icon, label]) => (
        <button key={tab} onClick={() => setActiveTab(tab)} className={activeTab === tab ? 'p-3 text-[#17c3b2]' : 'p-3 text-white/45'}>
          <span className="mx-auto flex justify-center">{icon}</span>
          <span className="mt-1 block text-[10px] font-semibold">{label}</span>
        </button>
      ))}
    </nav>
  );
}

function HeroCard() {
  return (
    <section className="relative min-h-[360px] overflow-hidden bg-black text-white">
      <img
        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80"
        alt="Fashion wardrobe inspiration"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <div className="mb-3 inline-flex items-center gap-2 bg-white px-3 py-2 text-xs font-bold text-black">
          <Wand2 size={15} />
          AI-first outfit decisions
        </div>
        <h1 className="text-4xl font-black leading-none">What should I wear today?</h1>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/78">
          VibeCheck AI styles your real wardrobe with weather, occasion, trends, and sustainability in mind.
        </p>
      </div>
    </section>
  );
}

function WeatherPlanner({ selectedOccasion, setSelectedOccasion, generateOutfit }: { selectedOccasion: Occasion; setSelectedOccasion: (occasion: Occasion) => void; generateOutfit: () => void }) {
  return (
    <section className="border border-white/10 bg-white/[0.05] p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CloudSun size={20} className="text-[#f7d154]" />
          <div>
            <p className="text-sm font-bold">29°C, partly cloudy</p>
            <p className="text-xs opacity-55">Morning outfit planner</p>
          </div>
        </div>
        <button onClick={generateOutfit} className="bg-[#17c3b2] px-3 py-2 text-xs font-bold text-black">
          Generate
        </button>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {occasions.map(occasion => (
          <button
            key={occasion}
            onClick={() => setSelectedOccasion(occasion)}
            className={selectedOccasion === occasion ? 'shrink-0 bg-[#ff6b6b] px-3 py-2 text-xs font-bold text-white' : 'shrink-0 border border-white/10 px-3 py-2 text-xs opacity-70'}
          >
            {occasion}
          </button>
        ))}
      </div>
    </section>
  );
}

function OutfitCard({ items, summary }: { items: WardrobePiece[]; summary: string }) {
  return (
    <section className="border border-white/10 bg-white/[0.05] p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-[#17c3b2]">Smart outfit generator</p>
          <h2 className="text-2xl font-black">Today's top look</h2>
        </div>
        <div className="flex h-11 w-11 items-center justify-center bg-white text-black">
          <Sparkles size={22} />
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {items.slice(0, 4).map(item => (
          <img key={item.id} src={item.image} alt={item.name} className="aspect-[3/4] w-full object-cover" />
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed opacity-75">{summary}</p>
    </section>
  );
}

function WardrobeCard({ item, selected, onClick }: { item: WardrobePiece; selected: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={selected ? 'relative overflow-hidden border-2 border-[#17c3b2] bg-white/[0.06] text-left' : 'relative overflow-hidden border border-white/10 bg-white/[0.04] text-left'}>
      <img src={item.image} alt={item.name} className="aspect-[4/5] w-full object-cover" />
      {selected && (
        <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center bg-[#17c3b2] text-black">
          <Check size={16} />
        </span>
      )}
      <div className="p-3">
        <p className="truncate text-sm font-bold">{item.name}</p>
        <p className="mt-1 text-xs opacity-55">{item.category} | {item.color} | {item.season}</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {[item.pattern, item.style, item.brand].map(tag => (
            <span key={tag} className="bg-white/[0.08] px-2 py-1 text-[10px] opacity-75">{tag}</span>
          ))}
        </div>
      </div>
    </button>
  );
}

function SectionTitle({ eyebrow, title, action, onAction }: { eyebrow: string; title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="flex items-end justify-between gap-3">
      <div>
        <p className="text-xs font-bold text-[#17c3b2]">{eyebrow}</p>
        <h2 className="text-3xl font-black">{title}</h2>
      </div>
      {action && (
        <button onClick={onAction} className="flex items-center gap-2 bg-[#ff6b6b] px-3 py-2 text-xs font-bold text-white">
          <Upload size={15} />
          {action}
        </button>
      )}
    </div>
  );
}

function MetricCard({ icon, label, value, tone }: { icon: React.ReactNode; label: string; value: string; tone: 'mint' | 'coral' | 'sun' }) {
  const color = tone === 'mint' ? 'text-[#17c3b2]' : tone === 'coral' ? 'text-[#ff6b6b]' : 'text-[#f7d154]';
  return (
    <div className="border border-white/10 bg-white/[0.05] p-4">
      <div className={color}>{icon}</div>
      <p className="mt-3 text-xs opacity-55">{label}</p>
      <p className="mt-1 text-2xl font-black">{value}</p>
    </div>
  );
}

function TryOnPreview({ items }: { items: WardrobePiece[] }) {
  return (
    <section className="relative min-h-[520px] overflow-hidden bg-[#d9d2c4]">
      <img
        src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80"
        alt="Virtual try-on model preview"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/15" />
      <div className="absolute left-4 top-4 bg-black/70 px-3 py-2 text-xs font-bold text-white">
        Realistic fit preview
      </div>
      <div className="absolute bottom-4 left-4 right-4 border border-white/20 bg-black/75 p-3 text-white backdrop-blur">
        <p className="text-sm font-bold">Selected garments</p>
        <p className="mt-1 text-xs leading-relaxed text-white/70">
          {items.map(item => item.name).join(', ') || 'Choose wardrobe items to render the look.'}
        </p>
      </div>
    </section>
  );
}

function SuggestionGrid() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {['Interview outfit', 'Hackathon look', 'Date night', 'Festival styling'].map(item => (
        <button key={item} className="border border-white/10 bg-white/[0.05] p-3 text-left text-sm font-semibold">
          {item}
        </button>
      ))}
    </div>
  );
}

function ScoreList() {
  return (
    <section className="space-y-3 border border-white/10 bg-white/[0.05] p-4">
      <h3 className="text-lg font-black">Color and style intelligence</h3>
      {styleScores.map(score => (
        <div key={score.label}>
          <div className="mb-1 flex justify-between text-xs">
            <span className="opacity-65">{score.label}</span>
            <span className="font-bold">{score.value}%</span>
          </div>
          <div className="h-2 bg-white/10">
            <div className="h-full bg-[#17c3b2]" style={{ width: `${score.value}%` }} />
          </div>
        </div>
      ))}
    </section>
  );
}

function InsightPanel({ title, items, icon }: { title: string; items: string[]; icon: React.ReactNode }) {
  return (
    <section className="border border-white/10 bg-white/[0.05] p-4">
      <div className="mb-3 flex items-center gap-2">
        <span className="text-[#f7d154]">{icon}</span>
        <h3 className="font-black">{title}</h3>
      </div>
      <div className="space-y-2">
        {items.map(item => (
          <p key={item} className="border border-white/10 bg-white/[0.04] p-3 text-sm opacity-75">{item}</p>
        ))}
      </div>
    </section>
  );
}
