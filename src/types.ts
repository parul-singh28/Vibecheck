export type Category = 'dress' | 'top' | 'bottom' | 'footwear' | 'bag' | 'accessory';

export interface AuraStyleGuide {
  hairstyle: string;
  eyewear: string;
  makeup: string;
}

export interface FitAnalysis {
  fit: 'Tight' | 'Oversized' | 'Perfect';
  reasoning: string;
}

export interface WardrobeItem {
  id: string;
  userId: string;
  imageUrl: string;
  category: Category;
  tags: string[];
  color: string;
  style: string;
  description: string;
  createdAt: number;
  lastWorn?: number;
  wearCount: number;
  fitAnalysis?: FitAnalysis;
}

export interface WardrobeGap {
  description: string;
  matchingItem: string;
  purchaseLink: string;
}

export interface OutfitRecommendation {
  selectedItemIds: string[];
  reasoning: string;
  stylingTips: string;
  missingItems: WardrobeGap[];
  auraStyleGuide: AuraStyleGuide;
  sustainableSwap?: string;
}

export interface StylingHistory {
  id: string;
  userId: string;
  timestamp: number;
  lookName: string;
  event: string;
  items: string[];
  resultImage: string;
  auraStyleGuide?: AuraStyleGuide;
}

export interface CalendarEntry {
  id: string;
  date: string; // YYYY-MM-DD
  outfitIds: string[];
  event: string;
}

export interface UserMeasurements {
  height: string; // e.g., "175cm" or "5'9\""
  weight: string; // e.g., "70kg" or "154lbs"
  bodyType: string; // e.g., "Athletic", "Pear", "Rectangle", etc.
}

export interface UserAura {
  undertone: 'Warm' | 'Cool' | 'Neutral';
  recommendedPalette: string[];
  analysis: string;
}
