import { WeatherData, OutfitModel, OutfitItem } from '../types';

const BASE = import.meta.env.BASE_URL;

const IMAGES = {
  heroTrench: `${BASE}outfits/heroTrench.jpg`,
  trenchItem: `${BASE}outfits/trenchItem.jpg`,
  sunglassesItem: `${BASE}outfits/sunglassesItem.jpg`,
  bootsItem: `${BASE}outfits/bootsItem.jpg`,
  heroSunny: `${BASE}outfits/heroSunny.png`,
  linenShirt: `${BASE}outfits/linenShirt.png`,
  khakiShorts: `${BASE}outfits/khakiShorts.png`,
  sandals: `${BASE}outfits/sandals.png`,
  strawHat: `${BASE}outfits/strawHat.png`
};

export function getOutfitSuggestions(weather: WeatherData, style: 'Casual' | 'Formal' | 'Sporty' | 'Smart Casual' | 'Rainy Day Casual' | 'Sporty Active'): OutfitModel {
  const items: OutfitItem[] = [];
  const { temperature: temp, precipitationProbability: rain, uvIndex, windSpeed } = weather;

  let title = '';
  let description = '';
  let heroImage: string | undefined;

  const isRaining = rain > 50 || style === 'Rainy Day Casual';
  const isWindy = windSpeed > 25; // >25 km/h is noticeably windy

  // Match the reference image context for "Brisk & Breezy" around 18-24 temps if possible just force the text when it fits
  if (temp >= 10 && temp < 25 && style === 'Casual' && !isRaining && !isWindy) {
    title = 'The Urban Breezeweather';
    description = 'Light layering is key today. The trench provides wind protection without overheating during the afternoon peak.';
    heroImage = IMAGES.heroTrench;
    items.push({ id: 'trench', name: 'Light Trench', type: 'Outerwear', reason: 'Essential layer', icon: 'apparel', imageUrl: IMAGES.trenchItem });
    items.push({ id: 'sunglasses', name: 'UV Sunglasses', type: 'Accessory', reason: `UV Index: Mod`, icon: 'sunglasses', imageUrl: IMAGES.sunglassesItem });
    items.push({ id: 'boots', name: 'Ankle Boots', type: 'Shoes', reason: 'Comfortable', icon: 'snowshoeing', imageUrl: IMAGES.bootsItem });
    items.push({ id: 'tshirt', name: 'Basic Tee', type: 'Top', reason: 'Base layer', icon: 'apparel' });
    items.push({ id: 'jeans', name: 'Straight-leg Jeans', type: 'Bottom', reason: 'Casual classic', icon: 'apparel' });
  } else if (temp < 10) {
    title = 'Winter Layering Essential';
    description = "It's freezing outside. Protect yourself with heavy layers, a thick coat, and winter accessories.";
    items.push({ id: 'coat', name: 'Heavy Coat', type: 'Outerwear', reason: 'Essential for freezing temperatures', icon: 'ac_unit' });
    
    if (style === 'Casual') {
      items.push({ id: 'sweater', name: 'Chunky Wool Sweater', type: 'Top', reason: 'Retains body heat', icon: 'apparel' });
      items.push({ id: 'long-henley', name: 'Long-Sleeve Henley', type: 'Top', reason: 'Extra base layer', icon: 'apparel' });
      items.push({ id: 'heavy-jeans', name: 'Heavy Denim or Corduroy', type: 'Bottom', reason: 'Block the chill', icon: 'apparel' });
      items.push({ id: 'beanie', name: 'Knit Beanie', type: 'Accessory', reason: 'Keep head warm', icon: 'face' });
      items.push({ id: 'casual-gloves', name: 'Knit Gloves', type: 'Accessory', reason: 'Basic warm hands', icon: 'front_hand' });
      items.push({ id: 'boots', name: isRaining ? 'Waterproof Winter Boots' : 'Insulated Winter Boots', type: 'Shoes', reason: isRaining ? 'Keep feet warm and dry' : 'Warm and insulated', icon: 'snowshoeing' });
      items.push({ id: 'warm-socks', name: 'Wool Socks', type: 'Accessory', reason: 'Extra foot warmth', icon: 'layers' });
    } else if (style === 'Formal') {
      items.push({ id: 'overcoat', name: 'Wool Overcoat', type: 'Outerwear', reason: 'Elegant and warm', icon: 'apparel' });
      items.push({ id: 'tailored-suit', name: 'Tailored Wool Suit', type: 'Outfit', reason: 'Professional winter wear', icon: 'apparel' });
      items.push({ id: 'scarf', name: 'Cashmere Scarf', type: 'Accessory', reason: 'Premium neck protection', icon: 'dry_cleaning' });
      items.push({ id: 'leather-gloves', name: 'Leather Gloves', type: 'Accessory', reason: 'Sophisticated hand warmth', icon: 'front_hand' });
      items.push({ id: 'formal-umbrella', name: 'Classic Umbrella', type: 'Accessory', reason: 'Elegant weather protection', icon: 'umbrella' });
      items.push({ id: 'formal-boots', name: 'Dress Boots', type: 'Shoes', reason: isRaining ? 'Better than oxfords in snow/rain' : 'Sharp winter footwear', icon: 'snowshoeing' });
    } else if (style === 'Smart Casual') {
      items.push({ id: 'peacoat', name: 'Navy Peacoat', type: 'Outerwear', reason: 'Classic smart winter layer', icon: 'apparel' });
      items.push({ id: 'turtleneck', name: 'Merino Turtleneck', type: 'Top', reason: 'Sophisticated warmth', icon: 'apparel' });
      items.push({ id: 'wool-trousers', name: 'Wool Trousers', type: 'Bottom', reason: 'Textured smart bottoms', icon: 'apparel' });
      items.push({ id: 'smart-scarf', name: 'Patterned Wool Scarf', type: 'Accessory', reason: 'Stylish warmth', icon: 'dry_cleaning' });
      items.push({ id: 'chelsea', name: 'Leather Chelsea Boots', type: 'Shoes', reason: 'Versatile winter footwear', icon: 'snowshoeing' });
      items.push({ id: 'leather-belt', name: 'Leather Belt', type: 'Accessory', reason: 'Ties the look together', icon: 'apparel' });
    } else if (style === 'Rainy Day Casual') {
      items.push({ id: 'heavy-raincoat', name: 'Insulated Waterproof Parka', type: 'Outerwear', reason: 'Waterproof and extremely warm', icon: 'dry_cleaning' });
      items.push({ id: 'flannel', name: 'Flannel Shirt', type: 'Top', reason: 'Cozy mid-layer', icon: 'apparel' });
      items.push({ id: 'waterproof-pants', name: 'Water-Resistant Pants', type: 'Bottom', reason: 'Stay dry in cold rain', icon: 'apparel' });
      items.push({ id: 'rain-boots', name: 'Thermal Rain Boots', type: 'Shoes', reason: 'Navigate icy puddles safely', icon: 'snowshoeing' });
      items.push({ id: 'waterproof-beanie', name: 'Waterproof Beanie', type: 'Accessory', reason: 'Dry head warmth', icon: 'face' });
      items.push({ id: 'water-gloves', name: 'Neo-Fleece Gloves', type: 'Accessory', reason: 'Warm even if wet', icon: 'front_hand' });
    } else { // Sporty or Sporty Active
      items.push({ id: 'jacket', name: 'Puffer Jacket', type: 'Outerwear', reason: 'Maximum insulation', icon: 'apparel' });
      items.push({ id: 'thermals', name: 'Thermal Base Layer', type: 'Underwear', reason: 'Traps heat during activity', icon: 'layers' });
      items.push({ id: 'fleece-joggers', name: 'Fleece-Lined Joggers', type: 'Bottom', reason: 'Active winter mobility', icon: 'apparel' });
      items.push({ id: 'trail-shoes', name: 'Trail Running Shoes', type: 'Shoes', reason: 'Extra grip for winter conditions', icon: 'snowshoeing' });
      items.push({ id: 'sport-gloves', name: 'Tech Sport Gloves', type: 'Accessory', reason: 'Touchscreen friendly warmth', icon: 'front_hand' });
      items.push({ id: 'neck-gaiter', name: 'Thermal Neck Gaiter', type: 'Accessory', reason: 'Wind protection for face & neck', icon: 'dry_cleaning' });
      items.push({ id: 'sport-beanie', name: 'Moisture-Wicking Beanie', type: 'Accessory', reason: 'Retains heat, drops sweat', icon: 'face' });
    }
  } else if (temp >= 10 && temp < 18) {
    title = 'Brisk & Breezy';
    description = 'Cool weather requires a versatile jacket. Layer lightly so you can adjust comfortably throughout the day.';
    
    if (style === 'Casual') {
      items.push({ id: 'jacket', name: isRaining ? 'Rain Jacket' : 'Denim or Leather Jacket', type: 'Outerwear', reason: isRaining ? 'Waterproof outer layer' : 'Perfect for cool breezes', icon: 'dry_cleaning' });
      items.push({ id: 'overshirt', name: 'Flannel Overshirt', type: 'Top', reason: 'Warm mid-layer', icon: 'apparel' });
      items.push({ id: 'graphic-tee', name: 'Long-Sleeve Graphic Tee', type: 'Top', reason: 'Casual personality', icon: 'apparel' });
      items.push({ id: 'jeans', name: 'Classic Jeans', type: 'Bottom', reason: 'Comfortable & durable', icon: 'apparel' });
      items.push({ id: 'sneakers', name: 'Everyday Sneakers', type: 'Shoes', reason: 'Walking comfort', icon: 'ice_skating' });
      items.push({ id: 'backpack', name: 'Daypack', type: 'Accessory', reason: 'Carry your extra layers', icon: 'backpack' });
      items.push({ id: 'cap', name: 'Baseball Cap', type: 'Accessory', reason: 'Casual headwear', icon: 'face' });
    } else if (style === 'Formal') {
      items.push({ id: 'trench', name: 'Light Trench Coat', type: 'Outerwear', reason: 'Wind protection and style', icon: 'apparel' });
      items.push({ id: 'oxford-shirt', name: 'Oxford Dress Shirt', type: 'Top', reason: 'Crisp base', icon: 'apparel' });
      items.push({ id: 'tie', name: 'Silk Tie', type: 'Accessory', reason: 'Formal completeness', icon: 'apparel' });
      items.push({ id: 'trousers', name: 'Dress Trousers', type: 'Bottom', reason: 'Smart appeal', icon: 'apparel' });
      items.push({ id: 'dress-shoes', name: 'Oxfords or Derbies', type: 'Shoes', reason: 'Classic formal footwear', icon: 'snowshoeing' });
      items.push({ id: 'briefcase', name: 'Leather Briefcase', type: 'Accessory', reason: 'Professional carry', icon: 'work' });
      items.push({ id: 'fedora', name: 'Felt Hat', type: 'Accessory', reason: 'Classic headwear', icon: 'face' });
    } else if (style === 'Smart Casual') {
      items.push({ id: 'harrington', name: 'Harrington Jacket', type: 'Outerwear', reason: 'Sharp but relaxed layer', icon: 'dry_cleaning' });
      items.push({ id: 'merino-sweater', name: 'Light Merino Sweater', type: 'Top', reason: 'Breathable mid-layer', icon: 'apparel' });
      items.push({ id: 'button-down', name: 'Button-Down Shirt', type: 'Top', reason: 'Worn under sweater', icon: 'apparel' });
      items.push({ id: 'cardigan', name: 'Chunky Cardigan', type: 'Top', reason: 'Comfortable outer or mid', icon: 'apparel' });
      items.push({ id: 'chinos', name: 'Dark Chinos', type: 'Bottom', reason: 'Elevated casual look', icon: 'apparel' });
      items.push({ id: 'chukkas', name: 'Suede Chukkas', type: 'Shoes', reason: 'Smart midpoint shoes', icon: 'ice_skating' });
      items.push({ id: 'nice-belt', name: 'Matching Leather Belt', type: 'Accessory', reason: 'Coordination', icon: 'apparel' });
    } else if (style === 'Rainy Day Casual') {
      items.push({ id: 'waterproof-jacket', name: 'Waterproof Shell', type: 'Outerwear', reason: 'Keep dry without overheating', icon: 'dry_cleaning' });
      items.push({ id: 'long-sleeve', name: 'Long-Sleeve Top', type: 'Top', reason: 'Appropriate mid-layer', icon: 'apparel' });
      items.push({ id: 'waterproof-pants', name: 'Water-Resistant Cargo Pants', type: 'Bottom', reason: 'Dry commutes and utility', icon: 'apparel' });
      items.push({ id: 'rain-shoes', name: 'Waterproof Shoes', type: 'Shoes', reason: 'Puddle protection', icon: 'snowshoeing' });
      items.push({ id: 'crossbody', name: 'Water-Resistant Crossbody', type: 'Accessory', reason: 'Keep essentials dry', icon: 'backpack' });
      items.push({ id: 'umbrella-compact', name: 'Sturdy Compact Umbrella', type: 'Accessory', reason: 'Easy to carry', icon: 'umbrella' });
    } else { // Sporty or Sporty Active
      items.push({ id: 'windbreaker', name: isRaining ? 'Gore-Tex Shell' : 'Windbreaker', type: 'Outerwear', reason: 'Lightweight protection', icon: 'apparel' });
      items.push({ id: 'performance-longsleeve', name: 'Performance Long-Sleeve', type: 'Top', reason: 'Regulate temp', icon: 'apparel' });
      items.push({ id: 'compression-tights', name: 'Compression Tights', type: 'Underwear', reason: 'Wear under shorts', icon: 'layers' });
      items.push({ id: 'joggers', name: 'Athletic Joggers', type: 'Bottom', reason: 'Mobility and warmth', icon: 'apparel' });
      items.push({ id: 'running-shoes', name: 'Running Shoes', type: 'Shoes', reason: 'Maximum cushion', icon: 'ice_skating' });
      items.push({ id: 'gym-bag', name: 'Duffel Bag', type: 'Accessory', reason: 'Sporty carry', icon: 'backpack' });
      items.push({ id: 'ankle-socks', name: 'Athletic Ankle Socks', type: 'Accessory', reason: 'Breathable footwear base', icon: 'layers' });
    }
  } else if (temp >= 18 && temp < 25) {
    title = 'Mild & Pleasant';
    description = 'Perfect weather for a simple, breathable outfit. No heavy outerwear needed right now.';
    
    if (style === 'Casual') {
      items.push({ id: 'denim-jacket', name: 'Light Denim Jacket', type: 'Outerwear', reason: 'Just in case', icon: 'dry_cleaning' });
      items.push({ id: 'tshirt', name: 'Cotton T-Shirt', type: 'Top', reason: 'Breathable comfort', icon: 'apparel' });
      items.push({ id: 'light-jeans', name: 'Light Jeans or Chino Shorts', type: 'Bottom', reason: 'Relaxed bottom', icon: 'apparel' });
      items.push({ id: 'sneakers', name: 'Canvas Sneakers', type: 'Shoes', reason: 'Lightweight', icon: 'ice_skating' });
      items.push({ id: 'tote', name: 'Canvas Tote Bag', type: 'Accessory', reason: 'Easy carry', icon: 'backpack' });
      items.push({ id: 'cap', name: 'Classic Cap', type: 'Accessory', reason: 'Sun shade', icon: 'face' });
    } else if (style === 'Formal') {
      items.push({ id: 'shirt', name: 'Crisp Button-up Shirt', type: 'Top', reason: 'Professional & clean', icon: 'apparel' });
      items.push({ id: 'light-trousers', name: 'Lightweight Dress Trousers', type: 'Bottom', reason: 'Breathable formal', icon: 'apparel' });
      items.push({ id: 'shoes', name: 'Leather Loafers', type: 'Shoes', reason: 'Breathable formal wear', icon: 'ice_skating' });
      items.push({ id: 'linen-tie', name: 'Linen Tie', type: 'Accessory', reason: 'Summer texture', icon: 'apparel' });
      items.push({ id: 'dress-watch', name: 'Dress Watch', type: 'Accessory', reason: 'Elegant detail', icon: 'watch' });
    } else if (style === 'Smart Casual') {
      items.push({ id: 'polo', name: 'Knit Polo', type: 'Top', reason: 'Refined standard', icon: 'apparel' });
      items.push({ id: 'slim-chinos', name: 'Slim-fit Chinos', type: 'Bottom', reason: 'Tailored casual', icon: 'apparel' });
      items.push({ id: 'loafers', name: 'Suede Loafers', type: 'Shoes', reason: 'Comfort with class', icon: 'ice_skating' });
      items.push({ id: 'loafer-socks', name: 'No-Show Socks', type: 'Accessory', reason: 'Clean ankle look', icon: 'layers' });
      items.push({ id: 'woven-belt', name: 'Woven Belt', type: 'Accessory', reason: 'Relaxed smart accessory', icon: 'apparel' });
    } else if (style === 'Rainy Day Casual') {
      items.push({ id: 'light-waterproof-jacket', name: 'Lightweight Waterproof Jacket', type: 'Outerwear', reason: 'Protection from showers', icon: 'dry_cleaning' });
      items.push({ id: 'light-tee', name: 'Light T-Shirt', type: 'Top', reason: 'Keep cool under jacket', icon: 'apparel' });
      items.push({ id: 'quick-dry-pants', name: 'Quick-Dry Pants', type: 'Bottom', reason: 'Dries fast if caught in rain', icon: 'apparel' });
      items.push({ id: 'water-friendly-shoes', name: 'Water-Resistant Sneakers', type: 'Shoes', reason: 'Keep feet comfortable', icon: 'snowshoeing' });
      items.push({ id: 'rain-hat', name: 'Bucket Hat', type: 'Accessory', reason: 'Keep rain off face', icon: 'face' });
    } else { // Sporty or Sporty Active
      items.push({ id: 'techshirt', name: 'Moisture-Wicking Top', type: 'Top', reason: 'Stays dry', icon: 'apparel' });
      items.push({ id: 'shorts', name: 'Athletic Shorts', type: 'Bottom', reason: 'Maximum airflow', icon: 'apparel' });
      items.push({ id: 'breathable-runners', name: 'Breathable Running Shoes', type: 'Shoes', reason: 'Cool feet', icon: 'ice_skating' });
      items.push({ id: 'sunglasses-sport', name: 'Sport Sunglasses', type: 'Accessory', reason: 'Active eye protection', icon: 'sunglasses' });
      items.push({ id: 'sports-cap', name: 'Sports Cap', type: 'Accessory', reason: 'Keep sun out of eyes', icon: 'face' });
      items.push({ id: 'sweatbands', name: 'Sweatbands', type: 'Accessory', reason: 'Manage perspiration', icon: 'fitness_center' });
      if (isWindy || isRaining) items.push({ id: 'light-running-jacket', name: 'Light Running Jacket', type: 'Outerwear', reason: 'Protection from elements', icon: 'dry_cleaning' });
    }
  } else {
    title = 'Hot & Sunny';
    description = 'Keep it light and breathable. Focus on staying cool and protecting your skin from the sun.';
    heroImage = IMAGES.heroSunny;
    items.push({ id: 'sunscreen', name: 'Sunscreen SPF50+', type: 'Accessory', reason: 'Essential skin protection', icon: 'routine' });
    
    if (style === 'Casual') {
      items.push({ id: 'linen', name: 'Linen Shirt', type: 'Top', reason: 'Maximum airflow', icon: 'apparel', imageUrl: IMAGES.linenShirt });
      items.push({ id: 'swim-trunks', name: 'Khaki Shorts', type: 'Bottom', reason: 'Ready for heat', icon: 'apparel', imageUrl: IMAGES.khakiShorts });
      items.push({ id: 'sandals', name: 'Sandals or Slides', type: 'Shoes', reason: 'Let your feet breathe', icon: 'ice_skating', imageUrl: IMAGES.sandals });
      items.push({ id: 'straw-hat', name: 'Straw Hat', type: 'Accessory', reason: 'Full shade', icon: 'face', imageUrl: IMAGES.strawHat });
    } else if (style === 'Formal') {
      items.push({ id: 'suit', name: 'Summer Linen Suit', type: 'Outfit', reason: 'Professional yet cool', icon: 'apparel' });
      items.push({ id: 'breathable-shirt', name: 'Breathable Dress Shirt', type: 'Top', reason: 'Lightweight proper attire', icon: 'apparel' });
      items.push({ id: 'smart-loafers', name: 'Smart Loafers', type: 'Shoes', reason: 'No-sock formal', icon: 'ice_skating' });
      items.push({ id: 'suspenders', name: 'Suspenders', type: 'Accessory', reason: 'Allows looser waist', icon: 'apparel' });
      items.push({ id: 'pocket-square', name: 'Linen Pocket Square', type: 'Accessory', reason: 'Summer flair', icon: 'dashboard' });
    } else if (style === 'Smart Casual') {
      items.push({ id: 'shortsleeve-buttonup', name: 'Short-sleeve Button-up', type: 'Top', reason: 'Breezy but put-together', icon: 'apparel' });
      items.push({ id: 'tailored-shorts', name: 'Tailored Shorts', type: 'Bottom', reason: 'Smart warm-weather choice', icon: 'apparel' });
      items.push({ id: 'linen-trousers', name: 'Linen Blend Trousers', type: 'Bottom', reason: 'Lightweight legs', icon: 'apparel' });
      items.push({ id: 'boat-shoes', name: 'Boat Shoes', type: 'Shoes', reason: 'Nautical & smart', icon: 'ice_skating' });
      items.push({ id: 'canvas-belt', name: 'Canvas Belt', type: 'Accessory', reason: 'Casual summer accessory', icon: 'apparel' });
      items.push({ id: 'aviators', name: 'Aviator Sunglasses', type: 'Accessory', reason: 'Classic shade', icon: 'sunglasses' });
    } else if (style === 'Rainy Day Casual') {
      items.push({ id: 'breathable-waterproof-jacket', name: 'Breathable Waterproof Jacket', type: 'Outerwear', reason: 'Dry but cool', icon: 'dry_cleaning' });
      items.push({ id: 'moisture-tee', name: 'Moisture-Wicking Tee', type: 'Top', reason: 'Base layer for humidity', icon: 'apparel' });
      items.push({ id: 'light-waterproof-shorts', name: 'Light Quick-dry Shorts', type: 'Bottom', reason: 'Keep legs cool without soaking', icon: 'apparel' });
      items.push({ id: 'water-friendly-sandals', name: 'Water-Friendly Sandals', type: 'Shoes', reason: 'Easy to dry', icon: 'ice_skating' });
      items.push({ id: 'waterproof-bag', name: 'Waterproof Tote', type: 'Accessory', reason: 'Protect electronics', icon: 'backpack' });
    } else { // Sporty or Sporty Active
      items.push({ id: 'tank', name: 'Tank Top', type: 'Top', reason: 'Beat the heat', icon: 'apparel' });
      items.push({ id: 'performance-shorts', name: 'Performance Shorts', type: 'Bottom', reason: 'Maximum mobility', icon: 'apparel' });
      items.push({ id: 'light-trainers', name: 'Lightweight Training Shoes', type: 'Shoes', reason: 'Agile & cool', icon: 'ice_skating' });
      items.push({ id: 'hydration-pack', name: 'Hydration Pack', type: 'Accessory', reason: 'Stay watered', icon: 'backpack' });
      items.push({ id: 'cooling-towel', name: 'Cooling Towel', type: 'Accessory', reason: 'Instant heat relief', icon: 'dry_cleaning' });
      items.push({ id: 'cap', name: 'Cooling Cap', type: 'Accessory', reason: 'Sun protection for head', icon: 'face' });
      items.push({ id: 'wicking-socks', name: 'Sweat-Wicking Socks', type: 'Accessory', reason: 'Blister prevention', icon: 'layers' });
    }
  }

  // Modifiers
  if (isRaining) {
    if (isWindy) {
        title = `Stormy: ${title}`;
        description = `Heavy winds and rain expected. ${description}`;
        items.unshift({ id: 'raincoat', name: 'Sturdy Raincoat', type: 'Outerwear', reason: 'Umbrellas fail in high winds', icon: 'rainy' });
        items.push({ id: 'waterproof-shoes-mod', name: 'Waterproof Footwear', type: 'Shoes', reason: `Protect feet from puddles`, icon: 'snowshoeing' });
    } else {
        title = `Rainy: ${title}`;
        items.unshift({ id: 'umbrella', name: 'Umbrella', type: 'Accessory', reason: `${rain}% chance of rain`, icon: 'umbrella' });
    }
  } else if (isWindy) {
     title = `Windy & ${title}`;
     description = `Strong gusts of wind up to ${windSpeed} km/h. ${description}`;
     // Check for outerwear to decide if we need to add a windbreaker
     const hasOuterwear = items.some(i => i.type === 'Outerwear' || i.id.includes('jacket') || i.id.includes('coat') || i.id.includes('windbreaker') || i.id.includes('trench'));
     if (!hasOuterwear) {
        items.unshift({ id: 'windbreaker-mod', name: 'Protective Windbreaker', type: 'Outerwear', reason: `${windSpeed}km/h winds expected`, icon: 'air' });
     }
  }
  
  if (uvIndex > 6 && !items.some(i => i.id.includes('sunglasses') || i.id === 'aviators')) {
    items.push({ id: 'sunglass-mod', name: 'UV Sunglasses', type: 'Accessory', reason: `High UV Index (${uvIndex})`, icon: 'sunglasses' });
  }

  return {
    items,
    style,
    weatherDesc: `${Math.round(temp)}°C, ${rain}% precip${isWindy ? `, ${windSpeed}km/h wind` : ''}`,
    title,
    description,
    imageUrl: heroImage
  };
}
