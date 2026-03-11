export const imageKeywords: Record<string, string[]> = {
    "photo-1523049673857-eb18f1d7b578": ["avocado"],
    "photo-1536304993881-ff86e0c9e0d2": ["rice", "basmati"],
    "photo-1587593810167-a84920ea0781": ["chicken"],
    "photo-1519708227418-c8fd9a32b7a2": ["fish", "salmon", "tuna"],
    "photo-1509440159596-0249088772ff": ["bread", "sourdough", "loaf"],
    "photo-1550583724-b2692b85b150": ["milk", "dairy drink"],
    "photo-1506976785307-8732e854ad03": ["egg", "eggs"],
    "photo-1576045057995-568f588f82fb": ["spinach", "palak", "greens"],
    "photo-1571212515416-fef01fc43637": ["yogurt", "curd", "dahi"],
    "photo-1592924357228-91a4daadcfea": ["tomato", "cherry tomato"],
    "photo-1508747703725-719777637510": ["onion", "shallot", "spring onion", "leek"],
    "photo-1518977676601-b53f82aba655": ["potato", "aloo"],
    "photo-1601493700631-2b16ec4b4716": ["mango", "alphonso", "aam"],
    "photo-1464965911861-746a04b4bca6": ["strawberry", "berries"],
    "photo-1508061253366-f7da158b6d46": ["almond", "cashew", "nut", "walnut"],
    "photo-1474979266404-7eaacbcd87c5": ["oil", "olive", "coconut oil"],
    "photo-1574323347407-f5e1ad6d020b": ["flour", "wheat", "atta", "maida"],
    "photo-1585937421612-70a008356fbe": ["dal", "lentil", "pulse", "bean"],
    "photo-1596040033229-a9821ebd058d": ["masala", "spice", "powder", "seasoning"],
    "photo-1615485290382-441e4d049cb5": ["plum", "turmeric", "haldi", "saffron", "kesar"],
    "photo-1540148426945-6cf22a6b2383": ["garlic"],
    "photo-1615484478243-c94e896edbae": ["ginger"],
    "photo-1628556270448-4d4e4148e1b1": ["mint", "coriander", "herb", "leaf"],
    "photo-1486297678162-eb2a19b0a32d": ["cheese", "paneer"],
    "photo-1589985270826-4b7bb135bc9d": ["butter", "ghee"],
    "photo-1459411621453-7b03977f4bfc": ["broccoli"],
    "photo-1597113366853-9a9707c8d783": ["chilli", "chili", "mirch"],
    "photo-1551462147-ff29053bfc14": ["pasta", "spaghetti", "noodle"],
    "photo-1558618666-fcd25c85cd64": ["sugar", "honey", "sweet"],
    "photo-1614961233913-a5113a4a34ed": ["oats", "granola", "cereal"],
    "photo-1560806887-1e4cd0b6cbd6": ["apple"],
    "photo-1547514701-42782101795e": ["orange", "citrus"],
    "photo-1537640538966-79f369143f8f": ["grape", "raisin"],
    "photo-1563113526-4b89c1c5bd58": ["watermelon"],
    "photo-1550258987-190a2d41a8ba": ["pineapple", "papaya", "guava"],
    "photo-1571771894821-ce9b6c11b08e": ["banana", "kela"],
    "photo-1580984969071-a8da5656c2fb": ["coconut", "coconut water"],
    "photo-1598170845058-32b9d6a5da37": ["carrot", "gajar"],
    "photo-1563565375-f3fdfdbefa83": ["capsicum", "pepper", "bell pepper"],
    "photo-1580910051074-3eb694886505": ["celery"],
    "photo-1607116667981-b4f0cd5c1c62": ["mutton", "meat", "beef", "pork", "sausage", "bacon"],
    "photo-1565680018434-b513d5e5fd47": ["prawn", "shrimp", "seafood"],
    "photo-1495474472287-4d71bcdd2085": ["coffee"],
    "photo-1564890369478-c89ca6d9cde9": ["tea", "green tea"],
    "photo-1621506289937-a8e4df240d0b": ["juice", "orange juice"],
    "photo-1566478989037-eec170784d0b": ["chips", "snack", "namkeen"],
    "photo-1549007994-cb92caebd54b": ["chocolate"],
    "photo-1631452180519-c014fe946bc7": ["paneer", "cottage cheese"],
};

export const findMismatches = (products: any[]) => {
    const mismatches: any[] = [];

    products.forEach(product => {
        const imageId = product.image?.match(/photo-([^?]+)/)?.[1];
        if (!imageId) {
            mismatches.push({
                id: product.id,
                name: product.name,
                issue: "No image URL"
            });
            return;
        }

        const expectedKeywords = imageKeywords[`photo-${imageId}`];

        if (!expectedKeywords) return;

        const productNameLower = product.name.toLowerCase();
        const isMatch = expectedKeywords.some(kw =>
            productNameLower.includes(kw)
        );

        if (!isMatch) {
            mismatches.push({
                id: product.id,
                name: product.name,
                currentImage: `photo-${imageId}`,
                issue: `Image shows ${expectedKeywords[0]} but product is ${product.name}`
            });
        }
    });

    console.table(mismatches);
    console.log(`Found ${mismatches.length} mismatches`);
    return mismatches;
};
