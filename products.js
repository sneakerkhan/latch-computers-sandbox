const PRODUCTS = [
  // Out-of-box / retail street prices × 1.015 margin
  { id: 'lc-01', name: 'Gigabyte RTX 5090 Gaming OC', category: 'GPUs', price: 6597, was: 6699, rating: 4.9, stock: 2, badges: ['new', 'best'], blurb: '32GB GDDR7, ~$6500 street' },
  { id: 'lc-02', name: 'MSI RTX 5090 Gaming Trio OC', category: 'GPUs', price: 7003, rating: 4.9, stock: 1, badges: ['new', 'trending'], blurb: '32GB GDDR7, ~$6900 street' },
  { id: 'lc-03', name: 'AMD Ryzen 9 9950X3D', category: 'CPUs', price: 593, was: 620, rating: 4.9, stock: 8, badges: ['new', 'best'], blurb: '16-core Zen 5 3D V-Cache, ~$584 street' },
  { id: 'lc-04', name: 'Intel Core Ultra 9 285K', category: 'CPUs', price: 558, rating: 4.7, stock: 6, badges: ['new', 'trending'], blurb: '24-core Arrow Lake, ~$550 street' },
  { id: 'lc-05', name: 'Samsung 990 Pro 2TB', category: 'Storage', price: 152, was: 169, rating: 4.8, stock: 20, badges: ['best', 'deal'], blurb: 'Gen4 NVMe, ~$150 street' },
  { id: 'lc-06', name: 'Corsair Vengeance DDR5 32GB 6000', category: 'RAM', price: 101, rating: 4.6, stock: 30, badges: ['new'], blurb: 'CL30 kit, ~$100 street' },
  { id: 'lc-07', name: 'LG 27" 4K OLED 240Hz', category: 'Monitors', price: 1015, was: 1099, rating: 4.8, stock: 4, badges: ['new', 'best'], blurb: '27GS95QE class, ~$1000 street' },
  { id: 'lc-08', name: 'Apple MacBook Pro 14 M4 Pro', category: 'Laptops', price: 2030, rating: 4.9, stock: 5, badges: ['best'], blurb: '14-inch, 24GB/512GB, ~$2000 street' },
  { id: 'lc-09', name: 'Framework Laptop 16', category: 'Laptops', price: 1523, rating: 4.7, stock: 7, badges: ['new', 'trending'], blurb: 'Modular, AMD Ryzen AI, ~$1500 street' },
  { id: 'lc-10', name: 'Dell XPS 14 OLED', category: 'Laptops', price: 1677, was: 1799, rating: 4.6, stock: 9, badges: ['deal'], blurb: '14-inch OLED, Core Ultra, ~$1650 street' },

  // High-spec custom builds (DIY cost estimate × 1.015)
  { id: 'lc-11', name: 'Latch Forge 5090 Custom', category: 'Desktops', price: 10150, rating: 4.9, stock: 2, badges: ['new', 'best'], blurb: 'Ryzen 9 9950X3D + RTX 5090, 64GB, 2TB — built' },
  { id: 'lc-12', name: 'Latch Studio Threadripper', category: 'Desktops', price: 8120, rating: 4.8, stock: 1, badges: ['new', 'trending'], blurb: 'Threadripper 7000 + dual RTX 5080, 128GB — built' },
  { id: 'lc-13', name: 'Latch Quiet Office SFF', category: 'Desktops', price: 1218, rating: 4.6, stock: 6, badges: ['new', 'deal'], blurb: 'Ryzen 7 9700X, 32GB, no GPU, fan-quiet — built' },
  { id: 'lc-14', name: 'Latch Creator 5080', category: 'Desktops', price: 4568, rating: 4.8, stock: 3, badges: ['new', 'best'], blurb: 'Core Ultra 9 285K + RTX 5080, 64GB, 4TB — built' },

  // Server hardware (refurbished/street × 1.015)
  { id: 'lc-15', name: 'Dell PowerEdge R760 2U', category: 'Servers', price: 8627, was: 9200, rating: 4.7, stock: 2, badges: ['new', 'best'], blurb: 'Dual Xeon, 128GB DDR5, CTO — refurbished ~$8500' },
  { id: 'lc-16', name: 'HPE ProLiant DL380 Gen11', category: 'Servers', price: 9142, rating: 4.6, stock: 1, badges: ['new', 'trending'], blurb: 'Dual Xeon Gold, 256GB, 8-bay — ~$9000 street' },
  { id: 'lc-17', name: 'Supermicro 1U Edge Server', category: 'Servers', price: 3045, rating: 4.5, stock: 4, badges: ['new'], blurb: 'Xeon Silver, 64GB, 4-bay NVMe — ~$3000' },
  { id: 'lc-18', name: 'Dell PowerEdge R660 1U', category: 'Servers', price: 5583, was: 5999, rating: 4.6, stock: 3, badges: ['deal', 'best'], blurb: 'Dual Xeon, 64GB, CTO — ~$5500 refurbished' },

  // Additional real retail parts
  { id: 'lc-19', name: 'NVIDIA RTX 5080 Founders', category: 'GPUs', price: 1421, rating: 4.8, stock: 3, badges: ['new', 'trending'], blurb: '16GB GDDR7, ~$1400 street' },
  { id: 'lc-20', name: 'AMD Ryzen 7 9800X3D', category: 'CPUs', price: 487, was: 520, rating: 4.9, stock: 10, badges: ['best', 'deal'], blurb: '8-core 3D V-Cache, ~$480 street' },
  { id: 'lc-21', name: 'Samsung 9100 Pro 4TB Gen5', category: 'Storage', price: 406, rating: 4.8, stock: 8, badges: ['new'], blurb: 'Gen5 NVMe, ~$400 street' },
  { id: 'lc-22', name: 'ASUS ROG Swift 32" 4K 240Hz', category: 'Monitors', price: 1218, rating: 4.7, stock: 3, badges: ['new', 'best'], blurb: '32-inch OLED, ~$1200 street' },
  { id: 'lc-23', name: 'Logitech MX Master 3S', category: 'Mice', price: 101, rating: 4.7, stock: 25, badges: ['best'], blurb: 'Ergonomic wireless, ~$100 street' },
  { id: 'lc-24', name: 'Keychron Q1 Pro', category: 'Keyboards', price: 193, was: 210, rating: 4.6, stock: 12, badges: ['new', 'deal'], blurb: '75% wireless hot-swap, ~$190 street' },
  { id: 'lc-25', name: 'UniFi Dream Machine Pro', category: 'Networking', price: 406, rating: 4.7, stock: 6, badges: ['new', 'trending'], blurb: 'Enterprise gateway, ~$400 street' }
];
