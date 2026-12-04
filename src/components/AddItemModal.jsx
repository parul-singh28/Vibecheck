import React, { useState, useRef } from 'react';
import { X, Upload, Camera, RefreshCw, Sparkles, Image as ImageIcon } from 'lucide-react';
import {
  WARDROBE_CATEGORIES,
  SEASONS,
  OCCASIONS,
  STYLES,
  AVAILABILITY_STATUS,
} from '../constants/wardrobeConstants';
import { analyzeImageFile, removeImageBackground } from '../services/visionService';

export default function AddItemModal({ isOpen, onClose, onAddItem, prefilledData = null }) {
  const [originalImage, setOriginalImage] = useState(prefilledData?.imageUrl || null);
  const [cutoutImage, setCutoutImage] = useState(null);
  const [previewMode, setPreviewMode] = useState('cutout'); // 'original' | 'cutout'
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiDetected, setAiDetected] = useState(null);

  const [name, setName] = useState(prefilledData?.name || '');
  const [category, setCategory] = useState(prefilledData?.category || 'tops');
  const [subCategory, setSubCategory] = useState(prefilledData?.subCategory || 'Shirt / Blouse');
  const [color, setColor] = useState(prefilledData?.color || 'White');
  const [colorHex, setColorHex] = useState(prefilledData?.colorHex || '#FFFFFF');
  const [pattern, setPattern] = useState('Solid');
  const [brand, setBrand] = useState(prefilledData?.brand || 'COS');
  const [size, setSize] = useState('S');
  const [material, setMaterial] = useState(prefilledData?.material || 'Organic Cotton');
  const [style, setStyle] = useState('Minimalist Chic');
  const [selectedSeasons, setSelectedSeasons] = useState(['All-Season']);
  const [selectedOccasions, setSelectedOccasions] = useState(['Casual Outing', 'Formal Meeting']);
  const [rating, setRating] = useState(5);
  const [purchaseDate, setPurchaseDate] = useState(new Date().toISOString().split('T')[0]);
  const [price, setPrice] = useState(3500);
  const [status, setStatus] = useState('available');
  const [notes, setNotes] = useState('');

  const fileRef = useRef(null);
  const camRef = useRef(null);

  if (!isOpen) return null;

  const handleFile = async (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target.result;
      setOriginalImage(dataUrl);
      setIsAnalyzing(true);
      const [analysis, bgRemoved] = await Promise.all([
        analyzeImageFile(dataUrl),
        removeImageBackground(dataUrl),
      ]);
      setCutoutImage(bgRemoved);
      setPreviewMode('cutout');
      setAiDetected(analysis);
      setColor(analysis.dominantColor);
      setColorHex(analysis.colorHex);
      setCategory(analysis.category);
      if (analysis.suggestions?.material) setMaterial(analysis.suggestions.material);
      if (analysis.suggestions?.style) setStyle(analysis.suggestions.style);
      if (!name.trim()) setName(`${analysis.dominantColor} ${analysis.category}`);
      setIsAnalyzing(false);
    };
    reader.readAsDataURL(file);
  };

  const toggleArr = (arr, setArr, val) => {
    setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  const activeImage = previewMode === 'cutout' && cutoutImage ? cutoutImage : originalImage;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddItem({
      id: `item-${Date.now()}`,
      sku: `AVT-${category.slice(0, 3).toUpperCase()}-${String(Date.now()).slice(-2)}`,
      name: name.trim(),
      category,
      subCategory,
      imageUrl:
        activeImage ||
        'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800&auto=format&fit=crop&q=80',
      color,
      colorHex,
      pattern,
      brand: brand.trim() || 'Independent',
      size,
      material,
      style,
      season: selectedSeasons.length ? selectedSeasons : ['All-Season'],
      occasion: selectedOccasions.length ? selectedOccasions : ['Casual Outing'],
      rating: Number(rating),
      purchaseDate,
      price: Number(price) || 0,
      wearCount: 0,
      lastWorn: 'Never',
      status,
      declutterStatus: 'keep',
      condition: 'Excellent',
      declutterNotes: notes.trim(),
      tags: [category, style.toLowerCase()],
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="w-full max-w-3xl rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-[#18181B] shadow-2xl overflow-hidden animate-modal-in my-6">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-zinc-800 flex items-center justify-between bg-[#F9FAFB] dark:bg-zinc-900/60">
          <div>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-zinc-50">
              Add Garment to Wardrobe
            </h2>
            <p className="text-xs text-gray-500 dark:text-zinc-400">
              Upload a photo for AI attribute detection & background cutout, then review fields.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-zinc-200 hover:bg-gray-200/60 dark:hover:bg-zinc-800 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 max-h-[80vh] overflow-y-auto space-y-6 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Image Upload + Before/After Cutout Toggle */}
            <div className="md:col-span-5 space-y-3">
              {originalImage && cutoutImage && (
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-gray-500 dark:text-zinc-400">
                    Background Removal
                  </span>
                  <div className="inline-flex rounded-md border border-gray-200 dark:border-zinc-700 bg-[#F9FAFB] dark:bg-zinc-900 p-0.5 text-[11px] font-medium">
                    <button
                      type="button"
                      onClick={() => setPreviewMode('original')}
                      className={`px-2 py-0.5 rounded transition ${
                        previewMode === 'original'
                          ? 'bg-indigo-600 text-white'
                          : 'text-gray-600 dark:text-zinc-300'
                      }`}
                    >
                      Before
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMode('cutout')}
                      className={`px-2 py-0.5 rounded transition ${
                        previewMode === 'cutout'
                          ? 'bg-indigo-600 text-white'
                          : 'text-gray-600 dark:text-zinc-300'
                      }`}
                    >
                      After Cutout
                    </button>
                  </div>
                </div>
              )}

              <div
                className={`aspect-[4/5] rounded-lg border border-dashed border-gray-300 dark:border-zinc-700 overflow-hidden flex items-center justify-center relative ${
                  previewMode === 'cutout' && cutoutImage
                    ? 'bg-[radial-gradient(#d1d5db_1px,transparent_1px)] dark:bg-[radial-gradient(#3f3f46_1px,transparent_1px)] [background-size:12px_12px] bg-white dark:bg-zinc-950'
                    : 'bg-[#F9FAFB] dark:bg-zinc-900'
                }`}
              >
                {activeImage ? (
                  <>
                    <img
                      src={activeImage}
                      alt="Garment preview"
                      className={`w-full h-full ${
                        previewMode === 'cutout' && cutoutImage ? 'object-contain p-3' : 'object-cover'
                      }`}
                    />
                    {isAnalyzing && (
                      <div className="absolute inset-0 bg-black/55 flex flex-col items-center justify-center text-white gap-2">
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        <span className="text-xs font-medium">Removing background & tagging...</span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center p-4 space-y-2">
                    <ImageIcon className="w-7 h-7 text-gray-400 dark:text-zinc-500 mx-auto" />
                    <p className="font-medium text-gray-700 dark:text-zinc-300">
                      Upload garment photo
                    </p>
                    <p className="text-[11px] text-gray-500 dark:text-zinc-400">
                      JPG, PNG, or direct camera capture
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="h-8 px-3 rounded-lg border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-200 font-medium inline-flex items-center justify-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload</span>
                </button>

                <input
                  ref={camRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
                <button
                  type="button"
                  onClick={() => camRef.current?.click()}
                  className="h-8 px-3 rounded-lg border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-gray-50 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-200 font-medium inline-flex items-center justify-center gap-1.5"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Camera</span>
                </button>
              </div>

              {aiDetected && (
                <div className="p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Suggestions Applied ({aiDetected.confidence}%)</span>
                  </div>
                  <p className="text-[11px]">
                    Color: {aiDetected.dominantColor} · Category: {aiDetected.category}
                  </p>
                </div>
              )}
            </div>

            {/* Attributes */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                  Garment Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Crisp Poplin Oversized Shirt"
                  className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
                  >
                    {WARDROBE_CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                    Subtype
                  </label>
                  <input
                    type="text"
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                    Brand
                  </label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                    Size
                  </label>
                  <input
                    type="text"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                    Material
                  </label>
                  <input
                    type="text"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                    Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={colorHex}
                      onChange={(e) => setColorHex(e.target.value)}
                      className="w-9 h-9 rounded-lg border border-gray-200 dark:border-zinc-800 bg-transparent p-0.5 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="flex-1 h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                    Pattern
                  </label>
                  <select
                    value={pattern}
                    onChange={(e) => setPattern(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
                  >
                    <option value="Solid">Solid</option>
                    <option value="Striped">Striped</option>
                    <option value="Ribbed">Ribbed</option>
                    <option value="Floral / Motif">Floral / Motif</option>
                    <option value="Plaid / Check">Plaid / Check</option>
                    <option value="Zari Weave">Zari Weave</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                    Style
                  </label>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
                  >
                    {STYLES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
                  >
                    {Object.values(AVAILABILITY_STATUS).map((s) => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-zinc-800">
            <div>
              <span className="font-medium text-gray-700 dark:text-zinc-300 block mb-1.5">
                Seasons
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SEASONS.map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => toggleArr(selectedSeasons, setSelectedSeasons, s)}
                    className={`h-7 px-2.5 rounded-md text-[11px] font-medium border transition ${
                      selectedSeasons.includes(s)
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-[#F9FAFB] dark:bg-zinc-900 text-gray-600 dark:text-zinc-300 border-gray-200 dark:border-zinc-800'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="font-medium text-gray-700 dark:text-zinc-300 block mb-1.5">
                Occasions
              </span>
              <div className="flex flex-wrap gap-1.5">
                {OCCASIONS.map((o) => (
                  <button
                    type="button"
                    key={o}
                    onClick={() => toggleArr(selectedOccasions, setSelectedOccasions, o)}
                    className={`h-7 px-2.5 rounded-md text-[11px] font-medium border transition ${
                      selectedOccasions.includes(o)
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-[#F9FAFB] dark:bg-zinc-900 text-gray-600 dark:text-zinc-300 border-gray-200 dark:border-zinc-800'
                    }`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-200 dark:border-zinc-800">
            <div>
              <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                Price (₹)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
              />
            </div>
            <div>
              <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                Purchase Date
              </label>
              <input
                type="date"
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
              />
            </div>
            <div>
              <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
                Rating
              </label>
              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
              >
                <option value={5}>5 / 5 — Essential</option>
                <option value={4}>4 / 5 — Frequent</option>
                <option value={3}>3 / 5 — Standard</option>
                <option value={2}>2 / 5 — Occasional</option>
                <option value={1}>1 / 5 — Review</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-medium text-gray-700 dark:text-zinc-300 block mb-1">
              Fit / Care Notes
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional alteration or styling note"
              className="w-full h-9 px-3 rounded-lg border border-gray-200 dark:border-zinc-800 bg-[#F9FAFB] dark:bg-zinc-900 text-gray-900 dark:text-zinc-100 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-gray-200 dark:border-zinc-800">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-lg text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium"
            >
              Save to Wardrobe
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
