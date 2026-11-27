import { PlantCategory, SoilRecommendation } from '../types';

export interface CatalogPlant {
  id: string;
  name: string;
  scientificName: string;
  category: PlantCategory;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  sunlightHours: number;
  sunlightRequirements: string;
  wateringFrequency: number; // days
  waterRequirements: string;
  suitablePotSize: string;
  estimatedGrowingDays: number;
  estimatedGrowingDuration: string;
  imageUrl: string;
  description: string;
  growingInstructions: string[];
  recommendedSoil: string;
  bestSeason: string;
  companionPlants: string[];
  harvestSigns: string[];
}

export const CATALOG_PLANTS: CatalogPlant[] = [
  {
    id: 'plant-tomato',
    name: 'Cherry Tomato',
    scientificName: 'Solanum lycopersicum var. cerasiforme',
    category: 'Vegetables',
    difficulty: 'Easy',
    sunlightHours: 6,
    sunlightRequirements: 'Full Sun (6-8 hours daily)',
    wateringFrequency: 2,
    waterRequirements: 'Moderate - keep soil evenly moist, do not overwater',
    suitablePotSize: '12-14 inch depth (minimum 15-20L)',
    estimatedGrowingDays: 65,
    estimatedGrowingDuration: '60 - 75 days to first harvest',
    imageUrl: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80',
    description: 'Crisp, sweet, and highly productive cherry tomatoes perfect for sunny balconies, terraces, and backyard raised beds.',
    growingInstructions: [
      'Sow seeds 0.5 cm deep in a seedling tray with moist seed starter mix.',
      'Transplant into a 12+ inch container once 4-5 true leaves appear.',
      'Provide sturdy stake or cage support as the vine grows.',
      'Pinch out suckers (side shoots in leaf axils) to focus energy on fruit production.',
      'Water at the base of the plant to keep foliage dry and prevent fungal blight.'
    ],
    recommendedSoil: 'Rich potting soil with 40% garden soil, 30% vermicompost, 20% cocopeat, and 10% perlite.',
    bestSeason: 'Spring / Summer or Post-Monsoon in warm climates',
    companionPlants: ['Basil', 'Marigold', 'Mint'],
    harvestSigns: ['Deep, uniform red or orange color', 'Fruit gives slightly to gentle squeeze', 'Pulls away easily from the calyx stem']
  },
  {
    id: 'plant-mint',
    name: 'Spearmint (Pudina)',
    scientificName: 'Mentha spicata',
    category: 'Herbs',
    difficulty: 'Easy',
    sunlightHours: 4,
    sunlightRequirements: 'Partial Shade to Bright Indirect Sun (3-5 hours)',
    wateringFrequency: 1,
    waterRequirements: 'High moisture - prefers consistently damp soil with good drainage',
    suitablePotSize: '8-10 inch wide shallow pot',
    estimatedGrowingDays: 30,
    estimatedGrowingDuration: '25 - 35 days (prolific cut-and-come-again)',
    imageUrl: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=800&q=80',
    description: 'Refreshing aromatic herb that grows vigorously in containers, kitchen windowsills, and balconies. Ideal for beginner gardeners.',
    growingInstructions: [
      'Best grown from healthy stem cuttings placed in water for 5 days until roots emerge, or from seeds.',
      'Plant in a wide, shallow pot because mint has shallow horizontal runner roots.',
      'Keep soil consistently moist and avoid direct blazing midday sun.',
      'Harvest top leaves regularly to encourage bushy, dense foliage.'
    ],
    recommendedSoil: 'Moisture-retentive mix: 40% cocopeat, 30% garden soil, 30% compost.',
    bestSeason: 'Year-round in moderate climates, excels in Spring & Monsoons',
    companionPlants: ['Tomatoes', 'Cabbage'],
    harvestSigns: ['Vibrant deep green fragrant leaves', 'Harvest when stems reach 10-15 cm tall']
  },
  {
    id: 'plant-basil',
    name: 'Sweet Italian Basil',
    scientificName: 'Ocimum basilicum',
    category: 'Herbs',
    difficulty: 'Easy',
    sunlightHours: 5,
    sunlightRequirements: 'Full Sun to Bright Light (5-6 hours)',
    wateringFrequency: 2,
    waterRequirements: 'Moderate - water when the top 1 inch of soil feels dry',
    suitablePotSize: '8-10 inch pot',
    estimatedGrowingDays: 45,
    estimatedGrowingDuration: '40 - 50 days',
    imageUrl: 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?auto=format&fit=crop&w=800&q=80',
    description: 'Fragrant culinary staple essential for fresh pesto, pastas, and salads. Loves warm sun and repels garden pests naturally.',
    growingInstructions: [
      'Scatter seeds gently over moist potting mix and lightly press down.',
      'Place in warm sunny spot; germination takes 5-8 days.',
      'Pinch off flower buds immediately to prevent leaves from turning bitter.',
      'Harvest top clusters of leaves down to a pair of nodes to promote branching.'
    ],
    recommendedSoil: 'Well-draining, fertile mix: 35% compost, 35% garden soil, 30% perlite or sand.',
    bestSeason: 'Spring and Summer',
    companionPlants: ['Tomatoes', 'Peppers', 'Oregano'],
    harvestSigns: ['Lush broad aromatic green leaves at least 5-8 cm across']
  },
  {
    id: 'plant-chili',
    name: 'Green Chili Pepper',
    scientificName: 'Capsicum annuum',
    category: 'Vegetables',
    difficulty: 'Easy',
    sunlightHours: 6,
    sunlightRequirements: 'Full Sun (6+ hours of warm sunlight)',
    wateringFrequency: 3,
    waterRequirements: 'Low to Moderate - let topsoil dry slightly between waterings',
    suitablePotSize: '10-12 inch pot',
    estimatedGrowingDays: 70,
    estimatedGrowingDuration: '70 - 85 days',
    imageUrl: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=800&q=80',
    description: 'Essential kitchen plant producing abundant spicy peppers over multiple seasons. Thrives in balcony planters with strong sunlight.',
    growingInstructions: [
      'Sow seeds in seedling tray and keep warm and damp.',
      'Transplant into 10-12 inch pots once seedlings have 4-6 leaves.',
      'Feed with balanced organic compost tea or banana peel fertilizer during flowering.',
      'Allow soil to dry out slightly before watering to boost pepper pungency.'
    ],
    recommendedSoil: '40% loamy soil, 30% vermicompost, 20% cocopeat, 10% neem cake powder.',
    bestSeason: 'Spring through Autumn',
    companionPlants: ['Basil', 'Carrots', 'Onions'],
    harvestSigns: ['Firm, glossy green or fiery red chilies 6-10 cm long', 'Snaps crisply from plant stem']
  },
  {
    id: 'plant-spinach',
    name: 'Baby Leaf Spinach (Palak)',
    scientificName: 'Spinacia oleracea',
    category: 'Vegetables',
    difficulty: 'Easy',
    sunlightHours: 4,
    sunlightRequirements: 'Partial Shade / Mild Sun (3-5 hours)',
    wateringFrequency: 2,
    waterRequirements: 'Regular light watering to prevent bolting',
    suitablePotSize: '6-8 inch deep wide rectangular trough',
    estimatedGrowingDays: 35,
    estimatedGrowingDuration: '30 - 40 days',
    imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80',
    description: 'Fast-growing nutrient powerhouse packed with iron and vitamins. Super easy for beginner containers and cool balconies.',
    growingInstructions: [
      'Sow seeds directly 1 cm deep spaced 5 cm apart.',
      'Thin out young shoots for early microgreens.',
      'Keep soil consistently cool and moist.',
      'Harvest outer leaves continuously so the central core keeps producing.'
    ],
    recommendedSoil: 'Loose, nitrogen-rich organic mix: 50% compost/manure, 30% soil, 20% cocopeat.',
    bestSeason: 'Autumn, Winter & Early Spring',
    companionPlants: ['Strawberries', 'Peas', 'Radishes'],
    harvestSigns: ['Tender, dark green leaves 8-12 cm in length before flower stems develop']
  },
  {
    id: 'plant-coriander',
    name: 'Coriander / Cilantro (Dhaniya)',
    scientificName: 'Coriandrum sativum',
    category: 'Herbs',
    difficulty: 'Easy',
    sunlightHours: 4,
    sunlightRequirements: 'Morning Sun or Filtered Light (4 hours)',
    wateringFrequency: 2,
    waterRequirements: 'Moderate - mist gently to keep topsoil moist without waterlogging',
    suitablePotSize: '8 inch deep container or rectangular planter',
    estimatedGrowingDays: 40,
    estimatedGrowingDuration: '35 - 45 days',
    imageUrl: 'https://images.unsplash.com/photo-1589135233689-d561e1b12282?auto=format&fit=crop&w=800&q=80',
    description: 'Popular culinary herb renowned for its fresh citrusy aroma. Perfect for small spaces, kitchen windowsills, and balconies.',
    growingInstructions: [
      'Gently crush coriander seeds to split into two halves before sowing.',
      'Soak seeds in water overnight to accelerate germination.',
      'Sow evenly in wide container and cover with thin layer of compost.',
      'Keep under morning sun and harvest frequently from base.'
    ],
    recommendedSoil: 'Well-aerated sandy loam with 30% vermicompost and 30% cocopeat.',
    bestSeason: 'Mild weather, late Autumn to Spring',
    companionPlants: ['Mint', 'Anise', 'Dill'],
    harvestSigns: ['Feathery green leaves 15 cm high before flowering stalk shoots up']
  },
  {
    id: 'plant-marigold',
    name: 'French Marigold (Genda)',
    scientificName: 'Tagetes patula',
    category: 'Flowers',
    difficulty: 'Easy',
    sunlightHours: 6,
    sunlightRequirements: 'Full Sun (6 hours)',
    wateringFrequency: 3,
    waterRequirements: 'Low - drought tolerant once established',
    suitablePotSize: '8-10 inch pot',
    estimatedGrowingDays: 50,
    estimatedGrowingDuration: '45 - 55 days to full bloom',
    imageUrl: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=800&q=80',
    description: 'Golden-orange pollinator attractor that acts as a natural pest deterrent, keeping root nematodes and pests away from vegetables.',
    growingInstructions: [
      'Sow seeds lightly covered in moist potting mix.',
      'Keep in bright warm sunlight.',
      'Deadhead spent blooms regularly to trigger continuous flowering for months.',
      'Plant adjacent to tomatoes and chillies for companion pest protection.'
    ],
    recommendedSoil: 'Standard garden soil with 25% compost and good drainage.',
    bestSeason: 'All year round in tropical zones, spring/summer in temperate zones',
    companionPlants: ['Tomatoes', 'Peppers', 'Eggplant', 'Roses'],
    harvestSigns: ['Vibrant petals fully unfolded and radiant in morning sun']
  },
  {
    id: 'plant-strawberry',
    name: 'Container Strawberry',
    scientificName: 'Fragaria × ananassa',
    category: 'Fruits',
    difficulty: 'Moderate',
    sunlightHours: 6,
    sunlightRequirements: 'Full Sun (6-8 hours daily)',
    wateringFrequency: 2,
    waterRequirements: 'Moderate - keep crown above soil, water around base',
    suitablePotSize: '10-12 inch hanging basket or strawberry tower',
    estimatedGrowingDays: 85,
    estimatedGrowingDuration: '80 - 90 days',
    imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=800&q=80',
    description: 'Delicious juicy berries that drape beautifully from hanging planters and balcony railings.',
    growingInstructions: [
      'Plant runners with the crown set level with soil surface (never buried).',
      'Mulch soil with dry straw or cocopeat to keep berries off damp earth.',
      'Feed with potassium-rich organic fertilizer once flower buds form.',
      'Shield developing red berries from birds with fine netting.'
    ],
    recommendedSoil: 'Slightly acidic (pH 5.8-6.2), rich in compost and well-draining perlite.',
    bestSeason: 'Autumn planting for Spring/Summer harvest',
    companionPlants: ['Spinach', 'Borage', 'Thyme'],
    harvestSigns: ['Entire berry turns bright glossy red with no green/white shoulders']
  }
];

export const SOIL_RECIPES: Record<string, SoilRecommendation> = {
  Vegetables: {
    soilMixName: 'Nutrient-Dense Vegetable Potting Mix',
    proportions: [
      { component: 'Garden Loam / Topsoil', percentage: 40, description: 'Provides structural body, beneficial native microbes, and mineral foundation.' },
      { component: 'Aged Vermicompost or Cow Manure', percentage: 30, description: 'Delivers slow-release nitrogen, phosphorus, and essential micronutrients.' },
      { component: 'Cocopeat / Peat Moss', percentage: 20, description: 'Holds optimum moisture and keeps root zone spongy and cool.' },
      { component: 'Perlite or Coarse Sand', percentage: 10, description: 'Prevents compaction and ensures rapid excess water drainage.' }
    ],
    phRange: '6.0 – 6.8 (Slightly Acidic to Neutral)',
    drainage: 'High drainage with good water retention capacity',
    organicFertilizers: [
      { name: 'Vermicompost (Worm Castings)', frequency: 'Every 21 days', benefit: 'Boosts plant immunity, foliage vigor, and microbial soil biology.', application: 'Top-dress 2-3 tablespoons per pot and gently work into upper soil.' },
      { name: 'Neem Cake Powder', frequency: 'Monthly', benefit: 'Prevents soil-borne nematodes, white grubs, and root rot diseases.', application: 'Mix 1 tablespoon in soil around root periphery.' },
      { name: 'Fermented Banana Peel Tea', frequency: 'Every 14 days during flowering', benefit: 'Rich in soluble Potassium (K) to accelerate flower and fruit set.', application: 'Dilute 1:5 with fresh water and drench roots.' },
      { name: 'Crushed Eggshell Powder', frequency: 'Every 30 days', benefit: 'Provides organic calcium to prevent Blossom End Rot in tomatoes/peppers.', application: 'Sprinkle 1 tsp around base of plant.' }
    ],
    compostingTips: [
      'Maintain 2 parts brown carbon material (dry leaves, shredded cardboard) to 1 part green nitrogen (kitchen scraps, coffee grounds).',
      'Turn the compost heap weekly to supply oxygen for aerobic bacterial breakdown.',
      'Never add meat, dairy, diseased foliage, or pet waste to home garden compost.'
    ],
    pestPrevention: [
      'Spray organic cold-pressed Neem Oil (5ml + 2 drops organic soap per 1 liter water) every 10-14 days as preventative shield.',
      'Encourage ladybugs, hoverflies, and predatory mites that feed on aphids.',
      'Intercrop with companion flowers like French Marigolds to repel root-knot nematodes.'
    ]
  },
  Herbs: {
    soilMixName: 'Mediterranean Aerated Herb Mix',
    proportions: [
      { component: 'Standard Potting Soil', percentage: 35, description: 'Balanced base for root stability.' },
      { component: 'Vermicompost', percentage: 25, description: 'Gentle nutrition without causing leggy aroma-less growth.' },
      { component: 'Perlite / Pumice / Coarse Grit', percentage: 25, description: 'Vital for fast drainage required by Mediterranean herbs.' },
      { component: 'Cocopeat', percentage: 15, description: 'Light moisture retention.' }
    ],
    phRange: '6.5 – 7.5 (Neutral to Mildly Alkaline)',
    drainage: 'Very High - herbs dislike "wet feet" and root rot',
    organicFertilizers: [
      { name: 'Diluted Seaweed Extract', frequency: 'Every 30 days', benefit: 'Enhances essential oil concentration and drought tolerance.', application: 'Foliar spray early in the morning.' },
      { name: 'Compost Top Dressing', frequency: 'Every 45 days', benefit: 'Keeps soil living without over-fertilizing foliage.', application: '1-2 tablespoons around perimeter.' }
    ],
    compostingTips: [
      'Herbs generally thrive in leaner soils; avoid overly nitrogenous fresh manures which diminish fragrance.'
    ],
    pestPrevention: [
      'Herbs naturally deter most garden pests with their aromatic essential oils.',
      'Inspect underside of leaves occasionally for spider mites in hot dry weather; mist occasionally.'
    ]
  },
  Fruits: {
    soilMixName: 'Fruiting Container Substrate',
    proportions: [
      { component: 'Organic Rich Garden Soil', percentage: 40, description: 'Solid mineral substrate.' },
      { component: 'Composted Cow Manure / Vermicompost', percentage: 30, description: 'High organic matter for flower and fruit development.' },
      { component: 'Cocopeat', percentage: 20, description: 'Maintains consistent hydration.' },
      { component: 'Perlite & Bone Meal', percentage: 10, description: 'Drainage and long-lasting natural phosphorus.' }
    ],
    phRange: '5.8 – 6.5 (Slightly Acidic)',
    drainage: 'Medium-High',
    organicFertilizers: [
      { name: 'Steamed Bone Meal or Rock Phosphate', frequency: 'At planting & every 60 days', benefit: 'Supplies slow-release phosphorus for heavy flowering and root strength.', application: 'Mix 2 tablespoons deep in planting hole.' },
      { name: 'Wood Ash / Potassium Sulphate', frequency: 'Monthly during fruiting', benefit: 'Sweetens fruits and speeds fruit ripening.', application: 'Light dusting on soil surface.' }
    ],
    compostingTips: [
      'Incorporate crushed fruit peels (citrus in moderation, banana) to enrich organic potash.'
    ],
    pestPrevention: [
      'Use yellow sticky traps to capture whiteflies and fruit flies.',
      'Tie fine breathable organza bags over developing fruit clusters to prevent fruit-borer insects.'
    ]
  },
  Flowers: {
    soilMixName: 'Floral Bloom Potting Formula',
    proportions: [
      { component: 'Garden Soil', percentage: 40, description: 'Base matrix.' },
      { component: 'Leaf Compost', percentage: 30, description: 'Rich humus that encourages vibrant pigment formation.' },
      { component: 'Cocopeat', percentage: 20, description: 'Even root moisture.' },
      { component: 'Perlite', percentage: 10, description: 'Prevents compaction in pots.' }
    ],
    phRange: '6.0 – 7.0',
    drainage: 'High',
    organicFertilizers: [
      { name: 'Mustard Cake Liquid Manure', frequency: 'Every 15 days', benefit: 'Traditional bio-fertilizer that produces huge, vivid blossoms.', application: 'Ferment cake in water for 4 days, dilute 1:10 and water soil.' },
      { name: 'Epsom Salt (Magnesium Sulfate)', frequency: 'Monthly', benefit: 'Increases chlorophyll production and blooms bushiness.', application: 'Dissolve 1 tsp in 1 liter water and spray foliage.' }
    ],
    compostingTips: [
      'Add spent flower cuttings and green leaves to the compost bin to cycle nutrients.'
    ],
    pestPrevention: [
      'Inspect flower buds for thrips and aphids; wash away with gentle water stream.'
    ]
  }
};
