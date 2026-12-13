import { EXPANDED_DEMO_PARTS } from './expandedCatalog';
export {
  BRAND_SHOWCASE,
  VEHICLE_CONFIGS,
  VEHICLE_MAKES,
  VEHICLES_DATABASE,
  type BrandShowcaseItem,
  type VehicleBrandDatabaseEntry,
  type VehicleModelConfig,
} from './vehiclesDatabase';

export type Language = 'hy' | 'ru' | 'en';

export interface LocalizedText {
  hy: string;
  ru: string;
  en: string;
}

export type PartCategory =
  | 'engine'
  | 'filters'
  | 'braking'
  | 'suspension'
  | 'steering'
  | 'transmission'
  | 'clutch'
  | 'drivetrain'
  | 'cooling'
  | 'heating_ac'
  | 'fuel_system'
  | 'exhaust'
  | 'ignition'
  | 'belts_chains'
  | 'electrical'
  | 'sensors'
  | 'bearings_hubs'
  | 'gaskets_seals'
  | 'body'
  | 'lighting'
  | 'wipers_glass'
  | 'interior'
  | 'fluids_oils'
  | 'other';

export const ALL_CATEGORIES: PartCategory[] = [
  'engine',
  'filters',
  'braking',
  'suspension',
  'steering',
  'transmission',
  'clutch',
  'drivetrain',
  'cooling',
  'heating_ac',
  'fuel_system',
  'exhaust',
  'ignition',
  'belts_chains',
  'electrical',
  'sensors',
  'bearings_hubs',
  'gaskets_seals',
  'body',
  'lighting',
  'wipers_glass',
  'interior',
  'fluids_oils',
  'other',
];

export type PartGrade = 'oem' | 'aftermarket';

export type AvailabilityStatus = 'available' | 'by_order' | 'temporarily_unavailable';

export type InquiryType = 'vin' | 'part' | 'contact';

export type InquiryChannel = 'call' | 'whatsapp' | 'instagram' | 'viber' | 'telegram';

export type VinInquiryStatus = 'new' | 'processing' | 'completed';

export interface VehicleFitment {
  make: string;
  model: string;
  years: string;
  yearFrom: number;
  yearTo: number;
  engine: string;
}

export interface PartSpec {
  label: LocalizedText;
  value: LocalizedText;
}

export interface SparePart {
  id: string;
  sku: string;
  oemNumber: string;
  crossNumbers: string[];
  name: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  category: PartCategory;
  grade: PartGrade;
  manufacturer: string;
  originCountry: LocalizedText;
  warranty: LocalizedText;
  availability: AvailabilityStatus;
  images: string[];
  fitment: VehicleFitment[];
  specs: PartSpec[];
  isFeatured: boolean;
  isRecent: boolean;
  popularity: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CategoryRecord {
  id: PartCategory;
  name: LocalizedText;
  description: LocalizedText;
  image: string;
  order: number;
  updatedAt?: unknown;
}

export interface CarBrandRecord {
  id: string;
  name: string;
  country: LocalizedText;
  popularModels: string[];
  isPopularInArmenia?: boolean;
  updatedAt?: unknown;
}

export interface VinInquiryRecord {
  id: string;
  inquiryType: InquiryType;
  vin: string;
  phone: string;
  message: string;
  customerName: string;
  partId: string;
  partName: string;
  vehicleInfo: string;
  channel: InquiryChannel;
  status: VinInquiryStatus;
  adminNotes: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StoreSettings {
  phoneDisplay: string;
  whatsappNumber: string;
  instagramUrl: string;
  instagramHandle: string;
  viberNumber: string;
  telegramUsername: string;
  facebookUrl: string;
  email: string;
  address: LocalizedText;
  workingHours: LocalizedText;
  mapQuery: string;
  mapEmbedUrl: string;
  catalogInitialized: boolean;
}

export const HERO_IMAGE = '/src/assets/images/hero_carmagic_parts_1795612904852.jpg';

const IMG_ENGINE = '/src/assets/images/part_engine_filters_1795612905319.jpg';
const IMG_BRAKE = '/src/assets/images/part_brake_system_1795612904836.jpg';
const IMG_SUSPENSION = '/src/assets/images/part_suspension_kit_1795612906191.jpg';
const IMG_COOLING = '/src/assets/images/part_cooling_radiator_1795613807164.jpg';
const IMG_ELECTRICAL = '/src/assets/images/part_electrical_lighting_1795612906400.jpg';
const IMG_BACKDROP = '/src/assets/images/hero_automotive_backdrop_1795613806984.jpg';

export const CATEGORY_IMAGES: Record<PartCategory, string> = {
  engine: IMG_ENGINE,
  filters: IMG_ENGINE,
  braking: IMG_BRAKE,
  suspension: IMG_SUSPENSION,
  steering: IMG_SUSPENSION,
  transmission: IMG_ENGINE,
  clutch: IMG_ENGINE,
  drivetrain: IMG_SUSPENSION,
  cooling: IMG_COOLING,
  heating_ac: IMG_COOLING,
  fuel_system: IMG_ENGINE,
  exhaust: IMG_BACKDROP,
  ignition: IMG_ELECTRICAL,
  belts_chains: IMG_ENGINE,
  electrical: IMG_ELECTRICAL,
  sensors: IMG_ELECTRICAL,
  bearings_hubs: IMG_BRAKE,
  gaskets_seals: IMG_ENGINE,
  body: HERO_IMAGE,
  lighting: IMG_ELECTRICAL,
  wipers_glass: HERO_IMAGE,
  interior: IMG_BACKDROP,
  fluids_oils: IMG_ENGINE,
  other: HERO_IMAGE,
};

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  phoneDisplay: '+374 00 00 00 00',
  whatsappNumber: '37400000000',
  instagramUrl: 'https://www.instagram.com/carmagic.am/',
  instagramHandle: '@carmagic.am',
  viberNumber: '',
  telegramUsername: '',
  facebookUrl: '',
  email: 'info@carmagic.am',
  address: {
    hy: 'Երևան, Հայաստան (Կարգավորվում է ադմին վահանակից)',
    ru: 'Ереван, Армения (Настраивается в админ-панели)',
    en: 'Yerevan, Armenia (Configurable via Admin Panel)',
  },
  workingHours: {
    hy: 'Երկ–Շբթ · 10:00 – 19:00',
    ru: 'Пн–Сб · 10:00 – 19:00',
    en: 'Mon–Sat · 10:00 – 19:00',
  },
  mapQuery: 'Yerevan, Armenia',
  mapEmbedUrl: '',
  catalogInitialized: false,
};

const CORE_DEMO_PARTS: SparePart[] = [
  {
    id: 'cm-demo-core-toy-filter',
    sku: 'CM-TOY-90915',
    oemNumber: '90915-YZZD4',
    crossNumbers: ['W712/83', 'OX414D1', 'OC988'],
    name: {
      hy: 'Շարժիչի յուղի օրիգինալ զտիչ (Toyota / Lexus)',
      ru: 'Оригинальный масляный фильтр двигателя (Toyota / Lexus)',
      en: 'Genuine Engine Oil Filter (Toyota / Lexus)',
    },
    shortDescription: {
      hy: '[Դեմո] Գործարանային յուղի զտիչ Toyota և Lexus բենզինային ու հիբրիդային շարժիչների համար։',
      ru: '[Демо] Заводской масляный фильтр для бензиновых и гибридных двигателей Toyota и Lexus.',
      en: '[Demo] Genuine spin-on oil filter for Toyota and Lexus petrol and hybrid engines.',
    },
    fullDescription: {
      hy: 'Դեմո օրինակ։ Toyota Genuine 90915-YZZD4 զտիչը նախատեսված է պլանային սպասարկման համար։ Ճշգրիտ համատեղելիությունը հաստատվում է 17-նիշ VIN կոդով։',
      ru: 'Демо-позиция. Заводской масляный фильтр Toyota Genuine 90915-YZZD4 для планового ТО. Точная применимость проверяется по VIN.',
      en: 'Demo product. Factory-grade Toyota Genuine 90915-YZZD4 oil filter with anti-drainback silicone valve. Final fitment verified by VIN.',
    },
    category: 'filters',
    grade: 'oem',
    manufacturer: 'Toyota Genuine',
    originCountry: { hy: 'Ճապոնիա / Թաիլանդ', ru: 'Япония / Таиланд', en: 'Japan / Thailand' },
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    images: [IMG_ENGINE],
    fitment: [
      { make: 'Toyota', model: 'Camry (XV50)', years: '2011–2017', yearFrom: 2011, yearTo: 2017, engine: '2.5L 2AR-FE' },
      { make: 'Toyota', model: 'Land Cruiser Prado 150', years: '2009–2024', yearFrom: 2009, yearTo: 2024, engine: '2.7L 2TR-FE' },
      { make: 'Lexus', model: 'ES 250 / 350 / 300h', years: '2012–2020', yearFrom: 2012, yearTo: 2020, engine: '2.5L' },
    ],
    specs: [
      { label: { hy: 'Պարուրակ', ru: 'Резьба', en: 'Thread Size' }, value: { hy: '3/4-16 UNF', ru: '3/4-16 UNF', en: '3/4-16 UNF' } },
      { label: { hy: 'Առկայություն', ru: 'Статус', en: 'Status' }, value: { hy: 'Դեմո օրինակ', ru: 'Демо-пример', en: 'Demo Entry' } },
    ],
    isFeatured: true,
    isRecent: true,
    popularity: 260,
  },
  {
    id: 'cm-demo-core-mb-brembo-pads',
    sku: 'CM-MB-P50098',
    oemNumber: 'A0074207520',
    crossNumbers: ['P50098', '13.0460-2765.2', 'GDB1952'],
    name: {
      hy: 'Առջևի արգելակման կոճղակներ Brembo (Mercedes-Benz W204 / W212)',
      ru: 'Передние тормозные колодки Brembo (Mercedes-Benz W204 / W212)',
      en: 'Front Brake Pad Set Brembo (Mercedes-Benz W204 / W212)',
    },
    shortDescription: {
      hy: '[Դեմո] Բարձր արդյունավետության եվրոպական արգելակման կոճղակներ առանց աղմուկի և փոշու։',
      ru: '[Демо] Высокоэффективные тормозные колодки Brembo без скрипа и пыли.',
      en: '[Demo] Low-noise Brembo front brake pads engineered for Mercedes-Benz sedans.',
    },
    fullDescription: {
      hy: 'Դեմո օրինակ։ Հավաքածուն ներառում է հակաաղմկային թիթեղներ և պատրաստված է ECE R90 ստանդարտով։',
      ru: 'Демо-позиция. Комплект оснащён противоскрипными пластинами и сертифицирован по стандарту ECE R90.',
      en: 'Demo entry. ECE R90 certified friction compound with thermal bedding layer and anti-noise shims.',
    },
    category: 'braking',
    grade: 'aftermarket',
    manufacturer: 'BREMBO',
    originCountry: { hy: 'Իտալիա', ru: 'Италия', en: 'Italy' },
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    images: [IMG_BRAKE],
    fitment: [
      { make: 'Mercedes-Benz', model: 'C-Class (W204)', years: '2007–2014', yearFrom: 2007, yearTo: 2014, engine: '1.8L CGI' },
      { make: 'Mercedes-Benz', model: 'E-Class (W212)', years: '2009–2016', yearFrom: 2009, yearTo: 2016, engine: '2.0L CGI' },
    ],
    specs: [
      { label: { hy: 'Առանցք', ru: 'Ось', en: 'Axle' }, value: { hy: 'Առջևի', ru: 'Передняя', en: 'Front' } },
      { label: { hy: 'Ստանդարտ', ru: 'Стандарт', en: 'Certification' }, value: { hy: 'ECE R90', ru: 'ECE R90', en: 'ECE R90' } },
    ],
    isFeatured: true,
    isRecent: true,
    popularity: 245,
  },
  {
    id: 'cm-demo-core-bmw-lemforder-arm',
    sku: 'CM-BMW-35402',
    oemNumber: '31126775971',
    crossNumbers: ['35402 01', 'JTC1448', 'BM-TC-8721'],
    name: {
      hy: 'Առջևի կախոցի ալյումինե լծակ Lemförder (BMW F10 / F30)',
      ru: 'Передний рычаг подвески Lemförder (BMW F10 / F30)',
      en: 'Front Suspension Control Arm Lemförder (BMW F10 / F30)',
    },
    shortDescription: {
      hy: '[Դեմո] Գերմանական OEM մակարդակի կախոցի լծակ՝ սայլենթբլոկով և գնդաձև հոդով։',
      ru: '[Демо] Рычаг передней подвески OEM-уровня с шаровой опорой и сайлентблоком.',
      en: '[Demo] Forged aluminum control arm with integrated ball joint and bushing.',
    },
    fullDescription: {
      hy: 'Դեմո օրինակ։ Lemförder ապրանքանիշի օրիգինալ որակի կախոցի տարր՝ ճշգրիտ կառավարելիության համար։',
      ru: 'Демо-позиция. Поставщик конвейера BMW, обеспечивает точную геометрию передней оси.',
      en: 'Demo entry. OE-supplier forged alloy arm restoring crisp turn-in and stability.',
    },
    category: 'suspension',
    grade: 'aftermarket',
    manufacturer: 'LEMFÖRDER',
    originCountry: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' },
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'by_order',
    images: [IMG_SUSPENSION],
    fitment: [
      { make: 'BMW', model: '5 Series (F10)', years: '2010–2017', yearFrom: 2010, yearTo: 2017, engine: '2.0L N20' },
      { make: 'BMW', model: '3 Series (F30)', years: '2012–2019', yearFrom: 2012, yearTo: 2019, engine: '2.0L B48' },
    ],
    specs: [
      { label: { hy: 'Նյութ', ru: 'Материал', en: 'Material' }, value: { hy: 'Ալյումին', ru: 'Кованый алюминий', en: 'Forged Aluminum' } },
    ],
    isFeatured: true,
    isRecent: false,
    popularity: 230,
  },
  {
    id: 'cm-demo-core-vag-mahle-thermostat',
    sku: 'CM-VAG-06L121',
    oemNumber: '06L121111H',
    crossNumbers: ['TM41113', '709931', 'V15-99-2034'],
    name: {
      hy: 'Հովացման թերմոստատի և պոմպի հավաքածու (VW / Audi TSI)',
      ru: 'Модуль термостата и водяной помпы (VW / Audi TSI)',
      en: 'Thermostat & Water Pump Housing Assembly (VW / Audi TSI)',
    },
    shortDescription: {
      hy: '[Դեմո] Ամբողջական էլեկտրոնային թերմոստատի բլոկ EA888 1.8 / 2.0 TSI շարժիչների համար։',
      ru: '[Демо] Электронный узел термостата в сборе для двигателей EA888 1.8 / 2.0 TSI.',
      en: '[Demo] Integrated thermostat housing and actuator assembly for EA888 TSI engines.',
    },
    fullDescription: {
      hy: 'Դեմո օրինակ։ Ներառում է ջերմաստիճանի տվիչը և միջադիրները։ Առաջարկվում է օրիգինալ և եվրոպական տարբերակներով։',
      ru: 'Демо-позиция. Поставляется с уплотнительными кольцами и датчиком температуры.',
      en: 'Demo entry. Includes seals and temperature sensor. Verified against VIN before dispatch.',
    },
    category: 'cooling',
    grade: 'oem',
    manufacturer: 'Volkswagen Genuine',
    originCountry: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' },
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'by_order',
    images: [IMG_COOLING],
    fitment: [
      { make: 'Volkswagen', model: 'Jetta (Mk5/Mk6/Mk7)', years: '2014–2021', yearFrom: 2014, yearTo: 2021, engine: '1.8 TSI' },
      { make: 'Volkswagen', model: 'Tiguan', years: '2016–2024', yearFrom: 2016, yearTo: 2024, engine: '2.0 TSI' },
      { make: 'Audi', model: 'A4 (B7/B8/B9)', years: '2013–2023', yearFrom: 2013, yearTo: 2023, engine: '2.0 TFSI' },
    ],
    specs: [
      { label: { hy: 'Շարժիչի ընտանիք', ru: 'Серия ДВС', en: 'Engine Family' }, value: { hy: 'EA888 Gen3', ru: 'EA888 Gen3', en: 'EA888 Gen3' } },
    ],
    isFeatured: true,
    isRecent: true,
    popularity: 220,
  },
  {
    id: 'cm-demo-core-hyu-ngk-iridium',
    sku: 'CM-HYU-18846',
    oemNumber: '18846-11070',
    crossNumbers: ['SILZKR7B11', 'IXUH22I', '9723'],
    name: {
      hy: 'Իրիդիումային բռնկման մոմեր NGK (Hyundai / Kia GDI)',
      ru: 'Иридиевые свечи зажигания NGK (Hyundai / Kia GDI)',
      en: 'Iridium Spark Plug NGK (Hyundai / Kia)',
    },
    shortDescription: {
      hy: '[Դեմո] Ճապոնական NGK իրիդիումային մոմեր Elantra, Sonata, Tucson և Sportage-ի համար։',
      ru: '[Демо] Японские иридиевые свечи NGK для Hyundai и Kia.',
      en: '[Demo] Japanese NGK Laser Iridium spark plugs for Hyundai and Kia engines.',
    },
    fullDescription: {
      hy: 'Դեմո օրինակ։ Կայուն բռնկում և ցածր վառելիքի ծախս բենզինային և գազային համակարգերում։',
      ru: 'Демо-позиция. Обеспечивают стабильное искрообразование и длительный ресурс.',
      en: 'Demo entry. Laser-welded iridium tip resists fouling across city and highway driving.',
    },
    category: 'ignition',
    grade: 'aftermarket',
    manufacturer: 'NGK',
    originCountry: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' },
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    images: [IMG_ELECTRICAL],
    fitment: [
      { make: 'Hyundai', model: 'Elantra (MD/AD/CN7)', years: '2011–2024', yearFrom: 2011, yearTo: 2024, engine: '1.8L' },
      { make: 'Hyundai', model: 'Sonata (YF/LF/DN8)', years: '2011–2023', yearFrom: 2011, yearTo: 2023, engine: '2.4L GDI' },
      { make: 'Kia', model: 'Sportage (SL/QL/NQ5)', years: '2011–2024', yearFrom: 2011, yearTo: 2024, engine: '2.0L' },
    ],
    specs: [
      { label: { hy: 'Բացակ', ru: 'Зазор', en: 'Electrode Gap' }, value: { hy: '1.1 մմ', ru: '1.1 мм', en: '1.1 mm' } },
    ],
    isFeatured: true,
    isRecent: false,
    popularity: 215,
  },
  {
    id: 'cm-demo-core-nissan-kyb-strut',
    sku: 'CM-NIS-339198',
    oemNumber: '54302-JG02A',
    crossNumbers: ['339198', 'G8106', '315382'],
    name: {
      hy: 'Առջևի գազալցված ամորտիզատոր KYB Excel-G (Nissan Rogue / Qashqai)',
      ru: 'Передний амортизатор KYB Excel-G (Nissan Rogue / Qashqai)',
      en: 'Front Shock Strut KYB Excel-G (Nissan Rogue / Qashqai)',
    },
    shortDescription: {
      hy: '[Դեմո] Ճապոնական KYB ամորտիզատոր՝ երկարակյաց փականային համակարգով։',
      ru: '[Демо] Двухтрубная газомасляная стойка KYB Excel-G для кроссоверов Nissan.',
      en: '[Demo] Twin-tube gas-pressurized KYB Excel-G strut for Nissan crossovers.',
    },
    fullDescription: {
      hy: 'Դեմո օրինակ։ Վերականգնում է կախոցի գործարանային կոշտությունն ու հարմարավետությունը Հայաստանի ճանապարհներին։',
      ru: 'Демо-позиция. Восстанавливает штатную управляемость и комфорт подвески.',
      en: 'Demo entry. Patented valving reduces aeration and fade over rough mountain roads.',
    },
    category: 'suspension',
    grade: 'aftermarket',
    manufacturer: 'KYB',
    originCountry: { hy: 'Ճապոնիա / ԵՄ', ru: 'Япония / ЕС', en: 'Japan / EU' },
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    images: [IMG_SUSPENSION],
    fitment: [
      { make: 'Nissan', model: 'Rogue / X-Trail', years: '2008–2020', yearFrom: 2008, yearTo: 2020, engine: '2.5L QR25DE' },
      { make: 'Nissan', model: 'Qashqai', years: '2007–2021', yearFrom: 2007, yearTo: 2021, engine: '2.0L MR20DE' },
    ],
    specs: [
      { label: { hy: 'Սերիա', ru: 'Серия', en: 'Series' }, value: { hy: 'Excel-G', ru: 'Excel-G', en: 'Excel-G' } },
    ],
    isFeatured: true,
    isRecent: true,
    popularity: 210,
  },
];

export const SEED_SPARE_PARTS: SparePart[] = (() => {
  const merged: SparePart[] = [];
  const seenIds = new Set<string>();
  const seenSkus = new Set<string>();

  for (const part of [...CORE_DEMO_PARTS, ...EXPANDED_DEMO_PARTS]) {
    const skuKey = part.sku.trim().toUpperCase();
    if (!seenIds.has(part.id) && !seenSkus.has(skuKey)) {
      seenIds.add(part.id);
      seenSkus.add(skuKey);
      merged.push(part);
    }
  }
  return merged;
})();

const DEMO_PART_ID_SET = new Set<string>(SEED_SPARE_PARTS.map((p) => p.id));

export function isDemoPart(partId: string): boolean {
  if (!partId) return false;
  return partId.startsWith('cm-demo-') || DEMO_PART_ID_SET.has(partId);
}

export function getPrimaryImage(part: SparePart): string {
  if (Array.isArray(part.images) && part.images.length > 0 && part.images[0]) {
    return part.images[0];
  }
  return CATEGORY_IMAGES[part.category] || CATEGORY_IMAGES.other;
}

export function safeDecodeUriComponent(raw: string): string {
  if (!raw) return '';
  try {
    return decodeURIComponent(raw);
  } catch {
    return '';
  }
}

export function sanitizeHttpUrl(raw: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed || trimmed.length > 500 || /[\u0000-\u001F\u007F]/.test(trimmed)) {
    return '';
  }
  try {
    const parsed = new URL(trimmed);
    if (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      !parsed.username &&
      !parsed.password
    ) {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function sanitizeMailtoEmail(raw: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed || trimmed.length > 120) return '';
  if (/^[^\s@?&#/\\]+@[^\s@?&#/\\]+\.[^\s@?&#/\\]+$/.test(trimmed)) {
    return trimmed;
  }
  return '';
}

export function sanitizeMapEmbedUrl(raw: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed || trimmed.length > 600 || /[\u0000-\u001F\u007F]/.test(trimmed)) {
    return '';
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password) {
      return '';
    }
    const host = parsed.hostname.toLowerCase();
    const path = parsed.pathname.toLowerCase();
    if (host === 'www.google.com' && path.startsWith('/maps')) {
      return parsed.toString();
    }
    if (host === 'maps.google.com' && (path.startsWith('/maps') || path === '/')) {
      return parsed.toString();
    }
    if (host === 'www.openstreetmap.org' && path.startsWith('/export/embed')) {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

function cleanPhoneDigits(raw: string): string {
  return (raw || '').replace(/[^\d]/g, '');
}

export function buildPhoneHref(settings: StoreSettings): string {
  const digits = cleanPhoneDigits(settings.phoneDisplay);
  if (digits.length < 6 || /^0+$/.test(digits) || /^3740+$/.test(digits)) {
    return '';
  }
  return `tel:+${digits}`;
}

export function buildWhatsappHref(settings: StoreSettings, prefilledText?: string): string {
  const digits =
    cleanPhoneDigits(settings.whatsappNumber) || cleanPhoneDigits(settings.phoneDisplay);
  if (digits.length < 6 || /^0+$/.test(digits) || /^3740+$/.test(digits)) {
    return 'https://wa.me/';
  }
  const base = `https://wa.me/${digits}`;
  if (prefilledText && prefilledText.trim()) {
    return `${base}?text=${encodeURIComponent(prefilledText.trim())}`;
  }
  return base;
}

export function buildInstagramHref(settings: StoreSettings): string {
  const direct = sanitizeHttpUrl(settings.instagramUrl);
  if (direct) return direct;
  const handle = (settings.instagramHandle || settings.instagramUrl || '')
    .trim()
    .replace(/^@/, '')
    .replace(/[^a-zA-Z0-9._]/g, '');
  if (handle) {
    return `https://www.instagram.com/${handle}/`;
  }
  return 'https://www.instagram.com/';
}

export function buildFacebookHref(settings: StoreSettings): string {
  return sanitizeHttpUrl(settings.facebookUrl);
}

export function buildEmailHref(settings: StoreSettings): string {
  const safeEmail = sanitizeMailtoEmail(settings.email);
  return safeEmail ? `mailto:${safeEmail}` : '';
}

export function buildViberHref(settings: StoreSettings): string {
  const digits = cleanPhoneDigits(settings.viberNumber);
  if (digits.length < 6 || /^0+$/.test(digits) || /^3740+$/.test(digits)) {
    return '';
  }
  return `viber://chat?number=%2B${digits}`;
}

export function buildTelegramHref(settings: StoreSettings): string {
  const username = (settings.telegramUsername || '')
    .trim()
    .replace(/^@/, '')
    .replace(/[^a-zA-Z0-9_]/g, '');
  if (!username) return '';
  return `https://t.me/${username}`;
}
