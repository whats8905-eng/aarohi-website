(() => {
  'use strict';

  /*
   * FRONTEND CONFIGURATION
   * Replace with AAROHI IT SOLUTIONS' real business contacts.
   * WhatsApp format: country code + number, digits only.
   */
  const BUSINESS_CONTACTS = {
    whatsappNumber: '919404807266', // AAROHI IT SOLUTIONS WhatsApp (India +91)
    emailAddress: 'aarohiitsolutions22@gmail.com' // Default recipient for email enquiries
  };

  const PARTS = {
    cpu: [
      { id: 'ryzen-5-5600', brand: 'amd', label: 'AMD Ryzen 5 5600 · AM4 / DDR4', price: 0, priceLabel: 'Price to confirm', pricePending: true, socket: 'AM4', memory: 'DDR4', integrated: false, generation: 5000 },
      { id: 'ryzen-5-7600x', brand: 'amd', label: 'AMD Ryzen 5 7600X · AM5 / DDR5', price: 0, priceLabel: 'Price to confirm', pricePending: true, socket: 'AM5', memory: 'DDR5', integrated: true, generation: 7000 },
      { id: "i3-7100", brand: "intel", label: "Intel Core i3-7100", price: 1458, priceMin: 1117, priceMax: 1800, priceLabel: "₹1,117–₹1,800", socket: "LGA1151-6/7", memory: "DDR4", integrated: true },
      { id: "i3-9110", brand: "intel", label: "Intel Core i3-9110", price: 3000, priceMin: 3000, priceMax: 3000, priceLabel: "₹3,000", socket: "LGA1151-8/9", memory: "DDR4", integrated: true },
      { id: "i3-4130", brand: "intel", label: "Intel Core i3-4130", price: 1237, priceMin: 1237, priceMax: 1237, priceLabel: "₹1,237", socket: "LGA1150", memory: "DDR3", integrated: true },
      { id: "i3-3220", brand: "intel", label: "Intel Core i3-3220", price: 1400, priceMin: 1300, priceMax: 1500, priceLabel: "₹1,300–₹1,500", socket: "LGA1155", memory: "DDR3", integrated: true },
      { id: "i3-6100", brand: "intel", label: "Intel Core i3-6100", price: 1100, priceMin: 1000, priceMax: 1200, priceLabel: "₹1,000–₹1,200", socket: "LGA1151-6/7", memory: "DDR4", integrated: true },
      { id: "i3-8th", brand: "intel", label: "Intel Core i3 8th Gen (exact model to confirm)", price: 3100, priceMin: 3000, priceMax: 3200, priceLabel: "₹3,000–₹3,200", socket: "LGA1151-8/9", memory: "DDR4", integrated: true },
      { id: "i3-6100t", brand: "intel", label: "Intel Core i3-6100T", price: 1147, priceMin: 1147, priceMax: 1147, priceLabel: "₹1,147", socket: "LGA1151-6/7", memory: "DDR4", integrated: true },
      { id: "i3-14100f", brand: "intel", label: "Intel Core i3-14100F", price: 17000, priceMin: 17000, priceMax: 17000, priceLabel: "₹17,000", socket: "LGA1700", memory: "DDR4", generation: 14, integrated: false },
      { id: "i3-2120", brand: "intel", label: "Intel Core i3-2120", price: 1000, priceMin: 1000, priceMax: 1000, priceLabel: "₹1,000", socket: "LGA1155", memory: "DDR3", integrated: true },
      { id: "i3-12100", brand: "intel", label: "Intel Core i3-12100", price: 12000, priceMin: 12000, priceMax: 12000, priceLabel: "₹12,000", socket: "LGA1700", memory: "DDR4", generation: 12, integrated: true },
      { id: "i3-10100f", brand: "intel", label: "Intel Core i3-10100F", price: 7750, priceMin: 7500, priceMax: 8000, priceLabel: "₹7,500–₹8,000", socket: "LGA1200", memory: "DDR4", integrated: false },
      { id: "i5-2500", brand: "intel", label: "Intel Core i5-2500", price: 1787, priceMin: 1787, priceMax: 1787, priceLabel: "₹1,787", socket: "LGA1155", memory: "DDR3", integrated: true },
      { id: "i5-3330-3470", brand: "intel", label: "Intel Core i5-3330 / i5-3470 (select exact model in notes)", price: 2000, priceMin: 2000, priceMax: 2000, priceLabel: "₹2,000", socket: "LGA1155", memory: "DDR3", integrated: true },
      { id: "i5-6500-6400", brand: "intel", label: "Intel Core i5-6500 / i5-6400 (select exact model in notes)", price: 2450, priceMin: 2300, priceMax: 2600, priceLabel: "₹2,300–₹2,600", socket: "LGA1151-6/7", memory: "DDR4", integrated: true },
      { id: "i5-4570-4590", brand: "intel", label: "Intel Core i5-4570 / i5-4590 (select exact model in notes)", price: 3253, priceMin: 2806, priceMax: 3700, priceLabel: "₹2,806–₹3,700", socket: "LGA1150", memory: "DDR3", integrated: true },
      { id: "i5-7500", brand: "intel", label: "Intel Core i5-7500", price: 3400, priceMin: 3000, priceMax: 3800, priceLabel: "₹3,000–₹3,800", socket: "LGA1151-6/7", memory: "DDR4", integrated: true },
      { id: "i5-8500", brand: "intel", label: "Intel Core i5-8500", price: 5750, priceMin: 5500, priceMax: 6000, priceLabel: "₹5,500–₹6,000", socket: "LGA1151-8/9", memory: "DDR4", integrated: true },
      { id: "i5-9400", brand: "intel", label: "Intel Core i5-9400", price: 7550, priceMin: 7300, priceMax: 7800, priceLabel: "₹7,300–₹7,800", socket: "LGA1151-8/9", memory: "DDR4", integrated: true },
      { id: "i5-12400f", brand: "intel", label: "Intel Core i5-12400F", price: 16750, priceMin: 16000, priceMax: 17500, priceLabel: "₹16,000–₹17,500", socket: "LGA1700", memory: "DDR4", generation: 12, integrated: false },
      { id: "i5-14400f", brand: "intel", label: "Intel Core i5-14400F", price: 17000, priceMin: 16000, priceMax: 18000, priceLabel: "₹16,000–₹18,000", socket: "LGA1700", memory: "DDR4", generation: 14, integrated: false },
      { id: "i5-14400", brand: "intel", label: "Intel Core i5-14400", price: 26500, priceMin: 26000, priceMax: 27000, priceLabel: "₹26,000–₹27,000", socket: "LGA1700", memory: "DDR4", generation: 14, integrated: true },
      { id: "i7-2600", brand: "intel", label: "Intel Core i7-2600", price: 3400, priceMin: 3200, priceMax: 3600, priceLabel: "₹3,200–₹3,600", socket: "LGA1155", memory: "DDR3", integrated: true },
      { id: "i7-3770", brand: "intel", label: "Intel Core i7-3770", price: 5000, priceMin: 4800, priceMax: 5200, priceLabel: "₹4,800–₹5,200", socket: "LGA1155", memory: "DDR3", integrated: true },
      { id: "i7-6th", brand: "intel", label: "Intel Core i7 6th Gen (exact model to confirm)", price: 6500, priceMin: 6000, priceMax: 7000, priceLabel: "₹6,000–₹7,000", socket: "LGA1151-6/7", memory: "DDR4", integrated: true },
      { id: "i7-7700", brand: "intel", label: "Intel Core i7-7700", price: 6500, priceMin: 6000, priceMax: 7000, priceLabel: "₹6,000–₹7,000", socket: "LGA1151-6/7", memory: "DDR4", integrated: true },
      { id: "i7-4th", brand: "intel", label: "Intel Core i7 4th Gen (exact model to confirm)", price: 6900, priceMin: 6500, priceMax: 7300, priceLabel: "₹6,500–₹7,300", socket: "LGA1150", memory: "DDR3", integrated: true },
      { id: "i7-8th", brand: "intel", label: "Intel Core i7 8th Gen (exact model to confirm)", price: 12500, priceMin: 12000, priceMax: 13000, priceLabel: "₹12,000–₹13,000", socket: "LGA1151-8/9", memory: "DDR4", integrated: true },
      { id: "i7-9700", brand: "intel", label: "Intel Core i7-9700", price: 17500, priceMin: 17000, priceMax: 18000, priceLabel: "₹17,000–₹18,000", socket: "LGA1151-8/9", memory: "DDR4", integrated: true },
      { id: "i7-13700k", brand: "intel", label: "Intel Core i7-13700K", price: 36000, priceMin: 35000, priceMax: 37000, priceLabel: "₹35,000–₹37,000", socket: "LGA1700", memory: "DDR4", generation: 13, integrated: true },
      { id: "i7-12700", brand: "intel", label: "Intel Core i7-12700", price: 38500, priceMin: 37500, priceMax: 39500, priceLabel: "₹37,500–₹39,500", socket: "LGA1700", memory: "DDR4", generation: 12, integrated: true },
      { id: "i7-14700f", brand: "intel", label: "Intel Core i7-14700F", price: 33000, priceMin: 32000, priceMax: 34000, priceLabel: "₹32,000–₹34,000", socket: "LGA1700", memory: "DDR4", generation: 14, integrated: false },
      { id: "i7-14700", brand: "intel", label: "Intel Core i7-14700", price: 35750, priceMin: 35000, priceMax: 36500, priceLabel: "₹35,000–₹36,500", socket: "LGA1700", memory: "DDR4", generation: 14, integrated: true },
      { id: "i9-10900k", brand: "intel", label: "Intel Core i9-10900K", price: 43000, priceMin: 40000, priceMax: 46000, priceLabel: "₹40,000–₹46,000", socket: "LGA1200", memory: "DDR4", integrated: true },
      { id: "i9-14900k", brand: "intel", label: "Intel Core i9-14900K", price: 52500, priceMin: 45000, priceMax: 60000, priceLabel: "₹45,000–₹60,000", socket: "LGA1700", memory: "DDR4", generation: 14, integrated: true },
      { id: "i9-10900x", brand: "intel", label: "Intel Core i9-10900X / X-series (confirm exact model)", price: 71000, priceMin: 70000, priceMax: 72000, priceLabel: "₹70,000–₹72,000", socket: "LGA2066", memory: "DDR4", integrated: false },
      { id: "i9-14900kf", brand: "intel", label: "Intel Core i9-14900KF", price: 56000, priceMin: 55000, priceMax: 57000, priceLabel: "₹55,000–₹57,000", socket: "LGA1700", memory: "DDR4", generation: 14, integrated: false }
    ],
    motherboard: [
      { id: 'h61', brand: 'intel', label: 'Intel H61 motherboard · LGA1155 / DDR3 (2nd–3rd Gen; exact board and CPU support must be confirmed)', price: 2500, socket: 'LGA1155', memory: 'DDR3', supportedCpuIds: ['i3-3220', 'i3-2120', 'i5-2500', 'i5-3330-3470', 'i7-2600', 'i7-3770'] },
      { id: 'h81', brand: 'intel', label: 'Intel H81 motherboard · LGA1150 / DDR3 (4th Gen; exact board and CPU support must be confirmed)', price: 3000, socket: 'LGA1150', memory: 'DDR3', supportedCpuIds: ['i3-4130', 'i5-4570-4590', 'i7-4th'] },
      { id: 'h110', brand: 'intel', label: 'Intel H110 motherboard · LGA1151 / DDR4 (6th–7th Gen; verify exact board and CPU support)', price: 3500, socket: 'LGA1151-6/7', memory: 'DDR4', supportedCpuIds: ['i3-7100', 'i3-6100', 'i3-6100t', 'i5-6500-6400', 'i5-7500', 'i7-6th', 'i7-7700'] },
      { id: 'h310', brand: 'intel', label: 'Intel H310 motherboard · LGA1151 / DDR4 (8th–9th Gen; verify exact model and BIOS)', price: 4000, socket: 'LGA1151-8/9', memory: 'DDR4', supportedCpuIds: ['i3-8th', 'i3-9110', 'i5-8500', 'i5-9400', 'i7-8th', 'i7-9700'] },
      { id: 'h410', brand: 'intel', label: 'Intel H410 motherboard · LGA1200 / DDR4 (10th Gen; confirm exact CPU support)', price: 4500, socket: 'LGA1200', memory: 'DDR4', supportedCpuIds: ['i3-10100f', 'i9-10900k'] },
      { id: 'x299', brand: 'intel', label: 'Intel X299 motherboard · LGA2066 / DDR4 (Core X-series; exact board support and price to confirm)', price: 0, pricePending: true, priceLabel: 'Price to confirm', socket: 'LGA2066', memory: 'DDR4', supportedCpuIds: ['i9-10900x'] },
      { id: 'b550', brand: 'amd', label: 'AMD B550M motherboard · AM4 / DDR4 (Ryzen 5000 support confirmed on supplied board)', price: 7000, socket: 'AM4', memory: 'DDR4', supportedCpuIds: ['ryzen-5-5600'] },
      { id: 'b650', brand: 'amd', label: 'AMD B650M motherboard · AM5 / DDR5', price: 12500, socket: 'AM5', memory: 'DDR5', supportedCpuIds: ['ryzen-5-7600x'] },
      { id: 'h610', brand: 'intel', label: 'Intel H610M motherboard · LGA1700 / DDR4 (12th Gen; exact model support required)', price: 5500, socket: 'LGA1700', memory: 'DDR4', supportedCpuIds: ['i3-12100', 'i5-12400f'] },
      { id: 'b760', brand: 'intel', label: 'Intel B760M motherboard · LGA1700 / DDR4 (12th–14th Gen when exact CPU/BIOS support is confirmed)', price: 9000, socket: 'LGA1700', memory: 'DDR4', supportedCpuIds: ['i7-12700', 'i7-13700k', 'i7-14700f', 'i7-14700', 'i9-14900k', 'i9-14900kf', 'i3-14100f', 'i5-14400f', 'i5-14400'] }
    ],
    ram: [
      { id: 'd34', label: '4 GB DDR3 RAM · ₹1,000–₹1,200', price: 1100, priceMin: 1000, priceMax: 1200, priceLabel: '₹1,000–₹1,200', memory: 'DDR3' },
      { id: 'd38', label: '8 GB DDR3 RAM · ₹1,700–₹2,000', price: 1850, priceMin: 1700, priceMax: 2000, priceLabel: '₹1,700–₹2,000', memory: 'DDR3' },
      { id: 'd44', label: '4 GB DDR4 RAM · ₹2,500–₹2,700', price: 2600, priceMin: 2500, priceMax: 2700, priceLabel: '₹2,500–₹2,700', memory: 'DDR4' },
      { id: 'd48', label: '8 GB DDR4 RAM · ₹4,200–₹4,500', price: 4350, priceMin: 4200, priceMax: 4500, priceLabel: '₹4,200–₹4,500', memory: 'DDR4' },
      { id: 'd416', label: '16 GB DDR4 RAM · ₹10,000–₹12,000', price: 11000, priceMin: 10000, priceMax: 12000, priceLabel: '₹10,000–₹12,000', memory: 'DDR4' },
      { id: 'd516', label: '16 GB DDR5 RAM (price to confirm)', price: 0, pricePending: true, priceLabel: 'Price to confirm', memory: 'DDR5' },
      { id: 'd532', label: '32 GB DDR5 RAM (price to confirm)', price: 0, pricePending: true, priceLabel: 'Price to confirm', memory: 'DDR5' },
      { id: 'd564', label: '64 GB DDR5 RAM (price to confirm)', price: 0, pricePending: true, priceLabel: 'Price to confirm', memory: 'DDR5' }
    ],
    storage: [
      { id: 'ssd128', label: '128 GB SATA SSD · ₹2,500–₹2,700', price: 2600, priceMin: 2500, priceMax: 2700, priceLabel: '₹2,500–₹2,700' },
      { id: 'ssd256', label: '256 GB SATA SSD · ₹4,500–₹4,700', price: 4600, priceMin: 4500, priceMax: 4700, priceLabel: '₹4,500–₹4,700' },
      { id: 'ssd1tb', label: '1 TB SATA SSD · ₹13,000–₹15,000', price: 14000, priceMin: 13000, priceMax: 15000, priceLabel: '₹13,000–₹15,000' },
      { id: 'nvme512', label: '512 GB NVMe SSD · ₹8,500–₹9,000', price: 8750, priceMin: 8500, priceMax: 9000, priceLabel: '₹8,500–₹9,000' },
      { id: 'nvme1tb', label: '1 TB NVMe SSD · ₹15,000–₹17,000', price: 16000, priceMin: 15000, priceMax: 17000, priceLabel: '₹15,000–₹17,000' },
      { id: 'hdd250', label: '250 GB HDD · ₹1,200–₹1,400', price: 1300, priceMin: 1200, priceMax: 1400, priceLabel: '₹1,200–₹1,400' },
      { id: 'hdd320', label: '320 GB HDD · ₹1,500–₹1,800', price: 1650, priceMin: 1500, priceMax: 1800, priceLabel: '₹1,500–₹1,800' },
      { id: 'own-storage', label: 'I already have storage', price: 0, owned: true }
    ],
    gpu: [
      { id: 'none', label: 'No dedicated graphics card', price: 0, priceLabel: 'No additional cost', minPsu: 0 },
      { id: 'gt740', label: 'NVIDIA GeForce GT 740', price: 4800, priceMin: 4600, priceMax: 5000, priceLabel: '₹4,600–₹5,000', minPsu: 450 },
      { id: 'rtx3060', label: 'NVIDIA GeForce RTX 3060', price: 57500, priceMin: 57000, priceMax: 58000, priceLabel: '₹57,000–₹58,000', minPsu: 550 },
      { id: 'rtx5060', label: 'NVIDIA GeForce RTX 5060', price: 54000, priceMin: 53000, priceMax: 55000, priceLabel: '₹53,000–₹55,000', minPsu: 550 },
      { id: 'rtx3050', label: 'NVIDIA GeForce RTX 3050', price: 31000, priceMin: 30000, priceMax: 32000, priceLabel: '₹30,000–₹32,000', minPsu: 550 },
      { id: 'gt610', label: 'NVIDIA GeForce GT 610', price: 3600, priceMin: 3500, priceMax: 3700, priceLabel: '₹3,500–₹3,700', minPsu: 450 },
      { id: 'gt710', label: 'NVIDIA GeForce GT 710', price: 4600, priceMin: 4500, priceMax: 4700, priceLabel: '₹4,500–₹4,700', minPsu: 450 },
      { id: 'gt730', label: 'NVIDIA GeForce GT 730', price: 5000, priceMin: 5000, priceMax: 5000, priceLabel: '₹5,000', minPsu: 450 },
      { id: 'rtx-a4500', label: 'NVIDIA RTX A4500 workstation GPU', price: 232500, priceMin: 230000, priceMax: 235000, priceLabel: '₹2,30,000–₹2,35,000', minPsu: 750 },
      { id: 'rtx5080', label: 'NVIDIA GeForce RTX 5080', price: 227500, priceMin: 225000, priceMax: 230000, priceLabel: '₹2,25,000–₹2,30,000', minPsu: 850 },
      { id: 'rtx4070ti', label: 'NVIDIA GeForce RTX 4070 Ti', price: 192500, priceMin: 190000, priceMax: 195000, priceLabel: '₹1,90,000–₹1,95,000', minPsu: 750 },
      { id: 'rtx-a1000', label: 'NVIDIA RTX A1000 workstation GPU', price: 77500, priceMin: 75000, priceMax: 80000, priceLabel: '₹75,000–₹80,000', minPsu: 450 },
      { id: 'nvidia-t1000', label: 'NVIDIA T1000 workstation GPU', price: 73500, priceMin: 72000, priceMax: 75000, priceLabel: '₹72,000–₹75,000', minPsu: 450 },
      { id: 'rtx2060', label: 'NVIDIA GeForce RTX 2060', price: 68500, priceMin: 67000, priceMax: 70000, priceLabel: '₹67,000–₹70,000', minPsu: 550 },
      { id: 'gtx1060', label: 'NVIDIA GeForce GTX 1060', price: 52500, priceMin: 40000, priceMax: 65000, priceLabel: '₹40,000–₹65,000', minPsu: 550 },
      { id: 'gtx1080ti', label: 'NVIDIA GeForce GTX 1080 Ti', price: 66000, priceMin: 65000, priceMax: 67000, priceLabel: '₹65,000–₹67,000', minPsu: 650 },
      { id: 'rtx5050', label: 'NVIDIA GeForce RTX 5050', price: 58500, priceMin: 55000, priceMax: 62000, priceLabel: '₹55,000–₹62,000', minPsu: 550 },
      { id: 'rx7600', label: 'AMD Radeon RX 7600', price: 58500, priceMin: 57000, priceMax: 60000, priceLabel: '₹57,000–₹60,000', minPsu: 550 },
      { id: 'gtx1660', label: 'NVIDIA GeForce GTX 1660', price: 43500, priceMin: 42000, priceMax: 45000, priceLabel: '₹42,000–₹45,000', minPsu: 550 },
      { id: 'gt1030-upper', label: 'NVIDIA GeForce GT 1030', price: 41000, priceMin: 40000, priceMax: 42000, priceLabel: '₹40,000–₹42,000', minPsu: 450 },
      { id: 'rx580-upper', label: 'AMD Radeon RX 580', price: 37000, priceMin: 36000, priceMax: 38000, priceLabel: '₹36,000–₹38,000', minPsu: 550 },
      { id: 'gtx750ti', label: 'NVIDIA GeForce GTX 750 Ti', price: 38000, priceMin: 37000, priceMax: 39000, priceLabel: '₹37,000–₹39,000', minPsu: 450 },
      { id: 'rx590', label: 'AMD Radeon RX 590', price: 33500, priceMin: 32000, priceMax: 35000, priceLabel: '₹32,000–₹35,000', minPsu: 550 },
      { id: 'rx580-lower', label: 'AMD Radeon RX 580', price: 33500, priceMin: 32000, priceMax: 35000, priceLabel: '₹32,000–₹35,000', minPsu: 550 },
      { id: 'gt1030-lower', label: 'NVIDIA GeForce GT 1030', price: 29000, priceMin: 28000, priceMax: 30000, priceLabel: '₹28,000–₹30,000', minPsu: 450 }
    ],
    storage: [
      { id: 's500', label: '500 GB NVMe SSD', price: 3000 },
      { id: 's1tb', label: '1 TB NVMe SSD', price: 5000 },
      { id: 's2tb', label: '2 TB NVMe SSD', price: 9500 },
      { id: 's1hdd', label: '256 GB SSD + 1 TB HDD', price: 3500 },
      { id: 'own-storage', label: 'I already have storage', price: 0, owned: true }
    ],
    psu: [
      { id: 'p450', label: '450 W 80+ power supply', price: 2600, watts: 450 },
      { id: 'p550', label: '550 W 80+ power supply', price: 3500, watts: 550 },
      { id: 'p650', label: '650 W 80+ power supply', price: 4800, watts: 650 },
      { id: 'p750', label: '750 W power supply', price: 6500, watts: 750 },
      { id: 'p850', label: '850 W power supply (price to confirm)', price: 0, pricePending: true, priceLabel: 'Price to confirm', watts: 850 },
      { id: 'p1000', label: '1000 W power supply (price to confirm)', price: 0, pricePending: true, priceLabel: 'Price to confirm', watts: 1000 }
    ],
    pcCase: [
      { id: 'case-owned', label: 'I already have a cabinet', price: 0, owned: true },
      { id: 'basic', label: 'Simple cabinet — no lighting or RGB', price: 2800 },
      { id: 'rgb', label: 'RGB / ARGB cabinet with lighting', price: 4500 }
    ],
    monitor: [
      { id: 'monitor-owned', label: 'I already have a monitor', price: 0, owned: true },
      { id: 'm19', label: '19-inch monitor · ₹3,000–₹3,200', price: 3100, priceMin: 3000, priceMax: 3200, priceLabel: '₹3,000–₹3,200', inches: 19 },
      { id: 'm22', label: '22-inch monitor · ₹3,500–₹4,000', price: 3750, priceMin: 3500, priceMax: 4000, priceLabel: '₹3,500–₹4,000', inches: 22 },
      { id: 'm24', label: '24-inch monitor · ₹5,800–₹6,500', price: 6150, priceMin: 5800, priceMax: 6500, priceLabel: '₹5,800–₹6,500', inches: 24 },
      { id: 'm27', label: '27-inch monitor · ₹8,000–₹9,000', price: 8500, priceMin: 8000, priceMax: 9000, priceLabel: '₹8,000–₹9,000', inches: 27 }
    ],
    peripherals: [
      { id: 'owned', label: 'I already have a keyboard and mouse', price: 0, owned: true },
      { id: 'basic', label: 'Basic keyboard + mouse combo', price: 800 },
      { id: 'gaming', label: 'Gaming keyboard + mouse combo', price: 2200 }
    ]
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const selects = {
    cpu: $('#builder-cpu'),
    motherboard: $('#builder-motherboard'),
    ram: $('#builder-ram'),
    gpu: $('#builder-gpu'),
    storage: $('#builder-storage'),
    psu: $('#builder-psu'),
    pcCase: $('#builder-case'),
    monitor: $('#builder-monitor'),
    peripherals: $('#builder-peripherals')
  };

  // Do not run this script on pages that do not contain the PC builder.
  if (!selects.cpu) return;

  const REQUIRED_SELECTIONS = [
    'cpu', 'motherboard', 'gpu', 'ram', 'storage', 'psu', 'pcCase', 'monitor'
  ];
  const manuallySelected = new Set();
  const installedPartSignatures = new Map();
  let selectedPlatform = null;

  const safeRead = (key, fallback = []) => {
    try {
      const data = JSON.parse(localStorage.getItem(key) || 'null');
      return data ?? fallback;
    } catch (_) {
      return fallback;
    }
  };

  const safeWrite = (key, data) => {
    try { localStorage.setItem(key, JSON.stringify(data)); }
    catch (_) { /* Browser storage may be disabled. */ }
  };

  const safeReadSession = (key, fallback = []) => {
    try {
      const data = JSON.parse(sessionStorage.getItem(key) || 'null');
      return data ?? fallback;
    } catch (_) {
      return fallback;
    }
  };

  const safeWriteSession = (key, data) => {
    try { sessionStorage.setItem(key, JSON.stringify(data)); }
    catch (_) { /* Browser storage may be disabled. */ }
  };

  const currency = value => new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0
  }).format(value);

  function rawCpu() {
    return PARTS.cpu.find(item => item.id === selects.cpu.value) || null;
  }

  function rawBoard() {
    return PARTS.motherboard.find(item => item.id === selects.motherboard.value) || null;
  }

  function rawRam() {
    const selectedId = selects.ram?.value || '';
    const listedRam = PARTS.ram.find(item => item.id === selectedId);
    if (listedRam) return listedRam;
    // Keep an existing-RAM choice tied to its actual DDR generation even if another field changes.
    const ownedMatch = selectedId.match(/^own-ram-(ddr4|ddr5)$/i);
    if (ownedMatch) {
      const memory = ownedMatch[1].toUpperCase();
      return { id: selectedId, label: `I already have compatible ${memory} RAM`, price: 0, memory, owned: true };
    }
    return null;
  }

  function rawGpu() {
    return PARTS.gpu.find(item => item.id === selects.gpu.value) || null;
  }

  // Keep processor choices ordered from older generations to newer ones, and i3/i5/i7/i9 within each generation.
  function getCpuGeneration(cpu) {
    if (Number.isFinite(Number(cpu.generation)) && Number(cpu.generation) > 0) return Number(cpu.generation);
    if (cpu.brand === 'amd') {
      const amdMatch = String(cpu.id).match(/ryzen-[3579]-(\d{4})/i);
      return amdMatch ? Number(amdMatch[1]) : 0;
    }
    const id = String(cpu.id).toLowerCase();
    const intelModel = id.match(/^i[3579]-(\d{4,5})/);
    if (intelModel) {
      const digits = intelModel[1];
      return digits.length >= 5 ? Number(digits.slice(0, 2)) : Number(digits.charAt(0));
    }
    const genName = `${id} ${cpu.label || ''}`.match(/(\d+)(?:st|nd|rd|th)\s*gen/i)
      || id.match(/-(\d+)(?:st|nd|rd|th)/i);
    return genName ? Number(genName[1]) : 0;
  }

  function getCpuTier(cpu) {
    const intel = String(cpu.id).match(/^i([3579])-/i);
    if (intel) return Number(intel[1]);
    const amd = String(cpu.label).match(/Ryzen\s*([3579])/i);
    return amd ? Number(amd[1]) : 99;
  }

  function getCpuModelNumber(cpu) {
    const intel = String(cpu.id).match(/^i[3579]-(\d{4,5})/i);
    if (intel) return Number(intel[1]);
    const amd = String(cpu.id).match(/ryzen-[3579]-(\d{4})/i);
    return amd ? Number(amd[1]) : 0;
  }

  function cpuGenerationGroupLabel(cpu) {
    if (cpu.brand === 'amd') return `AMD Ryzen ${getCpuGeneration(cpu)} Series`;
    const gen = getCpuGeneration(cpu);
    const lastTwo = gen % 100;
    const suffix = lastTwo >= 11 && lastTwo <= 13 ? 'th' : ({1:'st', 2:'nd', 3:'rd'}[gen % 10] || 'th');
    return `Intel ${gen}${suffix} Gen`;
  }

  function compareProcessors(a, b) {
    return getCpuGeneration(a) - getCpuGeneration(b)
      || getCpuTier(a) - getCpuTier(b)
      || getCpuModelNumber(a) - getCpuModelNumber(b)
      || a.label.localeCompare(b.label);
  }

  // CPU options are drawn only from the explicit, maintained board support matrix.
  // Older socket generations are intentionally not offered until a supported new board is listed.
  function getCompatibleCpus() {
    if (!selectedPlatform) return [];
    let compatible = PARTS.cpu.filter(cpu => cpu.brand === selectedPlatform && !cpu.owned && PARTS.motherboard.some(board =>
      board.brand === cpu.brand && board.socket === cpu.socket && board.memory === cpu.memory && board.supportedCpuIds.includes(cpu.id)
    ));
    const board = rawBoard();
    if (board) compatible = compatible.filter(cpu => board.supportedCpuIds.includes(cpu.id));
    const ram = rawRam();
    if (ram) compatible = compatible.filter(cpu => cpu.memory === ram.memory);
    return compatible.sort(compareProcessors);
  }

  function getCompatibleMotherboards() {
    if (!selectedPlatform) return [];
    const cpu = rawCpu();
    const ram = rawRam();
    return PARTS.motherboard.filter(board =>
      board.brand === selectedPlatform &&
      (!cpu || (board.supportedCpuIds.includes(cpu.id) && board.socket === cpu.socket && board.memory === cpu.memory)) &&
      (!ram || board.memory === ram.memory)
    );
  }

  function getCompatibleRam() {
    const cpu = rawCpu();
    const board = rawBoard();
    let memoryTypes = [];
    if (board) memoryTypes = [board.memory];
    else if (cpu) memoryTypes = [cpu.memory];
    else if (selectedPlatform) memoryTypes = [...new Set(PARTS.motherboard.filter(item => item.brand === selectedPlatform).map(item => item.memory))];
    const ramOptions = PARTS.ram.filter(item => memoryTypes.includes(item.memory));
    // An owned RAM option is only offered after a CPU or motherboard has established its type.
    if ((board || cpu) && memoryTypes.length === 1) {
      ramOptions.push({ id: `own-ram-${memoryTypes[0].toLowerCase()}`, label: `I already have compatible ${memoryTypes[0]} RAM`, price: 0, memory: memoryTypes[0], owned: true });
    }
    return ramOptions;
  }

  function getCompatibleGpus() {
    const cpu = rawCpu();
    return PARTS.gpu.filter(item => item.id !== 'none' || !cpu || cpu.integrated);
  }

  // Conservative minimum system PSU targets for the CPUs currently offered with a supported new board.
  // These are filtering floors, not a substitute for the exact PSU/GPU manufacturer's recommendation.
  const CPU_PSU_FLOOR_WATTS = {
    'ryzen-5-5600': 450,
    'ryzen-5-7600x': 550,
    'i3-12100': 450,
    'i5-12400f': 500,
    'i7-12700': 650,
    'i7-13700k': 750,
    'i3-14100f': 450,
    'i5-14400f': 550,
    'i5-14400': 550,
    'i7-14700f': 750,
    'i7-14700': 750,
    'i9-14900k': 850,
    'i9-14900kf': 850,
    'i9-10900x': 650
  };

  function getMinimumPsuWatts() {
    const cpu = rawCpu();
    const gpu = rawGpu();
    return Math.max(CPU_PSU_FLOOR_WATTS[cpu?.id] || 0, gpu?.minPsu || 0);
  }

  function getCompatiblePsus() {
    const minimumWatts = getMinimumPsuWatts();
    return PARTS.psu.filter(item => !item.owned && item.watts >= minimumWatts);
  }

  function listFor(key) {
    if (key === 'cpu') return getCompatibleCpus();
    if (key === 'motherboard') return getCompatibleMotherboards();
    if (key === 'ram') return getCompatibleRam();
    if (key === 'gpu') return getCompatibleGpus();
    if (key === 'psu') return getCompatiblePsus();
    return PARTS[key] || [];
  }

  function getItem(key) {
    const select = selects[key];
    if (!select || !select.value) return null;
    return listFor(key).find(item => item.id === select.value) || null;
  }

  const selectedItem = key => getItem(key);

  function fillSelect(select, items, preferredId) {
    if (!select) return;

    const existing = preferredId === undefined ? select.value : preferredId;
    select.replaceChildren();

    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Choose an option...';
    placeholder.disabled = true;
    placeholder.selected = true;
    select.appendChild(placeholder);

    const createOption = item => {
      const option = document.createElement('option');
      option.value = item.id;
      const costText = item.pricePending ? 'Price to confirm' : item.owned ? 'Already have' : item.id === 'none' ? 'No additional cost' : (item.priceLabel || currency(item.price));
      option.textContent = `${item.label} — ${costText}`;
      option.dataset.price = String(item.price);
      return option;
    };

    if (select === selects.cpu) {
      const sortedItems = [...items].sort(compareProcessors);
      const groups = new Map();
      sortedItems.forEach(item => {
        const groupKey = `${item.brand}-${getCpuGeneration(item)}`;
        if (!groups.has(groupKey)) {
          const group = document.createElement('optgroup');
          group.label = cpuGenerationGroupLabel(item);
          groups.set(groupKey, group);
          select.appendChild(group);
        }
        groups.get(groupKey).appendChild(createOption(item));
      });
    } else {
      items.forEach(item => select.appendChild(createOption(item)));
    }

    if (items.some(item => item.id === existing)) select.value = existing;
    else select.value = '';
  }

  function refreshPlatformFields(resetDependents = false) {
    const previousCPU = resetDependents ? '' : selects.cpu.value;
    const previousBoard = resetDependents ? '' : selects.motherboard.value;
    const previousRam = resetDependents ? '' : selects.ram.value;
    const previousGpu = resetDependents ? '' : selects.gpu.value;
    const previousPsu = resetDependents ? '' : selects.psu.value;

    fillSelect(selects.cpu, getCompatibleCpus(), previousCPU);
    if (!selects.cpu.value) manuallySelected.delete('cpu');
    fillSelect(selects.motherboard, getCompatibleMotherboards(), previousBoard);
    if (!selects.motherboard.value) manuallySelected.delete('motherboard');
    fillSelect(selects.ram, getCompatibleRam(), previousRam);
    if (!selects.ram.value) manuallySelected.delete('ram');
    fillSelect(selects.gpu, getCompatibleGpus(), previousGpu);
    if (!selects.gpu.value) manuallySelected.delete('gpu');
    fillSelect(selects.psu, getCompatiblePsus(), previousPsu);
    if (!selects.psu.value) manuallySelected.delete('psu');

    const cpu = rawCpu();
    const board = rawBoard();
    const motherboardHelp = $('#motherboard-help');
    const ramHelp = $('#ram-help');
    if (motherboardHelp) motherboardHelp.textContent = cpu
      ? `Showing supported new boards for ${cpu.label}; unsupported sockets and CPU generations are hidden.`
      : 'You can choose a listed motherboard first; the processor list will then narrow to supported models.';
    if (ramHelp) ramHelp.textContent = board
      ? `Only ${board.memory} memory options are shown for this motherboard.`
      : cpu ? `Only ${cpu.memory} memory options are shown for this processor.` : 'Choose a processor or motherboard to filter RAM by memory generation.';

    updateBuilder();
  }

  const platformPicker = $('#platform-picker');
  const builderLayout = $('#pc-builder-layout');
  const platformButtons = [...document.querySelectorAll('[data-platform]')];

  // All required choices start blank so progress reflects actual visitor selections.
  fillSelect(selects.gpu, PARTS.gpu, '');
  fillSelect(selects.storage, PARTS.storage, '');
  fillSelect(selects.psu, PARTS.psu, '');
  fillSelect(selects.pcCase, PARTS.pcCase, '');
  fillSelect(selects.monitor, PARTS.monitor, '');
  // Keyboard and mouse are optional; "already have" is a sensible default.
  fillSelect(selects.peripherals, PARTS.peripherals, 'owned');
  if (builderLayout) builderLayout.hidden = true;

  function choosePlatform(platform) {
    selectedPlatform = platform;
    platformButtons.forEach(button => {
      const active = button.dataset.platform === platform;
      button.classList.toggle('is-selected', active);
      button.setAttribute('aria-pressed', String(active));
    });

    manuallySelected.clear();
    Object.values(selects).forEach(select => { if (select) select.value = ''; });
    fillSelect(selects.cpu, getCompatibleCpus(), '');
    fillSelect(selects.motherboard, getCompatibleMotherboards(), '');
    fillSelect(selects.ram, getCompatibleRam(), '');
    fillSelect(selects.gpu, getCompatibleGpus(), '');
    fillSelect(selects.storage, PARTS.storage, '');
    fillSelect(selects.psu, getCompatiblePsus(), '');
    fillSelect(selects.pcCase, PARTS.pcCase, '');
    fillSelect(selects.monitor, PARTS.monitor, '');
    fillSelect(selects.peripherals, PARTS.peripherals, 'owned');

    if (builderLayout) builderLayout.hidden = false;
    const title = $('#builder-summary-title');
    const purpose = $('#builder-summary-purpose');
    if (title) title.textContent = `${platform === 'intel' ? 'Intel' : 'AMD'} custom PC`;
    if (purpose) purpose.textContent = platform === 'intel'
      ? 'Only supported LGA1700 / DDR4 Intel combinations are listed.'
      : 'AM4 and AM5 options are separated by socket and RAM type. AMD processor pricing is confirmed by quote.';

    refreshPlatformFields(false);
    updateCabinetShowcase();
    recordActivity('platform_selected', platform === 'intel' ? 'Intel platform' : 'AMD platform', 'Visitor selected processor platform');
    if (builderLayout) builderLayout.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  platformButtons.forEach(button => {
    button.addEventListener('click', () => choosePlatform(button.dataset.platform));
  });

  $('#change-platform')?.addEventListener('click', () => {
    if (builderLayout) builderLayout.hidden = true;
    platformPicker?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  function buildParts() {
    return [
      ['Processor', selectedItem('cpu')],
      ['Motherboard', selectedItem('motherboard')],
      ['Memory (RAM)', selectedItem('ram')],
      ['Graphics card (GPU)', selectedItem('gpu')],
      ['Storage', selectedItem('storage')],
      ['Power supply (PSU)', selectedItem('psu')],
      ['Cabinet', selectedItem('pcCase')],
      ['Monitor', selectedItem('monitor')],
      ['Keyboard & mouse (optional)', selectedItem('peripherals')]
    ];
  }

  function updateCabinetShowcase() {
    const cabinet = $('#cabinet-scene');
    const count = REQUIRED_SELECTIONS.filter(key =>
      manuallySelected.has(key) && Boolean(selects[key]?.value)
    ).length;
    const percent = Math.round(count / REQUIRED_SELECTIONS.length * 100);

    const fill = $('#assembly-progress-fill');
    const countText = $('#assembly-progress-count');
    const percentText = $('#assembly-progress-percent');
    const title = $('#assembly-title');
    const caption = $('#assembly-caption');
    const finish = $('#cabinet-finish-label');

    if (fill) fill.style.width = `${percent}%`;
    const progressTrack = $('#assembly-progress-track');
    if (progressTrack) progressTrack.setAttribute('aria-valuenow', String(percent));
    if (countText) countText.textContent = `${count} of ${REQUIRED_SELECTIONS.length} categories selected`;
    if (percentText) percentText.textContent = `${percent}%`;
    if (title) title.textContent = percent === 100 ? 'Build complete!' : 'PC preview';
    if (caption) caption.textContent = percent === 100
      ? 'All required categories selected.'
      : 'Choose parts to see them appear.';
    if (finish) finish.textContent = percent === 100 ? 'All categories selected' : `${count} of ${REQUIRED_SELECTIONS.length} categories selected`;

    if (cabinet) {
      cabinet.classList.toggle('is-complete', percent === 100);
      cabinet.classList.toggle('is-rgb', selects.pcCase.value === 'rgb');
      cabinet.classList.toggle('is-basic', selects.pcCase.value === 'basic');
      cabinet.classList.toggle('is-owned', selects.pcCase.value === 'case-owned');
      cabinet.classList.toggle('case-selected', manuallySelected.has('pcCase') && Boolean(selects.pcCase.value));
    }

    const installMap = {
      motherboard: 'install-motherboard',
      cpu: 'install-cpu',
      ram: 'install-ram',
      gpu: 'install-gpu',
      storage: 'install-storage',
      psu: 'install-psu',
      monitor: 'install-monitor'
    };

    Object.entries(installMap).forEach(([key, elementId]) => {
      const element = document.getElementById(elementId);
      if (!element) return;
      const item = selectedItem(key);
      const shouldAppear = manuallySelected.has(key) && Boolean(selects[key]?.value)
        && !(key === 'gpu' && item?.id === 'none');
      const signature = shouldAppear ? (item?.id || selects[key]?.value || 'selected') : '';
      const previousSignature = installedPartSignatures.get(key) || '';
      const shouldReplayDock = shouldAppear && signature !== previousSignature;

      if (shouldReplayDock) {
        // Remove/re-add the dock class when a component is newly chosen or changed.
        element.classList.remove('aarohi-part-arriving');
        void element.getBoundingClientRect();
        element.classList.add('aarohi-part-arriving');
      } else if (!shouldAppear) {
        element.classList.remove('aarohi-part-arriving');
      }
      element.classList.toggle('is-installed', shouldAppear);
      installedPartSignatures.set(key, signature);
    });
  }

  function updateBuilder() {
    const cpu = selectedItem('cpu');
    const board = selectedItem('motherboard');
    const ram = selectedItem('ram');
    const gpu = selectedItem('gpu');
    const psu = selectedItem('psu');
    const parts = buildParts();
    const total = parts.reduce((sum, [, part]) => sum + (part?.price || 0), 0);
    const quotePending = parts.some(([, part]) => part?.pricePending);

    const totalNode = $('#builder-total');
    if (totalNode) {
      const nextTotal = quotePending ? 'Quote required' : currency(total);
      if (totalNode.textContent !== nextTotal) {
        totalNode.textContent = nextTotal;
        totalNode.classList.remove('is-changing');
        void totalNode.getBoundingClientRect();
        totalNode.classList.add('is-changing');
        setTimeout(() => totalNode.classList.remove('is-changing'), 430);
      }
      totalNode.setAttribute('aria-label', quotePending ? 'Final price required from AAROHI' : `Estimated total ${currency(total)}`);
    }

    const purposeNode = $('#builder-summary-purpose');
    if (purposeNode) {
      if (cpu) purposeNode.textContent = `${cpu.label} · ${cpu.socket} / ${cpu.memory}`;
      else if (board) purposeNode.textContent = `${board.label} · choose a matching processor`;
      else purposeNode.textContent = 'Choose a processor or motherboard to begin.';
    }

    const summaryPriceNote = $('#builder-summary-price-note');
    const pendingPriceNames = parts.filter(([, part]) => part?.pricePending).map(([, part]) => part.label);
    if (summaryPriceNote) summaryPriceNote.textContent = quotePending
      ? `Partial estimate only. Price to confirm: ${pendingPriceNames.join(', ')}.`
      : 'Estimated total uses the listed prices and the midpoint of any displayed price ranges. AAROHI confirms final stock and quotation.';

    const summaryList = $('#builder-summary-list');
    if (summaryList) {
      summaryList.replaceChildren();
      parts.forEach(([label, part]) => {
        const row = document.createElement('div');
        row.className = 'summary-row';
        const name = document.createElement('span');
        name.className = 'summary-part-label';
        name.textContent = label;
        const detail = document.createElement('div');
        detail.className = 'summary-part-detail';
        const value = document.createElement('strong');
        if (!part) value.textContent = 'Not selected';
        else if (part.owned) value.textContent = part.label.replace(/^I already have (a |an )?/i, 'Own: ');
        else if (part.id === 'none') value.textContent = 'No dedicated GPU';
        else value.textContent = part.label;
        const price = document.createElement('small');
        if (!part) price.textContent = 'Choose a component';
        else if (part.pricePending) price.textContent = 'Price to confirm';
        else if (part.owned) price.textContent = 'Already owned';
        else if (part.id === 'none' || part.price === 0) price.textContent = 'No additional cost';
        else price.textContent = part.priceLabel || currency(part.price);
        detail.append(value, price);
        row.append(name, detail);
        summaryList.appendChild(row);
      });
    }

    const selectedCount = REQUIRED_SELECTIONS.filter(key => manuallySelected.has(key) && Boolean(selects[key].value)).length;
    const completionLabel = $('#summary-completion-label');
    const completionFill = $('#summary-progress-fill');
    const completionTrack = $('#summary-progress-track');
    const percent = Math.round(selectedCount / REQUIRED_SELECTIONS.length * 100);
    if (completionLabel) completionLabel.textContent = `${selectedCount} of ${REQUIRED_SELECTIONS.length} selected`;
    if (completionFill) completionFill.style.width = `${percent}%`;
    if (completionTrack) completionTrack.setAttribute('aria-valuenow', String(selectedCount));

    const warnings = [];
    if (cpu && board && !(board.supportedCpuIds || []).includes(cpu.id)) {
      warnings.push('This combination is not supported by the current component list. Change the motherboard or processor before continuing.');
    }
    if (board && ram && board.memory !== ram.memory) {
      warnings.push('This RAM generation does not match the selected motherboard. Choose the matching memory type.');
    }
    if (gpu?.id === 'none' && cpu && !cpu.integrated) {
      warnings.push('This processor requires a dedicated graphics card for display output.');
    }
    const minimumPsuWatts = getMinimumPsuWatts();
    if (psu && psu.watts < minimumPsuWatts) {
      warnings.push(`The selected power supply is below the configured combined system floor of ${minimumPsuWatts} W.`);
    }
    if (ram?.owned) warnings.push('Existing RAM is filtered by DDR generation; confirm the exact module capacity and speed before ordering.');
    if (selectedItem('storage')?.owned) warnings.push('Existing storage selected. Confirm its interface and health before assembly.');
    if (selectedItem('pcCase')?.owned) warnings.push('Existing cabinet selected. Confirm motherboard format and graphics-card clearance before assembly.');

    const gpuHelp = $('#gpu-help');
    if (gpuHelp) {
      gpuHelp.textContent = !gpu
        ? (cpu && !cpu.integrated ? 'Choose a dedicated graphics card; this processor does not provide integrated graphics.' : 'Choose a graphics card or select no dedicated graphics if the CPU has integrated graphics.')
        : gpu.id === 'none'
          ? 'No dedicated GPU selected. The chosen CPU supports integrated graphics.'
          : 'Power-supply choices automatically narrow to the combined processor + graphics-card wattage floor.';
      gpuHelp.classList.toggle('builder-warning-text', Boolean(gpu?.id === 'none' && cpu && !cpu.integrated));
    }
    const psuHelp = $('#psu-help');
    if (psuHelp) {
      psuHelp.textContent = minimumPsuWatts
        ? `PSU choices are filtered to ${minimumPsuWatts} W or higher based on the selected processor and graphics card. Exact PSU model is confirmed before purchase.`
        : 'PSU choices will narrow automatically after a processor or graphics card is selected.';
      psuHelp.classList.toggle('builder-warning-text', Boolean(psu && psu.watts < minimumPsuWatts));
    }

    const feedback = $('#builder-feedback');
    if (feedback) {
      feedback.textContent = warnings.join(' ');
      feedback.classList.toggle('visible', warnings.length > 0);
      feedback.classList.toggle('builder-feedback-warning', warnings.length > 0);
    }

    const mobileDock = $('#mobile-build-dock');
    const mobileDockTotal = $('#mobile-build-dock-total');
    const mobileDockProgress = $('#mobile-build-dock-progress');
    if (mobileDockTotal) mobileDockTotal.textContent = quotePending ? 'Quote required' : currency(total);
    if (mobileDockProgress) mobileDockProgress.textContent = `${selectedCount}/${REQUIRED_SELECTIONS.length} categories`;

    updateCabinetShowcase();
    return { parts, total, warnings, selectedCount, quotePending };
  }

  function refreshCompatibleSelections(changedKey) {
    const oldCpu = selects.cpu.value;
    const oldBoard = selects.motherboard.value;
    const oldRam = selects.ram.value;
    const oldGpu = selects.gpu.value;
    const oldPsu = selects.psu.value;

    if (changedKey === 'motherboard') {
      fillSelect(selects.cpu, getCompatibleCpus(), oldCpu);
      if (!selects.cpu.value) manuallySelected.delete('cpu');
    } else if (changedKey === 'ram') {
      // RAM-first selection is supported too: narrow processors and boards to the selected memory generation.
      fillSelect(selects.cpu, getCompatibleCpus(), oldCpu);
      if (!selects.cpu.value) manuallySelected.delete('cpu');
    }

    fillSelect(selects.motherboard, getCompatibleMotherboards(), oldBoard);
    if (!selects.motherboard.value) manuallySelected.delete('motherboard');
    fillSelect(selects.ram, getCompatibleRam(), oldRam);
    if (!selects.ram.value) manuallySelected.delete('ram');
    fillSelect(selects.cpu, getCompatibleCpus(), selects.cpu.value);
    if (!selects.cpu.value) manuallySelected.delete('cpu');
    // Re-evaluate board and RAM again after CPU options are narrowed.
    fillSelect(selects.motherboard, getCompatibleMotherboards(), selects.motherboard.value);
    if (!selects.motherboard.value) manuallySelected.delete('motherboard');
    fillSelect(selects.ram, getCompatibleRam(), selects.ram.value);
    if (!selects.ram.value) manuallySelected.delete('ram');

    fillSelect(selects.gpu, getCompatibleGpus(), oldGpu);
    if (!selects.gpu.value) manuallySelected.delete('gpu');
    fillSelect(selects.psu, getCompatiblePsus(), oldPsu);
    if (!selects.psu.value) manuallySelected.delete('psu');

    const cpu = rawCpu();
    const board = rawBoard();
    const motherboardHelp = $('#motherboard-help');
    const ramHelp = $('#ram-help');
    if (motherboardHelp) motherboardHelp.textContent = cpu
      ? `Only listed boards matched to ${cpu.label} / ${cpu.memory} are shown. 13th/14th Gen selections require a verified BIOS-ready board model.`
      : 'Choose a listed motherboard first to narrow processors to its supported models. Unlisted legacy sockets and unverified BIOS combinations are not offered.';
    if (ramHelp) ramHelp.textContent = board
      ? `Only ${board.memory} RAM options are shown for this motherboard.`
      : cpu ? `Only ${cpu.memory} RAM options are shown for this processor.` : 'RAM options follow the selected motherboard or processor platform.';
  }

  Object.entries(selects).forEach(([key, select]) => {
    select.addEventListener('change', () => {
      if (REQUIRED_SELECTIONS.includes(key)) manuallySelected.add(key);

      if (['cpu', 'motherboard', 'ram', 'gpu'].includes(key)) {
        refreshCompatibleSelections(key);
      } else if (key === 'psu') {
        // PSU is already filtered by the current GPU's wattage requirement.
      }

      // Remove completion markers from fields that were cleared by compatibility filtering.
      REQUIRED_SELECTIONS.forEach(requiredKey => {
        if (!selects[requiredKey]?.value) manuallySelected.delete(requiredKey);
      });
      updateBuilder();
      const selected = selectedItem(key);
      recordActivity('component_selected', key, selected?.label || 'Component selected');
    });
  });

  function getDraftMessage() {
    const { parts, total, warnings, selectedCount, quotePending } = updateBuilder();
    const purpose = $('#builder-notes')?.value.trim() || '';
    const name = $('#builder-customer-name')?.value.trim() || '';
    const phone = $('#builder-customer-phone')?.value.trim() || '';
    const missing = REQUIRED_SELECTIONS
      .filter(key => !manuallySelected.has(key) || !selects[key].value)
      .map(key => ({ cpu: 'Processor', motherboard: 'Motherboard', gpu: 'GPU', ram: 'RAM', storage: 'Storage', psu: 'PSU', pcCase: 'Cabinet', monitor: 'Monitor' })[key]);

    const criticalCompatibility = [];
    const cpu = selectedItem('cpu');
    const board = selectedItem('motherboard');
    const ram = selectedItem('ram');
    const gpu = selectedItem('gpu');
    const psu = selectedItem('psu');
    if (cpu && board && !(board.supportedCpuIds || []).includes(cpu.id)) criticalCompatibility.push('Processor and motherboard are not in the supported pair list.');
    if (board && ram && board.memory !== ram.memory) criticalCompatibility.push('RAM type does not match the motherboard.');
    if (gpu?.id === 'none' && cpu && !cpu.integrated) criticalCompatibility.push('This CPU needs a dedicated GPU for display output.');
    if (psu && psu.watts < getMinimumPsuWatts()) criticalCompatibility.push(`PSU wattage is below the configured combined system floor of ${getMinimumPsuWatts()} W.`);

    const lines = [
      'Hello AAROHI IT SOLUTIONS,',
      '',
      'Please prepare a quotation for this exact custom PC configuration:',
      ...parts.map(([label, part]) => {
        if (!part) return `• ${label}: Not selected yet`;
        if (part.pricePending) return `• ${label}: ${part.label} — price to be confirmed by AAROHI`;
        if (part.owned) return `• ${label}: ${part.label} — already owned`;
        if (part.id === 'none') return `• ${label}: ${part.label}`;
        return `• ${label}: ${part.label} — ${part.price === 0 ? 'No additional cost' : (part.priceLabel || currency(part.price))}`;
      }),
      '',
      quotePending
        ? `Partial estimate for priced components only: ${currency(total)}. Price to confirm: ${parts.filter(([, part]) => part?.pricePending).map(([label, part]) => `${label} (${part.label})`).join('; ')}. Final quote required.`
        : `Estimated build total (processor ranges use midpoint estimates): ${currency(total)}`,
      `Build completion: ${selectedCount}/${REQUIRED_SELECTIONS.length} required categories selected`,
      'Please confirm exact part model, stock, motherboard BIOS support where applicable, warranty and final price before purchase.'
    ];

    if (missing.length) lines.push(`Still to choose: ${missing.join(', ')}`);
    if (name) lines.push(`Customer name: ${name}`);
    if (phone) lines.push(`Customer phone: ${phone}`);
    if (purpose) lines.push(`Usage / requirements: ${purpose}`);
    if (warnings.length) lines.push('', `Notes: ${warnings.join(' ')}`);
    if (criticalCompatibility.length) lines.push('', `COMPATIBILITY CHECK FAILED: ${criticalCompatibility.join(' ')}`);
    lines.push('', 'Thank you.');

    return { text: lines.join('\n'), total, warnings, selectedCount, missing, criticalCompatibility, quotePending };
  }

  function openWhatsAppDraft() {
    const draft = getDraftMessage();
    if (draft.criticalCompatibility.length) {
      const feedback = $('#builder-feedback');
      if (feedback) { feedback.textContent = 'Please correct the incompatible selection before preparing WhatsApp: ' + draft.criticalCompatibility.join(' '); feedback.classList.add('visible', 'builder-feedback-warning'); }
      return;
    }
    const cleanNumber = BUSINESS_CONTACTS.whatsappNumber.replace(/\D/g, '');
    const recipientConfigured = /^\d{10,15}$/.test(cleanNumber);
    const url = `https://wa.me/${recipientConfigured ? cleanNumber : ''}?text=${encodeURIComponent(draft.text)}`;
    recordActivity('contact_draft_opened', 'WhatsApp draft', `Estimated new-parts total ${currency(draft.total)}`);
    window.open(url, '_blank', 'noopener,noreferrer');
    const feedback = $('#builder-feedback');
    if (feedback) {
      const recipientMessage = recipientConfigured
        ? 'WhatsApp opened with your configuration drafted. Review it and press Send.'
        : 'WhatsApp draft opened. The business WhatsApp number is not configured yet, so choose a recipient for this preview. Add your number in builder.js to direct customers to AAROHI IT SOLUTIONS.';
      const completenessMessage = draft.missing.length
        ? ` The build is incomplete: ${draft.missing.join(', ')} still need a selection.`
        : '';
      feedback.textContent = recipientMessage + completenessMessage;
      feedback.classList.add('visible');
    }
  }

  function openEmailDraft() {
    const draft = getDraftMessage();
    const subject = 'Custom PC Build Enquiry — AAROHI IT SOLUTIONS';
    const recipient = BUSINESS_CONTACTS.emailAddress.includes('@') ? BUSINESS_CONTACTS.emailAddress : '';
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft.text)}`;
    recordActivity('contact_draft_opened', 'Email draft', `Estimated new-parts total ${currency(draft.total)}`);
    window.open(url, '_blank', 'noopener,noreferrer');
    const feedback = $('#builder-feedback');
    if (feedback) {
      const recipientMessage = recipient
        ? 'Gmail opened with your configuration drafted. Review it and press Send.'
        : 'Gmail draft opened without a recipient. Add your business email in builder.js to direct enquiries to AAROHI IT SOLUTIONS.';
      const completenessMessage = draft.missing.length
        ? ` The build is incomplete: ${draft.missing.join(', ')} still need a selection.`
        : '';
      feedback.textContent = recipientMessage + completenessMessage;
      feedback.classList.add('visible');
    }
  }

  $('#builder-whatsapp')?.addEventListener('click', openWhatsAppDraft);
  $('#builder-email')?.addEventListener('click', openEmailDraft);

  $('#builder-reset')?.addEventListener('click', () => {
    manuallySelected.clear();

    Object.values(selects).forEach(select => { if (select) select.value = ''; });
    if (selectedPlatform) {
      fillSelect(selects.cpu, getCompatibleCpus(), '');
      fillSelect(selects.motherboard, getCompatibleMotherboards(), '');
      fillSelect(selects.ram, getCompatibleRam(), '');
    } else {
      fillSelect(selects.cpu, [], '');
      fillSelect(selects.motherboard, [], '');
      fillSelect(selects.ram, [], '');
    }
    fillSelect(selects.gpu, getCompatibleGpus(), '');
    fillSelect(selects.storage, PARTS.storage, '');
    fillSelect(selects.psu, getCompatiblePsus(), '');
    fillSelect(selects.pcCase, PARTS.pcCase, '');
    fillSelect(selects.monitor, PARTS.monitor, '');
    fillSelect(selects.peripherals, PARTS.peripherals, 'owned');

    const name = $('#builder-customer-name');
    const phone = $('#builder-customer-phone');
    const notes = $('#builder-notes');
    if (name) name.value = '';
    if (phone) phone.value = '';
    if (notes) notes.value = '';

    if (selectedPlatform) refreshPlatformFields(true);
    else updateBuilder();

    const feedback = $('#builder-feedback');
    if (feedback) {
      feedback.textContent = 'Selections reset. Choose each required category to build your PC.';
      feedback.classList.add('visible');
    }
    updateCabinetShowcase();
  });

  // Activity is stored in this browser only until a backend is added.
  function recordActivity(type, section, detail = '') {
    const records = safeRead('aarohiDemoActivity', []);
    records.unshift({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      type,
      section,
      detail,
      page: location.pathname.split('/').pop() || 'index.html',
      at: new Date().toISOString(),
      source: 'browser preview'
    });
    safeWrite('aarohiDemoActivity', records.slice(0, 250));
  }

  const trackedSections = [
    ['categories', 'PCs by Purpose'], ['builds', 'Budget Builds'],
    ['pc-builder', 'Build Your PC'], ['services', 'Services'],
    ['how-it-works', 'How It Works'], ['contact', 'Contact / Quote']
  ];

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const record = trackedSections.find(([id]) => id === entry.target.id);
        if (!record) return;
        const seen = new Set(safeReadSession('aarohiDemoSeenSections', []));
        if (!seen.has(record[0])) {
          seen.add(record[0]);
          safeWriteSession('aarohiDemoSeenSections', [...seen]);
          recordActivity('section_view', record[0], record[1]);
        }
      });
    }, { threshold: 0.25 });
    trackedSections.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  $('#categories')?.querySelectorAll('[data-category]').forEach(card => {
    card.addEventListener('click', () => recordActivity('category_opened', card.dataset.category, 'Visitor selected a PC category'));
  });
  recordActivity('page_view', 'Home', 'Opened the AAROHI IT SOLUTIONS homepage');

  // Expose a storage-safe writer for the quote form in app.js.
  window.AarohiPreview = {
    saveLocalEnquiry(enquiry) {
      const entries = safeRead('aarohiDemoEnquiries', []);
      entries.unshift({
        ...enquiry,
        id: `preview-${Date.now()}`,
        createdAt: new Date().toISOString(),
        source: 'browser preview'
      });
      safeWrite('aarohiDemoEnquiries', entries.slice(0, 100));
      recordActivity('enquiry_created', enquiry.interest || 'General enquiry', 'A quote form was submitted in this browser preview');
    },
    recordActivity
  };

  // Initialize progress label and render blank state, if the showcase HTML exists.
  updateBuilder();
})();
