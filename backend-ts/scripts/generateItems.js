const fs = require('fs');
const path = require('path');

// Categories and sample data for generating diverse items
const categories = [
  'Electronics', 'Furniture', 'Office Supplies', 'Appliances', 
  'Books', 'Clothing', 'Sports', 'Home & Garden', 'Tools', 'Automotive'
];

const electronics = [
  'Laptop', 'Smartphone', 'Tablet', 'Monitor', 'Keyboard', 'Mouse', 'Headphones', 'Speaker',
  'Webcam', 'Microphone', 'Printer', 'Scanner', 'Router', 'Switch', 'Cable', 'Adapter',
  'Charger', 'Battery', 'Memory Card', 'Hard Drive', 'SSD', 'Graphics Card', 'Processor',
  'Motherboard', 'RAM', 'Power Supply', 'Case', 'Cooling Fan', 'Thermal Paste', 'Screwdriver Set'
];

const furniture = [
  'Chair', 'Desk', 'Table', 'Shelf', 'Cabinet', 'Drawer', 'Bed', 'Sofa', 'Armchair',
  'Coffee Table', 'Dining Table', 'Bookshelf', 'Wardrobe', 'Dresser', 'Nightstand',
  'Ottoman', 'Bench', 'Stool', 'Bar Stool', 'Office Chair', 'Gaming Chair', 'Ergonomic Chair',
  'Standing Desk', 'L-Shaped Desk', 'Corner Desk', 'Filing Cabinet', 'Storage Unit'
];

const officeSupplies = [
  'Pen', 'Pencil', 'Marker', 'Highlighter', 'Notebook', 'Paper', 'Folder', 'Binder',
  'Stapler', 'Staples', 'Tape', 'Glue', 'Scissors', 'Ruler', 'Calculator', 'Calendar',
  'Whiteboard', 'Bulletin Board', 'Push Pins', 'Paper Clips', 'Rubber Bands', 'Sticky Notes',
  'Index Cards', 'Envelopes', 'Labels', 'Stamps', 'Ink Cartridges', 'Toner'
];

const appliances = [
  'Refrigerator', 'Microwave', 'Oven', 'Stove', 'Dishwasher', 'Washing Machine', 'Dryer',
  'Coffee Maker', 'Blender', 'Food Processor', 'Mixer', 'Toaster', 'Kettle', 'Fan',
  'Air Conditioner', 'Heater', 'Vacuum Cleaner', 'Iron', 'Hair Dryer', 'Electric Shaver',
  'Electric Toothbrush', 'Alarm Clock', 'Radio', 'Television', 'DVD Player', 'Game Console'
];

const books = [
  'Programming', 'Business', 'Science', 'History', 'Philosophy', 'Literature', 'Art',
  'Cooking', 'Travel', 'Self-Help', 'Biography', 'Fiction', 'Non-Fiction', 'Reference',
  'Textbook', 'Novel', 'Poetry', 'Drama', 'Comic', 'Magazine', 'Journal', 'Dictionary',
  'Encyclopedia', 'Atlas', 'Manual', 'Guide', 'Handbook', 'Directory', 'Catalog'
];

const clothing = [
  'Shirt', 'Pants', 'Dress', 'Skirt', 'Jacket', 'Coat', 'Sweater', 'Hoodie', 'T-Shirt',
  'Jeans', 'Shorts', 'Socks', 'Underwear', 'Bra', 'Pajamas', 'Robe', 'Suit', 'Tie',
  'Scarf', 'Gloves', 'Hat', 'Cap', 'Beanie', 'Belt', 'Wallet', 'Bag', 'Backpack',
  'Purse', 'Luggage', 'Shoes', 'Boots', 'Sandals', 'Sneakers'
];

const sports = [
  'Basketball', 'Football', 'Soccer Ball', 'Tennis Racket', 'Golf Club', 'Baseball Bat',
  'Hockey Stick', 'Skateboard', 'Bicycle', 'Treadmill', 'Dumbbells', 'Yoga Mat',
  'Resistance Bands', 'Jump Rope', 'Swimming Goggles', 'Helmet', 'Protective Gear',
  'Sports Jersey', 'Athletic Shoes', 'Water Bottle', 'Protein Powder', 'Energy Bar'
];

const homeGarden = [
  'Plant', 'Flower', 'Tree', 'Shrub', 'Seed', 'Fertilizer', 'Pot', 'Planter', 'Garden Tool',
  'Shovel', 'Rake', 'Hoe', 'Pruner', 'Watering Can', 'Hose', 'Sprinkler', 'Fence',
  'Gate', 'Path', 'Lighting', 'Fountain', 'Statue', 'Bench', 'Table', 'Chair', 'Umbrella'
];

const tools = [
  'Hammer', 'Screwdriver', 'Wrench', 'Pliers', 'Saw', 'Drill', 'Sander', 'Grinder',
  'Welder', 'Cutter', 'File', 'Chisel', 'Level', 'Square', 'Tape Measure', 'Clamp',
  'Vise', 'Workbench', 'Toolbox', 'Ladder', 'Scaffold', 'Safety Equipment', 'Gloves',
  'Goggles', 'Ear Protection', 'Respirator', 'Hard Hat', 'Safety Vest'
];

const automotive = [
  'Car', 'Truck', 'Motorcycle', 'Bicycle', 'Tire', 'Battery', 'Oil Filter', 'Air Filter',
  'Brake Pad', 'Spark Plug', 'Wiper Blade', 'Headlight', 'Taillight', 'Mirror', 'Horn',
  'Radio', 'GPS', 'Seat Cover', 'Floor Mat', 'Trunk Organizer', 'Car Wash Kit',
  'Wax', 'Polish', 'Cleaner', 'Tire Pressure Gauge', 'Jumper Cables', 'Tool Kit'
];

const categoryItems = {
  'Electronics': electronics,
  'Furniture': furniture,
  'Office Supplies': officeSupplies,
  'Appliances': appliances,
  'Books': books,
  'Clothing': clothing,
  'Sports': sports,
  'Home & Garden': homeGarden,
  'Tools': tools,
  'Automotive': automotive
};

function generateRandomPrice(category) {
  const basePrices = {
    'Electronics': { min: 20, max: 3000 },
    'Furniture': { min: 50, max: 2000 },
    'Office Supplies': { min: 5, max: 200 },
    'Appliances': { min: 30, max: 1500 },
    'Books': { min: 10, max: 150 },
    'Clothing': { min: 15, max: 500 },
    'Sports': { min: 20, max: 800 },
    'Home & Garden': { min: 10, max: 1000 },
    'Tools': { min: 15, max: 500 },
    'Automotive': { min: 25, max: 2000 }
  };
  
  const range = basePrices[category] || { min: 10, max: 1000 };
  return Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
}

function generateItems(count = 2000) {
  const items = [];
  
  for (let i = 1; i <= count; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const categoryItemList = categoryItems[category];
    const baseItem = categoryItemList[Math.floor(Math.random() * categoryItemList.length)];
    
    // Add variety with prefixes and suffixes
    const prefixes = ['Premium', 'Professional', 'Deluxe', 'Standard', 'Basic', 'Advanced', 'Smart', 'Wireless', 'Portable', 'Compact'];
    const suffixes = ['Pro', 'Plus', 'Max', 'Elite', 'Classic', 'Modern', 'Traditional', 'Contemporary', 'Vintage', 'Luxury'];
    
    let name = baseItem;
    if (Math.random() > 0.5) {
      name = `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${name}`;
    }
    if (Math.random() > 0.7) {
      name = `${name} ${suffixes[Math.floor(Math.random() * suffixes.length)]}`;
    }
    
    // Add model numbers for electronics
    if (category === 'Electronics' && Math.random() > 0.6) {
      const model = Math.floor(Math.random() * 9999) + 1000;
      name = `${name} ${model}`;
    }
    
    items.push({
      id: i,
      name: name,
      category: category,
      price: generateRandomPrice(category)
    });
  }
  
  return items;
}

// Generate and save items
const items = generateItems(2000);
const outputPath = path.join(__dirname, '../../data/items.json');

// Ensure the data directory exists
const dataDir = path.dirname(outputPath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

fs.writeFileSync(outputPath, JSON.stringify(items, null, 2));
console.log(`Generated ${items.length} items and saved to ${outputPath}`);
console.log('Categories used:', categories);
console.log('Price range: $' + Math.min(...items.map(i => i.price)) + ' - $' + Math.max(...items.map(i => i.price)));
