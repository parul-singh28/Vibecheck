export const WARDROBE_CATEGORIES = [
  { id: 'all', label: 'All Items', shortLabel: 'All' },
  { id: 'tops', label: 'Tops', shortLabel: 'Tops' },
  { id: 'bottoms', label: 'Bottoms', shortLabel: 'Bottoms' },
  { id: 'dresses', label: 'Dresses', shortLabel: 'Dresses' },
  { id: 'outerwear', label: 'Outerwear', shortLabel: 'Outerwear' },
  { id: 'bags', label: 'Handbags', shortLabel: 'Bags' },
  { id: 'shoes', label: 'Footwear', shortLabel: 'Footwear' },
  { id: 'jewellery', label: 'Jewellery', shortLabel: 'Jewellery' },
  { id: 'scarves_dupattas', label: 'Scarves & Dupattas', shortLabel: 'Scarves' },
  { id: 'accessories', label: 'Accessories', shortLabel: 'Accessories' },
  { id: 'other', label: 'Other', shortLabel: 'Other' },
];

export const AVAILABILITY_STATUS = {
  available: {
    id: 'available',
    label: 'Available',
    badgeClass: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
    dotClass: 'bg-emerald-500',
  },
  in_laundry: {
    id: 'in_laundry',
    label: 'In Laundry',
    badgeClass: 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20',
    dotClass: 'bg-sky-500',
  },
  being_repaired: {
    id: 'being_repaired',
    label: 'In Repair',
    badgeClass: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20',
    dotClass: 'bg-amber-500',
  },
  packed: {
    id: 'packed',
    label: 'Packed',
    badgeClass: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-500/20',
    dotClass: 'bg-indigo-500',
  },
  lent: {
    id: 'lent',
    label: 'Lent Out',
    badgeClass: 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20',
    dotClass: 'bg-purple-500',
  },
  unavailable: {
    id: 'unavailable',
    label: 'Unavailable',
    badgeClass: 'bg-zinc-500/10 text-zinc-600 dark:text-zinc-400 border-zinc-500/20',
    dotClass: 'bg-zinc-400',
  },
};

export const DECLUTTER_BUCKETS = {
  remove: {
    id: 'remove',
    label: 'Consider Removing',
    badgeClass: 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/20',
    description: 'Low rotation (< 3 wears) or dormant for 6+ months with minimal outfit pairing.',
  },
  mend: {
    id: 'mend',
    label: 'Mend / Repair',
    badgeClass: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20',
    description: 'High-potential garments awaiting minor button, stitch, or cobbler maintenance.',
  },
  alter: {
    id: 'alter',
    label: 'Alter / Tailor',
    badgeClass: 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20',
    description: 'Pieces that unlock significantly more outfit pairings after hem or fit tailoring.',
  },
  keep: {
    id: 'keep',
    label: 'Keep & Cherish',
    badgeClass: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
    description: 'Core staples with strong cost-per-wear and high compatibility scores.',
  },
};

export const OCCASIONS = [
  'Formal Meeting',
  'College',
  'Internship',
  'Interview',
  'Casual Outing',
  'Date',
  'Birthday',
  'Wedding',
  'Festival',
  'Party',
  'Travel',
  'Presentation',
  'Dinner',
  'Family Function',
  'Business Event',
];

export const WEATHERS = [
  { id: 'hot', label: 'Hot', detail: '28°C+' },
  { id: 'mild', label: 'Mild', detail: '20–27°C' },
  { id: 'chilly', label: 'Chilly', detail: '12–19°C' },
  { id: 'cold', label: 'Cold', detail: '<12°C' },
  { id: 'rainy', label: 'Rainy', detail: 'Humid' },
];

export const MOODS = [
  { id: 'minimalist', label: 'Minimalist' },
  { id: 'effortless', label: 'Effortless' },
  { id: 'power', label: 'Structured' },
  { id: 'romantic', label: 'Soft' },
  { id: 'festive', label: 'Festive' },
  { id: 'bold', label: 'Monochrome' },
];

export const SEASONS = ['All-Season', 'Spring', 'Summer', 'Autumn', 'Winter', 'Monsoon'];

export const STYLES = [
  'Minimalist Chic',
  'Classic Tailored',
  'Effortless Casual',
  'Smart Casual',
  'Indo-Western Fusion',
  'Traditional Ethnic',
  'Parisian Elegant',
  'Bohemian Chic',
];

export const PALETTE_COLORS = [
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Cream / Beige', hex: '#E8DFD5' },
  { name: 'Camel / Tan', hex: '#C19A6B' },
  { name: 'Charcoal Noir', hex: '#18181B' },
  { name: 'Slate Gray', hex: '#64748B' },
  { name: 'Navy Blue', hex: '#1E293B' },
  { name: 'Indigo Blue', hex: '#3B5998' },
  { name: 'Emerald Green', hex: '#1B4D3E' },
  { name: 'Terracotta', hex: '#C07D67' },
  { name: 'Wine / Maroon', hex: '#800020' },
  { name: 'Champagne Gold', hex: '#D4AF37' },
];
