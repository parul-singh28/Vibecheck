import { GoogleGenAI, Type } from "@google/genai";
import { WardrobeItem, Category, UserMeasurements } from "../types";

function getAiClient() {
  const apiKey = (
    import.meta.env.VITE_GEMINI_API_KEY ||
    import.meta.env.GEMINI_API_KEY ||
    process.env.GEMINI_API_KEY ||
    ''
  ).trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('Gemini API key is not configured.');
  }
  return new GoogleGenAI({ apiKey });
}

function fallbackRecommendation(wardrobe: WardrobeItem[], event: string) {
  const byCategory = (category: Category) => wardrobe.find(item => item.category === category);
  const dress = byCategory('dress');
  const selected = dress
    ? [dress, byCategory('footwear'), byCategory('bag'), byCategory('accessory')].filter(Boolean)
    : [byCategory('top'), byCategory('bottom'), byCategory('footwear'), byCategory('bag'), byCategory('accessory')].filter(Boolean);
  const selectedItems = selected as WardrobeItem[];
  const selectedItemIds = selectedItems.map(item => item.id);

  return {
    selectedItemIds,
    reasoning: selectedItems.length
      ? `For ${event}, this combines the most complete outfit available in your wardrobe: ${selectedItems.map(item => item.description).join(', ')}.`
      : `Upload a few wardrobe pieces first, then Auraly can build a complete look for ${event}.`,
    stylingTips: selectedItems.length
      ? "Keep the look polished by balancing proportions, choosing clean footwear, and adding only one statement accessory."
      : "Start by uploading a top, bottom or dress, footwear, and any accessories you own.",
    missingItems: [
      {
        description: "A versatile neutral layer to make the look more elegant",
        matchingItem: "High-End: Max Mara blazer vs Accessible: Zara tailored blazer",
        purchaseLink: "https://www.google.com/search?q=neutral+tailored+blazer"
      },
      {
        description: "Clean footwear that works across brunch, office, and dinner looks",
        matchingItem: "High-End: The Row flats vs Accessible: Charles & Keith flats",
        purchaseLink: "https://www.google.com/search?q=elegant+neutral+flats"
      },
      {
        description: "Structured everyday bag to finish the outfit",
        matchingItem: "High-End: Celine box bag vs Accessible: Mango structured bag",
        purchaseLink: "https://www.google.com/search?q=structured+neutral+handbag"
      }
    ],
    auraStyleGuide: {
      hairstyle: "Keep hair neat and intentional for the occasion.",
      eyewear: "Use minimal eyewear unless it supports the outfit.",
      makeup: "Choose a clean, balanced finish that does not compete with the outfit."
    },
    sustainableSwap: "Re-style the strongest uploaded piece with a different shoe or accessory from your closet."
  };
}

export async function analyzeClothingImage(base64Image: string): Promise<Partial<WardrobeItem>> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `Analyze this piece of clothing and provide details in JSON format.
  Include:
  - category: one of ['dress', 'top', 'bottom', 'footwear', 'bag', 'accessory'] (Note: 'accessory' includes jewelry, scarves, hats, etc.)
  - color: primary color
  - style: e.g., casual, formal, sporty, etc.
  - tags: array of descriptive keywords
  - description: a brief, clear description of the item
  - fitAnalysis: { "fit": "Tight" | "Oversized" | "Perfect", "reasoning": "Why it fits this way" }`;

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Image.split(',')[1] || base64Image
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING },
            color: { type: Type.STRING },
            style: { type: Type.STRING },
            tags: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            description: { type: Type.STRING },
            fitAnalysis: {
              type: Type.OBJECT,
              properties: {
                fit: { type: Type.STRING, enum: ["Tight", "Oversized", "Perfect"] },
                reasoning: { type: Type.STRING }
              },
              required: ["fit", "reasoning"]
            }
          },
          required: ["category", "color", "style", "tags", "description", "fitAnalysis"]
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return {
      category: parsed.category,
      color: parsed.color,
      style: parsed.style,
      tags: Array.isArray(parsed.tags) ? parsed.tags : [],
      description: parsed.description,
      fitAnalysis: parsed.fitAnalysis
    };
  } catch (e) {
    console.error("Failed to analyze clothing image", e);
    return {
      category: 'top',
      color: 'Unknown',
      style: 'Wardrobe',
      tags: ['uploaded'],
      description: 'Uploaded wardrobe piece',
      fitAnalysis: {
        fit: 'Perfect',
        reasoning: 'Saved without automatic analysis.'
      }
    };
  }
}

export async function getOutfitRecommendation(
  wardrobe: WardrobeItem[],
  userPhotoBase64: string | null,
  event: string,
  weatherInfo?: string,
  measurements?: UserMeasurements
) {
  const model = "gemini-3-flash-preview";
  
  const wardrobeDescription = wardrobe.map(item => ({
    id: item.id,
    category: item.category,
    description: item.description,
    style: item.style,
    color: item.color,
    wearCount: item.wearCount
  }));

  const prompt = `You are a professional fashion stylist for "Auraly". 
  The user is attending a "${event}" event.
  Current weather context: ${weatherInfo || "Not specified"}.
  
  User Profile:
  ${measurements ? `- Height: ${measurements.height}\n  - Weight: ${measurements.weight}\n  - Body Type: ${measurements.bodyType}` : "Not provided"}

  Here is their wardrobe:
  ${JSON.stringify(wardrobeDescription, null, 2)}
  
  ${userPhotoBase64 ? "I have also provided a photo of the user for better context." : ""}
  
  Please recommend a complete, full-body outfit from the available items (including tops, bottoms, and footwear). 
  
  FIT CHECK RULES:
  - This is a personal outfit recommendation system. Recommend a practical, complete look for the exact occasion.
  - Use the user's full-body photo only as fit/proportion context when it is provided.
  
  STRICT INVENTORY RULE: 
  - Only recommend items that are present in the provided wardrobe JSON.
  - DO NOT suggest or add any accessories, bags, or other items if they are not explicitly listed in the user's wardrobe.
  - Focus on creating a cohesive full-body look using ONLY what the user has uploaded.
  
  IMPORTANT: Take the user's height, weight, and body type into account. Explain why the chosen items flatter their specific physique.
  
  WARDROBE GAPS & SHOPPING LINKS:
  Identify exactly what key items are missing from their wardrobe that would have made this outfit or their wardrobe better for this event. 
  For each missing item:
  - Provide a "High-End vs. Accessible" brand comparison (e.g., 'Matches your Black Suit' -> 'High-End: Gucci Loafers vs Accessible: Steve Madden').
  - Provide a high-quality mock search link for the item on major fashion platforms (e.g., SSENSE, Farfetch, or ASOS).
  
  Additionally, provide a personal finishing guide for this specific look, including hairstyle, eyewear, and makeup/grooming suggestions when relevant.
  
  Provide a "Sustainable Fashion Swap": suggest an alternative way to style the same look using ONLY existing wardrobe items.
  
  Provide the response in JSON format:
  {
    "selectedItemIds": ["id1", "id2", ...],
    "reasoning": "Why this outfit works for the event and weather",
    "stylingTips": "How to wear it (e.g., tuck in the shirt)",
    "missingItems": [
      { "description": "Gap description", "matchingItem": "Luxury Brand Item", "purchaseLink": "https://example.com/shop" }
    ],
    "auraStyleGuide": {
      "hairstyle": "Specific hairstyle suggestion",
      "eyewear": "Specific eyewear suggestion or 'Skip Eyewear'",
      "makeup": "Specific makeup application guidance"
    },
    "sustainableSwap": "Alternative styling method using existing items"
  }`;

  const parts: any[] = [{ text: prompt }];
  
  if (userPhotoBase64) {
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: userPhotoBase64.split(',')[1] || userPhotoBase64
      }
    });
  }

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            selectedItemIds: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            reasoning: { type: Type.STRING },
            stylingTips: { type: Type.STRING },
            missingItems: { 
              type: Type.ARRAY, 
              items: { 
                type: Type.OBJECT,
                properties: {
                  description: { type: Type.STRING },
                  matchingItem: { type: Type.STRING },
                  purchaseLink: { type: Type.STRING }
                },
                required: ["description", "matchingItem", "purchaseLink"]
              } 
            },
            auraStyleGuide: {
              type: Type.OBJECT,
              properties: {
                hairstyle: { type: Type.STRING },
                eyewear: { type: Type.STRING },
                makeup: { type: Type.STRING }
              },
              required: ["hairstyle", "eyewear", "makeup"]
            },
            sustainableSwap: { type: Type.STRING }
          },
          required: ["selectedItemIds", "reasoning", "stylingTips", "missingItems", "auraStyleGuide", "sustainableSwap"]
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return {
      selectedItemIds: Array.isArray(parsed.selectedItemIds) ? parsed.selectedItemIds : [],
      reasoning: parsed.reasoning || "No reasoning provided",
      stylingTips: parsed.stylingTips || "No tips provided",
      missingItems: Array.isArray(parsed.missingItems) ? parsed.missingItems : [],
      auraStyleGuide: parsed.auraStyleGuide || { hairstyle: "", eyewear: "", makeup: "" },
      sustainableSwap: parsed.sustainableSwap || ""
    };
  } catch (e) {
    console.error("Failed to get outfit recommendation", e);
    return fallbackRecommendation(wardrobe, event);
  }
}

export async function virtualTryOn(userPhotoBase64: string, itemPhotoBase64: string, itemDescription: string): Promise<string | null> {
  const model = "gemini-2.5-flash-image";
  
  const prompt = `This is a photo of a person and a photo of a ${itemDescription}. 
  Please generate a high-quality image of the person wearing this exact ${itemDescription}. 
  
  PERSONAL FIT CHECK RULES:
  - Do NOT modify, enhance, soften, or redraw the person's face. 
  - The original face from the profile photo must be preserved 100% as-is. This is central to the Auraly experience.
  - Maintain all facial features, skin texture, and unique identifiers exactly as they appear in the source photo.
  - NEVER use a stock face or a different model. The user is the one and only model for this styling session.
  
  STRICT OUTFIT RULES:
  - Generate a full-body vertical shot (9:16 aspect ratio) from head to toe.
  - DO NOT add any extra items such as bags, hats, sunglasses, or accessories that are not in the provided images.
  - Focus only on the provided ${itemDescription} and the person.`;

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: userPhotoBase64.split(',')[1] || userPhotoBase64
            }
          },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: itemPhotoBase64.split(',')[1] || itemPhotoBase64
            }
          }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "9:16"
        }
      }
    });

    if (response.candidates && response.candidates[0] && response.candidates[0].content) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
  } catch (e) {
    console.error("Virtual try-on failed", e);
  }
  
  return null;
}

export async function virtualTryOnMulti(
  userPhotoBase64: string, 
  items: { imageUrl: string, description: string }[]
): Promise<string | null> {
  const model = "gemini-2.5-flash-image";
  
  const itemsDescription = items.map(i => i.description).join(', ');
  const prompt = `This is a photo of a person and photos of the following items: ${itemsDescription}. 
  Please generate a high-quality image of the person wearing ALL these items together as a complete outfit. 
  
  PERSONAL FIT CHECK RULES:
  - Do NOT modify, enhance, soften, or redraw the person's face. 
  - The original face from the profile photo must be preserved 100% as-is. This is central to the Auraly experience.
  - Maintain all facial features, skin texture, and unique identifiers exactly as they appear in the source photo.
  - NEVER use a stock face or a different model. The user is the one and only model for this styling session.
  
  STRICT OUTFIT RULES:
  - Generate a full-body vertical shot (9:16 aspect ratio) from head to toe.
  - DO NOT add or hallucinate any extra items (e.g., bags, jewelry, accessories, hats) that are not explicitly provided in the input images.
  - Ensure the fit looks natural and the provided items are layered correctly.`;

  const parts: any[] = [
    { text: prompt },
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: userPhotoBase64.split(',')[1] || userPhotoBase64
      }
    }
  ];

  items.forEach(item => {
    parts.push({
      inlineData: {
        mimeType: "image/jpeg",
        data: item.imageUrl.split(',')[1] || item.imageUrl
      }
    });
  });

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model,
      contents: { parts },
      config: {
        imageConfig: {
          aspectRatio: "9:16"
        }
      }
    });

    if (response.candidates && response.candidates[0] && response.candidates[0].content) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
  } catch (e) {
    console.error("Multi virtual try-on failed", e);
  }
  
  return null;
}

export async function analyzeUserAura(photoBase64: string): Promise<any> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `Analyze this user's portrait to identify their skin undertone and optimal color palette.
  Provide the response in JSON format:
  {
    "undertone": "Warm" | "Cool" | "Neutral",
    "recommendedPalette": ["color1", "color2", ...],
    "analysis": "Detailed explanation of why these colors work for them"
  }`;

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: photoBase64.split(',')[1] || photoBase64
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            undertone: { type: Type.STRING },
            recommendedPalette: { type: Type.ARRAY, items: { type: Type.STRING } },
            analysis: { type: Type.STRING }
          },
          required: ["undertone", "recommendedPalette", "analysis"]
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return {
      undertone: parsed.undertone || 'Neutral',
      recommendedPalette: Array.isArray(parsed.recommendedPalette) ? parsed.recommendedPalette : [],
      analysis: parsed.analysis || ''
    };
  } catch (e) {
    console.error("Failed to analyze aura", e);
    return null;
  }
}

export async function getWardrobeGaps(wardrobe: WardrobeItem[]): Promise<any[]> {
  const model = "gemini-3-flash-preview";
  
  const wardrobeDescription = wardrobe.map(item => ({
    category: item.category,
    style: item.style,
    color: item.color,
    description: item.description
  }));

  const prompt = `Analyze this wardrobe and identify 3 specific items that are missing to make it more versatile and complete.
  Wardrobe: ${JSON.stringify(wardrobeDescription)}
  Return only a JSON array of 3 strings, each describing a missing item.`;

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const parsed = JSON.parse(response.text || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error("Failed to get wardrobe gaps", e);
    return ["A versatile blazer", "Classic white sneakers", "A neutral handbag"];
  }
}
