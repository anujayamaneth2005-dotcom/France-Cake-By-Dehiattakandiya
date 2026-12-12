/**
 * Product Catalog & Curated Collections
 * France Cake By Dehiattakandiya
 */

window.CAKE_PRODUCTS = [
  {
    id: 'royal-paris-berry',
    name: 'L’Impériale Berry & Gold Gateau',
    frenchTag: 'Gâteau Signature',
    category: 'signature',
    priceLKR: 6800,
    badge: 'Bestseller',
    rating: 4.9,
    reviews: 128,
    image: 'images/hero-cake.jpg',
    shortDesc: 'Two-tier Madagascar vanilla chiffon layered with Swiss meringue buttercream, wild berries, garden roses, and 24k edible gold leaf.',
    description: 'Our flagship centerpiece crafted in Dehiattakandiya using classic Parisian technique. Airy sponge layers soaked in subtle vanilla-berry reduction, filled with fresh berry compote and silky Swiss meringue buttercream, crowned with hand-picked berries, blush roses, and 24k gold leaf.',
    flavors: ['Madagascar Vanilla', 'Wild Berry Compote', 'Swiss Meringue'],
    sizes: [
      { label: '1kg Single Tier (8–12 slices)', multiplier: 0.85 },
      { label: '2kg Two-Tier (18–24 slices)', multiplier: 1.45 },
      { label: '3kg Grand Celebration (30+ slices)', multiplier: 2.1 }
    ]
  },
  {
    id: 'noire-belgian-ganache',
    name: 'Noir de Valrhona Ganache',
    frenchTag: 'Chocolat Grand Cru',
    category: 'signature',
    priceLKR: 5900,
    badge: 'Chef’s Pick',
    rating: 4.9,
    reviews: 94,
    image: 'images/cake-chocolate.jpg',
    shortDesc: '70% dark Belgian chocolate mirror-glazed gateau with roasted hazelnuts, tempered curls, and edible gold leaf.',
    description: 'An intensely rich tribute to French chocolatiers. Moist dark cocoa sponge infused with single-origin espresso, layered with whipped dark chocolate ganache, toasted hazelnut praline crunch, and finished with a glossy mirror glaze.',
    flavors: ['70% Dark Chocolate', 'Hazelnut Praline', 'Espresso Hint'],
    sizes: [
      { label: '500g (4–6 slices)', multiplier: 0.75 },
      { label: '1kg (8–12 slices)', multiplier: 1 },
      { label: '2kg (16–22 slices)', multiplier: 1.85 }
    ]
  },
  {
    id: 'fraisier-chantilly',
    name: 'Le Fraisier Nuwara Eliya',
    frenchTag: 'Pâtisserie Classique',
    category: 'signature',
    priceLKR: 5400,
    badge: 'Fresh Daily',
    rating: 4.8,
    reviews: 76,
    image: 'images/cake-fraisier.jpg',
    shortDesc: 'Classic French strawberry chiffon cake made with fresh Nuwara Eliya strawberries and whipped mascarpone chantilly cream.',
    description: 'Light, cloud-like génoise sponge paired with sweet upland strawberries and whipped mascarpone chantilly cream, finished with delicate powdered sugar. Crafted fresh every morning without heavy artificial icings.',
    flavors: ['Fresh Strawberries', 'Mascarpone Chantilly', 'Génoise Sponge'],
    sizes: [
      { label: '500g (4–6 slices)', multiplier: 0.72 },
      { label: '1kg (8–12 slices)', multiplier: 1 },
      { label: '2kg (16–22 slices)', multiplier: 1.85 }
    ]
  },
  {
    id: 'pistache-rose-imperial',
    name: 'Pistache & Rose de Damas',
    frenchTag: 'Édition Limitée',
    category: 'celebration',
    priceLKR: 6500,
    badge: 'New Arrival',
    rating: 4.9,
    reviews: 61,
    image: 'images/cake-pistachio.jpg',
    shortDesc: 'Roasted pistachio buttercream layer cake kissed with rosewater cream, crushed green pistachios, rose petals, and macarons.',
    description: 'Fragrant, nutty, and effortlessly refined. Real roasted pistachio butter folded into tender almond sponge, balanced with lightly perfumed rosewater buttercream and crowned with house-baked Parisian macarons.',
    flavors: ['Roasted Pistachio', 'Rosewater Cream', 'Parisian Macarons'],
    sizes: [
      { label: '500g (4–6 slices)', multiplier: 0.75 },
      { label: '1kg (8–12 slices)', multiplier: 1 },
      { label: '2kg (16–22 slices)', multiplier: 1.85 }
    ]
  },
  {
    id: 'velours-rouge-mascarpone',
    name: 'Velours Rouge Mascarpone',
    frenchTag: 'Collection Romance',
    category: 'celebration',
    priceLKR: 5600,
    badge: 'Customer Favorite',
    rating: 4.8,
    reviews: 109,
    image: 'images/cake-red-velvet.jpg',
    shortDesc: 'Silky cocoa-kissed red velvet layers frosted with whipped mascarpone swirls, raspberries, and white chocolate curls.',
    description: 'A timeless romantic classic elevated the French way—buttermilk crimson sponge with subtle Belgian cocoa depth, layered with light mascarpone cream, fresh raspberries, and artisanal white chocolate.',
    flavors: ['Crimson Cocoa Velvet', 'Whipped Mascarpone', 'White Chocolate'],
    sizes: [
      { label: '500g (4–6 slices)', multiplier: 0.72 },
      { label: '1kg (8–12 slices)', multiplier: 1 },
      { label: '2kg (16–22 slices)', multiplier: 1.85 }
    ]
  },
  {
    id: 'chateau-floral-wedding',
    name: 'Château Ivory Floral Tiered Cake',
    frenchTag: 'Haute Couture Mariage',
    category: 'wedding',
    priceLKR: 28500,
    badge: 'Bespoke Tiers',
    rating: 5.0,
    reviews: 42,
    image: 'images/cake-wedding.jpg',
    shortDesc: 'Three-tier ivory Swiss meringue wedding centerpiece adorned with fresh peonies, eucalyptus, and subtle gold leaf accents.',
    description: 'Hand-crafted for unforgettable weddings, homecomings, and engagements across Dehiattakandiya and island-wide. Customizable tier flavors (Rich Ribbon, Vanilla Berry, or Chocolate Praline) with complimentary tasting consultation.',
    flavors: ['Custom Multi-Flavor', 'Swiss Meringue', 'Fresh Florals'],
    sizes: [
      { label: '2-Tier (40–50 guests)', multiplier: 0.72 },
      { label: '3-Tier (80–100 guests)', multiplier: 1 },
      { label: '4-Tier (130+ guests)', multiplier: 1.45 }
    ]
  }
];

window.GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'L’Impériale Berry & Gold',
    category: 'signature',
    caption: 'Two-tier Swiss meringue celebration cake with 24k gold leaf, wild berries & garden roses.',
    image: 'images/hero-cake.jpg'
  },
  {
    id: 'g2',
    title: 'Château Three-Tier Bridal',
    category: 'wedding',
    caption: 'Bespoke ivory floral wedding creation crafted for an unforgettable reception.',
    image: 'images/cake-wedding.jpg'
  },
  {
    id: 'g3',
    title: 'Noir de Valrhona Mirror Glaze',
    category: 'signature',
    caption: '70% Belgian dark chocolate glaze with roasted hazelnuts and gold leaf.',
    image: 'images/cake-chocolate.jpg'
  },
  {
    id: 'g4',
    title: 'Pistache & Rose de Damas',
    category: 'celebration',
    caption: 'Delicate pistachio sponge crowned with pastel Parisian macarons and dried rose petals.',
    image: 'images/cake-pistachio.jpg'
  },
  {
    id: 'g5',
    title: 'Le Fraisier Nuwara Eliya',
    category: 'signature',
    caption: 'Sun-ripened highland strawberries folded into light vanilla diplomat cream.',
    image: 'images/cake-fraisier.jpg'
  },
  {
    id: 'g6',
    title: 'Velours Rouge Mascarpone',
    category: 'celebration',
    caption: 'Crimson velvet sponge with whipped mascarpone swirls, raspberries & white chocolate.',
    image: 'images/cake-red-velvet.jpg'
  }
];
