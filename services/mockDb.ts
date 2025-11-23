import { VehicleMake, VehicleModel, VehicleYear, VehicleVariant, PartResult, Manual } from '../types';

// --- Vehicle Data Seeding ---
export const MAKES: VehicleMake[] = [
  { id: 'm_toyota', name: 'Toyota' },
  { id: 'm_ford', name: 'Ford' },
  { id: 'm_honda', name: 'Honda' },
  { id: 'm_bmw', name: 'BMW' },
  { id: 'm_chevy', name: 'Chevrolet' },
  { id: 'm_nissan', name: 'Nissan' },
  { id: 'm_vw', name: 'Volkswagen' },
  { id: 'm_hyundai', name: 'Hyundai' },
  { id: 'm_mb', name: 'Mercedes-Benz' },
  { id: 'm_audi', name: 'Audi' },
  { id: 'm_tesla', name: 'Tesla' },
  { id: 'm_subaru', name: 'Subaru' },
];

export const MODELS: Record<string, VehicleModel[]> = {
  'm_toyota': [
    { id: 'mod_camry', makeId: 'm_toyota', name: 'Camry' },
    { id: 'mod_corolla', makeId: 'm_toyota', name: 'Corolla' },
    { id: 'mod_rav4', makeId: 'm_toyota', name: 'RAV4' },
    { id: 'mod_tacoma', makeId: 'm_toyota', name: 'Tacoma' },
    { id: 'mod_highlander', makeId: 'm_toyota', name: 'Highlander' },
  ],
  'm_ford': [
    { id: 'mod_f150', makeId: 'm_ford', name: 'F-150' },
    { id: 'mod_mustang', makeId: 'm_ford', name: 'Mustang' },
    { id: 'mod_explorer', makeId: 'm_ford', name: 'Explorer' },
    { id: 'mod_escape', makeId: 'm_ford', name: 'Escape' },
  ],
  'm_honda': [
    { id: 'mod_civic', makeId: 'm_honda', name: 'Civic' },
    { id: 'mod_accord', makeId: 'm_honda', name: 'Accord' },
    { id: 'mod_crv', makeId: 'm_honda', name: 'CR-V' },
    { id: 'mod_pilot', makeId: 'm_honda', name: 'Pilot' },
  ],
  'm_bmw': [
    { id: 'mod_3series', makeId: 'm_bmw', name: '3 Series' },
    { id: 'mod_5series', makeId: 'm_bmw', name: '5 Series' },
    { id: 'mod_x3', makeId: 'm_bmw', name: 'X3' },
    { id: 'mod_x5', makeId: 'm_bmw', name: 'X5' },
  ],
  'm_chevy': [
    { id: 'mod_silverado', makeId: 'm_chevy', name: 'Silverado' },
    { id: 'mod_malibu', makeId: 'm_chevy', name: 'Malibu' },
    { id: 'mod_equinox', makeId: 'm_chevy', name: 'Equinox' },
    { id: 'mod_tahoe', makeId: 'm_chevy', name: 'Tahoe' },
  ],
  'm_nissan': [
    { id: 'mod_altima', makeId: 'm_nissan', name: 'Altima' },
    { id: 'mod_rogue', makeId: 'm_nissan', name: 'Rogue' },
    { id: 'mod_sentra', makeId: 'm_nissan', name: 'Sentra' },
  ],
  'm_vw': [
    { id: 'mod_jetta', makeId: 'm_vw', name: 'Jetta' },
    { id: 'mod_golf', makeId: 'm_vw', name: 'Golf' },
    { id: 'mod_tiguan', makeId: 'm_vw', name: 'Tiguan' },
  ],
  'm_hyundai': [
    { id: 'mod_elantra', makeId: 'm_hyundai', name: 'Elantra' },
    { id: 'mod_sonata', makeId: 'm_hyundai', name: 'Sonata' },
    { id: 'mod_tucson', makeId: 'm_hyundai', name: 'Tucson' },
  ],
  'm_mb': [
    { id: 'mod_cclass', makeId: 'm_mb', name: 'C-Class' },
    { id: 'mod_eclass', makeId: 'm_mb', name: 'E-Class' },
    { id: 'mod_glc', makeId: 'm_mb', name: 'GLC' },
  ],
  'm_audi': [
    { id: 'mod_a4', makeId: 'm_audi', name: 'A4' },
    { id: 'mod_a6', makeId: 'm_audi', name: 'A6' },
    { id: 'mod_q5', makeId: 'm_audi', name: 'Q5' },
  ],
  'm_tesla': [
    { id: 'mod_model3', makeId: 'm_tesla', name: 'Model 3' },
    { id: 'mod_modely', makeId: 'm_tesla', name: 'Model Y' },
    { id: 'mod_models', makeId: 'm_tesla', name: 'Model S' },
  ],
  'm_subaru': [
    { id: 'mod_outback', makeId: 'm_subaru', name: 'Outback' },
    { id: 'mod_forester', makeId: 'm_subaru', name: 'Forester' },
    { id: 'mod_crosstrek', makeId: 'm_subaru', name: 'Crosstrek' },
  ],
};

// Generate Years 1995-2025
const generateYears = () => {
  const years: VehicleYear[] = [];
  for (let y = 2025; y >= 1995; y--) {
    years.push({ id: `y_${y}`, modelId: 'any', year: y });
  }
  return years;
};
export const YEARS: Record<string, VehicleYear[]> = {
  'default': generateYears()
};

export const VARIANTS: Record<string, VehicleVariant[]> = {
  'default': [
    { id: 'v_base', yearId: 'any', name: 'Base', engine: 'Standard I4' },
    { id: 'v_s', yearId: 'any', name: 'S / SE / LE', engine: 'Upgraded I4/V6' },
    { id: 'v_gt', yearId: 'any', name: 'GT / Sport', engine: 'Turbocharged / V8' },
    { id: 'v_hybrid', yearId: 'any', name: 'Hybrid', engine: 'Hybrid Electric' },
    { id: 'v_ev', yearId: 'any', name: 'Electric', engine: 'Electric Motor' },
    { id: 'v_diesel', yearId: 'any', name: 'Diesel', engine: 'Turbo Diesel' },
  ]
};

// --- Parts Mocking ---
const VENDORS = ['AutoZone Local', 'NAPA Auto Parts', 'O\'Reilly Auto', 'Advanced Auto', 'Pep Boys', 'Local Dealer'];

export const searchMockParts = async (partName: string, location: string): Promise<PartResult[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  const results: PartResult[] = [];
  const count = 3 + Math.floor(Math.random() * 5); // 3-7 results

  // Helper to create realistic variations
  const conditions = ["New", "Remanufactured", "OEM"];
  
  // Create a simple hash of the location string to make results consistent for the same postcode/area
  // but different for different ones.
  const locHash = location.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  for (let i = 0; i < count; i++) {
    const priceBase = 15 + Math.random() * 150;
    const condition = conditions[Math.floor(Math.random() * conditions.length)];
    
    // Use locHash to influence distance simulation
    const randomFactor = (i * 13 + locHash) % 20; 
    const distanceKm = parseFloat((0.5 + randomFactor + Math.random()).toFixed(1));

    results.push({
      id: `part-${Math.random().toString(36).substr(2, 9)}`,
      name: `${partName} - ${condition}`,
      price: parseFloat(priceBase.toFixed(2)),
      currency: 'USD',
      vendorName: VENDORS[Math.floor(Math.random() * VENDORS.length)],
      distanceKm: distanceKm,
      inStock: Math.random() > 0.1, // 90% chance in stock
      url: '#',
      thumbnailUrl: `https://picsum.photos/200/200?random=${i + locHash + Date.now()}`,
    });
  }

  return results.sort((a, b) => a.distanceKm - b.distanceKm);
};

// --- Manuals Mocking ---
const MOCK_MANUALS: Manual[] = [
    { id: 'man-001', title: 'Toyota Camry 2018-2022 Service Manual', type: 'Service Manual', make: 'Toyota', model: 'Camry', yearRange: '2018-2022', language: 'English', format: 'PDF', size: '150MB', coverUrl: 'https://placehold.co/300x400/333/fff?text=Camry+Service', downloadUrl: '#' },
    { id: 'man-002', title: 'Ford F-150 2015-2020 Owners Manual', type: 'Owner\'s Manual', make: 'Ford', model: 'F-150', yearRange: '2015-2020', language: 'English', format: 'PDF', size: '12MB', coverUrl: 'https://placehold.co/300x400/333/fff?text=F-150+Owner', downloadUrl: '#' },
    { id: 'man-003', title: 'Honda Civic 2016+ Wiring Diagrams', type: 'Wiring Diagram', make: 'Honda', model: 'Civic', yearRange: '2016-2024', language: 'English', format: 'Interactive', size: '45MB', coverUrl: 'https://placehold.co/300x400/333/fff?text=Civic+Wiring', downloadUrl: '#' },
    { id: 'man-004', title: 'BMW 3 Series (G20) Workshop Manual', type: 'Service Manual', make: 'BMW', model: '3 Series', yearRange: '2019-2023', language: 'English/German', format: 'PDF', size: '320MB', coverUrl: 'https://placehold.co/300x400/333/fff?text=BMW+G20+Workshop', downloadUrl: '#' },
    { id: 'man-005', title: 'Tesla Model 3 Parts Catalog', type: 'Parts Catalogue', make: 'Tesla', model: 'Model 3', yearRange: '2017-2023', language: 'English', format: 'Online', size: 'N/A', coverUrl: 'https://placehold.co/300x400/333/fff?text=Tesla+Parts', downloadUrl: '#' },
    { id: 'man-006', title: 'Toyota Camry 2007-2011 Repair Guide', type: 'Service Manual', make: 'Toyota', model: 'Camry', yearRange: '2007-2011', language: 'English', format: 'PDF', size: '200MB', coverUrl: 'https://placehold.co/300x400/333/fff?text=Camry+07-11', downloadUrl: '#' },
    { id: 'man-007', title: 'Chevrolet Silverado Electrical Systems', type: 'Wiring Diagram', make: 'Chevrolet', model: 'Silverado', yearRange: '2014-2018', language: 'English', format: 'PDF', size: '88MB', coverUrl: 'https://placehold.co/300x400/333/fff?text=Silverado+Electric', downloadUrl: '#' },
    { id: 'man-008', title: 'VW Golf MK7 Maintenance Schedule', type: 'Owner\'s Manual', make: 'Volkswagen', model: 'Golf', yearRange: '2015-2021', language: 'English', format: 'PDF', size: '5MB', coverUrl: 'https://placehold.co/300x400/333/fff?text=Golf+MK7+Maint', downloadUrl: '#' },
];

export const searchManuals = async (make: string, model: string, query: string): Promise<Manual[]> => {
    await new Promise(resolve => setTimeout(resolve, 600)); // Delay
    
    return MOCK_MANUALS.filter(m => {
        const matchMake = make ? m.make.toLowerCase().includes(make.toLowerCase()) : true;
        const matchModel = model ? m.model.toLowerCase().includes(model.toLowerCase()) : true;
        const matchQuery = query ? m.title.toLowerCase().includes(query.toLowerCase()) : true;
        return matchMake && matchModel && matchQuery;
    });
};