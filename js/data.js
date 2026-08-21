const IMG = "https://readdy.ai/api/search-image";

const products = [
  {
    id: "white-sandal",
    name: "White Sandal",
    title: "White Sandal (Chandan / Srikandham)",
    category: "white-sandal",
    description:
      "White Sandalwood is a highly valued aromatic tree known for its fragrant heartwood. It is widely used in religious ceremonies, perfumes, and traditional medicine. Our white sandal plants are of premium quality with excellent growth rates.",
    images: [
      `${IMG}?query=white%20sandalwood%20tree%20sapling%20healthy%20green%20leaves%20close%20up%20nursery%20pot%20India%20simple%20white%20background&width=600&height=600&seq=ws1&orientation=squarish`,
      `${IMG}?query=white%20sandalwood%20plant%20young%20seedling%20aromatic%20tree%20nursery%20India%20outdoor%20natural%20light%20simple%20background&width=600&height=600&seq=ws2&orientation=squarish`,
      `${IMG}?query=sandalwood%20tree%20plantation%20rows%20healthy%20green%20plants%20India%20forestry%20farm%20simple%20background&width=600&height=600&seq=ws3&orientation=squarish`,
      `${IMG}?query=white%20sandalwood%20heartwood%20fragrant%20timber%20close%20up%20texture%20India%20simple%20background&width=600&height=600&seq=ws4&orientation=squarish`,
      `${IMG}?query=sandalwood%20seedling%20container%20plant%20nursery%20India%20green%20leaves%20healthy%20growth%20simple%20background&width=600&height=600&seq=ws5&orientation=squarish`
    ],
    cardImage: `${IMG}?query=white%20sandalwood%20tree%20sapling%20healthy%20green%20leaves%20close%20up%20nursery%20pot%20India%20simple%20white%20background&width=400&height=400&seq=prod1&orientation=squarish`,
    features: [
      "Premium quality seedlings",
      "High oil content",
      "Disease-resistant varieties",
      "Containerized for easy transport",
      "Height: 1.5 - 2+ feet"
    ],
    uses: [
      "Religious ceremonies and rituals",
      "Perfume and cosmetic industry",
      "Traditional medicine and Ayurveda",
      "Essential oil extraction",
      "Commercial plantation"
    ]
  },
  {
    id: "red-sanders",
    name: "Red Sanders",
    title: "Red Sanders (Red Sandal / Lal Chandan / Raktha Chandan)",
    category: "red-sanders",
    description:
      "Red Sanders is a precious timber tree known for its deep red heartwood. It is highly valued in international markets for its use in furniture, musical instruments, and traditional medicine. Our red sanders plants are carefully cultivated for optimal growth.",
    images: [
      `${IMG}?query=red%20sanders%20sandalwood%20tree%20sapling%20young%20plant%20green%20leaves%20nursery%20pot%20India%20simple%20clean%20background&width=600&height=600&seq=rs1&orientation=squarish`,
      `${IMG}?query=red%20sandalwood%20plant%20seedling%20deep%20red%20heartwood%20timber%20India%20nursery%20outdoor%20simple%20background&width=600&height=600&seq=rs2&orientation=squarish`,
      `${IMG}?query=red%20sanders%20plantation%20rows%20trees%20India%20forestry%20farm%20lush%20green%20simple%20background&width=600&height=600&seq=rs3&orientation=squarish`,
      `${IMG}?query=red%20sandalwood%20timber%20wood%20grain%20close%20up%20texture%20India%20simple%20background&width=600&height=600&seq=rs4&orientation=squarish`,
      `${IMG}?query=red%20sanders%20seedling%20container%20nursery%20India%20healthy%20green%20growth%20simple%20background&width=600&height=600&seq=rs5&orientation=squarish`
    ],
    cardImage: `${IMG}?query=red%20sanders%20sandalwood%20tree%20sapling%20young%20plant%20green%20leaves%20nursery%20pot%20India%20simple%20clean%20background&width=400&height=400&seq=prod13&orientation=squarish`,
    features: [
      "Authentic red sanders variety",
      "High-quality timber",
      "Slow-growing premium species",
      "Containerized plants",
      "Suitable for commercial cultivation"
    ],
    uses: [
      "High-value timber production",
      "Musical instrument manufacturing",
      "Furniture and woodwork",
      "Traditional medicine",
      "Export market"
    ]
  },
  {
    id: "melia-dubia",
    name: "Melia Dubia",
    title: "Melia Dubia (Malbar Neem / Malbar Veppa)",
    category: "melia-dubia",
    description:
      "Melia Dubia, also known as Malbar Neem, is a fast-growing timber tree ideal for commercial forestry. It is valued for its high-quality wood used in plywood, furniture, and construction. Our Melia Dubia plants are healthy and vigorous.",
    images: [
      `${IMG}?query=melia%20dubia%20malabar%20neem%20tree%20sapling%20young%20plant%20green%20leaves%20nursery%20pot%20India%20simple%20background&width=600&height=600&seq=md1&orientation=squarish`,
      `${IMG}?query=melia%20dubia%20fast%20growing%20timber%20tree%20plantation%20India%20forestry%20farm%20rows%20simple%20background&width=600&height=600&seq=md2&orientation=squarish`,
      `${IMG}?query=malabar%20neem%20tree%20seedling%20container%20nursery%20India%20healthy%20vigorous%20growth%20simple%20background&width=600&height=600&seq=md3&orientation=squarish`,
      `${IMG}?query=melia%20dubia%20wood%20plywood%20timber%20close%20up%20India%20simple%20background&width=600&height=600&seq=md4&orientation=squarish`,
      `${IMG}?query=melia%20dubia%20young%20tree%20leaves%20close%20up%20green%20tropical%20India%20simple%20background&width=600&height=600&seq=md5&orientation=squarish`
    ],
    cardImage: `${IMG}?query=melia%20dubia%20malabar%20neem%20tree%20sapling%20young%20plant%20green%20leaves%20nursery%20pot%20India%20simple%20background&width=400&height=400&seq=prod8&orientation=squarish`,
    features: [
      "Fast-growing species",
      "High timber yield",
      "Disease-resistant",
      "Height: 5 feet",
      "Suitable for commercial plantation"
    ],
    uses: [
      "Plywood manufacturing",
      "Furniture production",
      "Construction timber",
      "Paper pulp industry",
      "Agroforestry"
    ]
  },
  {
    id: "silver-oak",
    name: "Silver Oak",
    title: "Silver Oak",
    category: "silver-oak",
    description:
      "Silver Oak is a popular ornamental and timber tree known for its silvery leaves and strong wood. It is widely used for shade, timber, and as a support tree in coffee and tea plantations. Our Silver Oak plants are healthy and well-maintained.",
    images: [
      `${IMG}?query=silver%20oak%20grevillea%20tree%20sapling%20young%20plant%20silvery%20green%20leaves%20nursery%20pot%20India%20simple%20background&width=600&height=600&seq=so1&orientation=squarish`,
      `${IMG}?query=silver%20oak%20tree%20plantation%20shade%20coffee%20tea%20farm%20India%20rows%20lush%20green%20simple%20background&width=600&height=600&seq=so2&orientation=squarish`,
      `${IMG}?query=grevillea%20robusta%20silver%20oak%20leaves%20close%20up%20silvery%20texture%20India%20simple%20background&width=600&height=600&seq=so3&orientation=squarish`,
      `${IMG}?query=silver%20oak%20seedling%20container%20nursery%20India%20healthy%20growth%20simple%20background&width=600&height=600&seq=so4&orientation=squarish`,
      `${IMG}?query=silver%20oak%20timber%20wood%20strong%20grain%20India%20simple%20background&width=600&height=600&seq=so5&orientation=squarish`
    ],
    cardImage: `${IMG}?query=silver%20oak%20grevillea%20tree%20sapling%20young%20plant%20silvery%20green%20leaves%20nursery%20pot%20India%20simple%20background&width=400&height=400&seq=prod14&orientation=squarish`,
    features: [
      "Fast-growing shade tree",
      "Strong timber wood",
      "Attractive silvery foliage",
      "Height: 1.5-2 feet",
      "Low maintenance"
    ],
    uses: [
      "Shade tree in plantations",
      "Timber production",
      "Coffee and tea plantation support",
      "Ornamental landscaping",
      "Windbreak"
    ]
  },
  {
    id: "teak-stumps",
    name: "Teak Stumps",
    title: "Teak Stumps",
    category: "teak-stumps",
    description:
      "Teak is one of the most valuable timber trees in the world. Our teak stumps are ideal for plantation and forestry purposes. Teak wood is highly durable and resistant to weather, making it perfect for furniture and construction.",
    images: [
      `${IMG}?query=teak%20tree%20stump%20sapling%20young%20plant%20nursery%20forestry%20India%20simple%20clean%20background&width=600&height=600&seq=ts1&orientation=squarish`,
      `${IMG}?query=teak%20plantation%20rows%20trees%20India%20commercial%20forestry%20farm%20lush%20green%20simple%20background&width=600&height=600&seq=ts2&orientation=squarish`,
      `${IMG}?query=teak%20wood%20timber%20grain%20durable%20close%20up%20India%20simple%20background&width=600&height=600&seq=ts3&orientation=squarish`
    ],
    cardImage: `${IMG}?query=teak%20tree%20stump%20sapling%20young%20plant%20nursery%20forestry%20India%20simple%20clean%20background&width=400&height=400&seq=prod5&orientation=squarish`,
    features: [
      "Premium teak variety",
      "High survival rate",
      "Weather-resistant wood",
      "Long-term investment",
      "Suitable for commercial forestry"
    ],
    uses: [
      "High-value timber production",
      "Furniture manufacturing",
      "Ship building",
      "Construction",
      "Export market"
    ]
  },
  {
    id: "banyan",
    name: "Banyan",
    title: "Banyan Tree",
    category: "banyan",
    description:
      "The Banyan tree is a majestic and sacred tree in Indian culture. It is known for its extensive aerial roots and wide canopy. Our Banyan plants are perfect for landscaping, parks, and religious sites.",
    images: [
      `${IMG}?query=banyan%20tree%20sapling%20aerial%20roots%20young%20plant%20nursery%20pot%20India%20simple%20clean%20background&width=600&height=600&seq=bn1&orientation=squarish`,
      `${IMG}?query=banyan%20tree%20wide%20canopy%20aerial%20roots%20majestic%20India%20park%20landscape%20simple%20background&width=600&height=600&seq=bn2&orientation=squarish`
    ],
    cardImage: `${IMG}?query=banyan%20tree%20sapling%20aerial%20roots%20young%20plant%20nursery%20pot%20India%20simple%20clean%20background&width=400&height=400&seq=prod4&orientation=squarish`,
    features: [
      "Sacred and cultural significance",
      "Extensive canopy",
      "Long lifespan",
      "Low maintenance",
      "Excellent shade provider"
    ],
    uses: [
      "Landscaping and parks",
      "Religious sites",
      "Shade tree",
      "Environmental conservation",
      "Urban forestry"
    ]
  },
  {
    id: "black-jamun",
    name: "Black Jamun",
    title: "Black Jamun",
    category: "black-jamun",
    description:
      "Black Jamun is a fruit-bearing tree known for its delicious purple-black fruits. The fruits are rich in nutrients and have medicinal properties. Our Black Jamun plants are healthy and produce abundant fruits.",
    images: [
      `${IMG}?query=black%20jamun%20java%20plum%20tree%20sapling%20green%20leaves%20nursery%20pot%20India%20simple%20clean%20background&width=600&height=600&seq=bj1&orientation=squarish`
    ],
    cardImage: `${IMG}?query=black%20jamun%20java%20plum%20tree%20sapling%20green%20leaves%20nursery%20pot%20India%20simple%20clean%20background&width=400&height=400&seq=prod2&orientation=squarish`,
    features: [
      "Fruit-bearing tree",
      "Nutritious fruits",
      "Medicinal properties",
      "Height: 3 feet",
      "Easy to grow"
    ],
    uses: [
      "Fresh fruit consumption",
      "Juice and jam production",
      "Traditional medicine",
      "Diabetes management",
      "Home gardens"
    ]
  },
  {
    id: "curry-leaves",
    name: "Curry Leaves",
    title: "Curry Leaves",
    category: "curry-leaves",
    description:
      "Curry Leaves are an essential ingredient in Indian cuisine. The aromatic leaves are used for flavoring dishes and have numerous health benefits. Our Curry Leaves plants are fresh and healthy.",
    images: [
      `${IMG}?query=curry%20leaves%20plant%20small%20shrub%20aromatic%20green%20leaves%20nursery%20pot%20India%20simple%20background&width=600&height=600&seq=cl1&orientation=squarish`,
      `${IMG}?query=curry%20leaves%20close%20up%20fresh%20aromatic%20green%20India%20simple%20clean%20background&width=600&height=600&seq=cl2&orientation=squarish`,
      `${IMG}?query=curry%20leaves%20plant%20healthy%20growth%20container%20nursery%20India%20simple%20background&width=600&height=600&seq=cl3&orientation=squarish`
    ],
    cardImage: `${IMG}?query=curry%20leaves%20plant%20small%20shrub%20aromatic%20green%20leaves%20nursery%20pot%20India%20simple%20background&width=400&height=400&seq=prod3&orientation=squarish`,
    features: [
      "Aromatic leaves",
      "Easy to grow",
      "Height: 2 feet",
      "Continuous harvest",
      "Low maintenance"
    ],
    uses: [
      "Culinary flavoring",
      "Traditional medicine",
      "Hair care",
      "Digestive health",
      "Kitchen gardens"
    ]
  },
  {
    id: "lemon",
    name: "Lemon",
    title: "Lemon Tree",
    category: "lemon",
    description:
      "Lemon trees are popular fruit-bearing plants known for their tangy citrus fruits. Our Lemon plants are healthy and produce abundant fruits. Perfect for home gardens and commercial orchards.",
    images: [
      `${IMG}?query=lemon%20citrus%20tree%20sapling%20small%20plant%20green%20leaves%20yellow%20fruit%20nursery%20pot%20India%20simple%20background&width=600&height=600&seq=lm1&orientation=squarish`,
      `${IMG}?query=lemon%20tree%20fruit%20close%20up%20yellow%20citrus%20India%20garden%20simple%20clean%20background&width=600&height=600&seq=lm2&orientation=squarish`,
      `${IMG}?query=lemon%20tree%20plantation%20orchard%20rows%20India%20simple%20background&width=600&height=600&seq=lm3&orientation=squarish`
    ],
    cardImage: `${IMG}?query=lemon%20citrus%20tree%20sapling%20small%20plant%20green%20leaves%20yellow%20fruit%20nursery%20pot%20India%20simple%20background&width=400&height=400&seq=prod6&orientation=squarish`,
    features: [
      "Citrus fruit tree",
      "High yield",
      "Height: 4 feet",
      "Year-round fruiting",
      "Vitamin C rich"
    ],
    uses: [
      "Fresh fruit consumption",
      "Juice production",
      "Culinary uses",
      "Health drinks",
      "Home gardens"
    ]
  },
  {
    id: "mahagoni",
    name: "Mahagoni",
    title: "Mahagoni (Mahogany)",
    category: "mahagoni",
    description:
      "Mahagoni is a premium timber tree valued for its beautiful reddish-brown wood. It is widely used in high-quality furniture and woodwork. Our Mahagoni plants are of excellent quality.",
    images: [
      `${IMG}?query=mahogany%20tree%20sapling%20young%20plant%20green%20leaves%20nursery%20pot%20India%20simple%20clean%20background&width=600&height=600&seq=mh1&orientation=squarish`,
      `${IMG}?query=mahogany%20plantation%20rows%20trees%20India%20forestry%20farm%20lush%20green%20simple%20background&width=600&height=600&seq=mh2&orientation=squarish`,
      `${IMG}?query=mahogany%20wood%20grain%20reddish%20brown%20timber%20close%20up%20India%20simple%20background&width=600&height=600&seq=mh3&orientation=squarish`,
      `${IMG}?query=mahogany%20seedling%20container%20nursery%20India%20healthy%20growth%20simple%20background&width=600&height=600&seq=mh4&orientation=squarish`
    ],
    cardImage: `${IMG}?query=mahogany%20tree%20sapling%20young%20plant%20green%20leaves%20nursery%20pot%20India%20simple%20clean%20background&width=400&height=400&seq=prod7&orientation=squarish`,
    features: [
      "Premium timber wood",
      "Beautiful grain pattern",
      "Height: 3-5 feet",
      "Durable and strong",
      "High market value"
    ],
    uses: [
      "High-end furniture",
      "Musical instruments",
      "Interior woodwork",
      "Boat building",
      "Commercial forestry"
    ]
  },
  {
    id: "neem",
    name: "Neem",
    title: "Neem Tree",
    category: "neem",
    description:
      "Neem is a versatile tree known for its medicinal properties and pest-repellent qualities. Every part of the neem tree has beneficial uses. Our Neem plants are healthy and vigorous.",
    images: [
      `${IMG}?query=neem%20tree%20sapling%20young%20plant%20green%20leaves%20medicinal%20nursery%20pot%20India%20simple%20clean%20background&width=600&height=600&seq=nm1&orientation=squarish`,
      `${IMG}?query=neem%20tree%20leaves%20close%20up%20medicinal%20aromatic%20India%20simple%20background&width=600&height=600&seq=nm2&orientation=squarish`
    ],
    cardImage: `${IMG}?query=neem%20tree%20sapling%20young%20plant%20green%20leaves%20medicinal%20nursery%20pot%20India%20simple%20clean%20background&width=400&height=400&seq=prod9&orientation=squarish`,
    features: [
      "Medicinal tree",
      "Natural pest repellent",
      "Height: 4 feet",
      "Fast-growing",
      "Drought-resistant"
    ],
    uses: [
      "Traditional medicine",
      "Organic pesticides",
      "Cosmetics and soaps",
      "Timber",
      "Environmental conservation"
    ]
  },
  {
    id: "pomegranate",
    name: "Pomegranate",
    title: "Pomegranate Tree",
    category: "pomegranate",
    description:
      "Pomegranate is a fruit-bearing tree known for its delicious and nutritious fruits. The fruits are rich in antioxidants and vitamins. Our Pomegranate plants are healthy and productive.",
    images: [
      `${IMG}?query=pomegranate%20tree%20sapling%20small%20plant%20red%20fruit%20green%20leaves%20nursery%20pot%20India%20simple%20background&width=600&height=600&seq=pg1&orientation=squarish`,
      `${IMG}?query=pomegranate%20fruit%20close%20up%20red%20antioxidant%20rich%20India%20garden%20simple%20clean%20background&width=600&height=600&seq=pg2&orientation=squarish`
    ],
    cardImage: `${IMG}?query=pomegranate%20tree%20sapling%20small%20plant%20red%20fruit%20green%20leaves%20nursery%20pot%20India%20simple%20background&width=400&height=400&seq=prod10&orientation=squarish`,
    features: [
      "Fruit-bearing tree",
      "Antioxidant-rich fruits",
      "Height: 4 feet",
      "High yield",
      "Ornamental value"
    ],
    uses: [
      "Fresh fruit consumption",
      "Juice production",
      "Health supplements",
      "Commercial orchards",
      "Home gardens"
    ]
  },
  {
    id: "pongamia",
    name: "Pongamia",
    title: "Pongamia Tree",
    category: "pongamia",
    description:
      "Pongamia is a nitrogen-fixing tree used for biodiesel production and environmental conservation. It is also valued for its medicinal properties. Our Pongamia plants are of excellent quality.",
    images: [
      `${IMG}?query=pongamia%20tree%20sapling%20young%20plant%20green%20leaves%20biodiesel%20nursery%20pot%20India%20simple%20clean%20background&width=600&height=600&seq=pn1&orientation=squarish`
    ],
    cardImage: `${IMG}?query=pongamia%20tree%20sapling%20young%20plant%20green%20leaves%20biodiesel%20nursery%20pot%20India%20simple%20clean%20background&width=400&height=400&seq=prod11&orientation=squarish`,
    features: [
      "Biodiesel source",
      "Nitrogen-fixing",
      "Height: 3-4 feet",
      "Drought-tolerant",
      "Medicinal properties"
    ],
    uses: [
      "Biodiesel production",
      "Soil improvement",
      "Traditional medicine",
      "Shade tree",
      "Environmental conservation"
    ]
  },
  {
    id: "rain-tree",
    name: "Rain Tree",
    title: "Rain Tree",
    category: "rain-tree",
    description:
      "Rain Tree is a large shade tree known for its wide-spreading canopy. It is popular for landscaping and urban forestry. Our Rain Tree plants are healthy and fast-growing.",
    images: [
      `${IMG}?query=rain%20tree%20sapling%20young%20plant%20wide%20canopy%20green%20leaves%20nursery%20pot%20India%20simple%20background&width=600&height=600&seq=rt1&orientation=squarish`
    ],
    cardImage: `${IMG}?query=rain%20tree%20sapling%20young%20plant%20wide%20canopy%20green%20leaves%20nursery%20pot%20India%20simple%20background&width=400&height=400&seq=prod12&orientation=squarish`,
    features: [
      "Large shade tree",
      "Wide canopy",
      "Height: 4 feet",
      "Fast-growing",
      "Ornamental value"
    ],
    uses: [
      "Shade tree",
      "Urban landscaping",
      "Parks and gardens",
      "Avenue planting",
      "Environmental conservation"
    ]
  }
];

const homeProductOrder = [
  "white-sandal",
  "black-jamun",
  "curry-leaves",
  "banyan",
  "teak-stumps",
  "lemon",
  "mahagoni",
  "melia-dubia",
  "neem",
  "pomegranate",
  "pongamia",
  "rain-tree",
  "red-sanders",
  "silver-oak"
];

const navProducts = [
  { name: "White Sandal (Chandan/Srikandham)", hash: "#white-sandal" },
  { name: "Red Sanders (Red Sandal)", hash: "#red-sanders" },
  { name: "Melia Dubia (Malbar neem)", hash: "#melia-dubia" },
  { name: "Silver Oak", hash: "#silver-oak" },
  { name: "Teak Stumps", hash: "#teak-stumps" },
  { name: "Banyan", hash: "#banyan" },
  { name: "Black Jamun", hash: "#black-jamun" },
  { name: "Curry Leaves", hash: "#curry-leaves" },
  { name: "Lemon", hash: "#lemon" },
  { name: "Mahagoni", hash: "#mahagoni" },
  { name: "Neem", hash: "#neem" },
  { name: "Pomegranate", hash: "#pomegranate" },
  { name: "Pongamia", hash: "#pongamia" },
  { name: "Rain Tree", hash: "#rain-tree" }
];

const heroSlides = [
  {
    image: `${IMG}?query=beautiful%20white%20sandalwood%20tree%20nursery%20plantation%20lush%20green%20leaves%20tropical%20forest%20India%20professional%20photography%20natural%20light&width=1920&height=1080&seq=hero1&orientation=landscape`,
    title1: "Good quality",
    title2: "plants"
  },
  {
    image: `${IMG}?query=high%20standard%20nursery%20farm%20rows%20of%20healthy%20green%20seedlings%20plants%20in%20containers%20outdoor%20tropical%20India%20sunlight%20professional&width=1920&height=1080&seq=hero2&orientation=landscape`,
    title1: "High standard",
    title2: "nursery"
  },
  {
    image: `${IMG}?query=well%20structured%20plantation%20forestry%20trees%20rows%20organized%20farm%20land%20Tamil%20Nadu%20India%20aerial%20view%20lush%20green%20landscape&width=1920&height=1080&seq=hero3&orientation=landscape`,
    title1: "Well-cultured and structured",
    title2: "plantation"
  }
];

const pricing = [
  {
    image: `${IMG}?query=white%20sandalwood%20tree%20sapling%20nursery%20plant%20green%20leaves%20close%20up%20simple%20white%20background&width=64&height=64&seq=pricing-white-sandal&orientation=squarish`,
    name: "White Sandal (Chandan/Srikandham)",
    feet: "1.5 - 2+",
    hash: "#white-sandal"
  },
  {
    image: `${IMG}?query=black%20jamun%20java%20plum%20tree%20sapling%20nursery%20plant%20green%20leaves%20simple%20white%20background&width=64&height=64&seq=pricing-black-jamun&orientation=squarish`,
    name: "Black Jamun",
    feet: "3",
    hash: "#black-jamun"
  },
  {
    image: `${IMG}?query=curry%20leaves%20plant%20small%20tree%20nursery%20sapling%20green%20aromatic%20leaves%20simple%20white%20background&width=64&height=64&seq=pricing-curry-leaves&orientation=squarish`,
    name: "Curry Leaves",
    feet: "2",
    hash: "#curry-leaves"
  },
  {
    image: `${IMG}?query=banyan%20tree%20sapling%20young%20plant%20aerial%20roots%20green%20leaves%20nursery%20simple%20white%20background&width=64&height=64&seq=pricing-banyan&orientation=squarish`,
    name: "Banyan",
    feet: "-",
    hash: "#banyan"
  },
  {
    image: `${IMG}?query=melia%20dubia%20malabar%20neem%20tree%20sapling%20fast%20growing%20nursery%20plant%20green%20leaves%20simple%20white%20background&width=64&height=64&seq=pricing-melia-dubia&orientation=squarish`,
    name: "Melia Dubia (Malbar neem)",
    feet: "5",
    hash: "#melia-dubia"
  },
  {
    image: `${IMG}?query=neem%20tree%20sapling%20medicinal%20plant%20nursery%20green%20leaves%20simple%20white%20background&width=64&height=64&seq=pricing-neem&orientation=squarish`,
    name: "Neem",
    feet: "4",
    hash: "#neem"
  },
  {
    image: `${IMG}?query=pomegranate%20tree%20sapling%20nursery%20plant%20green%20leaves%20fruit%20simple%20white%20background&width=64&height=64&seq=pricing-pomegranate&orientation=squarish`,
    name: "Pomegranate",
    feet: "4",
    hash: "#pomegranate"
  },
  {
    image: `${IMG}?query=red%20sanders%20red%20sandalwood%20tree%20sapling%20nursery%20plant%20simple%20white%20background&width=64&height=64&seq=pricing-red-sanders&orientation=squarish`,
    name: "Red Sanders",
    feet: "-",
    hash: "#red-sanders"
  }
];

const filters = [
  { id: "all", label: "All" },
  { id: "white-sandal", label: "White Sandal" },
  { id: "red-sanders", label: "Red Sanders" },
  { id: "melia-dubia", label: "Melia Dubia" },
  { id: "silver-oak", label: "Silver Oak" }
];
