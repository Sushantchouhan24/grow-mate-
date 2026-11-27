import React, { useState } from 'react';
import { 
  Layers, 
  Sparkles, 
  Droplets, 
  ShieldCheck, 
  AlertTriangle, 
  Info, 
  HelpCircle, 
  Check, 
  CheckCircle2,
  Bug,
  BookOpen
} from 'lucide-react';
import { SOIL_RECIPES } from '../data/plantCatalog';
import { SoilRecommendation } from '../types';

export const SoilAssistant: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Vegetables');
  const activeRecipe: SoilRecommendation = SOIL_RECIPES[selectedCategory] || SOIL_RECIPES['Vegetables'];

  const categories = ['Vegetables', 'Herbs', 'Fruits', 'Flowers'];

  const nutrientGuides = [
    {
      nutrient: 'Nitrogen (N)',
      role: 'Leaf & stem growth, deep green color',
      deficiency: 'Older lower leaves turn pale yellow uniformly, stunted slow growth.',
      organicSources: 'Vermicompost, aged manure, coffee grounds, diluted fish emulsion.'
    },
    {
      nutrient: 'Phosphorus (P)',
      role: 'Root development, early blooming, seed setting',
      deficiency: 'Leaves turn dark dull green or purplish on undersides, delayed flowering.',
      organicSources: 'Steamed bone meal, rock phosphate, banana peel tea.'
    },
    {
      nutrient: 'Potassium (K)',
      role: 'Fruit sizing, flavor sweetness, disease resistance',
      deficiency: 'Brown scorched leaf margins, curling edges, weak drooping stems.',
      organicSources: 'Wood ash (sparingly), fermented banana peel liquid, kelp meal.'
    },
    {
      nutrient: 'Calcium (Ca)',
      role: 'Cell wall rigidity, fruit integrity',
      deficiency: 'Blossom end rot in tomatoes/peppers (black bottom rot), curled new leaves.',
      organicSources: 'Finely crushed eggshell powder steeped in vinegar, agricultural gypsum.'
    },
    {
      nutrient: 'Magnesium (Mg)',
      role: 'Core of chlorophyll molecule for photosynthesis',
      deficiency: 'Interveinal chlorosis (yellowing between leaf veins while veins stay green).',
      organicSources: 'Epsom salt (1 tsp dissolved in 1 liter water as foliar spray).'
    }
  ];

  return (
    <div className="space-y-8 pb-16 animate-in fade-in duration-300 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-forest text-white shadow-xl space-y-1">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-leaf/30 text-leaf-light text-xs font-semibold backdrop-blur-sm">
          <Layers className="w-3.5 h-3.5" />
          <span>Living Soil Science</span>
        </div>
        <h1 className="font-serif text-3xl font-bold tracking-tight">Soil & Organic Fertilizer Assistant</h1>
        <p className="text-sage/80 text-xs sm:text-sm max-w-2xl">
          Healthy living soil is the cornerstone of organic gardening. Learn potting soil formulas, vermicomposting, homemade bio-fertilizers, and deficiency cures.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 bg-white p-2.5 rounded-2xl border border-sage/80 shadow-sm overflow-x-auto">
        <span className="text-xs font-bold text-bark uppercase tracking-wider px-3 hidden sm:inline">
          Plant Category:
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-forest text-white shadow-sm'
                : 'text-bark hover:bg-sage/40'
            }`}
          >
            {cat} Potting Mix
          </button>
        ))}
      </div>

      {/* Recommended Soil Mixture Formula */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sage/80 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-sage/40 gap-2">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-leaf">Master Recipe</span>
            <h2 className="font-serif text-2xl font-bold text-forest mt-0.5">{activeRecipe.soilMixName}</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-sage text-forest">
              Ideal pH: {activeRecipe.phRange}
            </span>
          </div>
        </div>

        {/* Visual Proportions Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-bark">
            <span>Soil Proportion Blueprint</span>
            <span>100% Balanced Organic Matrix</span>
          </div>
          <div className="h-5 rounded-xl overflow-hidden flex shadow-inner">
            {activeRecipe.proportions.map((item, idx) => {
              const bgColors = ['bg-[#174C35]', 'bg-[#5B9B59]', 'bg-[#8FBC8F]', 'bg-[#D2B48C]'];
              return (
                <div
                  key={idx}
                  style={{ width: `${item.percentage}%` }}
                  className={`${bgColors[idx % bgColors.length]} transition-all flex items-center justify-center text-[10px] font-bold text-white truncate px-1`}
                  title={`${item.component}: ${item.percentage}%`}
                >
                  {item.percentage}%
                </div>
              );
            })}
          </div>
        </div>

        {/* Breakdown Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeRecipe.proportions.map((prop, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-[#FAF9F3] border border-sage/60 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-serif text-xl font-bold text-leaf-dark">{prop.percentage}%</span>
                <span className="text-[10px] font-bold uppercase text-bark-muted">Component {idx + 1}</span>
              </div>
              <h4 className="font-serif text-sm font-bold text-forest leading-snug">{prop.component}</h4>
              <p className="text-xs text-bark-muted leading-relaxed">{prop.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Organic Fertilizers & Homemade Recipes */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sage/80 shadow-sm space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-sage/40">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <h2 className="font-serif text-xl font-bold text-forest">Organic Fertilizers & Application Methods</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeRecipe.organicFertilizers.map((fert, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#FAF9F3] border border-sage/60 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-serif text-base font-bold text-forest">{fert.name}</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-leaf/20 text-leaf-dark whitespace-nowrap">
                  {fert.frequency}
                </span>
              </div>
              <p className="text-xs text-bark-muted leading-relaxed">
                <strong className="text-forest font-semibold">Benefit:</strong> {fert.benefit}
              </p>
              <div className="p-3 rounded-xl bg-white border border-sage/60 text-xs text-bark leading-relaxed">
                <strong className="text-forest font-semibold">How to Apply:</strong> {fert.application}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nutrient Deficiency Identification Guide (Section 12 requirement) */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-sage/80 shadow-sm space-y-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-sage/40">
          <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif text-xl font-bold text-forest">Plant Nutrient Deficiency Diagnostic Table</h2>
            <p className="text-xs text-bark-muted mt-0.5">Quickly identify what your leaves are signaling</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-sage text-forest font-bold uppercase tracking-wider text-[11px] bg-cream/50">
                <th className="py-3 px-4">Nutrient</th>
                <th className="py-3 px-4">Core Function</th>
                <th className="py-3 px-4">Visible Deficiency Symptoms</th>
                <th className="py-3 px-4">Organic Home Cure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage/40">
              {nutrientGuides.map((guide, i) => (
                <tr key={i} className="hover:bg-cream/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-forest whitespace-nowrap">{guide.nutrient}</td>
                  <td className="py-3.5 px-4 text-bark-muted">{guide.role}</td>
                  <td className="py-3.5 px-4 text-amber-900 font-medium">{guide.deficiency}</td>
                  <td className="py-3.5 px-4 text-leaf-dark font-semibold">{guide.organicSources}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Composting & Pest Prevention Rules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-3xl border border-sage/80 shadow-sm space-y-4">
          <h3 className="font-serif text-lg font-bold text-forest flex items-center gap-2">
            <Layers className="w-5 h-5 text-leaf" />
            <span>Compost vs Vermicompost Rules</span>
          </h3>
          <ul className="space-y-2 text-xs text-bark-muted">
            {activeRecipe.compostingTips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-leaf shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-sage/80 shadow-sm space-y-4">
          <h3 className="font-serif text-lg font-bold text-forest flex items-center gap-2">
            <Bug className="w-5 h-5 text-amber-600" />
            <span>Organic Pest Prevention</span>
          </h3>
          <ul className="space-y-2 text-xs text-bark-muted">
            {activeRecipe.pestPrevention.map((pest, i) => (
              <li key={i} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-leaf shrink-0 mt-0.5" />
                <span>{pest}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
