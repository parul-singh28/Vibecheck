const NEUTRAL_COLORS = [
  'white', 'ivory', 'cream', 'beige', 'charcoal', 'black', 'slate', 'gray', 'grey',
  'camel', 'tan', 'navy', 'taupe', 'sand'
];

const COLOR_FAMILIES = {
  earth: ['terracotta', 'rust', 'olive', 'camel', 'tan', 'sage', 'brown', 'cream'],
  jewel: ['emerald', 'wine', 'maroon', 'sapphire', 'navy', 'plum', 'gold'],
  monochrome: ['white', 'black', 'charcoal', 'gray', 'slate'],
};

export function areColorsHarmonious(color1 = '', color2 = '') {
  const c1 = color1.toLowerCase();
  const c2 = color2.toLowerCase();

  if (c1 === c2) return { compatible: true, score: 95, reason: 'Tonal monochrome alignment' };

  const isC1Neutral = NEUTRAL_COLORS.some(n => c1.includes(n));
  const isC2Neutral = NEUTRAL_COLORS.some(n => c2.includes(n));

  if (isC1Neutral && isC2Neutral) {
    return { compatible: true, score: 98, reason: 'Balanced neutral pairing' };
  }
  if (isC1Neutral || isC2Neutral) {
    return { compatible: true, score: 92, reason: 'Neutral base anchors accent shade' };
  }

  for (const [family, colors] of Object.entries(COLOR_FAMILIES)) {
    if (colors.some(c => c1.includes(c)) && colors.some(c => c2.includes(c))) {
      return { compatible: true, score: 88, reason: `Cohesive ${family} palette` };
    }
  }

  return { compatible: true, score: 76, reason: 'Intentional contrast' };
}

export function arePatternsHarmonious(pattern1 = 'Solid', pattern2 = 'Solid') {
  const p1 = (pattern1 || 'Solid').toLowerCase();
  const p2 = (pattern2 || 'Solid').toLowerCase();

  if (p1 === 'solid' && p2 === 'solid') {
    return { compatible: true, score: 95, reason: 'Clean minimal solids' };
  }
  if ((p1 === 'solid' && p2 !== 'solid') || (p1 !== 'solid' && p2 === 'solid')) {
    return { compatible: true, score: 96, reason: 'Solid grounds patterned piece' };
  }
  if ((p1.includes('stripe') && p2.includes('ribbed')) || (p2.includes('stripe') && p1.includes('ribbed'))) {
    return { compatible: true, score: 84, reason: 'Textural stripe-rib pairing' };
  }
  return { compatible: false, score: 50, reason: 'Competing patterns' };
}

export function areStylesCompatible(style1 = '', style2 = '') {
  const s1 = (style1 || '').toLowerCase();
  const s2 = (style2 || '').toLowerCase();

  if (s1 === s2) return { compatible: true, score: 95, reason: 'Unified aesthetic' };
  if ((s1.includes('tailored') && s2.includes('casual')) || (s2.includes('tailored') && s1.includes('casual'))) {
    return { compatible: true, score: 92, reason: 'Balanced smart-casual mix' };
  }
  if (s1.includes('minimalist') || s2.includes('minimalist')) {
    return { compatible: true, score: 90, reason: 'Minimalist versatility' };
  }
  return { compatible: true, score: 82, reason: 'Contemporary contrast' };
}

export function getCompatibleWardrobeItems(targetItem, allWardrobe = []) {
  if (!targetItem || !Array.isArray(allWardrobe)) return [];

  return allWardrobe
    .filter(item => item.id !== targetItem.id && item.status === 'available')
    .map(item => {
      const colorCheck = areColorsHarmonious(targetItem.color, item.color);
      const patternCheck = arePatternsHarmonious(targetItem.pattern, item.pattern);
      const styleCheck = areStylesCompatible(targetItem.style, item.style);

      let categoryBonus = 0;
      if (
        (targetItem.category === 'tops' && item.category === 'bottoms') ||
        (targetItem.category === 'bottoms' && item.category === 'tops') ||
        (targetItem.category === 'dresses' && (item.category === 'outerwear' || item.category === 'shoes')) ||
        (['shoes', 'bags', 'jewellery', 'accessories'].includes(item.category))
      ) {
        categoryBonus = 8;
      }

      const overallScore = Math.min(
        99,
        Math.round(colorCheck.score * 0.45 + patternCheck.score * 0.25 + styleCheck.score * 0.3 + categoryBonus)
      );

      return {
        item,
        score: overallScore,
        reason: `${colorCheck.reason} · ${styleCheck.reason}`,
      };
    })
    .sort((a, b) => b.score - a.score);
}
