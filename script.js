/**
 * AUTONEXA MOTORS — SCRIPT.JS
 * High-performance, clean, interactive logic for modern Pakistani car showroom landing page
 */

// 1. VERIFIED PAKISTANI VEHICLE DATASET (10 Diverse, Highly Demanded Vehicles)
const CARS_DATA = {
  'alto-vxl': {
    id: 'alto-vxl',
    make: 'Suzuki',
    model: 'Alto VXL (AGS)',
    tagline: 'Economical Daily City Commuter',
    category: 'Hatchback',
    year: 2025,
    pricePKR: 'PKR 3,200,000',
    priceNum: 3200000,
    mileage: '18,500 km',
    trans: 'Automatic (AGS)',
    engine: '660cc R06A Petrol',
    fuelAvg: '19-22 km/L',
    reg: 'Karachi (Sindh Smart Card)',
    color: 'Solid White',
    owners: '1st Direct Owner',
    inspectionScore: '9.8 / 10',
    tag: 'Budget Hatchback',
    tagClass: 'tag-budget',
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=800&auto=format&fit=crop',
    features: [
      'Dual Front Airbags & Anti-Lock Brakes (ABS)',
      'Keyless Entry & Electronic Immobilizer',
      'Power Windows & Retractable Side Mirrors',
      'Factory Fitted Touchscreen Infotainment',
      'Air Conditioning & Heater in 100% working order',
      'Original Company Wheels & Brand New Tyres'
    ]
  },
  'swift-glx': {
    id: 'swift-glx',
    make: 'Suzuki',
    model: 'Swift GLX (CVT)',
    tagline: 'Sporty & Packed with Modern Features',
    category: 'Hatchback',
    year: 2024,
    pricePKR: 'PKR 4,800,000',
    priceNum: 4800000,
    mileage: '24,000 km',
    trans: 'Automatic (CVT with Sport Mode)',
    engine: '1200cc K12M VVT Petrol',
    fuelAvg: '14-17 km/L',
    reg: 'Karachi (Sindh Registered)',
    color: 'Mineral Grey Metallic',
    owners: '1st Owner (Doctor Driven)',
    inspectionScore: '9.9 / 10',
    tag: 'Sport Hatchback',
    tagClass: 'tag-popular',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop',
    features: [
      'Push Button Start & Smart Proximity Entry',
      '6 Airbags & Electronic Stability Control',
      'LED Projector Headlamps with Integrated DRLs',
      '9-inch Android Touchscreen with Apple CarPlay',
      'Cruise Control & Steering Multimedia Controls',
      '16-inch Two-Tone Diamond Cut Alloy Rims'
    ]
  },
  'yaris-ativ-x': {
    id: 'yaris-ativ-x',
    make: 'Toyota',
    model: 'Yaris ATIV X 1.5 CVT',
    tagline: 'Spacious, Smooth & Ultra Reliable',
    category: 'Sedan',
    year: 2024,
    pricePKR: 'PKR 5,900,000',
    priceNum: 5900000,
    mileage: '19,200 km',
    trans: '7-Speed CVT Automatic',
    engine: '1500cc 2NR-FE Dual VVT-i',
    fuelAvg: '13-16 km/L',
    reg: 'Karachi (Original Smart Card)',
    color: 'Attitude Black Mica',
    owners: '1st Owner (Bumper-to-Bumper)',
    inspectionScore: '9.9 / 10',
    tag: 'Executive Sedan',
    tagClass: 'tag-verified',
    image: 'https://images.unsplash.com/photo-1590362891988-f778047831d6?q=80&w=800&auto=format&fit=crop',
    features: [
      'Optitron Speedometer with 4.2" Color TFT Display',
      'Climate Control AC & Push Start Ignition',
      'Eco & Sport Driving Modes Selection',
      'Hill Start Assist Control (HAC) & VSC',
      'Toyota Dealership Maintained with Log Book',
      'Original Leather Wrapped Steering & Shift Knob'
    ]
  },
  'city-aspire': {
    id: 'Honda',
    make: 'Honda',
    model: 'City 1.5L Aspire CVT',
    tagline: 'Top-of-the-line Comfort & Style',
    category: 'Sedan',
    year: 2023,
    pricePKR: 'PKR 5,600,000',
    priceNum: 5600000,
    mileage: '29,000 km',
    trans: 'CVT Automatic with Paddle Shifters',
    engine: '1500cc i-VTEC Petrol',
    fuelAvg: '13-16 km/L',
    reg: 'Karachi (Sindh Number)',
    color: 'Urban Titanium Metallic',
    owners: '1st Owner',
    inspectionScore: '9.8 / 10',
    tag: 'Top Variant',
    tagClass: 'tag-popular',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&auto=format&fit=crop',
    features: [
      'Steering Wheel Mounted Paddle Shifters',
      '9-inch Advanced Display Audio Navigation',
      'Genuine Ivory Leather Interior Upholstery',
      'Automatic Climate Control & Rear AC Vents',
      'Shark Fin Antenna & LED Daytime Lights',
      'Rear High-Definition Parking Camera'
    ]
  },
  'corolla-altis': {
    id: 'corolla-altis',
    make: 'Toyota',
    model: 'Corolla Altis 1.6 Dual VVT-i',
    tagline: 'The Undisputed King of Pakistan Roads',
    category: 'Sedan',
    year: 2023,
    pricePKR: 'PKR 6,800,000',
    priceNum: 6800000,
    mileage: '31,000 km',
    trans: 'Super ECT Automatic',
    engine: '1600cc Dual VVT-i 1ZR-FE',
    fuelAvg: '12-15 km/L',
    reg: 'Karachi (Sindh Choice No.)',
    color: 'Super White',
    owners: '1st Owner (Seals 100% Intact)',
    inspectionScore: '10 / 10',
    tag: 'Certified Premium',
    tagClass: 'tag-verified',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=800&auto=format&fit=crop',
    features: [
      '100% Original Genuine Factory Paint',
      'Alpine Infotainment with Android / Apple Sync',
      'Dual Airbags & Vehicle Stability Control (VSC)',
      'Toyota Central Dealership Service Record Available',
      'Cruise Control & Multi-function Steering',
      'Immobilizer Key with Trunk Opener'
    ]
  },
  'civic-rs': {
    id: 'civic-rs',
    make: 'Honda',
    model: 'Civic RS 1.5 Turbo',
    tagline: 'Turbocharged Elegance & High Performance',
    category: 'Sedan',
    year: 2023,
    pricePKR: 'PKR 9,400,000',
    priceNum: 9400000,
    mileage: '22,000 km',
    trans: 'LL-CVT with Sport Mode & Paddles',
    engine: '1500cc VTEC Turbo (176 HP)',
    fuelAvg: '11-14 km/L',
    reg: 'Karachi (Sindh Smart Card)',
    color: 'Rallye Red / Meteoroid Grey',
    owners: '1st Direct Owner',
    inspectionScore: '9.9 / 10',
    tag: 'Turbocharged Sedan',
    tagClass: 'tag-premium',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=800&auto=format&fit=crop',
    features: [
      'Honda SENSING Suite (Adaptive Cruise & Lane Keep)',
      'Electric Sunroof with Tilt Function',
      'Dual Exhaust Pipes & RS Gloss Black Spoiler',
      'BOSE Premium Sound System with 12 Speakers',
      'Full Digital 10.2-inch Driver Instrument Cluster',
      'Suede & Leatherette Heated Front Seats'
    ]
  },
  'sportage-awd': {
    id: 'sportage-awd',
    make: 'Kia',
    model: 'Sportage AWD (All-Wheel Drive)',
    tagline: 'Luxury, Presence & All-Weather Capability',
    category: 'SUV',
    year: 2023,
    pricePKR: 'PKR 8,500,000',
    priceNum: 8500000,
    mileage: '28,000 km',
    trans: '6-Speed Automatic (AWD Lock)',
    engine: '2000cc Nu MPI Petrol Engine',
    fuelAvg: '10-13 km/L',
    reg: 'Karachi (Sindh Choice No.)',
    color: 'Panthera Metal Grey',
    owners: '1st Direct Owner',
    inspectionScore: '9.9 / 10',
    tag: 'Crossover SUV',
    tagClass: 'tag-premium',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800&auto=format&fit=crop',
    features: [
      'Panoramic Power Sunroof with One-Touch Shade',
      'Smart Power Tailgate with Hands-free Sensor',
      'Dual-Zone Automatic Climate Control',
      'Electronic Stability Control & Downhill Assist',
      '18-inch Machine Finish Alloy Wheels',
      'Wireless Smartphone Fast Charger'
    ]
  },
  'tucson-gls': {
    id: 'tucson-gls',
    make: 'Hyundai',
    model: 'Tucson GLS FWD',
    tagline: 'Bold Futuristic Design & Supreme Ride',
    category: 'SUV',
    year: 2023,
    pricePKR: 'PKR 8,200,000',
    priceNum: 8200000,
    mileage: '33,000 km',
    trans: '6-Speed Shiftronic Automatic',
    engine: '2000cc Smartstream Petrol',
    fuelAvg: '10-13 km/L',
    reg: 'Karachi (Sindh Registered)',
    color: 'Polar White',
    owners: '1st Owner',
    inspectionScore: '9.8 / 10',
    tag: 'Executive SUV',
    tagClass: 'tag-verified',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop',
    features: [
      'Panoramic Sunroof & LED Headlights with Static Bending',
      '8-way Powered Driver Seat with Lumbar Support',
      'Drive Mode Select (Eco, Comfort, Sport)',
      '10.1-inch Floating Infotainment with Navigation',
      'Electronic Parking Brake with Auto-Hold',
      'Rear View Monitor with Dynamic Guidelines'
    ]
  },
  'haval-h6-hev': {
    id: 'haval-h6-hev',
    make: 'Haval',
    model: 'H6 HEV Hybrid',
    tagline: 'Pakistan\'s Most Advanced Hybrid SUV',
    category: 'SUV',
    year: 2024,
    pricePKR: 'PKR 11,800,000',
    priceNum: 11800000,
    mileage: '14,000 km',
    trans: 'Dedicated Hybrid Transmission (DHT)',
    engine: '1500cc Turbo Hybrid (240 HP)',
    fuelAvg: '18-20 km/L (Superb Hybrid Avg)',
    reg: 'Karachi (Sindh Smart Card)',
    color: 'Hamilton White / Black Roof',
    owners: '1st Owner (Zero Touchups)',
    inspectionScore: '10 / 10',
    tag: 'Hybrid Luxury SUV',
    tagClass: 'tag-premium',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop',
    features: [
      'Level-2 Autonomous Driving & Auto Parking Assist',
      '360-Degree 3D High Definition Camera System',
      'Full Panoramic Sunroof & Heads-Up Display (HUD)',
      'Massive 12.3-inch Infotainment & Wireless CarPlay',
      'Blind Spot Detection & Rear Cross Traffic Alert',
      'Remarkable 18-20 km/L Fuel Economy in City'
    ]
  },
  'fortuner-sigma': {
    id: 'fortuner-sigma',
    make: 'Toyota',
    model: 'Fortuner Sigma4 4x4',
    tagline: 'Rugged 7-Seater Luxury SUV with 4WD',
    category: 'SUV',
    year: 2023,
    pricePKR: 'PKR 18,500,000',
    priceNum: 18500000,
    mileage: '36,000 km',
    trans: '6-Speed Sequential Auto with Paddle Shifts',
    engine: '2800cc 1GD-FTV Turbo Diesel',
    fuelAvg: '9-12 km/L',
    reg: 'Karachi (VIP Choice Digits)',
    color: 'Attitude Black Metallic',
    owners: '1st Owner',
    inspectionScore: '9.9 / 10',
    tag: '7-Seater 4x4',
    tagClass: 'tag-premium',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800&auto=format&fit=crop',
    features: [
      'Sigma4 4x4 System with Auto Disconnecting Differential',
      'Full 7-Seater Chamois Leather Interior',
      'Dual-Zone Automatic Climate Control & Rear Cooler',
      'Power Back Door with Jam Protection',
      'Vehicle Stability Control & Active Traction Control',
      '18-inch Tough Alloy Rims with Bridgestone Tyres'
    ]
  }
};

// Global State
let comparisonList = []; // Array of car IDs (max 3)

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
  renderCarGrid(Object.values(CARS_DATA));
  populateCarDropdowns();
  initDateDefault();
  initMobileToggle();
  initFaqAccordion();
  initStickyHeader();
  initKeyboardListeners();
});

// Format Number as Pakistani Currency (e.g., 3,200,000)
function formatPKR(val) {
  return Number(val).toLocaleString('en-PK');
}

// 2. RENDER INVENTORY CARDS
function renderCarGrid(cars) {
  const container = document.getElementById('car-inventory-grid');
  const noResults = document.getElementById('no-results-box');
  const countBadge = document.getElementById('inventory-count-badge');

  if (!container) return;

  if (countBadge) {
    countBadge.textContent = `${cars.length} Available`;
  }

  if (cars.length === 0) {
    container.innerHTML = '';
    if (noResults) noResults.classList.remove('hidden');
    return;
  }

  if (noResults) noResults.classList.add('hidden');

  container.innerHTML = cars.map(car => {
    const isCompared = comparisonList.includes(car.id);
    return `
      <div class="car-item-card" data-id="${car.id}" data-make="${car.make}" data-body="${car.category}" data-price="${car.priceNum}">
        <div class="car-img-box">
          <img src="${car.image}" alt="${car.make} ${car.model} Karachi AutoNexa" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=800&auto=format&fit=crop'">
          <span class="car-tag ${car.tagClass}"><i class="ph-bold ph-seal-check"></i> ${car.tag}</span>
          <span class="insp-tag" title="200-Point Inspection Score"><i class="ph-fill ph-shield-check"></i> ${car.inspectionScore}</span>
          
          <button class="btn-compare-chip ${isCompared ? 'active' : ''}" onclick="toggleCompare('${car.id}', this)" title="Add to comparison">
            <i class="ph-bold ${isCompared ? 'ph-check' : 'ph-arrows-left-right'}"></i>
            <span>${isCompared ? 'Comparing' : 'Compare'}</span>
          </button>
        </div>
        
        <div class="car-item-info">
          <div class="car-item-header">
            <div>
              <span class="car-brand">${car.make} • Verified</span>
              <h3 class="car-title">${car.model}</h3>
            </div>
            <span class="car-year">${car.year}</span>
          </div>

          <div class="car-specs-line">
            <span><i class="ph-bold ph-gauge"></i> ${car.mileage}</span>
            <span class="dot-sep">•</span>
            <span><i class="ph-bold ph-gear"></i> ${car.trans.split(' ')[0]}</span>
            <span class="dot-sep">•</span>
            <span><i class="ph-bold ph-drop"></i> ${car.engine.split(' ')[0]}</span>
          </div>

          <div class="car-badges-micro">
            <span class="micro-badge"><i class="ph-fill ph-seal-check" style="color:var(--emerald);"></i> Biometric Ready</span>
            <span class="micro-badge"><i class="ph-bold ph-gas-pump" style="color:var(--primary);"></i> ${car.fuelAvg.split(' ')[0]}</span>
          </div>

          <div class="car-item-footer">
            <div class="price-wrap">
              <span class="p-label">Demand Price</span>
              <div class="car-price">${car.pricePKR}</div>
            </div>
            <div class="card-action-btns">
              <button class="btn btn-outline-sm" onclick="openCarModal('${car.id}')" title="Quick specs & photos">
                <i class="ph-bold ph-info"></i> Details
              </button>
              <button class="btn btn-primary-sm" onclick="openTestDriveModal('${car.make} ${car.model} (${car.year})')" title="Book test drive in Karachi">
                <i class="ph-bold ph-steering-wheel"></i> Drive
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// 3. POPULATE SELECT DROPDOWNS
function populateCarDropdowns() {
  const selectTd = document.getElementById('td-car');
  if (selectTd) {
    selectTd.innerHTML = Object.values(CARS_DATA).map(c => `
      <option value="${c.make} ${c.model} (${c.year})">${c.make} ${c.model} (${c.year}) — ${c.pricePKR}</option>
    `).join('');
  }
}

// 4. LIVE FILTER & SEARCH ENGINE
function applyFilters() {
  const makeFilter = document.getElementById('filter-make')?.value || 'all';
  const priceFilter = document.getElementById('filter-price')?.value || 'all';
  const bodyFilter = document.getElementById('filter-body')?.value || 'all';
  const keyword = document.getElementById('search-keyword')?.value?.trim().toLowerCase() || '';

  const filtered = Object.values(CARS_DATA).filter(car => {
    const matchMake = (makeFilter === 'all' || car.make.toLowerCase() === makeFilter.toLowerCase());
    const matchBody = (bodyFilter === 'all' || car.category.toLowerCase() === bodyFilter.toLowerCase());
    
    let matchPrice = true;
    if (priceFilter === 'under-4m') matchPrice = car.priceNum < 4000000;
    else if (priceFilter === '4m-7m') matchPrice = car.priceNum >= 4000000 && car.priceNum <= 7000000;
    else if (priceFilter === 'above-7m') matchPrice = car.priceNum > 7000000;

    let matchKeyword = true;
    if (keyword) {
      const fullString = `${car.make} ${car.model} ${car.year} ${car.category} ${car.engine} ${car.tagline}`.toLowerCase();
      matchKeyword = fullString.includes(keyword);
    }

    return matchMake && matchBody && matchPrice && matchKeyword;
  });

  renderCarGrid(filtered);
}

function handleHeroSearch(event) {
  if (event) event.preventDefault();
  applyFilters();
  const section = document.getElementById('featured-cars');
  if (section) section.scrollIntoView({ behavior: 'smooth' });
}

function filterByTab(tabCategory, btnElement) {
  document.querySelectorAll('.inv-tab').forEach(b => b.classList.remove('active'));
  if (btnElement) btnElement.classList.add('active');

  const bodySelect = document.getElementById('filter-body');
  if (bodySelect) bodySelect.value = tabCategory;
  applyFilters();
}

function filterByBodyType(bodyType) {
  const bodySelect = document.getElementById('filter-body');
  if (bodySelect) bodySelect.value = bodyType;

  // Sync with tabs
  document.querySelectorAll('.inv-tab').forEach(b => {
    if (b.getAttribute('data-tab') === bodyType || (bodyType === 'all' && b.innerText.includes('All'))) {
      b.classList.add('active');
    } else {
      b.classList.remove('active');
    }
  });

  applyFilters();
  const section = document.getElementById('featured-cars');
  if (section) section.scrollIntoView({ behavior: 'smooth' });
}

function resetFilters() {
  const makeFilter = document.getElementById('filter-make');
  const priceFilter = document.getElementById('filter-price');
  const bodyFilter = document.getElementById('filter-body');
  const keyword = document.getElementById('search-keyword');

  if (makeFilter) makeFilter.value = 'all';
  if (priceFilter) priceFilter.value = 'all';
  if (bodyFilter) bodyFilter.value = 'all';
  if (keyword) keyword.value = '';

  document.querySelectorAll('.inv-tab').forEach(b => b.classList.remove('active'));
  const allTab = document.querySelector('.inv-tab');
  if (allTab) allTab.classList.add('active');

  renderCarGrid(Object.values(CARS_DATA));
  showToast('Filters Cleared', 'Displaying full AutoNexa showroom inventory.');
}

// 5. COMPARE VEHICLES FEATURE (SIDE-BY-SIDE MODAL)
function toggleCompare(carId, btnEl) {
  const car = CARS_DATA[carId];
  if (!car) return;

  const index = comparisonList.indexOf(carId);
  if (index > -1) {
    comparisonList.splice(index, 1);
    showToast('Removed from Compare', `${car.make} ${car.model} removed.`);
  } else {
    if (comparisonList.length >= 3) {
      showToast('Compare Limit (3 Cars)', 'You can compare up to 3 cars at once. Remove one to add another.');
      return;
    }
    comparisonList.push(carId);
    showToast('Added to Compare', `${car.make} ${car.model} added to comparison list.`);
  }

  updateCompareDrawer();
  renderCarGrid(getCurrentFilteredCars());
}

function getCurrentFilteredCars() {
  const makeFilter = document.getElementById('filter-make')?.value || 'all';
  const priceFilter = document.getElementById('filter-price')?.value || 'all';
  const bodyFilter = document.getElementById('filter-body')?.value || 'all';
  const keyword = document.getElementById('search-keyword')?.value?.trim().toLowerCase() || '';

  return Object.values(CARS_DATA).filter(car => {
    const matchMake = (makeFilter === 'all' || car.make.toLowerCase() === makeFilter.toLowerCase());
    const matchBody = (bodyFilter === 'all' || car.category.toLowerCase() === bodyFilter.toLowerCase());
    let matchPrice = true;
    if (priceFilter === 'under-4m') matchPrice = car.priceNum < 4000000;
    else if (priceFilter === '4m-7m') matchPrice = car.priceNum >= 4000000 && car.priceNum <= 7000000;
    else if (priceFilter === 'above-7m') matchPrice = car.priceNum > 7000000;

    let matchKeyword = true;
    if (keyword) {
      const fullString = `${car.make} ${car.model} ${car.year} ${car.category} ${car.engine} ${car.tagline}`.toLowerCase();
      matchKeyword = fullString.includes(keyword);
    }
    return matchMake && matchBody && matchPrice && matchKeyword;
  });
}

function updateCompareDrawer() {
  const drawer = document.getElementById('compare-floating-bar');
  const countEl = document.getElementById('compare-count');
  const thumbsEl = document.getElementById('compare-thumbs');

  if (!drawer) return;

  if (comparisonList.length === 0) {
    drawer.classList.add('hidden');
    return;
  }

  drawer.classList.remove('hidden');
  if (countEl) countEl.textContent = `${comparisonList.length} / 3 Cars`;

  if (thumbsEl) {
    thumbsEl.innerHTML = comparisonList.map(id => {
      const c = CARS_DATA[id];
      return `
        <div class="compare-thumb-item">
          <img src="${c.image}" alt="${c.model}">
          <span>${c.model}</span>
          <button class="btn-remove-compare" onclick="toggleCompare('${c.id}')" title="Remove">✕</button>
        </div>
      `;
    }).join('');
  }
}

function clearComparison() {
  comparisonList = [];
  updateCompareDrawer();
  renderCarGrid(getCurrentFilteredCars());
  showToast('Comparison Cleared', 'All cars removed from comparison.');
}

function openCompareModal() {
  if (comparisonList.length === 0) {
    showToast('No Cars Selected', 'Please click "Compare" on at least 1 or 2 cars first.');
    return;
  }

  const modal = document.getElementById('compare-modal');
  const grid = document.getElementById('compare-dynamic-grid');
  if (!modal || !grid) return;

  grid.innerHTML = comparisonList.map(id => {
    const car = CARS_DATA[id];
    return `
      <div class="compare-col-card">
        <div class="compare-col-head">
          <img src="${car.image}" alt="${car.model}" class="compare-col-img">
          <span class="compare-badge">${car.category}</span>
          <h4>${car.make} ${car.model}</h4>
          <div class="compare-price">${car.pricePKR}</div>
        </div>

        <div class="compare-specs-table">
          <div class="c-row"><span>Year:</span><strong>${car.year}</strong></div>
          <div class="c-row"><span>Mileage:</span><strong>${car.mileage}</strong></div>
          <div class="c-row"><span>Engine:</span><strong>${car.engine}</strong></div>
          <div class="c-row"><span>Transmission:</span><strong>${car.trans}</strong></div>
          <div class="c-row"><span>Fuel Economy:</span><strong>${car.fuelAvg}</strong></div>
          <div class="c-row"><span>Registration:</span><strong>${car.reg}</strong></div>
          <div class="c-row"><span>Condition:</span><strong style="color:var(--emerald);"><i class="ph-fill ph-seal-check"></i> ${car.inspectionScore}</strong></div>
        </div>

        <div class="compare-actions">
          <button class="btn btn-primary btn-full btn-sm" onclick="closeModal('compare-modal'); openTestDriveModal('${car.make} ${car.model} (${car.year})');">
            <i class="ph-bold ph-steering-wheel"></i> Book Test Drive
          </button>
          <button class="btn btn-secondary btn-full btn-sm" onclick="closeModal('compare-modal'); openCarModal('${car.id}');" style="margin-top:0.4rem;">
            View Full Specs
          </button>
        </div>
      </div>
    `;
  }).join('');

  modal.classList.remove('hidden');
}

// 6. PKR AUTO LOAN & EMI CALCULATOR LOGIC
// 6. CAR DETAILS MODAL
function openCarModal(carKey) {
  const car = CARS_DATA[carKey];
  if (!car) return;

  const contentBox = document.getElementById('modal-car-dynamic-content');
  if (!contentBox) return;

  const featuresHTML = car.features.map(f => `
    <li class="m-feat-item">
      <i class="ph-fill ph-check-circle"></i>
      <span>${f}</span>
    </li>
  `).join('');

  contentBox.innerHTML = `
    <div class="m-car-header">
      <div class="m-car-media">
        <img src="${car.image}" alt="${car.make} ${car.model}" class="m-car-img" onerror="this.src='https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=800&auto=format&fit=crop'">
        <div class="m-car-badge-row">
          <span class="m-pill-badge"><i class="ph-fill ph-shield-check" style="color:var(--emerald);"></i> ${car.inspectionScore} Certified</span>
          <span class="m-pill-badge"><i class="ph-fill ph-map-pin"></i> Karachi Stock</span>
        </div>
      </div>

      <div class="m-car-titles">
        <div class="m-title-left">
          <span class="m-brand-badge">${car.make} • ${car.category}</span>
          <h2 class="m-title-text">${car.model}</h2>
          <p class="m-tagline-text">${car.tagline}</p>
        </div>
        <div class="m-price-box">
          <span class="m-price-label">Showroom Demand</span>
          <div class="m-price-val">${car.pricePKR}</div>
        </div>
      </div>
    </div>

    <!-- Technical Specifications Grid -->
    <div class="m-specs-grid">
      <div class="spec-cell">
        <span class="s-label"><i class="ph-bold ph-calendar"></i> Model Year</span>
        <strong>${car.year}</strong>
      </div>
      <div class="spec-cell">
        <span class="s-label"><i class="ph-bold ph-gauge"></i> Mileage</span>
        <strong>${car.mileage}</strong>
      </div>
      <div class="spec-cell">
        <span class="s-label"><i class="ph-bold ph-drop"></i> Engine Capacity</span>
        <strong>${car.engine}</strong>
      </div>
      <div class="spec-cell">
        <span class="s-label"><i class="ph-bold ph-gear"></i> Transmission</span>
        <strong>${car.trans}</strong>
      </div>
      <div class="spec-cell">
        <span class="s-label"><i class="ph-bold ph-gas-pump"></i> Fuel Average</span>
        <strong>${car.fuelAvg}</strong>
      </div>
      <div class="spec-cell">
        <span class="s-label"><i class="ph-bold ph-identification-card"></i> Registration</span>
        <strong>${car.reg}</strong>
      </div>
      <div class="spec-cell">
        <span class="s-label"><i class="ph-bold ph-palette"></i> Exterior Color</span>
        <strong>${car.color}</strong>
      </div>
      <div class="spec-cell">
        <span class="s-label"><i class="ph-bold ph-user-check"></i> Ownership History</span>
        <strong>${car.owners}</strong>
      </div>
    </div>

    <!-- Verified Checklist & Inspection Strip -->
    <div class="m-trust-bar">
      <div class="m-trust-item">
        <i class="ph-fill ph-check-circle"></i>
        <div>
          <strong>CPLC & Biometric 100% Clear</strong>
          <span>Instant verification on spot</span>
        </div>
      </div>
      <div class="m-trust-item">
        <i class="ph-fill ph-seal-check"></i>
        <div>
          <strong>200-Point Inspection Passed</strong>
          <span>Original seals & engine health</span>
        </div>
      </div>
    </div>

    <!-- Equipment & Features List -->
    <div class="m-features-section">
      <h4 class="m-features-heading"><i class="ph-bold ph-list-checks"></i> Key Highlights & Factory Equipment:</h4>
      <ul class="m-features-list">
        ${featuresHTML}
      </ul>
    </div>

    <!-- Action Buttons -->
    <div class="m-actions-footer">
      <button class="btn btn-primary btn-md" onclick="closeModal('car-details-modal'); openTestDriveModal('${car.make} ${car.model} (${car.year})');">
        <i class="ph-bold ph-steering-wheel"></i> Book Test Drive
      </button>
      <a href="https://wa.me/923001234567?text=Hi%20AutoNexa%20Motors,%20I%20am%20interested%20in%20the%20${encodeURIComponent(car.make + ' ' + car.model + ' ' + car.year)}%20priced%20at%20${encodeURIComponent(car.pricePKR)}" 
         target="_blank" 
         class="btn btn-whatsapp-sm btn-md" 
         style="padding: 0.65rem 1.25rem;">
        <i class="ph-bold ph-whatsapp-logo"></i> Chat on WhatsApp
      </a>
      <button class="btn btn-secondary btn-md" onclick="closeModal('car-details-modal'); openTradeInModal();">
        <i class="ph-bold ph-arrows-clockwise"></i> Trade-In Old Car
      </button>
    </div>
  `;

  document.getElementById('car-details-modal')?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

// 8. 200-POINT INSPECTION PREVIEW MODAL
function openInspectionModal() {
  document.getElementById('inspection-modal')?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

// 9. MODALS UTILITIES
function openTestDriveModal(carName = '') {
  const select = document.getElementById('td-car');
  if (select && carName) {
    for (let opt of select.options) {
      if (opt.value.toLowerCase().includes(carName.toLowerCase().split(' ')[0])) {
        select.value = opt.value;
        break;
      }
    }
  }
  document.getElementById('test-drive-modal')?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function openTradeInModal() {
  document.getElementById('trade-in-modal')?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function openFinancingModal() {
  document.getElementById('financing-modal')?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// 10. EVENT LISTENERS FOR MODALS & KEYBOARD
function initKeyboardListeners() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.add('hidden'));
      document.body.style.overflow = '';
    }
  });

  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-backdrop')) {
      e.target.classList.add('hidden');
      document.body.style.overflow = '';
    }
  });
}

// 11. FORM HANDLERS & TOAST CONFIRMATIONS
function handleTestDriveSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('td-name')?.value || 'Valued Customer';
  const car = document.getElementById('td-car')?.value || 'Selected Vehicle';
  const date = document.getElementById('td-date')?.value || 'Tomorrow';
  closeModal('test-drive-modal');
  showToast('Test Drive Booked!', `Thank you ${name}. Your appointment for ${car} on ${date} is confirmed at our Main Shahrah-e-Faisal showroom.`);
  event.target.reset();
  initDateDefault();
}

function handleTradeInSubmit(event) {
  event.preventDefault();
  const make = document.getElementById('ti-make')?.value || 'Your car';
  const model = document.getElementById('ti-model')?.value || '';
  closeModal('trade-in-modal');
  showToast('Appraisal Request Received', `We will evaluate your ${make} ${model} and send you a verified PKR market valuation in 30 minutes.`);
  event.target.reset();
}

function handleFinancingSubmit(event) {
  event.preventDefault();
  const bank = document.getElementById('fn-bank')?.value || 'Partner bank';
  const name = document.getElementById('fn-name')?.value || 'Customer';
  closeModal('financing-modal');
  showToast('Financing Inquiry Submitted', `Thank you ${name}. Your application has been dispatched to our ${bank} desk.`);
  event.target.reset();
}

function showToast(title, msg) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div class="toast-inner">
      <i class="ph-fill ph-check-circle toast-icon"></i>
      <div class="toast-text">
        <strong>${title}</strong>
        <p>${msg}</p>
      </div>
      <button class="toast-close" onclick="this.parentElement.parentElement.remove()">✕</button>
    </div>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

// 12. FAQ ACCORDION
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    }
  });
}

// 13. DATE PICKER DEFAULTS
function initDateDefault() {
  const dateInput = document.getElementById('td-date');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.value = tomorrow.toISOString().split('T')[0];
    dateInput.min = new Date().toISOString().split('T')[0];
  }
}

// 14. MOBILE NAVIGATION
function initMobileToggle() {
  const toggle = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const icon = document.getElementById('toggle-icon');

  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      drawer.classList.toggle('open');
      if (drawer.classList.contains('open')) {
        icon?.classList.remove('ph-list');
        icon?.classList.add('ph-x');
      } else {
        icon?.classList.remove('ph-x');
        icon?.classList.add('ph-list');
      }
    });
  }
}

function closeMobileMenu() {
  const drawer = document.getElementById('mobile-drawer');
  const icon = document.getElementById('toggle-icon');
  if (drawer) {
    drawer.classList.remove('open');
    if (icon) {
      icon.classList.remove('ph-x');
      icon.classList.add('ph-list');
    }
  }
}

// 15. STICKY HEADER & SCROLL TO TOP
function initStickyHeader() {
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    if (scrollTopBtn) {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
