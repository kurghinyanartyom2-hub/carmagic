export interface LocalizedLabel {
  hy: string;
  ru: string;
  en: string;
}

export interface VehicleModelConfig {
  model: string;
  yearFrom: number;
  yearTo: number;
  engines: string[];
}

export interface VehicleBrandDatabaseEntry {
  name: string;
  country: LocalizedLabel;
  isPopularInArmenia: boolean;
  models: VehicleModelConfig[];
}

export interface BrandShowcaseItem {
  name: string;
  country: LocalizedLabel;
  popularModels: string[];
  isPopularInArmenia: boolean;
}

export const VEHICLES_DATABASE: VehicleBrandDatabaseEntry[] = [
  {
    name: 'Mercedes-Benz',
    country: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' },
    isPopularInArmenia: true,
    models: [
      { model: 'C-Class (W203)', yearFrom: 2000, yearTo: 2007, engines: ['1.8L Kompressor', '2.0L', '2.2 CDI', '2.5L V6', '3.2L V6'] },
      { model: 'C-Class (W204)', yearFrom: 2007, yearTo: 2014, engines: ['1.8L CGI', '2.2 CDI', '2.5L V6', '3.0L V6', '3.5L V6'] },
      { model: 'C-Class (W205)', yearFrom: 2014, yearTo: 2021, engines: ['1.6L Turbo', '2.0L Turbo', '2.1L CDI', '3.0L V6'] },
      { model: 'E-Class (W211)', yearFrom: 2002, yearTo: 2009, engines: ['2.2 CDI', '2.6L V6', '3.2L V6', '3.5L V6', '5.0L V8'] },
      { model: 'E-Class (W212)', yearFrom: 2009, yearTo: 2016, engines: ['2.0L CGI', '2.2 CDI', '3.0L V6', '3.5L V6', '4.7L V8'] },
      { model: 'E-Class (W213)', yearFrom: 2016, yearTo: 2024, engines: ['2.0L Turbo', '2.0d', '3.0L I6', '3.0L V6'] },
      { model: 'S-Class (W221)', yearFrom: 2005, yearTo: 2013, engines: ['3.0 CDI', '3.5L V6', '4.7L V8', '5.5L V8'] },
      { model: 'S-Class (W222)', yearFrom: 2013, yearTo: 2020, engines: ['3.0L V6', '3.0 CDI', '4.0L V8', '4.7L V8'] },
      { model: 'ML-Class (W164)', yearFrom: 2005, yearTo: 2011, engines: ['3.0 CDI', '3.5L V6', '5.0L V8'] },
      { model: 'GLE (W166)', yearFrom: 2015, yearTo: 2019, engines: ['3.0L V6', '3.0d', '3.5L V6', '4.7L V8'] },
      { model: 'GL-Class (X164)', yearFrom: 2006, yearTo: 2012, engines: ['3.0 CDI', '4.7L V8', '5.5L V8'] },
      { model: 'GLC (X253)', yearFrom: 2015, yearTo: 2023, engines: ['2.0L Turbo', '2.2d', '3.0L V6'] },
      { model: 'Sprinter (W906)', yearFrom: 2006, yearTo: 2018, engines: ['2.1 CDI', '3.0 CDI'] },
      { model: 'Vito (W639)', yearFrom: 2003, yearTo: 2014, engines: ['2.1 CDI', '3.0 CDI', '3.2L V6'] },
    ],
  },
  {
    name: 'BMW',
    country: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' },
    isPopularInArmenia: true,
    models: [
      { model: '3 Series (E46)', yearFrom: 1998, yearTo: 2006, engines: ['1.9L', '2.0d', '2.2L', '2.5L', '3.0L'] },
      { model: '3 Series (E90)', yearFrom: 2005, yearTo: 2012, engines: ['2.0L N46', '2.0d N47', '2.5L N52', '3.0L N52', '3.0L N54'] },
      { model: '3 Series (F30)', yearFrom: 2012, yearTo: 2019, engines: ['1.6L', '2.0L N20', '2.0L B48', '2.0d', '3.0L N55'] },
      { model: '3 Series (G20)', yearFrom: 2019, yearTo: 2025, engines: ['2.0L B48', '2.0d B47', '3.0L B58'] },
      { model: '5 Series (E39)', yearFrom: 1996, yearTo: 2004, engines: ['2.0L', '2.5L', '2.8L', '3.0d', '4.4L V8'] },
      { model: '5 Series (E60)', yearFrom: 2003, yearTo: 2010, engines: ['2.0d', '2.5L', '3.0L', '3.0d', '4.4L V8', '4.8L V8'] },
      { model: '5 Series (F10)', yearFrom: 2010, yearTo: 2017, engines: ['2.0L N20', '2.0d', '3.0L N52', '3.0L N55', '4.4L V8'] },
      { model: '5 Series (G30)', yearFrom: 2017, yearTo: 2024, engines: ['2.0L B48', '2.0d', '3.0L B58', '3.0d'] },
      { model: '7 Series (F01/G11)', yearFrom: 2008, yearTo: 2022, engines: ['3.0L', '3.0d', '4.4L V8'] },
      { model: 'X3 (E83/F25/G01)', yearFrom: 2004, yearTo: 2024, engines: ['2.0L', '2.0d', '2.5L', '3.0L'] },
      { model: 'X5 (E53)', yearFrom: 2000, yearTo: 2006, engines: ['3.0L M54', '3.0d M57', '4.4L V8', '4.8L V8'] },
      { model: 'X5 (E70)', yearFrom: 2007, yearTo: 2013, engines: ['3.0L N52', '3.0d M57', '3.0L N55', '4.4L V8', '4.8L V8'] },
      { model: 'X5 (F15/G05)', yearFrom: 2013, yearTo: 2025, engines: ['2.0L Hybrid', '3.0L', '3.0d', '4.4L V8'] },
      { model: 'X6 (E71/F16)', yearFrom: 2008, yearTo: 2019, engines: ['3.0L', '3.0d', '4.4L V8'] },
    ],
  },
  {
    name: 'Toyota',
    country: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' },
    isPopularInArmenia: true,
    models: [
      { model: 'Camry (XV40)', yearFrom: 2006, yearTo: 2011, engines: ['2.4L 2AZ-FE', '2.5L 2AR-FE', '3.5L 2GR-FE'] },
      { model: 'Camry (XV50)', yearFrom: 2011, yearTo: 2017, engines: ['2.0L', '2.5L 2AR-FE', '2.5L Hybrid', '3.5L V6'] },
      { model: 'Camry (XV70)', yearFrom: 2018, yearTo: 2025, engines: ['2.0L', '2.5L A25A', '2.5L Hybrid', '3.5L V6'] },
      { model: 'Corolla (E150/E170/E210)', yearFrom: 2007, yearTo: 2025, engines: ['1.6L', '1.8L 2ZR-FE', '1.8L Hybrid', '2.0L'] },
      { model: 'RAV4 (XA30/XA40/XA50)', yearFrom: 2006, yearTo: 2025, engines: ['2.0L', '2.4L', '2.5L', '2.5L Hybrid'] },
      { model: 'Prius (XW30/XW50)', yearFrom: 2009, yearTo: 2024, engines: ['1.8L Hybrid', '2.0L Hybrid'] },
      { model: 'Land Cruiser 200', yearFrom: 2007, yearTo: 2021, engines: ['4.0L V6', '4.5L D-4D V8', '4.6L V8', '5.7L V8'] },
      { model: 'Land Cruiser Prado 150', yearFrom: 2009, yearTo: 2024, engines: ['2.7L 2TR-FE', '2.8L Diesel', '3.0L Diesel', '4.0L V6'] },
      { model: 'Highlander', yearFrom: 2008, yearTo: 2025, engines: ['2.5L Hybrid', '2.7L', '3.5L V6'] },
      { model: '4Runner', yearFrom: 2009, yearTo: 2024, engines: ['4.0L V6 1GR-FE'] },
      { model: 'Sienna', yearFrom: 2011, yearTo: 2024, engines: ['2.5L Hybrid', '3.5L V6'] },
      { model: 'Avalon', yearFrom: 2013, yearTo: 2023, engines: ['2.5L Hybrid', '3.5L V6'] },
    ],
  },
  {
    name: 'Lexus',
    country: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' },
    isPopularInArmenia: true,
    models: [
      { model: 'RX 350 / 450h', yearFrom: 2009, yearTo: 2025, engines: ['2.4L Turbo', '3.5L V6 2GR', '3.5L Hybrid'] },
      { model: 'ES 250 / 350 / 300h', yearFrom: 2012, yearTo: 2025, engines: ['2.5L', '2.5L Hybrid', '3.5L V6'] },
      { model: 'LX 570 / 600', yearFrom: 2008, yearTo: 2025, engines: ['3.5L V6 Twin-Turbo', '5.7L V8 3UR-FE'] },
      { model: 'GX 460 / 470', yearFrom: 2003, yearTo: 2024, engines: ['4.6L V8 1UR-FE', '4.7L V8 2UZ-FE'] },
      { model: 'NX 200t / 300 / 350h', yearFrom: 2014, yearTo: 2025, engines: ['2.0L Turbo', '2.5L Hybrid'] },
      { model: 'IS 250 / 300 / 350', yearFrom: 2006, yearTo: 2024, engines: ['2.0L Turbo', '2.5L V6', '3.5L V6'] },
      { model: 'GS 350', yearFrom: 2006, yearTo: 2020, engines: ['2.5L V6', '3.5L V6'] },
      { model: 'CT 200h', yearFrom: 2011, yearTo: 2019, engines: ['1.8L Hybrid'] },
    ],
  },
  {
    name: 'Hyundai',
    country: { hy: 'Հարավային Կորեա', ru: 'Южная Корея', en: 'South Korea' },
    isPopularInArmenia: true,
    models: [
      { model: 'Elantra (MD/AD/CN7)', yearFrom: 2011, yearTo: 2025, engines: ['1.6L', '1.8L', '2.0L'] },
      { model: 'Sonata (YF/LF/DN8)', yearFrom: 2010, yearTo: 2025, engines: ['2.0L', '2.0L Hybrid', '2.4L GDI', '2.5L'] },
      { model: 'Tucson (LM/TL/NX4)', yearFrom: 2010, yearTo: 2025, engines: ['1.6L T-GDI', '2.0L', '2.0 CRDi', '2.4L'] },
      { model: 'Santa Fe (CM/DM/TM)', yearFrom: 2007, yearTo: 2025, engines: ['2.2 CRDi', '2.4L', '2.5L', '3.3L V6', '3.5L V6'] },
      { model: 'Accent / Solaris', yearFrom: 2011, yearTo: 2024, engines: ['1.4L', '1.6L'] },
      { model: 'Kona', yearFrom: 2018, yearTo: 2025, engines: ['1.6L Turbo', '2.0L'] },
      { model: 'Palisade', yearFrom: 2019, yearTo: 2025, engines: ['2.2 CRDi', '3.8L V6'] },
      { model: 'ix35', yearFrom: 2010, yearTo: 2015, engines: ['2.0L', '2.0 CRDi'] },
    ],
  },
  {
    name: 'Kia',
    country: { hy: 'Հարավային Կորեա', ru: 'Южная Корея', en: 'South Korea' },
    isPopularInArmenia: true,
    models: [
      { model: 'Forte / Cerato', yearFrom: 2010, yearTo: 2025, engines: ['1.6L', '1.8L', '2.0L'] },
      { model: 'Optima / K5', yearFrom: 2011, yearTo: 2025, engines: ['1.6L Turbo', '2.0L', '2.4L GDI', '2.5L'] },
      { model: 'Sportage (SL/QL/NQ5)', yearFrom: 2010, yearTo: 2025, engines: ['1.6L T-GDI', '2.0L', '2.0 CRDi', '2.4L'] },
      { model: 'Sorento', yearFrom: 2010, yearTo: 2025, engines: ['2.2 CRDi', '2.4L', '2.5L', '3.3L V6', '3.5L V6'] },
      { model: 'Rio', yearFrom: 2011, yearTo: 2024, engines: ['1.4L', '1.6L'] },
      { model: 'Seltos', yearFrom: 2020, yearTo: 2025, engines: ['1.6L Turbo', '2.0L'] },
      { model: 'Telluride', yearFrom: 2020, yearTo: 2025, engines: ['3.8L V6'] },
    ],
  },
  {
    name: 'Nissan',
    country: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' },
    isPopularInArmenia: true,
    models: [
      { model: 'Tiida / Versa', yearFrom: 2005, yearTo: 2024, engines: ['1.6L HR16DE', '1.8L MR18DE'] },
      { model: 'Rogue / X-Trail', yearFrom: 2008, yearTo: 2025, engines: ['1.5L VC-Turbo', '2.0L', '2.5L QR25DE'] },
      { model: 'Qashqai', yearFrom: 2007, yearTo: 2024, engines: ['1.2L DIG-T', '1.3L DIG-T', '1.6L', '2.0L MR20DE'] },
      { model: 'Sentra', yearFrom: 2013, yearTo: 2025, engines: ['1.8L', '2.0L'] },
      { model: 'Altima', yearFrom: 2013, yearTo: 2025, engines: ['2.5L', '3.5L V6'] },
      { model: 'Murano', yearFrom: 2008, yearTo: 2024, engines: ['3.5L V6 VQ35DE'] },
      { model: 'Pathfinder', yearFrom: 2005, yearTo: 2025, engines: ['2.5L dCi', '3.5L V6', '4.0L V6'] },
      { model: 'Patrol (Y62)', yearFrom: 2010, yearTo: 2024, engines: ['5.6L V8 VK56VD'] },
      { model: 'Juke', yearFrom: 2011, yearTo: 2023, engines: ['1.6L', '1.6L DIG-T'] },
      { model: 'Note', yearFrom: 2006, yearTo: 2023, engines: ['1.2L', '1.4L', '1.6L'] },
    ],
  },
  {
    name: 'Volkswagen',
    country: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' },
    isPopularInArmenia: true,
    models: [
      { model: 'Jetta (Mk5/Mk6/Mk7)', yearFrom: 2006, yearTo: 2025, engines: ['1.4 TSI', '1.6L', '1.8 TSI', '2.0L', '2.5L'] },
      { model: 'Passat (B6/B7/B8/NMS)', yearFrom: 2006, yearTo: 2024, engines: ['1.4 TSI', '1.8 TSI', '2.0 TSI', '2.0 TDI', '2.5L'] },
      { model: 'Golf (Mk6/Mk7/Mk8)', yearFrom: 2009, yearTo: 2025, engines: ['1.4 TSI', '1.6 TDI', '1.8 TSI', '2.0 TSI'] },
      { model: 'Tiguan', yearFrom: 2008, yearTo: 2025, engines: ['1.4 TSI', '2.0 TSI', '2.0 TDI'] },
      { model: 'Touareg', yearFrom: 2003, yearTo: 2024, engines: ['3.0 TDI', '3.2L V6', '3.6L V6', '4.2L V8'] },
      { model: 'Polo', yearFrom: 2009, yearTo: 2024, engines: ['1.4L', '1.6L MPI'] },
      { model: 'Atlas', yearFrom: 2018, yearTo: 2025, engines: ['2.0 TSI', '3.6L V6'] },
    ],
  },
  {
    name: 'Audi',
    country: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' },
    isPopularInArmenia: true,
    models: [
      { model: 'A4 (B7/B8/B9)', yearFrom: 2005, yearTo: 2024, engines: ['1.8 TFSI', '2.0 TFSI', '2.0 TDI', '3.0 TDI'] },
      { model: 'A6 (C6/C7/C8)', yearFrom: 2005, yearTo: 2024, engines: ['2.0 TFSI', '2.4L V6', '2.8L FSI', '3.0 TFSI', '3.0 TDI'] },
      { model: 'A8 (D3/D4/D5)', yearFrom: 2004, yearTo: 2024, engines: ['3.0 TFSI', '4.0 TFSI', '4.2L V8'] },
      { model: 'Q5', yearFrom: 2009, yearTo: 2025, engines: ['2.0 TFSI', '2.0 TDI', '3.0 TFSI'] },
      { model: 'Q7', yearFrom: 2006, yearTo: 2025, engines: ['2.0 TFSI', '3.0 TFSI', '3.0 TDI', '4.2L V8'] },
      { model: 'Q3', yearFrom: 2012, yearTo: 2025, engines: ['1.4 TFSI', '2.0 TFSI'] },
    ],
  },
  {
    name: 'Honda',
    country: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' },
    isPopularInArmenia: true,
    models: [
      { model: 'Civic', yearFrom: 2006, yearTo: 2025, engines: ['1.5L Turbo', '1.8L R18A', '2.0L'] },
      { model: 'Accord', yearFrom: 2008, yearTo: 2025, engines: ['1.5L Turbo', '2.0L Hybrid', '2.4L K24', '3.5L V6'] },
      { model: 'CR-V', yearFrom: 2007, yearTo: 2025, engines: ['1.5L Turbo', '2.0L', '2.4L K24'] },
      { model: 'Pilot', yearFrom: 2009, yearTo: 2025, engines: ['3.5L V6 J35'] },
      { model: 'Fit / Jazz', yearFrom: 2007, yearTo: 2024, engines: ['1.3L', '1.5L'] },
      { model: 'Odyssey', yearFrom: 2011, yearTo: 2024, engines: ['3.5L V6'] },
    ],
  },
  {
    name: 'Opel',
    country: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' },
    isPopularInArmenia: true,
    models: [
      { model: 'Astra (G/H/J/K)', yearFrom: 1998, yearTo: 2022, engines: ['1.4L', '1.6L Z16XEP', '1.7 CDTI', '1.8L'] },
      { model: 'Zafira (A/B/C)', yearFrom: 1999, yearTo: 2019, engines: ['1.6L CNG', '1.8L', '1.9 CDTI', '2.2L'] },
      { model: 'Vectra (B/C)', yearFrom: 1996, yearTo: 2008, engines: ['1.8L', '2.0L', '2.2L'] },
      { model: 'Insignia', yearFrom: 2009, yearTo: 2022, engines: ['1.6L Turbo', '2.0L Turbo', '2.0 CDTI'] },
      { model: 'Corsa', yearFrom: 2006, yearTo: 2023, engines: ['1.2L', '1.4L'] },
      { model: 'Mokka', yearFrom: 2013, yearTo: 2023, engines: ['1.4L Turbo', '1.8L'] },
    ],
  },
  {
    name: 'Lada (VAZ)',
    country: { hy: 'Ռուսաստան', ru: 'Россия', en: 'Russia' },
    isPopularInArmenia: true,
    models: [
      { model: 'Niva 4x4 / Legend', yearFrom: 1995, yearTo: 2025, engines: ['1.7L 21214'] },
      { model: 'Niva Travel / Chevrolet Niva', yearFrom: 2003, yearTo: 2025, engines: ['1.7L'] },
      { model: 'Vesta', yearFrom: 2016, yearTo: 2025, engines: ['1.6L', '1.8L'] },
      { model: 'Granta', yearFrom: 2012, yearTo: 2025, engines: ['1.6L 8V', '1.6L 16V'] },
      { model: 'Priora', yearFrom: 2007, yearTo: 2018, engines: ['1.6L 16V'] },
      { model: 'Largus', yearFrom: 2012, yearTo: 2024, engines: ['1.6L K4M', '1.6L 21129'] },
    ],
  },
  {
    name: 'Mazda',
    country: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' },
    isPopularInArmenia: true,
    models: [
      { model: 'Mazda 3', yearFrom: 2008, yearTo: 2025, engines: ['1.6L', '2.0L SkyActiv-G', '2.5L'] },
      { model: 'Mazda 6', yearFrom: 2008, yearTo: 2023, engines: ['2.0L', '2.5L SkyActiv-G', '2.5L Turbo'] },
      { model: 'CX-5', yearFrom: 2012, yearTo: 2025, engines: ['2.0L', '2.2D', '2.5L SkyActiv-G', '2.5L Turbo'] },
      { model: 'CX-9', yearFrom: 2010, yearTo: 2024, engines: ['2.5L Turbo', '3.7L V6'] },
      { model: 'CX-30', yearFrom: 2020, yearTo: 2025, engines: ['2.0L', '2.5L'] },
    ],
  },
  {
    name: 'Ford',
    country: { hy: 'ԱՄՆ', ru: 'США', en: 'USA' },
    isPopularInArmenia: true,
    models: [
      { model: 'Fusion / Mondeo', yearFrom: 2010, yearTo: 2022, engines: ['1.5L EcoBoost', '2.0L Hybrid', '2.0L EcoBoost', '2.5L'] },
      { model: 'Focus', yearFrom: 2008, yearTo: 2023, engines: ['1.6L', '2.0L', '2.0L GDI'] },
      { model: 'Escape / Kuga', yearFrom: 2013, yearTo: 2025, engines: ['1.5L EcoBoost', '1.6L EcoBoost', '2.0L EcoBoost', '2.5L'] },
      { model: 'Explorer', yearFrom: 2011, yearTo: 2025, engines: ['2.3L EcoBoost', '3.5L V6'] },
      { model: 'Transit', yearFrom: 2006, yearTo: 2024, engines: ['2.2 TDCi', '2.4 TDCi', '3.5L V6'] },
      { model: 'Mustang', yearFrom: 2015, yearTo: 2024, engines: ['2.3L EcoBoost', '5.0L V8'] },
    ],
  },
  {
    name: 'Chevrolet',
    country: { hy: 'ԱՄՆ', ru: 'США', en: 'USA' },
    isPopularInArmenia: true,
    models: [
      { model: 'Cruze', yearFrom: 2009, yearTo: 2020, engines: ['1.4L Turbo', '1.6L', '1.8L'] },
      { model: 'Malibu', yearFrom: 2013, yearTo: 2024, engines: ['1.5L Turbo', '2.0L Turbo', '2.5L'] },
      { model: 'Equinox', yearFrom: 2010, yearTo: 2025, engines: ['1.5L Turbo', '2.4L'] },
      { model: 'Tahoe / Suburban', yearFrom: 2007, yearTo: 2025, engines: ['5.3L V8', '6.2L V8'] },
      { model: 'Trax', yearFrom: 2014, yearTo: 2024, engines: ['1.4L Turbo', '1.2L Turbo'] },
    ],
  },
  {
    name: 'Subaru',
    country: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' },
    isPopularInArmenia: true,
    models: [
      { model: 'Forester', yearFrom: 2008, yearTo: 2025, engines: ['2.0L', '2.0L XT', '2.5L FB25'] },
      { model: 'Outback', yearFrom: 2010, yearTo: 2025, engines: ['2.4L Turbo', '2.5L FB25', '3.6L'] },
      { model: 'Impreza / Crosstrek', yearFrom: 2012, yearTo: 2025, engines: ['2.0L FB20', '2.5L'] },
      { model: 'Legacy', yearFrom: 2010, yearTo: 2024, engines: ['2.5L', '3.6L'] },
    ],
  },
  {
    name: 'Mitsubishi',
    country: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' },
    isPopularInArmenia: true,
    models: [
      { model: 'Outlander', yearFrom: 2007, yearTo: 2025, engines: ['2.0L', '2.4L', '3.0L V6'] },
      { model: 'Pajero IV / Montero', yearFrom: 2006, yearTo: 2021, engines: ['3.0L V6', '3.2L DI-D', '3.8L V6'] },
      { model: 'Pajero Sport', yearFrom: 2008, yearTo: 2024, engines: ['2.4L DI-D', '2.5L DI-D', '3.0L V6'] },
      { model: 'Lancer X', yearFrom: 2007, yearTo: 2017, engines: ['1.5L', '1.6L', '1.8L', '2.0L'] },
      { model: 'ASX / Outlander Sport', yearFrom: 2010, yearTo: 2024, engines: ['1.6L', '2.0L'] },
    ],
  },
  {
    name: 'Porsche',
    country: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' },
    isPopularInArmenia: true,
    models: [
      { model: 'Cayenne (955/957/958/9Y0)', yearFrom: 2003, yearTo: 2025, engines: ['3.0L V6', '3.6L V6', '4.5L V8', '4.8L V8', '4.0L V8'] },
      { model: 'Macan', yearFrom: 2014, yearTo: 2025, engines: ['2.0L Turbo', '2.9L V6', '3.0L V6'] },
      { model: 'Panamera', yearFrom: 2010, yearTo: 2025, engines: ['2.9L V6', '3.0L V6', '3.6L V6', '4.8L V8'] },
    ],
  },
  {
    name: 'Land Rover',
    country: { hy: 'Մեծ Բրիտանիա', ru: 'Великобритания', en: 'United Kingdom' },
    isPopularInArmenia: false,
    models: [
      { model: 'Range Rover (L322/L405/L460)', yearFrom: 2006, yearTo: 2025, engines: ['3.0L Diesel', '3.0L Supercharged', '4.4L V8', '5.0L V8'] },
      { model: 'Range Rover Sport', yearFrom: 2006, yearTo: 2025, engines: ['3.0L V6', '3.0L TDV6', '5.0L V8'] },
      { model: 'Range Rover Evoque', yearFrom: 2012, yearTo: 2025, engines: ['2.0L Turbo', '2.2D'] },
      { model: 'Discovery 4 / 5', yearFrom: 2010, yearTo: 2025, engines: ['3.0L V6', '3.0L Diesel'] },
    ],
  },
  {
    name: 'Volvo',
    country: { hy: 'Շվեդիա', ru: 'Швеция', en: 'Sweden' },
    isPopularInArmenia: false,
    models: [
      { model: 'XC90', yearFrom: 2007, yearTo: 2025, engines: ['2.0L T5/T6', '2.4L D5', '3.2L'] },
      { model: 'XC60', yearFrom: 2009, yearTo: 2025, engines: ['2.0L T5/T6', '2.4L D5', '3.0L T6'] },
      { model: 'S60 / V60', yearFrom: 2011, yearTo: 2025, engines: ['2.0L T5', '2.5L T5'] },
    ],
  },
  {
    name: 'Skoda',
    country: { hy: 'Չեխիա', ru: 'Чехия', en: 'Czech Republic' },
    isPopularInArmenia: false,
    models: [
      { model: 'Octavia (A5/A7/A8)', yearFrom: 2008, yearTo: 2025, engines: ['1.4 TSI', '1.6 MPI', '1.8 TSI', '2.0 TSI', '2.0 TDI'] },
      { model: 'Superb', yearFrom: 2009, yearTo: 2025, engines: ['1.8 TSI', '2.0 TSI', '2.0 TDI'] },
      { model: 'Kodiaq', yearFrom: 2017, yearTo: 2025, engines: ['1.4 TSI', '2.0 TSI', '2.0 TDI'] },
      { model: 'Rapid', yearFrom: 2013, yearTo: 2024, engines: ['1.4 TSI', '1.6 MPI'] },
    ],
  },
  {
    name: 'Renault',
    country: { hy: 'Ֆրանսիա', ru: 'Франция', en: 'France' },
    isPopularInArmenia: true,
    models: [
      { model: 'Duster', yearFrom: 2012, yearTo: 2025, engines: ['1.3 TCe', '1.5 dCi', '1.6L', '2.0L F4R'] },
      { model: 'Logan / Sandero', yearFrom: 2007, yearTo: 2024, engines: ['1.4L', '1.6L 8V', '1.6L 16V'] },
      { model: 'Megane', yearFrom: 2009, yearTo: 2023, engines: ['1.5 dCi', '1.6L'] },
      { model: 'Kaptur / Arkana', yearFrom: 2016, yearTo: 2024, engines: ['1.3 TCe', '1.6L', '2.0L'] },
    ],
  },
  {
    name: 'Peugeot',
    country: { hy: 'Ֆրանսիա', ru: 'Франция', en: 'France' },
    isPopularInArmenia: false,
    models: [
      { model: '308', yearFrom: 2008, yearTo: 2024, engines: ['1.6L VTi', '1.6L THP', '1.6 HDi'] },
      { model: '408', yearFrom: 2012, yearTo: 2023, engines: ['1.6L', '1.6 HDi'] },
      { model: '3008 / 5008', yearFrom: 2010, yearTo: 2025, engines: ['1.6L THP', '1.6 HDi', '2.0 HDi'] },
    ],
  },
  {
    name: 'Suzuki',
    country: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' },
    isPopularInArmenia: false,
    models: [
      { model: 'Grand Vitara', yearFrom: 2006, yearTo: 2017, engines: ['2.0L', '2.4L', '2.7L V6'] },
      { model: 'SX4 / Vitara', yearFrom: 2008, yearTo: 2025, engines: ['1.4L Boosterjet', '1.6L'] },
      { model: 'Swift', yearFrom: 2008, yearTo: 2024, engines: ['1.2L', '1.4L'] },
    ],
  },
  {
    name: 'Infiniti',
    country: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' },
    isPopularInArmenia: true,
    models: [
      { model: 'QX70 / FX35 / FX37', yearFrom: 2009, yearTo: 2018, engines: ['3.5L V6', '3.7L V6 VQ37VHR', '5.0L V8'] },
      { model: 'QX80 / QX56', yearFrom: 2011, yearTo: 2025, engines: ['5.6L V8 VK56VD'] },
      { model: 'Q50', yearFrom: 2014, yearTo: 2024, engines: ['2.0L Turbo', '3.0L V6 Twin-Turbo', '3.7L V6'] },
      { model: 'QX60', yearFrom: 2014, yearTo: 2025, engines: ['3.5L V6 VQ35DE'] },
    ],
  },
  {
    name: 'Acura',
    country: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' },
    isPopularInArmenia: false,
    models: [
      { model: 'MDX', yearFrom: 2007, yearTo: 2025, engines: ['3.5L V6', '3.7L V6'] },
      { model: 'RDX', yearFrom: 2008, yearTo: 2025, engines: ['2.0L Turbo', '2.3L Turbo', '3.5L V6'] },
      { model: 'TLX', yearFrom: 2015, yearTo: 2025, engines: ['2.0L Turbo', '2.4L', '3.5L V6'] },
    ],
  },
  {
    name: 'Genesis',
    country: { hy: 'Հարավային Կորեա', ru: 'Южная Корея', en: 'South Korea' },
    isPopularInArmenia: false,
    models: [
      { model: 'G70 / G80', yearFrom: 2017, yearTo: 2025, engines: ['2.0L Turbo', '2.5L Turbo', '3.3L V6', '3.8L V6'] },
      { model: 'GV70 / GV80', yearFrom: 2021, yearTo: 2025, engines: ['2.5L Turbo', '3.5L V6'] },
    ],
  },
  {
    name: 'Jeep',
    country: { hy: 'ԱՄՆ', ru: 'США', en: 'USA' },
    isPopularInArmenia: false,
    models: [
      { model: 'Grand Cherokee (WK2/WL)', yearFrom: 2011, yearTo: 2025, engines: ['3.0L CRD', '3.6L Pentastar V6', '5.7L HEMI V8'] },
      { model: 'Wrangler (JK/JL)', yearFrom: 2007, yearTo: 2025, engines: ['2.0L Turbo', '3.6L V6', '3.8L V6'] },
      { model: 'Compass / Cherokee', yearFrom: 2014, yearTo: 2025, engines: ['2.4L Tigershark', '3.2L V6'] },
    ],
  },
  {
    name: 'Dodge',
    country: { hy: 'ԱՄՆ', ru: 'США', en: 'USA' },
    isPopularInArmenia: false,
    models: [
      { model: 'Charger / Challenger', yearFrom: 2011, yearTo: 2024, engines: ['3.6L Pentastar V6', '5.7L HEMI V8', '6.4L V8'] },
      { model: 'Durango', yearFrom: 2011, yearTo: 2025, engines: ['3.6L V6', '5.7L HEMI V8'] },
      { model: 'Journey', yearFrom: 2009, yearTo: 2020, engines: ['2.4L', '3.6L V6'] },
    ],
  },
  {
    name: 'MINI',
    country: { hy: 'Մեծ Բրիտանիա', ru: 'Великобритания', en: 'United Kingdom' },
    isPopularInArmenia: false,
    models: [
      { model: 'Cooper (R56/F56)', yearFrom: 2007, yearTo: 2025, engines: ['1.5L Turbo', '1.6L', '2.0L Turbo'] },
      { model: 'Countryman (R60/F60)', yearFrom: 2011, yearTo: 2025, engines: ['1.5L Turbo', '1.6L', '2.0L Turbo'] },
    ],
  },
  {
    name: 'BYD',
    country: { hy: 'Չինաստան', ru: 'Китай', en: 'China' },
    isPopularInArmenia: true,
    models: [
      { model: 'Song Plus / Yuan Plus', yearFrom: 2021, yearTo: 2025, engines: ['1.5L DM-i Hybrid', 'Electric EV'] },
      { model: 'Han / Seal', yearFrom: 2021, yearTo: 2025, engines: ['Electric EV', '1.5T DM-i'] },
    ],
  },
  {
    name: 'Chery',
    country: { hy: 'Չինաստան', ru: 'Китай', en: 'China' },
    isPopularInArmenia: true,
    models: [
      { model: 'Tiggo 7 Pro / 8 Pro', yearFrom: 2020, yearTo: 2025, engines: ['1.5L Turbo', '1.6L TGDI', '2.0L TGDI'] },
      { model: 'Tiggo 4 Pro', yearFrom: 2020, yearTo: 2025, engines: ['1.5L', '1.5L Turbo'] },
    ],
  },
  {
    name: 'Geely',
    country: { hy: 'Չինաստան', ru: 'Китай', en: 'China' },
    isPopularInArmenia: true,
    models: [
      { model: 'Coolray', yearFrom: 2019, yearTo: 2025, engines: ['1.5L Turbo'] },
      { model: 'Monjaro / Tugella', yearFrom: 2021, yearTo: 2025, engines: ['2.0L Turbo'] },
      { model: 'Atlas Pro', yearFrom: 2020, yearTo: 2025, engines: ['1.5L Turbo MHEV', '1.8L Turbo'] },
    ],
  },
  {
    name: 'Haval',
    country: { hy: 'Չինաստան', ru: 'Китай', en: 'China' },
    isPopularInArmenia: false,
    models: [
      { model: 'Jolion', yearFrom: 2021, yearTo: 2025, engines: ['1.5L Turbo'] },
      { model: 'F7 / Dargo', yearFrom: 2019, yearTo: 2025, engines: ['1.5L Turbo', '2.0L Turbo'] },
    ],
  },
];

export const VEHICLE_MAKES: Record<string, string[]> = Object.fromEntries(
  VEHICLES_DATABASE.map((entry) => [
    entry.name,
    entry.models.map((m) => m.model),
  ])
);

export const VEHICLE_CONFIGS: Record<
  string,
  Record<string, { yearFrom: number; yearTo: number; engines: string[] }>
> = Object.fromEntries(
  VEHICLES_DATABASE.map((entry) => [
    entry.name,
    Object.fromEntries(
      entry.models.map((m) => [
        m.model,
        { yearFrom: m.yearFrom, yearTo: m.yearTo, engines: m.engines },
      ])
    ),
  ])
);

export const BRAND_SHOWCASE: BrandShowcaseItem[] = VEHICLES_DATABASE.map((entry) => ({
  name: entry.name,
  country: entry.country,
  popularModels: entry.models.map((m) => m.model),
  isPopularInArmenia: entry.isPopularInArmenia,
}));
