import { Product } from './types';

const generateProducts = (): Product[] => {
  const baseProducts: Product[] = [
    {
      id: '1',
      name: 'Organic Hass Avocado',
      category: 'Fruits',
      price: 120,
      originalPrice: 150,
      image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=800',
      rating: 4.8,
      reviews: 124,
      weight: '2 pcs',
      description: 'Creamy, rich organic Hass avocados, perfect for toast or salads.',
      freshBadge: true,
      discount: 20
    },
    {
      id: '2',
      name: 'Fresh Atlantic Salmon',
      category: 'Meat',
      price: 850,
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800',
      rating: 4.9,
      reviews: 86,
      weight: '500g',
      description: 'Sustainably sourced Atlantic salmon fillet, rich in Omega-3.',
      freshBadge: true
    },
    {
      id: '3',
      name: 'Artisan Sourdough Bread',
      category: 'Bakery',
      price: 180,
      image: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=800',
      rating: 4.7,
      reviews: 210,
      weight: '400g',
      description: 'Slow-fermented sourdough with a crispy crust and airy interior.',
    },
    {
      id: '4',
      name: 'Organic Baby Spinach',
      category: 'Vegetables',
      price: 65,
      originalPrice: 80,
      image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800',
      rating: 4.6,
      reviews: 156,
      weight: '200g',
      description: 'Tender organic baby spinach leaves, pre-washed and ready to eat.',
      freshBadge: true,
      discount: 18
    },
    {
      id: '5',
      name: 'Greek Yogurt - Honey',
      category: 'Dairy',
      price: 240,
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800',
      rating: 4.8,
      reviews: 92,
      weight: '450g',
      description: 'Thick and creamy Greek yogurt infused with pure wildflower honey.',
    },
    {
      id: '6',
      name: 'Premium Basmati Rice',
      category: 'Grains',
      price: 450,
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800',
      rating: 4.9,
      reviews: 340,
      weight: '1kg',
      description: 'Extra-long grain aged basmati rice with a delicate aroma.',
    },
    {
      id: '7',
      name: 'Free-Range Brown Eggs',
      category: 'Dairy',
      price: 140,
      image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&q=80&w=800',
      rating: 4.8,
      reviews: 180,
      weight: '6 pcs',
      description: 'Farm-fresh free-range brown eggs from healthy hens.',
      freshBadge: true
    },
    {
      id: '8',
      name: 'Alphonso Mangoes',
      category: 'Fruits',
      price: 600,
      originalPrice: 750,
      image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800',
      rating: 5.0,
      reviews: 56,
      weight: '1kg',
      description: 'The king of mangoes - sweet, pulpy, and incredibly aromatic.',
      freshBadge: true,
      discount: 20
    },
  ];

  const indianGroceries = [
    { name: 'Turmeric Powder (Haldi)', category: 'Spices', price: 45, weight: '100g', imgId: 'photo-1615485290382-441e4d0c9cb5' },
    { name: 'Cumin Seeds (Jeera)', category: 'Spices', price: 85, weight: '100g', imgId: 'photo-1599148400620-8e1ff0bf28d8' },
    { name: 'Toor Dal (Arhar)', category: 'Lentils', price: 160, weight: '1kg', imgId: 'photo-1585996850201-14787063002b' },
    { name: 'Moong Dal (Yellow)', category: 'Lentils', price: 140, weight: '1kg', imgId: 'photo-1590544053991-396d529cffba' },
    { name: 'Chakki Fresh Atta', category: 'Flours', price: 420, weight: '5kg', imgId: 'photo-1509440159596-0249088772ff' },
    { name: 'Garam Masala', category: 'Spices', price: 120, weight: '100g', imgId: 'photo-1596040033229-a9821ebd058d' },
    { name: 'Paneer (Fresh)', category: 'Dairy', price: 95, weight: '200g', imgId: 'photo-1631452180519-c014fe946bc7' },
    { name: 'Sona Masoori Rice', category: 'Grains', price: 650, weight: '5kg', imgId: 'photo-1516684732162-798a0062be99' },
    { name: 'Mustard Oil', category: 'Oils', price: 180, weight: '1L', imgId: 'photo-1474979266404-7eaacbcd87c5' },
    { name: 'Desi Ghee', category: 'Dairy', price: 650, weight: '500ml', imgId: 'photo-1589927986089-35812388d1f4' },
    { name: 'Red Chilli Powder', category: 'Spices', price: 75, weight: '100g', imgId: 'photo-1591871937573-74dbba515c4c' },
    { name: 'Coriander Powder', category: 'Spices', price: 55, weight: '100g', imgId: 'photo-1599940824399-b87987ceb72a' },
    { name: 'Amchoor Powder', category: 'Spices', price: 90, weight: '100g', imgId: 'photo-1532336414038-cf19250c5757' },
    { name: 'Kashmiri Mirch', category: 'Spices', price: 110, weight: '100g', imgId: 'photo-1588253584673-c70118a3f72b' },
    { name: 'Urad Dal (Black)', category: 'Lentils', price: 150, weight: '1kg', imgId: 'photo-1615485500704-8e990f9900f7' },
    { name: 'Kabuli Chana', category: 'Lentils', price: 130, weight: '1kg', imgId: 'photo-1515544824820-29b13f045022' },
    { name: 'Rajma (Red Kidney Beans)', category: 'Lentils', price: 180, weight: '1kg', imgId: 'photo-1551462147-ff29053bfc14' },
    { name: 'Besan (Gram Flour)', category: 'Flours', price: 90, weight: '1kg', imgId: 'photo-1626074353765-517a681e40be' },
    { name: 'Maida (Refined Flour)', category: 'Flours', price: 60, weight: '1kg', imgId: 'photo-1551754655-cd27e38d2076' },
    { name: 'Poha (Flattened Rice)', category: 'Grains', price: 70, weight: '1kg', imgId: 'photo-1504674900247-0877df9cc836' },
  ];

  const internationalGroceries = [
    { name: 'Japanese Soy Sauce', category: 'International', price: 350, weight: '250ml', imgId: 'photo-1584269600464-37b1b58a9fe7' },
    { name: 'Thai Green Curry Paste', category: 'International', price: 280, weight: '100g', imgId: 'photo-1540189549336-e6e99c3679fe' },
    { name: 'Italian Balsamic Vinegar', category: 'International', price: 550, weight: '250ml', imgId: 'photo-1620706122100-31f1b2fa722a' },
    { name: 'Mexican Salsa Roja', category: 'International', price: 220, weight: '300g', imgId: 'photo-1546069901-ba9599a7e63c' },
    { name: 'Korean Gochujang', category: 'International', price: 450, weight: '200g', imgId: 'photo-1585937421612-70a0f295561a' },
    { name: 'French Dijon Mustard', category: 'International', price: 320, weight: '200g', imgId: 'photo-1589113730276-88981664687d' },
    { name: 'Greek Kalamata Olives', category: 'International', price: 480, weight: '250g', imgId: 'photo-1591130901023-875c228ec66e' },
    { name: 'Spanish Saffron', category: 'International', price: 1200, weight: '1g', imgId: 'photo-1505575967455-40e256f7377c' },
    { name: 'Quinoa (White)', category: 'International', price: 450, weight: '500g', imgId: 'photo-1515942400420-2b98fed1f515' },
    { name: 'Chia Seeds', category: 'International', price: 380, weight: '250g', imgId: 'photo-1593134257782-e89567b7718a' },
  ];

  const vegetableTemplates = [
    { name: 'Fresh Carrots', category: 'Vegetables', price: 40, weight: '500g', imgId: 'photo-1598170845058-32b9d6a5da37' },
    { name: 'Red Onions', category: 'Vegetables', price: 35, weight: '1kg', imgId: 'photo-1508747703725-719777637510' },
    { name: 'Fresh Tomatoes', category: 'Vegetables', price: 30, weight: '500g', imgId: 'photo-1518977676601-b53f82aba655' },
    { name: 'Green Broccoli', category: 'Vegetables', price: 90, weight: '250g', imgId: 'photo-1459411552884-841db9b3cc2a' },
    { name: 'Cauliflower', category: 'Vegetables', price: 50, weight: '1 pc', imgId: 'photo-1568584711075-3d021a7c3ec3' },
    { name: 'Green Peas', category: 'Vegetables', price: 60, weight: '250g', imgId: 'photo-1587996833651-01a258b30391' },
    { name: 'Potatoes (Aloo)', category: 'Vegetables', price: 40, weight: '1kg', imgId: 'photo-1590165482129-1b8b27698780' },
    { name: 'Bell Peppers (Capsicum)', category: 'Vegetables', price: 120, weight: '500g', imgId: 'photo-1566232392379-afd9298e6a46' },
    { name: 'Fresh Spinach', category: 'Vegetables', price: 45, weight: '200g', imgId: 'photo-1592417817098-8fd3d9eb14a5' },
    { name: 'Cabbage', category: 'Vegetables', price: 30, weight: '1 pc', imgId: 'photo-1550081699-79c1c2e48a77' },
    { name: 'Cucumber', category: 'Vegetables', price: 25, weight: '500g', imgId: 'photo-1449300079323-02e209d9d02e' },
    { name: 'Ginger', category: 'Vegetables', price: 40, weight: '100g', imgId: 'photo-1615484478243-c94e896edbae' },
    { name: 'Garlic', category: 'Vegetables', price: 30, weight: '100g', imgId: 'photo-1540148426945-6cf22a6b2383' },
    { name: 'Green Chillies', category: 'Vegetables', price: 20, weight: '100g', imgId: 'photo-1597113366853-9a9707c8d783' },
  ];

  const beverageTemplates = [
    { name: 'Fresh Orange Juice', category: 'Beverages', price: 180, weight: '1L', imgId: 'photo-1624517452488-04869289c4ca' },
    { name: 'Coconut Water', category: 'Beverages', price: 60, weight: '250ml', imgId: 'photo-1526634846531-910688618d79' },
    { name: 'Green Tea Bags', category: 'Beverages', price: 250, weight: '25 bags', imgId: 'photo-1597481499750-3e6b22637e12' },
    { name: 'Roasted Coffee Beans', category: 'Beverages', price: 450, weight: '250g', imgId: 'photo-1495474472287-4d71bcdd2085' },
    { name: 'Sparkling Water', category: 'Beverages', price: 90, weight: '500ml', imgId: 'photo-1551028150-64b9f398f678' },
    { name: 'Mango Lassi', category: 'Beverages', price: 80, weight: '300ml', imgId: 'photo-1571006682881-6490614f619e' },
    { name: 'Mineral Water', category: 'Beverages', price: 20, weight: '1L', imgId: 'photo-1523362628744-0c100150b504' },
    { name: 'Apple Juice', category: 'Beverages', price: 150, weight: '1L', imgId: 'photo-1568909344668-6f14a07b56a0' },
  ];

  const generated: Product[] = [...baseProducts];
  let currentId = baseProducts.length + 1;

  const getImageUrl = (imgId: string, sig: string) => {
    return `https://images.unsplash.com/${imgId}?auto=format&fit=crop&q=80&w=800&sig=${sig}`;
  };

  // Generate 150 Vegetables
  for (let i = 0; i < 150; i++) {
    const template = vegetableTemplates[i % vegetableTemplates.length];
    const brands = ['FarmFresh', 'NatureChoice', 'OrganicIndia', 'GreenValley'];
    const brand = brands[Math.floor(Math.random() * brands.length)];

    generated.push({
      id: String(currentId++),
      name: `${brand} ${template.name} ${i >= vegetableTemplates.length ? `(Batch ${Math.floor(i / vegetableTemplates.length) + 1})` : ''}`,
      category: template.category,
      price: template.price + (Math.floor(Math.random() * 10) - 5),
      image: getImageUrl(template.imgId, String(currentId)),
      rating: Number((4 + Math.random()).toFixed(1)),
      reviews: Math.floor(Math.random() * 200),
      weight: template.weight,
      description: `Freshly harvested ${template.name} from ${brand}.`,
      freshBadge: true
    });
  }

  // Generate 100 Beverages
  for (let i = 0; i < 100; i++) {
    const template = beverageTemplates[i % beverageTemplates.length];
    const brands = ['PureSip', 'Refresh', 'GlobalBrew', 'NatureDrink'];
    const brand = brands[Math.floor(Math.random() * brands.length)];

    generated.push({
      id: String(currentId++),
      name: `${brand} ${template.name} ${i >= beverageTemplates.length ? `(Vol ${Math.floor(i / beverageTemplates.length) + 1})` : ''}`,
      category: template.category,
      price: template.price + (Math.floor(Math.random() * 20) - 10),
      image: getImageUrl(template.imgId, String(currentId)),
      rating: Number((4.2 + Math.random() * 0.8).toFixed(1)),
      reviews: Math.floor(Math.random() * 150),
      weight: template.weight,
      description: `Refreshing ${template.name} by ${brand}.`,
      freshBadge: Math.random() > 0.5
    });
  }

  // Generate 200 Indian items
  for (let i = 0; i < 200; i++) {
    const template = indianGroceries[i % indianGroceries.length];
    const brands = ['FarmFresh', 'OrganicIndia', 'Tata', 'Aashirvaad', 'Everest', 'Catch'];
    const brand = brands[Math.floor(Math.random() * brands.length)];

    generated.push({
      id: String(currentId++),
      name: `${brand} ${template.name} ${i > indianGroceries.length ? `(Pack ${Math.floor(i / indianGroceries.length) + 1})` : ''}`,
      category: template.category,
      price: template.price + (Math.floor(Math.random() * 20) - 10),
      image: getImageUrl(template.imgId, String(currentId)),
      rating: Number((4 + Math.random()).toFixed(1)),
      reviews: Math.floor(Math.random() * 500),
      weight: template.weight,
      description: `Premium quality ${template.name} from ${brand}. Sourced directly from farms.`,
      freshBadge: Math.random() > 0.7
    });
  }

  // Generate 150 International items
  for (let i = 0; i < 150; i++) {
    const template = internationalGroceries[i % internationalGroceries.length];
    const brands = ['GlobalSelect', 'NatureChoice', 'ChefSpecial', 'WorldFlavors'];
    const brand = brands[Math.floor(Math.random() * brands.length)];

    generated.push({
      id: String(currentId++),
      name: `${brand} ${template.name} ${i > internationalGroceries.length ? `(Vol ${Math.floor(i / internationalGroceries.length) + 1})` : ''}`,
      category: template.category,
      price: template.price + (Math.floor(Math.random() * 50) - 25),
      image: getImageUrl(template.imgId, String(currentId)),
      rating: Number((4 + Math.random()).toFixed(1)),
      reviews: Math.floor(Math.random() * 300),
      weight: template.weight,
      description: `Authentic ${template.name} imported by ${brand}. Perfect for gourmet cooking.`,
      freshBadge: Math.random() > 0.8
    });
  }

  // Assign requested product images based on name mappings
  generated.forEach(product => {
    product.image = getProductImage(product.name, product.category);
  });

  return generated;
};


export const getProductImage = (name: string, category: string = '') => {
  const n = name.toLowerCase();

  // VEGETABLES
  if (n.includes('tomato')) return 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=400&fit=crop';
  if (n.includes('spring onion') || n.includes('leek') || n.includes('onion')) return 'https://images.unsplash.com/photo-1508747703725-719777637510?w=400&h=400&fit=crop';
  if (n.includes('sweet potato') || n.includes('turnip') || n.includes('yam') || n.includes('potato') || n.includes('aloo')) return 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop';
  if (n.includes('carrot') || n.includes('gajar')) return 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop';
  if (n.includes('spinach') || n.includes('palak') || n.includes('kale') || n.includes('methi') || n.includes('fenugreek')) return 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop';
  if (n.includes('broccoli')) return 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=400&fit=crop';
  if (n.includes('cauliflower')) return 'https://images.unsplash.com/photo-1510627498534-cf7e9002facc?w=400&h=400&fit=crop';
  if (n.includes('capsicum') || n.includes('bell pepper') || n.includes('zucchini')) return 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop';
  if (n.includes('cucumber')) return 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=400&h=400&fit=crop';
  if ((n.includes('chilli') || n.includes('chili') || n.includes('mirch')) && !n.includes('red') && !n.includes('powder') && !n.includes('sauce')) return 'https://images.unsplash.com/photo-1597113366853-9a9707c8d783?w=400&h=400&fit=crop';
  if (n.includes('cabbage') || n.includes('beetroot')) return 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400&h=400&fit=crop';
  if (n.includes('peas') || n.includes('green peas')) return 'https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=400&h=400&fit=crop';
  if (n.includes('corn') || n.includes('sweet corn')) return 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&h=400&fit=crop';
  if (n.includes('beans') || n.includes('green beans') || n.includes('bottle gourd') || n.includes('lauki') || n.includes('bitter gourd') || n.includes('karela') || n.includes('drumstick') || n.includes('moringa')) return 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400&h=400&fit=crop';
  if (n.includes('mushroom')) return 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=400&fit=crop';
  if (n.includes('garlic')) return 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=400&h=400&fit=crop';
  if (n.includes('ginger')) return 'https://images.unsplash.com/photo-1615484478243-c94e896edbae?w=400&h=400&fit=crop';
  if (n.includes('plum') || n.includes('turmeric') || n.includes('haldi') || n.includes('saffron') || n.includes('kesar')) return 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=400&fit=crop';
  if (n.includes('pumpkin')) return 'https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=400&h=400&fit=crop';
  if (n.includes('eggplant') || n.includes('brinjal')) return 'https://images.unsplash.com/photo-1659784800157-ab7e5f6e4d9a?w=400&h=400&fit=crop';
  if (n.includes('celery')) return 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&h=400&fit=crop';
  if (n.includes('lettuce')) return 'https://images.unsplash.com/photo-1621906505313-e6f58ac80686?w=400&h=400&fit=crop';
  if (n.includes('radish')) return 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?w=400&h=400&fit=crop';
  if (n.includes('curry leaves') || n.includes('mint') || n.includes('pudina') || n.includes('coriander') || n.includes('cilantro') || n.includes('bay leaf') || n.includes('tej patta')) return 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400&h=400&fit=crop';

  // FRUITS
  if (n.includes('avocado')) return 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop';
  if (n.includes('mango') || n.includes('alphonso')) return 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400&h=400&fit=crop';
  if (n.includes('banana')) return 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop';
  if (n.includes('strawberry') || n.includes('raspberry')) return 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop';
  if (n.includes('apple') || n.includes('passion fruit')) return 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop';
  if (n.includes('orange')) return 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400&h=400&fit=crop';
  if (n.includes('grapes')) return 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400&h=400&fit=crop';
  if (n.includes('watermelon')) return 'https://images.unsplash.com/photo-1563114773-84221bd62daa?w=400&h=400&fit=crop';
  if (n.includes('pineapple') || n.includes('guava') || n.includes('jackfruit')) return 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=400&fit=crop';
  if (n.includes('papaya')) return 'https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=400&h=400&fit=crop';
  if (n.includes('lemon') || n.includes('lime')) return 'https://images.unsplash.com/photo-1590502593747-42a996133562?w=400&h=400&fit=crop';
  if (n.includes('pomegranate')) return 'https://images.unsplash.com/photo-1541344999736-83eca272f6fc?w=400&h=400&fit=crop';
  if (n.includes('kiwi')) return 'https://images.unsplash.com/photo-1585059895524-72359e06133a?w=400&h=400&fit=crop';
  if (n.includes('coconut')) return 'https://images.unsplash.com/photo-1580984969071-a8da5656c2fb?w=400&h=400&fit=crop';
  if (n.includes('pear')) return 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=400&fit=crop';
  if (n.includes('peach')) return 'https://images.unsplash.com/photo-1592502712628-c6d515571240?w=400&h=400&fit=crop';
  if (n.includes('cherry') || n.includes('litchi') || n.includes('jam') || n.includes('rose water')) return 'https://images.unsplash.com/photo-1559181567-c3190958d3a4?w=400&h=400&fit=crop';
  if (n.includes('blueberry')) return 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop';
  if (n.includes('dates') || n.includes('raisin')) return 'https://images.unsplash.com/photo-1600718374662-0483d2b9da44?w=400&h=400&fit=crop';
  if (n.includes('fig')) return 'https://images.unsplash.com/photo-1601000938259-5f7c56d2dbb0?w=400&h=400&fit=crop';
  if (n.includes('dragon fruit')) return 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=400&h=400&fit=crop';

  // DAIRY & EGGS
  if (n.includes('milk') || n.includes('cream') || n.includes('condensed milk') || n.includes('buttermilk') || n.includes('chaas') || n.includes('mineral water') || n.includes('protein shake')) return 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop';
  if (n.includes('egg')) return 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&h=400&fit=crop';
  if (n.includes('butter') || n.includes('ghee')) return 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=400&fit=crop';
  if (n.includes('cheese') || n.includes('cheddar') || n.includes('mozzarella') || n.includes('parmesan')) return 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=400&fit=crop';
  if (n.includes('paneer')) return 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=400&fit=crop';
  if (n.includes('yogurt') || n.includes('curd') || n.includes('dahi') || n.includes('khoya') || n.includes('mawa') || n.includes('lassi')) return 'https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400&h=400&fit=crop';
  if (n.includes('ice cream')) return 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop';

  // MEAT & SEAFOOD
  if (n.includes('chicken') || n.includes('murgi')) return 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&h=400&fit=crop';
  if (n.includes('mutton') || n.includes('lamb') || n.includes('beef') || n.includes('pork') || n.includes('sausage') || n.includes('bacon')) return 'https://images.unsplash.com/photo-1607116667981-b4f0cd5c1c62?w=400&h=400&fit=crop';
  if (n.includes('fish') || n.includes('salmon') || n.includes('tuna')) return 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=400&fit=crop';
  if (n.includes('prawn') || n.includes('shrimp') || n.includes('crab')) return 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&h=400&fit=crop';

  // GRAINS & MULTIPLE
  if (n.includes('basmati rice') || n.includes('rice') || n.includes('poha')) return 'https://images.unsplash.com/photo-1536304993881-ff86e0c9e0d2?w=400&h=400&fit=crop';
  if (n.includes('wheat') || n.includes('gehun') || n.includes('quinoa') || n.includes('barley') || n.includes('millet') || n.includes('bajra') || n.includes('corn flour') || n.includes('semolina') || n.includes('suji') || n.includes('rava') || n.includes('flour') || n.includes('maida') || n.includes('atta') || n.includes('besan') || n.includes('cornstarch') || n.includes('baking powder') || n.includes('baking soda') || n.includes('yeast')) return 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=400&fit=crop';
  if (n.includes('oats')) return 'https://images.unsplash.com/photo-1614961233913-a5113a4a34ed?w=400&h=400&fit=crop';
  if (n.includes('vermicelli') || n.includes('seviyan') || n.includes('pasta') || n.includes('spaghetti')) return 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=400&h=400&fit=crop';
  if (n.includes('noodle')) return 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&h=400&fit=crop';
  if (n.includes('dal') || n.includes('lentil') || n.includes('rajma') || n.includes('kidney bean') || n.includes('chole') || n.includes('chickpea') || n.includes('black bean') || n.includes('moong') || n.includes('soybean')) return 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=400&fit=crop';

  // BAKING & BREADS
  if (n.includes('sugar') || n.includes('jaggery') || n.includes('gur') || n.includes('honey') || n.includes('maple syrup') || n.includes('cake') || n.includes('peanut butter') || n.includes('vanilla extract') || n.includes('food color') || n.includes('salt')) return 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop';
  if (n.includes('bread') || n.includes('sourdough') || n.includes('baguette') || n.includes('pita') || n.includes('rusk') || n.includes('pav') || n.includes('naan')) return 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop';
  if (n.includes('croissant')) return 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop';
  if (n.includes('muffin') || n.includes('cookie') || n.includes('biscuit') || n.includes('cracker')) return 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop';

  // OILS & CONDIMENTS & SPICES
  if (n.includes('oil') || n.includes('vinegar')) return 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop';
  if (n.includes('soy sauce') || n.includes('pickle') || n.includes('achar') || n.includes('red chilli') || n.includes('cumin') || n.includes('jeera') || n.includes('coriander powder') || n.includes('masala') || n.includes('cardamom') || n.includes('elaichi') || n.includes('cinnamon') || n.includes('dalchini') || n.includes('clove') || n.includes('laung') || n.includes('seed') || n.includes('asafoetida') || n.includes('hing') || n.includes('nutmeg') || n.includes('jaiphal') || n.includes('stock') || n.includes('broth') || n.includes('tamarind') || n.includes('imli')) return 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=400&fit=crop';
  if (n.includes('ketchup') || n.includes('tomato sauce')) return 'https://images.unsplash.com/photo-1606851091851-e8c8c0fca5ba?w=400&h=400&fit=crop';
  if (n.includes('mayonnaise') || n.includes('mustard sauce')) return 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop';
  if (n.includes('hot sauce') || n.includes('chilli sauce')) return 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop';
  if (n.includes('pepper') || n.includes('kali mirch')) return 'https://images.unsplash.com/photo-1599909533731-39b2e92f5c32?w=400&h=400&fit=crop';

  // BEVERAGES
  if (n.includes('orange juice') || n.includes('apple juice') || n.includes('mango juice') || n.includes('juice')) return 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop';
  if (n.includes('tea') || n.includes('chai')) return 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&h=400&fit=crop';
  if (n.includes('coffee')) return 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop';
  if (n.includes('soda') || n.includes('soft drink') || n.includes('energy drink')) return 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&h=400&fit=crop';

  // SNACKS
  if (n.includes('almond') || n.includes('cashew') || n.includes('kaju') || n.includes('walnut') || n.includes('pistachio') || n.includes('peanut') || n.includes('groundnut') || n.includes('nut')) return 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400&h=400&fit=crop';
  if (n.includes('chip') || n.includes('crisp') || n.includes('chivda') || n.includes('namkeen') || n.includes('mixture')) return 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=400&fit=crop';
  if (n.includes('popcorn')) return 'https://images.unsplash.com/photo-1578849278619-7ebb0d63bc05?w=400&h=400&fit=crop';
  if (n.includes('chocolate')) return 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop';
  if (n.includes('granola') || n.includes('protein bar')) return 'https://images.unsplash.com/photo-1614961233913-a5113a4a34ed?w=400&h=400&fit=crop';

  // FROZEN
  if (n.includes('frozen pizza') || n.includes('ready to eat')) return 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=400&fit=crop';

  // CATEGORY FALLBACKS
  const cat = category.toLowerCase();
  if (cat === 'vegetables') return 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop';
  if (cat === 'fruits') return 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&h=400&fit=crop';
  if (cat === 'dairy' || cat === 'dairy & eggs') return 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop';
  if (cat === 'meat' || cat === 'seafood') return 'https://images.unsplash.com/photo-1607116667981-b4f0cd5c1c62?w=400&h=400&fit=crop';
  if (cat === 'grains') return 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=400&fit=crop';
  if (cat === 'spices' || cat === 'masalas') return 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=400&fit=crop';
  if (cat === 'beverages') return 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop';
  if (cat === 'snacks') return 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400&h=400&fit=crop';
  if (cat === 'bakery' || cat === 'breads') return 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop';
  if (cat === 'pantry' || cat === 'international' || cat === 'oils') return 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop';

  // UNIVERSAL FALLBACK
  return 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop';
};
export const getIngredientImage = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes('rice')) return 'https://images.unsplash.com/photo-1536304993881-ff86e0c9e0d2?w=300&h=300&fit=crop';
  if (n.includes('chicken')) return 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=300&h=300&fit=crop';
  if (n.includes('onion')) return 'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=300&h=300&fit=crop';
  if (n.includes('tomato')) return 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=300&h=300&fit=crop';
  if (n.includes('yogurt')) return 'https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=300&h=300&fit=crop';
  if (n.includes('ghee') || n.includes('butter')) return 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=300&h=300&fit=crop';
  if (n.includes('mint') || n.includes('herb') || n.includes('coriander')) return 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=300&h=300&fit=crop';
  if (n.includes('saffron') || n.includes('spice')) return 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=300&fit=crop';
  if (n.includes('egg')) return 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=300&h=300&fit=crop';
  if (n.includes('pasta') || n.includes('spaghetti')) return 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=300&h=300&fit=crop';
  if (n.includes('cheese') || n.includes('parmesan')) return 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300&h=300&fit=crop';
  if (n.includes('olive oil')) return 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop';
  if (n.includes('flour')) return 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=300&fit=crop';
  if (n.includes('milk')) return 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop';
  if (n.includes('avocado')) return 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=300&h=300&fit=crop';
  if (n.includes('bread')) return 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop';
  if (n.includes('lemon')) return 'https://images.unsplash.com/photo-1590502593747-42a996133562?w=300&h=300&fit=crop';
  if (n.includes('dal') || n.includes('lentil')) return 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300&h=300&fit=crop';
  if (n.includes('garlic')) return 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300&h=300&fit=crop';
  if (n.includes('potato') || n.includes('aloo')) return 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=300&fit=crop';
  if (n.includes('carrot')) return 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&h=300&fit=crop';
  if (n.includes('ginger') || n.includes('adrak')) return 'https://images.unsplash.com/photo-1615484478243-c94e896edbae?w=300&h=300&fit=crop';
  if (n.includes('capsicum') || n.includes('bell pepper')) return 'https://images.unsplash.com/photo-1566232392379-afd9298e6a46?w=300&h=300&fit=crop';
  if (n.includes('turmeric') || n.includes('haldi')) return 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300&h=300&fit=crop';
  if (n.includes('cumin') || n.includes('jeera')) return 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=300&fit=crop';
  if (n.includes('pea')) return 'https://images.unsplash.com/photo-1587996833651-01a258b30391?w=300&h=300&fit=crop';
  if (n.includes('chilli') || n.includes('chili')) return 'https://images.unsplash.com/photo-1588253584673-c70118a3f72b?w=300&h=300&fit=crop';
  if (n.includes('oil') && !n.includes('olive')) return 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=300&h=300&fit=crop';
  if (n.includes('pepper') || n.includes('masala') || n.includes('spice')) return 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=300&h=300&fit=crop';
  if (n.includes('sugar') || n.includes('jaggery')) return 'https://images.unsplash.com/photo-1615485291926-e3b4bce6e4b6?w=300&h=300&fit=crop';
  if (n.includes('salt')) return 'https://images.unsplash.com/photo-1518110925495-5fe2c8e2a5ba?w=300&h=300&fit=crop';
  if (n.includes('lemon') || n.includes('lime')) return 'https://images.unsplash.com/photo-1590502593747-42a996133562?w=300&h=300&fit=crop';
  if (n.includes('coconut')) return 'https://images.unsplash.com/photo-1526634846531-910688618d79?w=300&h=300&fit=crop';
  if (n.includes('paneer')) return 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=300&fit=crop';
  if (n.includes('cream')) return 'https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=300&h=300&fit=crop';
  if (n.includes('banana')) return 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=300&fit=crop';
  if (n.includes('broccoli')) return 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=300&h=300&fit=crop';
  if (n.includes('cauliflower')) return 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ec3?w=300&h=300&fit=crop';
  if (n.includes('cabbage')) return 'https://images.unsplash.com/photo-1550081699-79c1c2e48a77?w=300&h=300&fit=crop';
  if (n.includes('cucumber')) return 'https://images.unsplash.com/photo-1449300079323-02e209d9d02e?w=300&h=300&fit=crop';
  if (n.includes('spinach')) return 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300&h=300&fit=crop';
  if (n.includes('mango')) return 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=300&h=300&fit=crop';
  if (n.includes('honey')) return 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=300&h=300&fit=crop';
  if (n.includes('almond') || n.includes('nut') || n.includes('cashew')) return 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=300&h=300&fit=crop';
  return 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&h=300&fit=crop';
};

const dairyProducts = [
  // ── MILK ──────────────────────────────
  {
    id: "2001",
    name: "Amul Taaza Full Cream Milk",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Milk",
    price: 68,
    originalPrice: 68,
    discount: 0,
    weight: "1L",
    stock: 200,
    rating: 4.8,
    reviews: 1243,
    badge: "Fresh",
    badgeColor: "green",
    isFeatured: true,
    tags: ["milk", "full cream", "amul", "fresh"],
    description: "Amul Taaza Full Cream Milk",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop"
  },
  {
    id: "2002",
    name: "Nandini Homogenised Toned Milk",
    brand: "Nandini",
    category: "Dairy",
    subcategory: "Milk",
    price: 58,
    originalPrice: 58,
    discount: 0,
    weight: "500ml",
    stock: 180,
    rating: 4.7,
    reviews: 892,
    badge: "Fresh",
    badgeColor: "green",
    tags: ["milk", "toned", "nandini", "south indian"],
    description: "Nandini Homogenised Toned Milk",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop"
  },
  {
    id: "2003",
    name: "Aavin Full Cream Milk",
    brand: "Aavin",
    category: "Dairy",
    subcategory: "Milk",
    price: 62,
    originalPrice: 62,
    discount: 0,
    weight: "1L",
    stock: 150,
    rating: 4.9,
    reviews: 567,
    badge: "Fresh",
    badgeColor: "green",
    tags: ["milk", "full cream", "aavin", "tamil nadu"],
    description: "Aavin Full Cream Milk",
    image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&h=400&fit=crop"
  },
  {
    id: "2004",
    name: "Amul Gold Full Cream Milk",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Milk",
    price: 75,
    originalPrice: 80,
    discount: 6,
    weight: "1L",
    stock: 160,
    rating: 4.8,
    reviews: 734,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["milk", "gold", "full cream", "amul"],
    description: "Amul Gold Full Cream Milk",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=400&fit=crop"
  },

  // ── CURD / YOGURT ─────────────────────
  {
    id: "2005",
    name: "Amul Masti Dahi",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Curd",
    price: 55,
    originalPrice: 60,
    discount: 8,
    weight: "400g",
    stock: 130,
    rating: 4.7,
    reviews: 456,
    badge: "Popular",
    badgeColor: "amber",
    isFeatured: true,
    tags: ["curd", "dahi", "yogurt", "amul"],
    description: "Amul Masti Dahi",
    image: "https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400&h=400&fit=crop"
  },
  {
    id: "2006",
    name: "Nandini Curd (Set Dahi)",
    brand: "Nandini",
    category: "Dairy",
    subcategory: "Curd",
    price: 42,
    originalPrice: 45,
    discount: 7,
    weight: "500g",
    stock: 110,
    rating: 4.6,
    reviews: 321,
    badge: "Fresh",
    badgeColor: "green",
    tags: ["curd", "dahi", "set curd", "nandini"],
    description: "Nandini Curd (Set Dahi)",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop"
  },
  {
    id: "2007",
    name: "Epigamia Greek Yogurt Plain",
    brand: "Epigamia",
    category: "Dairy",
    subcategory: "Yogurt",
    price: 95,
    originalPrice: 110,
    discount: 14,
    weight: "400g",
    stock: 90,
    rating: 4.8,
    reviews: 678,
    badge: "Popular",
    badgeColor: "amber",
    isFeatured: true,
    tags: ["greek yogurt", "probiotic", "healthy"],
    description: "Epigamia Greek Yogurt Plain",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop"
  },
  {
    id: "2008",
    name: "Epigamia Greek Yogurt Strawberry",
    brand: "Epigamia",
    category: "Dairy",
    subcategory: "Yogurt",
    price: 110,
    originalPrice: 125,
    discount: 12,
    weight: "400g",
    stock: 80,
    rating: 4.7,
    reviews: 445,
    badge: "New",
    badgeColor: "green",
    tags: ["greek yogurt", "strawberry", "flavored"],
    description: "Epigamia Greek Yogurt Strawberry",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=400&fit=crop"
  },
  {
    id: "2009",
    name: "Aavin Sweetened Curd",
    brand: "Aavin",
    category: "Dairy",
    subcategory: "Curd",
    price: 38,
    originalPrice: 40,
    discount: 5,
    weight: "200g",
    stock: 120,
    rating: 4.5,
    reviews: 234,
    badge: "Fresh",
    badgeColor: "green",
    tags: ["curd", "sweet curd", "aavin", "south indian"],
    description: "Aavin Sweetened Curd",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=400&fit=crop"
  },

  // ── PANEER ────────────────────────────
  {
    id: "2010",
    name: "Amul Fresh Paneer",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Paneer",
    price: 89,
    originalPrice: 100,
    discount: 11,
    weight: "200g",
    stock: 100,
    rating: 4.7,
    reviews: 567,
    badge: "Fresh",
    badgeColor: "green",
    isFeatured: true,
    tags: ["paneer", "cottage cheese", "amul"],
    description: "Amul Fresh Paneer",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=400&fit=crop"
  },
  {
    id: "2011",
    name: "Mother Dairy Paneer",
    brand: "Mother Dairy",
    category: "Dairy",
    subcategory: "Paneer",
    price: 94,
    originalPrice: 105,
    discount: 10,
    weight: "200g",
    stock: 85,
    rating: 4.6,
    reviews: 423,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["paneer", "cottage cheese", "mother dairy"],
    description: "Mother Dairy Paneer",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=400&fit=crop"
  },
  {
    id: "2012",
    name: "Nandini Soft Paneer",
    brand: "Nandini",
    category: "Dairy",
    subcategory: "Paneer",
    price: 82,
    originalPrice: 90,
    discount: 9,
    weight: "200g",
    stock: 75,
    rating: 4.8,
    reviews: 312,
    badge: "Fresh",
    badgeColor: "green",
    tags: ["paneer", "soft paneer", "nandini", "south indian"],
    description: "Nandini Soft Paneer",
    image: "https://images.unsplash.com/photo-1631452180775-1c9f25e1a2f1?w=400&h=400&fit=crop"
  },

  // ── BUTTER ────────────────────────────
  {
    id: "2013",
    name: "Amul Salted Butter",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Butter",
    price: 56,
    originalPrice: 60,
    discount: 7,
    weight: "100g",
    stock: 150,
    rating: 4.9,
    reviews: 1123,
    badge: "Best Seller",
    badgeColor: "amber",
    isFeatured: true,
    tags: ["butter", "salted butter", "amul"],
    description: "Amul Salted Butter",
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=400&fit=crop"
  },
  {
    id: "2014",
    name: "Amul Unsalted White Butter",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Butter",
    price: 62,
    originalPrice: 68,
    discount: 9,
    weight: "100g",
    stock: 120,
    rating: 4.7,
    reviews: 678,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["butter", "unsalted", "white butter", "amul"],
    description: "Amul Unsalted White Butter",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop"
  },
  {
    id: "2015",
    name: "Nandini Butter Salted",
    brand: "Nandini",
    category: "Dairy",
    subcategory: "Butter",
    price: 52,
    originalPrice: 55,
    discount: 5,
    weight: "100g",
    stock: 100,
    rating: 4.6,
    reviews: 345,
    badge: "Fresh",
    badgeColor: "green",
    tags: ["butter", "salted", "nandini", "south indian"],
    description: "Nandini Butter Salted",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400&h=400&fit=crop"
  },

  // ── GHEE ──────────────────────────────
  {
    id: "2016",
    name: "Amul Pure Desi Ghee",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Ghee",
    price: 545,
    originalPrice: 600,
    discount: 9,
    weight: "500ml",
    stock: 80,
    rating: 4.8,
    reviews: 892,
    badge: "Best Seller",
    badgeColor: "amber",
    isFeatured: true,
    tags: ["ghee", "desi ghee", "pure ghee", "amul"],
    description: "Amul Pure Desi Ghee",
    image: "https://images.unsplash.com/photo-1631453823932-8fb8d2a8ac2e?w=400&h=400&fit=crop"
  },
  {
    id: "2017",
    name: "Nandini Desi Ghee",
    brand: "Nandini",
    category: "Dairy",
    subcategory: "Ghee",
    price: 510,
    originalPrice: 560,
    discount: 9,
    weight: "500ml",
    stock: 70,
    rating: 4.9,
    reviews: 456,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["ghee", "desi ghee", "nandini", "south indian"],
    description: "Nandini Desi Ghee",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop"
  },
  {
    id: "2018",
    name: "Sri Sri Tattva Cow Ghee",
    brand: "Sri Sri Tattva",
    category: "Dairy",
    subcategory: "Ghee",
    price: 620,
    originalPrice: 680,
    discount: 9,
    weight: "500ml",
    stock: 60,
    rating: 4.7,
    reviews: 234,
    badge: "Organic",
    badgeColor: "green",
    tags: ["ghee", "cow ghee", "organic", "pure"],
    description: "Sri Sri Tattva Cow Ghee",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop"
  },

  // ── CHEESE ────────────────────────────
  {
    id: "2019",
    name: "Amul Processed Cheese Slices",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Cheese",
    price: 125,
    originalPrice: 140,
    discount: 11,
    weight: "200g",
    stock: 90,
    rating: 4.6,
    reviews: 534,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["cheese", "processed cheese", "slices", "amul"],
    description: "Amul Processed Cheese Slices",
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=400&fit=crop"
  },
  {
    id: "2020",
    name: "Amul Mozzarella Cheese",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Cheese",
    price: 180,
    originalPrice: 210,
    discount: 14,
    weight: "200g",
    stock: 75,
    rating: 4.7,
    reviews: 345,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["cheese", "mozzarella", "pizza cheese", "amul"],
    description: "Amul Mozzarella Cheese",
    image: "https://images.unsplash.com/photo-1618164435735-413d3b066c9a?w=400&h=400&fit=crop"
  },
  {
    id: "2021",
    name: "Amul Cheddar Cheese Block",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Cheese",
    price: 210,
    originalPrice: 240,
    discount: 13,
    weight: "200g",
    stock: 65,
    rating: 4.5,
    reviews: 267,
    badge: "Sale",
    badgeColor: "coral",
    tags: ["cheese", "cheddar", "block cheese"],
    description: "Amul Cheddar Cheese Block",
    image: "https://images.unsplash.com/photo-1452195100486-9cc805987862?w=400&h=400&fit=crop"
  },

  // ── CREAM ─────────────────────────────
  {
    id: "2022",
    name: "Amul Fresh Cream",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Cream",
    price: 45,
    originalPrice: 50,
    discount: 10,
    weight: "200ml",
    stock: 100,
    rating: 4.7,
    reviews: 445,
    badge: "Fresh",
    badgeColor: "green",
    tags: ["cream", "fresh cream", "cooking cream", "amul"],
    description: "Amul Fresh Cream",
    image: "https://images.unsplash.com/photo-1559181567-c3190958d3a4?w=400&h=400&fit=crop"
  },
  {
    id: "2023",
    name: "Amul Whipping Cream",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Cream",
    price: 95,
    originalPrice: 110,
    discount: 14,
    weight: "250ml",
    stock: 70,
    rating: 4.6,
    reviews: 289,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["whipping cream", "baking", "dessert cream"],
    description: "Amul Whipping Cream",
    image: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=400&h=400&fit=crop"
  },

  // ── EGGS ──────────────────────────────
  {
    id: "2024",
    name: "Farm Fresh White Eggs",
    brand: "Suguna",
    category: "Dairy",
    subcategory: "Eggs",
    price: 75,
    originalPrice: 84,
    discount: 11,
    weight: "6 pcs",
    stock: 300,
    rating: 4.8,
    reviews: 1234,
    badge: "Fresh",
    badgeColor: "green",
    isFeatured: true,
    tags: ["eggs", "white eggs", "fresh eggs", "protein"],
    description: "Farm Fresh White Eggs",
    image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=400&h=400&fit=crop"
  },
  {
    id: "2025",
    name: "Free Range Brown Eggs",
    brand: "Country Eggs",
    category: "Dairy",
    subcategory: "Eggs",
    price: 90,
    originalPrice: 100,
    discount: 10,
    weight: "6 pcs",
    stock: 200,
    rating: 4.9,
    reviews: 876,
    badge: "Organic",
    badgeColor: "green",
    isFeatured: true,
    tags: ["eggs", "brown eggs", "free range", "organic"],
    description: "Free Range Brown Eggs",
    image: "https://images.unsplash.com/photo-1569288063643-5d29ad64df09?w=400&h=400&fit=crop"
  },
  {
    id: "2026",
    name: "Desi Country Eggs",
    brand: "Local Farm",
    category: "Dairy",
    subcategory: "Eggs",
    price: 120,
    originalPrice: 140,
    discount: 14,
    weight: "12 pcs",
    stock: 150,
    rating: 4.8,
    reviews: 543,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["desi eggs", "country eggs", "nati koli mutta"],
    description: "Desi Country Eggs",
    image: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400&h=400&fit=crop"
  },

  // ── SOUTH INDIAN SPECIAL DAIRY ────────
  {
    id: "2027",
    name: "Filter Coffee Decoction",
    brand: "Cothas",
    category: "Dairy",
    subcategory: "South Indian",
    price: 85,
    originalPrice: 95,
    discount: 11,
    weight: "200ml",
    stock: 100,
    rating: 4.9,
    reviews: 678,
    badge: "Popular",
    badgeColor: "amber",
    isFeatured: true,
    tags: ["filter coffee", "decoction", "south indian coffee", "cothas"],
    description: "Filter Coffee Decoction",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop"
  },
  {
    id: "2028",
    name: "Aavin Flavoured Milk Badam",
    brand: "Aavin",
    category: "Dairy",
    subcategory: "South Indian",
    price: 35,
    originalPrice: 40,
    discount: 13,
    weight: "200ml",
    stock: 180,
    rating: 4.7,
    reviews: 445,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["flavoured milk", "badam milk", "aavin", "south indian"],
    description: "Aavin Flavoured Milk Badam",
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?w=400&h=400&fit=crop"
  },
  {
    id: "2029",
    name: "Aavin Chocolate Milk",
    brand: "Aavin",
    category: "Dairy",
    subcategory: "South Indian",
    price: 35,
    originalPrice: 40,
    discount: 13,
    weight: "200ml",
    stock: 160,
    rating: 4.8,
    reviews: 534,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["chocolate milk", "flavoured milk", "aavin", "kids"],
    description: "Aavin Chocolate Milk",
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=400&h=400&fit=crop"
  },
  {
    id: "2030",
    name: "Nandini Lassi Sweet",
    brand: "Nandini",
    category: "Dairy",
    subcategory: "South Indian",
    price: 30,
    originalPrice: 35,
    discount: 14,
    weight: "200ml",
    stock: 140,
    rating: 4.6,
    reviews: 345,
    badge: "Fresh",
    badgeColor: "green",
    tags: ["lassi", "sweet lassi", "nandini", "south indian"],
    description: "Nandini Lassi Sweet",
    image: "https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=400&h=400&fit=crop"
  },
  {
    id: "2031",
    name: "Aavin Buttermilk (Moru)",
    brand: "Aavin",
    category: "Dairy",
    subcategory: "South Indian",
    price: 20,
    originalPrice: 22,
    discount: 9,
    weight: "200ml",
    stock: 200,
    rating: 4.7,
    reviews: 567,
    badge: "Fresh",
    badgeColor: "green",
    isFeatured: true,
    tags: ["buttermilk", "moru", "chaas", "aavin", "south indian"],
    description: "Aavin Buttermilk (Moru)",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop"
  },

  // ── CHOCOLATES ────────────────────────
  {
    id: "2032",
    name: "Amul Dark Chocolate 55%",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Chocolate",
    price: 95,
    originalPrice: 110,
    discount: 14,
    weight: "150g",
    stock: 120,
    rating: 4.7,
    reviews: 789,
    badge: "Popular",
    badgeColor: "amber",
    isFeatured: true,
    tags: ["dark chocolate", "amul", "55 percent", "bittersweet"],
    description: "Amul Dark Chocolate 55%",
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=400&h=400&fit=crop"
  },
  {
    id: "2033",
    name: "Amul Milk Chocolate",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Chocolate",
    price: 60,
    originalPrice: 70,
    discount: 14,
    weight: "75g",
    stock: 150,
    rating: 4.8,
    reviews: 1123,
    badge: "Best Seller",
    badgeColor: "amber",
    tags: ["milk chocolate", "amul", "sweet", "kids"],
    description: "Amul Milk Chocolate",
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=400&fit=crop"
  },
  {
    id: "2034",
    name: "Cadbury Dairy Milk",
    brand: "Cadbury",
    category: "Dairy",
    subcategory: "Chocolate",
    price: 45,
    originalPrice: 50,
    discount: 10,
    weight: "40g",
    stock: 200,
    rating: 4.9,
    reviews: 2345,
    badge: "Best Seller",
    badgeColor: "amber",
    isFeatured: true,
    tags: ["dairy milk", "cadbury", "milk chocolate", "popular"],
    description: "Cadbury Dairy Milk",
    image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400&h=400&fit=crop"
  },
  {
    id: "2035",
    name: "KitKat Chocolate Bar",
    brand: "Nestle",
    category: "Dairy",
    subcategory: "Chocolate",
    price: 30,
    originalPrice: 35,
    discount: 14,
    weight: "41g",
    stock: 180,
    rating: 4.7,
    reviews: 1567,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["kitkat", "nestle", "wafer chocolate", "kids"],
    description: "KitKat Chocolate Bar",
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=400&fit=crop"
  },
  {
    id: "2036",
    name: "Munch Chocolate",
    brand: "Nestle",
    category: "Dairy",
    subcategory: "Chocolate",
    price: 10,
    originalPrice: 10,
    discount: 0,
    weight: "12.3g",
    stock: 300,
    rating: 4.6,
    reviews: 1234,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["munch", "nestle", "wafer", "kids", "snack"],
    description: "Munch Chocolate",
    image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&h=400&fit=crop"
  },

  // ── CONDENSED & FLAVOURED ─────────────
  {
    id: "2037",
    name: "Amul Mithai Mate Condensed Milk",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Condensed Milk",
    price: 62,
    originalPrice: 70,
    discount: 11,
    weight: "400g",
    stock: 100,
    rating: 4.8,
    reviews: 456,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["condense milk", "mithai mate", "baking", "sweet"],
    description: "Amul Mithai Mate Condensed Milk",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop"
  },
  {
    id: "2038",
    name: "Bournvita Chocolate Drink",
    brand: "Cadbury",
    category: "Dairy",
    subcategory: "Flavoured Milk",
    price: 245,
    originalPrice: 275,
    discount: 11,
    weight: "500g",
    stock: 90,
    rating: 4.7,
    reviews: 789,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["bournvita", "chocolate drink", "health drink", "kids"],
    description: "Bournvita Chocolate Drink",
    image: "https://images.unsplash.com/photo-1518791841217-8f162f1912da?w=400&h=400&fit=crop"
  },
  {
    id: "2039",
    name: "Horlicks Classic Malt",
    brand: "Horlicks",
    category: "Dairy",
    subcategory: "Flavoured Milk",
    price: 230,
    originalPrice: 255,
    discount: 10,
    weight: "500g",
    stock: 85,
    rating: 4.6,
    reviews: 567,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["horlicks", "malt drink", "health drink", "kids"],
    description: "Horlicks Classic Malt",
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=400&h=400&fit=crop"
  },
  {
    id: "2040",
    name: "Boost Energy Drink",
    brand: "Boost",
    category: "Dairy",
    subcategory: "Flavoured Milk",
    price: 220,
    originalPrice: 245,
    discount: 10,
    weight: "500g",
    stock: 80,
    rating: 4.5,
    reviews: 432,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["boost", "energy drink", "health drink", "chocolate"],
    description: "Boost Energy Drink",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop"
  },

  // ── KHOYA / DESSERT DAIRY ─────────────
  {
    id: "2041",
    name: "Amul Mithai Khoya",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Khoya",
    price: 120,
    originalPrice: 135,
    discount: 11,
    weight: "200g",
    stock: 60,
    rating: 4.6,
    reviews: 234,
    badge: "Fresh",
    badgeColor: "green",
    tags: ["khoya", "mawa", "sweet", "dessert", "amul"],
    description: "Amul Mithai Khoya",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop"
  },
  {
    id: "2042",
    name: "Nandini Peda",
    brand: "Nandini",
    category: "Dairy",
    subcategory: "Khoya",
    price: 160,
    originalPrice: 180,
    discount: 11,
    weight: "200g",
    stock: 50,
    rating: 4.8,
    reviews: 345,
    badge: "Popular",
    badgeColor: "amber",
    tags: ["peda", "sweet", "dessert", "nandini", "south indian"],
    description: "Nandini Peda",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=400&fit=crop"
  },

  // ── PROTEIN & FITNESS ─────────────────
  {
    id: "2043",
    name: "Amul High Protein Buttermilk",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Protein",
    price: 55,
    originalPrice: 60,
    discount: 8,
    weight: "200ml",
    stock: 90,
    rating: 4.5,
    reviews: 234,
    badge: "New",
    badgeColor: "green",
    tags: ["protein", "buttermilk", "fitness", "healthy"],
    description: "Amul High Protein Buttermilk",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop"
  },
  {
    id: "2044",
    name: "Amul Kool Koko Chocolate Milk",
    brand: "Amul",
    category: "Dairy",
    subcategory: "Flavoured Milk",
    price: 30,
    originalPrice: 35,
    discount: 14,
    weight: "200ml",
    stock: 160,
    rating: 4.7,
    reviews: 678,
    badge: "Popular",
    badgeColor: "amber",
    isFeatured: true,
    tags: ["kool koko", "chocolate milk", "amul", "kids"],
    description: "Amul Kool Koko Chocolate Milk",
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=400&h=400&fit=crop"
  }
];
const fruitProducts: Product[] = [
  {
    id: "3001",
    name: "Fresh Bananas",
    brand: "Local Farm",
    category: "Fruits",
    price: 45,
    originalPrice: 55,
    discount: 20,
    weight: "6 pcs",
    stock: 300,
    rating: 4.6,
    reviews: 892,
    description: "Fresh Bananas",
    badge: "Fresh",
    badgeColor: "green",
    isFeatured: true,
    tags: ["banana", "kela", "fresh", "potassium"],
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop"
  },
  {
    id: "3002",
    name: "Fresh Strawberries",
    brand: "Ooty Farms",
    category: "Fruits",
    price: 120,
    originalPrice: 150,
    discount: 20,
    weight: "250g",
    stock: 80,
    rating: 4.8,
    reviews: 567,
    description: "Fresh Strawberries",
    badge: "Popular",
    badgeColor: "amber",
    isFeatured: true,
    tags: ["strawberry", "berries", "fresh", "ooty"],
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop"
  },
  {
    id: "3003",
    name: "Red Apples (Shimla)",
    brand: "Shimla Farms",
    category: "Fruits",
    price: 180,
    originalPrice: 220,
    discount: 18,
    weight: "1kg",
    stock: 120,
    rating: 4.7,
    reviews: 734,
    description: "Red Apples (Shimla)",
    badge: "Fresh",
    badgeColor: "green",
    isFeatured: true,
    tags: ["apple", "red apple", "shimla", "seb"],
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop"
  },
  {
    id: "3004",
    name: "Seedless Green Grapes",
    brand: "Nashik Farms",
    category: "Fruits",
    price: 95,
    originalPrice: 120,
    discount: 21,
    weight: "500g",
    stock: 100,
    rating: 4.5,
    reviews: 445,
    description: "Seedless Green Grapes",
    badge: "Fresh",
    badgeColor: "green",
    tags: ["grapes", "green grapes", "seedless", "angoor"],
    image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=400&h=400&fit=crop"
  },
  {
    id: "3005",
    name: "Sweet Watermelon",
    brand: "Local Farm",
    category: "Fruits",
    price: 65,
    originalPrice: 80,
    discount: 19,
    weight: "1kg",
    stock: 60,
    rating: 4.6,
    reviews: 678,
    description: "Sweet Watermelon",
    badge: "Fresh",
    badgeColor: "green",
    isFeatured: true,
    tags: ["watermelon", "tarbuj", "summer fruit", "fresh"],
    image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?w=400&h=400&fit=crop"
  },
  {
    id: "3006",
    name: "Fresh Pineapple",
    brand: "Kerala Farms",
    category: "Fruits",
    price: 85,
    originalPrice: 100,
    discount: 15,
    weight: "1 pc",
    stock: 70,
    rating: 4.5,
    reviews: 312,
    description: "Fresh Pineapple",
    badge: "Fresh",
    badgeColor: "green",
    tags: ["pineapple", "ananas", "tropical", "fresh"],
    image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=400&h=400&fit=crop"
  },
  {
    id: "3007",
    name: "Kiwi Fruit",
    brand: "Imported",
    category: "Fruits",
    price: 160,
    originalPrice: 200,
    discount: 20,
    weight: "4 pcs",
    stock: 90,
    rating: 4.7,
    reviews: 423,
    description: "Kiwi Fruit",
    badge: "Popular",
    badgeColor: "amber",
    tags: ["kiwi", "kiwifruit", "vitamin c", "imported"],
    image: "https://images.unsplash.com/photo-1585059895524-72359e06133a?w=400&h=400&fit=crop"
  },
  {
    id: "3008",
    name: "Fresh Pomegranate",
    brand: "Solapur Farms",
    category: "Fruits",
    price: 110,
    originalPrice: 140,
    discount: 21,
    weight: "2 pcs",
    stock: 85,
    rating: 4.8,
    reviews: 534,
    description: "Fresh Pomegranate",
    badge: "Popular",
    badgeColor: "amber",
    isFeatured: true,
    tags: ["pomegranate", "anar", "antioxidant", "healthy"],
    image: "https://images.unsplash.com/photo-1541344999736-83eca272f6fc?w=400&h=400&fit=crop"
  },
  {
    id: "3009",
    name: "Navel Oranges",
    brand: "Nagpur Farms",
    category: "Fruits",
    price: 80,
    originalPrice: 100,
    discount: 20,
    weight: "4 pcs",
    stock: 140,
    rating: 4.6,
    reviews: 678,
    description: "Navel Oranges",
    badge: "Fresh",
    badgeColor: "green",
    isFeatured: true,
    tags: ["orange", "nagpur orange", "santra", "vitamin c"],
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&h=400&fit=crop"
  },
  {
    id: "3010",
    name: "Fresh Papaya",
    brand: "Local Farm",
    category: "Fruits",
    price: 55,
    originalPrice: 70,
    discount: 21,
    weight: "1kg",
    stock: 90,
    rating: 4.4,
    reviews: 289,
    description: "Fresh Papaya",
    badge: "Fresh",
    badgeColor: "green",
    tags: ["papaya", "papita", "tropical", "digestion"],
    image: "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=400&h=400&fit=crop"
  },
  {
    id: "3011",
    name: "Fresh Coconut",
    brand: "Kerala Farms",
    category: "Fruits",
    price: 45,
    originalPrice: 55,
    discount: 18,
    weight: "1 pc",
    stock: 200,
    rating: 4.7,
    reviews: 456,
    description: "Fresh Coconut",
    badge: "Fresh",
    badgeColor: "green",
    isFeatured: true,
    tags: ["coconut", "nariyal", "tender coconut", "kerala"],
    image: "https://images.unsplash.com/photo-1580984969071-a8da5656c2fb?w=400&h=400&fit=crop"
  },
  {
    id: "3012",
    name: "Fresh Guava",
    brand: "Local Farm",
    category: "Fruits",
    price: 40,
    originalPrice: 50,
    discount: 20,
    weight: "500g",
    stock: 110,
    rating: 4.5,
    reviews: 345,
    description: "Fresh Guava",
    badge: "Fresh",
    badgeColor: "green",
    tags: ["guava", "amrood", "peru", "vitamin c"],
    image: "https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?w=400&h=400&fit=crop"
  },
  {
    id: "3013",
    name: "Dragon Fruit",
    brand: "Imported",
    category: "Fruits",
    price: 250,
    originalPrice: 300,
    discount: 17,
    weight: "2 pcs",
    stock: 50,
    rating: 4.8,
    reviews: 234,
    description: "Dragon Fruit",
    badge: "New",
    badgeColor: "green",
    isFeatured: true,
    tags: ["dragon fruit", "pitaya", "exotic", "superfood"],
    image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=400&h=400&fit=crop"
  }
];

export const PRODUCTS: Product[] = [...generateProducts().filter(p => !p.category.toLowerCase().includes('dairy') && !p.category.toLowerCase().includes('eggs')), ...dairyProducts, ...fruitProducts];

export const CATEGORIES = [
  'All', 'Vegetables', 'Fruits', 'Dairy', 'Meat', 'Bakery', 'Beverages', 'Snacks', 'Grains', 'Spices', 'Lentils', 'Flours', 'Oils', 'International'
];

export const MOCK_DISHES = [
  {
    name: 'Chicken Biryani',
    ingredients: [
      { name: 'Premium Basmati Rice', quantity: '500g', productId: '6' },
      { name: 'Fresh Chicken Breast', quantity: '500g', productId: '13' },
      { name: 'Organic Cherry Tomatoes', quantity: '100g', productId: '11' },
      { name: 'Extra Virgin Olive Oil', quantity: '50ml', productId: '17' }
    ]
  },
  {
    name: 'Pasta Carbonara',
    ingredients: [
      { name: 'Whole Wheat Pasta', quantity: '500g', productId: '12' },
      { name: 'Free-Range Brown Eggs', quantity: '4 pcs', productId: '7' },
      { name: 'Fresh Chicken Breast', quantity: '200g', productId: '13' }
    ]
  },
  {
    name: 'Pancakes',
    ingredients: [
      { name: 'Oat Milk - Unsweetened', quantity: '250ml', productId: '14' },
      { name: 'Free-Range Brown Eggs', quantity: '2 pcs', productId: '7' },
      { name: 'Blueberry Muffin', quantity: '1 pc', productId: '15' }
    ]
  },
  {
    name: 'Dal Tadka',
    ingredients: [
      { name: 'Red Lentils (Masoor Dal)', quantity: '500g', productId: '16' },
      { name: 'Organic Cherry Tomatoes', quantity: '100g', productId: '11' },
      { name: 'Extra Virgin Olive Oil', quantity: '30ml', productId: '17' }
    ]
  },
  {
    name: 'Avocado Toast',
    ingredients: [
      { name: 'Organic Hass Avocado', quantity: '2 pcs', productId: '1' },
      { name: 'Artisan Sourdough Bread', quantity: '2 slices', productId: '3' },
      { name: 'Free-Range Brown Eggs', quantity: '2 pcs', productId: '7' }
    ]
  }
];
