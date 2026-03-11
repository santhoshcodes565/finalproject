const fs = require('fs');

const dataFile = 'c:/Users/santh/OneDrive - ELCOT/freshcart-ai (1)/src/data.ts';
let code = fs.readFileSync(dataFile, 'utf8');

const mapping = `
export const getProductImage = (name: string, category: string = '') => {
  const n = name.toLowerCase();

  // VEGETABLES
  if (n.includes('tomato')) return 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&h=400&fit=crop';
  if (n.includes('spring onion') || n.includes('leek') || n.includes('onion')) return 'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=400&h=400&fit=crop';
  if (n.includes('sweet potato') || n.includes('turnip') || n.includes('yam') || n.includes('potato') || n.includes('aloo')) return 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop';
  if (n.includes('carrot') || n.includes('gajar')) return 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop';
  if (n.includes('spinach') || n.includes('palak') || n.includes('kale') || n.includes('methi') || n.includes('fenugreek')) return 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop';
  if (n.includes('broccoli')) return 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=400&fit=crop';
  if (n.includes('cauliflower')) return 'https://images.unsplash.com/photo-1510627498534-cf7e9002facc?w=400&h=400&fit=crop';
  if (n.includes('capsicum') || n.includes('bell pepper') || n.includes('zucchini')) return 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop';
  if (n.includes('cucumber')) return 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=400&h=400&fit=crop';
  if (n.includes('cabbage') || n.includes('beetroot')) return 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=400&h=400&fit=crop';
  if (n.includes('peas') || n.includes('green peas')) return 'https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=400&h=400&fit=crop';
  if (n.includes('corn') || n.includes('sweet corn')) return 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&h=400&fit=crop';
  if (n.includes('beans') || n.includes('green beans') || n.includes('bottle gourd') || n.includes('lauki') || n.includes('bitter gourd') || n.includes('karela') || n.includes('drumstick') || n.includes('moringa')) return 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400&h=400&fit=crop';
  if (n.includes('mushroom')) return 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=400&fit=crop';
  if (n.includes('garlic') || n.includes('ginger') || n.includes('plum') || n.includes('turmeric') || n.includes('haldi') || n.includes('saffron') || n.includes('kesar')) return 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=400&fit=crop';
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
`;

const startIndex = code.indexOf('export const getProductImage =');
const endIndexStr = '};';
let nextIndex = code.indexOf(endIndexStr, startIndex);
while (code.lastIndexOf('}', nextIndex) !== -1 && code.lastIndexOf('}', nextIndex) > code.indexOf('{', code.lastIndexOf('}', nextIndex))) {
    let check = code.indexOf('export const getIngredientImage =', startIndex);
    if (check !== -1 && nextIndex > check) {
        nextIndex = check - 5;
        break;
    }
    let possibleEnd = code.indexOf('};', nextIndex + 1);
    if (possibleEnd === -1) break;
    nextIndex = possibleEnd;
}

// Safer exact replace:
code = code.substring(0, startIndex) + mapping + code.substring(code.indexOf('export const getIngredientImage ='));

// ALSO: `generated.forEach(product => { product.image = getProductImage(product.name); });`
// needs to change to `getProductImage(product.name, product.category);`
code = code.replace('product.image = getProductImage(product.name);', 'product.image = getProductImage(product.name, product.category);');

fs.writeFileSync(dataFile, code);
console.log('Done rewriting products data.');
