import { areColorsHarmonious } from './compatibilityEngine';

export function getAvailableItems(wardrobe = []) {
  return wardrobe.filter(item => item.status === 'available');
}

export function generateOutfitOfTheDay(wardrobe = []) {
  const available = getAvailableItems(wardrobe);
  if (available.length === 0) return null;

  const tops = available.filter(i => i.category === 'tops');
  const bottoms = available.filter(i => i.category === 'bottoms');
  const dresses = available.filter(i => i.category === 'dresses');
  const outerwear = available.filter(i => i.category === 'outerwear');
  const shoes = available.filter(i => i.category === 'shoes');
  const bags = available.filter(i => i.category === 'bags');
  const jewellery = available.filter(i => i.category === 'jewellery');
  const scarves = available.filter(i => i.category === 'scarves_dupattas');

  const canBuildSeparates = tops.length > 0 && bottoms.length > 0;
  const useDress = dresses.length > 0 && (!canBuildSeparates || Math.random() > 0.72);

  const outfitItems = [];
  let title = "Today's Look";
  let rationale = '';

  if (useDress) {
    const dress = dresses[Math.floor(Math.random() * dresses.length)];
    outfitItems.push(dress);

    const shoe = shoes.find(s => areColorsHarmonious(dress.color, s.color).compatible) || shoes[0];
    if (shoe) outfitItems.push(shoe);

    if (outerwear.length > 0) {
      const coat = outerwear.find(o => areColorsHarmonious(dress.color, o.color).compatible);
      if (coat) outfitItems.push(coat);
    }

    if (bags.length > 0) outfitItems.push(bags[0]);
    if (jewellery.length > 0) outfitItems.push(jewellery[0]);

    title = `${dress.color} Silhouette`;
    rationale = `Built around ${dress.name} (${dress.material}). Paired with ${shoe ? shoe.name.toLowerCase() : 'minimal accessories'} for balanced proportions and zero visual noise.`;
  } else {
    const top = tops.length > 0 ? tops[Math.floor(Math.random() * tops.length)] : null;
    if (top) outfitItems.push(top);

    let bottom = null;
    if (bottoms.length > 0) {
      const matched = top ? bottoms.filter(b => areColorsHarmonious(top.color, b.color).compatible) : bottoms;
      const pool = matched.length > 0 ? matched : bottoms;
      bottom = pool[Math.floor(Math.random() * pool.length)];
      outfitItems.push(bottom);
    }

    if (outerwear.length > 0 && Math.random() > 0.25) {
      const layer = outerwear.find(o => !top || areColorsHarmonious(top.color, o.color).compatible);
      if (layer) outfitItems.push(layer);
    }

    if (shoes.length > 0) {
      const matchedShoes = shoes.filter(s => !bottom || areColorsHarmonious(bottom.color, s.color).compatible);
      const shoe = matchedShoes.length > 0 ? matchedShoes[Math.floor(Math.random() * matchedShoes.length)] : shoes[0];
      outfitItems.push(shoe);
    }

    if (bags.length > 0) {
      const bag = bags.find(b => !bottom || areColorsHarmonious(b.color, bottom.color).compatible) || bags[0];
      outfitItems.push(bag);
    }

    if (jewellery.length > 0) outfitItems.push(jewellery[0]);
    if (scarves.length > 0 && Math.random() > 0.65) outfitItems.push(scarves[0]);

    if (outfitItems.length === 0 && available.length > 0) {
      outfitItems.push(available[0]);
    }

    title = top && bottom ? `${top.color} + ${bottom.color}` : (outfitItems[0]?.name || 'Daily Curation');
    rationale = top && bottom
      ? `The neutral grounding between ${top.color.toLowerCase()} and ${bottom.color.toLowerCase()} keeps proportions sharp, while subtle hardware unifies the silhouette.`
      : `Selected from your currently available wardrobe items for effortless daily rotation.`;
  }

  return {
    id: `ootd-${Date.now()}`,
    title,
    date: new Date().toISOString().split('T')[0],
    items: outfitItems,
    rationale,
    score: 96,
    occasion: 'Daily Rotation',
  };
}

export function generateOccasionOutfits(wardrobe = [], filters = {}) {
  const {
    occasion = 'Formal Meeting',
    weather = 'mild',
    timeOfDay = 'Morning',
  } = filters;

  const available = getAvailableItems(wardrobe);
  if (available.length < 2) return [];

  const tops = available.filter(i => i.category === 'tops');
  const bottoms = available.filter(i => i.category === 'bottoms');
  const dresses = available.filter(i => i.category === 'dresses');
  const outerwear = available.filter(i => i.category === 'outerwear');
  const shoes = available.filter(i => i.category === 'shoes');
  const bags = available.filter(i => i.category === 'bags');
  const jewellery = available.filter(i => i.category === 'jewellery');
  const scarves = available.filter(i => i.category === 'scarves_dupattas');
  const accessories = available.filter(i => i.category === 'accessories');

  const generated = [];

  // Formula 1: Tailored / Occasion Primary
  const f1 = [];
  if (occasion.toLowerCase().includes('festiv') || occasion.toLowerCase().includes('wedding')) {
    const ethnic = dresses.find(d => d.style?.toLowerCase().includes('ethnic') || d.style?.toLowerCase().includes('fusion')) || dresses[0];
    if (ethnic) f1.push(ethnic);
    if (scarves[0]) f1.push(scarves[0]);
    if (shoes[0]) f1.push(shoes[0]);
    if (jewellery[0]) f1.push(jewellery[0]);
  } else {
    const top = tops.find(t => t.style?.includes('Tailored') || t.style?.includes('Minimalist') || t.color?.includes('White')) || tops[0];
    const bottom = bottoms.find(b => b.style?.includes('Tailored') || b.subCategory?.includes('Trousers')) || bottoms[0];
    const blazer = outerwear.find(o => o.subCategory?.toLowerCase().includes('blazer')) || outerwear[0];
    const shoe = shoes.find(s => s.subCategory?.toLowerCase().includes('loafer')) || shoes[0];
    const bag = bags[0];
    if (top) f1.push(top);
    if (bottom) f1.push(bottom);
    if (blazer && weather !== 'hot') f1.push(blazer);
    if (shoe) f1.push(shoe);
    if (bag) f1.push(bag);
    if (jewellery[0]) f1.push(jewellery[0]);
  }

  if (f1.length > 0) {
    generated.push({
      id: `style-1-${Date.now()}`,
      name: 'Structured Signature',
      matchBadge: 'Best Formality Match',
      score: 98,
      items: f1,
      rationale: `Clean architectural lines tailored for ${occasion.toLowerCase()}. Breathable natural textiles keep comfort high during ${weather} conditions.`,
    });
  }

  // Formula 2: Smart Casual Ease
  const f2 = [];
  const casualTop = tops.find(t => t.pattern === 'Striped' || t.style?.includes('Casual')) || tops[1] || tops[0];
  const casualBottom = bottoms.find(b => b.subCategory?.toLowerCase().includes('jeans')) || bottoms[0];
  const sneaker = shoes.find(s => s.subCategory?.toLowerCase().includes('sneaker')) || shoes[0];
  const crossBag = bags.find(b => b.subCategory?.toLowerCase().includes('crossbody')) || bags[0];
  if (casualTop) f2.push(casualTop);
  if (casualBottom) f2.push(casualBottom);
  if (sneaker) f2.push(sneaker);
  if (crossBag) f2.push(crossBag);
  if (accessories[0]) f2.push(accessories[0]);

  if (f2.length > 0) {
    generated.push({
      id: `style-2-${Date.now()}`,
      name: 'Effortless Smart Casual',
      matchBadge: 'Maximum Comfort',
      score: 94,
      items: f2,
      rationale: `Pairs relaxed everyday proportions with crisp footwear for seamless mobility without losing polish.`,
    });
  }

  // Formula 3: Elevated Day-to-Evening
  const f3 = [];
  const dressOrSkirt = dresses.find(d => d.material?.toLowerCase().includes('satin') || d.style?.includes('Minimalist')) ||
    bottoms.find(b => b.subCategory?.toLowerCase().includes('skirt'));

  if (dressOrSkirt?.category === 'dresses') {
    f3.push(dressOrSkirt);
    if (outerwear[0] && weather !== 'hot') f3.push(outerwear[0]);
    if (shoes[0]) f3.push(shoes[0]);
    if (bags[bags.length - 1]) f3.push(bags[bags.length - 1]);
    if (jewellery[0]) f3.push(jewellery[0]);
  } else {
    const silkTop = tops.find(t => t.material?.toLowerCase().includes('silk')) || tops[0];
    const bottom = dressOrSkirt || bottoms[0];
    if (silkTop) f3.push(silkTop);
    if (bottom) f3.push(bottom);
    if (shoes[0]) f3.push(shoes[0]);
    if (bags[0]) f3.push(bags[0]);
    if (jewellery[0]) f3.push(jewellery[0]);
  }

  if (f3.length > 0) {
    generated.push({
      id: `style-3-${Date.now()}`,
      name: 'Refined Day-to-Dusk',
      matchBadge: 'Tonal Depth',
      score: 91,
      items: f3,
      rationale: `Fluid drape and subtle metallic accents calibrated for ${timeOfDay.toLowerCase()} lighting and understated elegance.`,
    });
  }

  return generated;
}

export function analyzeWardrobeGaps(wardrobe = []) {
  if (!Array.isArray(wardrobe) || wardrobe.length === 0) return [];

  const tops = wardrobe.filter(i => i.category === 'tops');
  const bottoms = wardrobe.filter(i => i.category === 'bottoms');
  const dresses = wardrobe.filter(i => i.category === 'dresses');
  const outerwear = wardrobe.filter(i => i.category === 'outerwear');
  const shoes = wardrobe.filter(i => i.category === 'shoes');

  const tailoredTrouser = bottoms.find(b => b.style?.includes('Tailored'));
  const vintageJeans = bottoms.find(b => b.subCategory?.toLowerCase().includes('jeans'));
  const slipDress = dresses.find(d => d.subCategory?.toLowerCase().includes('slip'));

  return [
    {
      id: 'gap-ivory-blazer',
      name: 'Structured Ivory / Cream Blazer',
      category: 'outerwear',
      tag: 'High Versatility Anchor',
      whyYouNeedIt: 'Balances dark suiting and denim with a lighter neutral outer layer for spring, indoor AC offices, and daytime meetings.',
      matchingExistingIds: [tailoredTrouser?.id, vintageJeans?.id, slipDress?.id, tops[0]?.id, tops[1]?.id].filter(Boolean),
      potentialOutfits: 18,
      recommendedFabric: 'Mid-weight Crepe or Linen-Viscose',
      defaultStatus: 'need_soon',
    },
    {
      id: 'gap-nude-loafer',
      name: 'Warm Beige Leather Loafers',
      category: 'shoes',
      tag: 'Transitional Footwear',
      whyYouNeedIt: 'Bridges light linens, champagne skirts, and indigo denim without heavy black footwear contrast.',
      matchingExistingIds: [bottoms[0]?.id, bottoms[1]?.id, bottoms[2]?.id, tops[3]?.id].filter(Boolean),
      potentialOutfits: 14,
      recommendedFabric: 'Soft Nappa Leather',
      defaultStatus: 'maybe_later',
    },
    {
      id: 'gap-silk-shirt',
      name: 'Sandwashed Champagne Silk Shirt',
      category: 'tops',
      tag: 'Desk-to-Dinner Bridge',
      whyYouNeedIt: 'Transitions seamlessly from pleated wool trousers in formal reviews to straight denim for evening dinners.',
      matchingExistingIds: [bottoms[0]?.id, bottoms[1]?.id, outerwear[0]?.id, shoes[0]?.id].filter(Boolean),
      potentialOutfits: 16,
      recommendedFabric: '22mm Sandwashed Mulberry Silk',
      defaultStatus: 'maybe_later',
    },
    {
      id: 'gap-caramel-crossbody',
      name: 'Compact Caramel Leather Crossbody',
      category: 'bags',
      tag: 'Daytime Utility',
      whyYouNeedIt: 'Adds a warm neutral accent to monochrome white/navy looks when a full laptop tote is unnecessary.',
      matchingExistingIds: [tops[0]?.id, bottoms[1]?.id, shoes[1]?.id, outerwear[0]?.id].filter(Boolean),
      potentialOutfits: 12,
      recommendedFabric: 'Full-Grain Vegetable Tanned Leather',
      defaultStatus: 'need_soon',
    },
  ];
}

export function analyzeDeclutterItems(wardrobe = []) {
  const buckets = {
    remove: [],
    mend: [],
    alter: [],
    keep: [],
  };

  wardrobe.forEach(item => {
    if (item.declutterStatus === 'mend' || item.condition?.toLowerCase().includes('mend')) {
      buckets.mend.push({
        ...item,
        declutterReason: item.declutterNotes || 'Requires minor stitching, button reinforcement, or cobbler maintenance.',
        evidence: ['Actionable Repair', 'High Revival ROI'],
      });
    } else if (item.declutterStatus === 'alter' || item.condition?.toLowerCase().includes('alter')) {
      buckets.alter.push({
        ...item,
        declutterReason: item.declutterNotes || 'Hem or waist tailoring will significantly expand everyday shoe pairings.',
        evidence: ['Unlocks +8 Outfits', 'Tailoring Candidate'],
      });
    } else if (item.declutterStatus === 'remove' || (item.wearCount || 0) < 3) {
      buckets.remove.push({
        ...item,
        declutterReason: item.declutterNotes || `Logged ${item.wearCount || 0} wears total with low pairing compatibility across active pieces.`,
        evidence: [`${item.wearCount || 0} Wears`, 'Low Rotation'],
      });
    } else {
      buckets.keep.push({
        ...item,
        declutterReason: `Active rotation staple (${item.wearCount} wears · ₹${Math.round((item.price || 0) / Math.max(1, item.wearCount || 1))}/wear).`,
        evidence: [`${item.wearCount} Wears`, 'Core Staple'],
      });
    }
  });

  return buckets;
}
