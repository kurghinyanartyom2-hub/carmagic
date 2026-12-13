import type {
  AvailabilityStatus,
  LocalizedText,
  PartCategory,
  PartGrade,
  PartSpec,
  SparePart,
  VehicleFitment,
} from './catalog';
import { VEHICLES_DATABASE } from './vehiclesDatabase';

const IMG_ENGINE = '/src/assets/images/part_engine_filters_1795612905319.jpg';
const IMG_BRAKE = '/src/assets/images/part_brake_system_1795612904836.jpg';
const IMG_SUSPENSION = '/src/assets/images/part_suspension_kit_1795612906191.jpg';
const IMG_COOLING = '/src/assets/images/part_cooling_radiator_1795613807164.jpg';
const IMG_ELECTRICAL = '/src/assets/images/part_electrical_lighting_1795612906400.jpg';
const IMG_HERO = '/src/assets/images/hero_carmagic_parts_1795612904852.jpg';
const IMG_BACKDROP = '/src/assets/images/hero_automotive_backdrop_1795613806984.jpg';

const CATEGORY_IMG_MAP: Record<PartCategory, string> = {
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
  body: IMG_HERO,
  lighting: IMG_ELECTRICAL,
  wipers_glass: IMG_HERO,
  interior: IMG_BACKDROP,
  fluids_oils: IMG_ENGINE,
  other: IMG_HERO,
};

interface PartTemplate {
  code: string;
  category: PartCategory;
  grade: PartGrade;
  manufacturerPrefix?: string;
  aftermarketBrands: { name: string; origin: LocalizedText }[];
  name: LocalizedText;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  oemPrefix: string;
  crossPrefixes: string[];
  warranty: LocalizedText;
  availability: AvailabilityStatus;
  specs: PartSpec[];
}

const TEMPLATES: PartTemplate[] = [
  {
    code: 'OILF',
    category: 'filters',
    grade: 'oem',
    aftermarketBrands: [
      { name: 'MANN-FILTER', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'MAHLE', origin: { hy: 'Ավստրիա', ru: 'Австрия', en: 'Austria' } },
    ],
    name: {
      hy: 'Շարժիչի յուղի զտիչ',
      ru: 'Масляный фильтр двигателя',
      en: 'Engine Oil Filter',
    },
    shortDesc: {
      hy: 'Բարձր ֆիլտրացիայով շարժիչի յուղի զտիչ՝ պլանային տեխսպասարկման համար։',
      ru: 'Фильтр моторного масла высокой очистки для планового ТО.',
      en: 'High-efficiency engine oil filter for scheduled maintenance.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Ապահովում է շարժիչի յուղի մաքրությունը՝ պաշտպանելով մխոցային խումբն ու տուրբոմղիչը վաղաժամ մաշվածությունից։',
      ru: 'Демо-позиция. Обеспечивает стабильную фильтрацию моторного масла и защиту узлов двигателя при холодном запуске.',
      en: 'Demo entry. Maintains clean oil circulation and protects internal engine components across cold starts and highway loads.',
    },
    oemPrefix: 'OF',
    crossPrefixes: ['HU', 'OX', 'W7'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Ֆիլտրման տեսակ', ru: 'Тип фильтрации', en: 'Filtration Type' },
        value: { hy: 'Ամբողջահոսքային տարր', ru: 'Полнопоточный элемент', en: 'Full-flow Spin-On / Cartridge' },
      },
      {
        label: { hy: 'Խորհուրդ տրվող միջակայք', ru: 'Интервал замены', en: 'Service Interval' },
        value: { hy: '8,000–10,000 կմ', ru: '8 000–10 000 км', en: '8,000–10,000 km' },
      },
    ],
  },
  {
    code: 'AIRF',
    category: 'filters',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'MANN-FILTER', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'FILTRON', origin: { hy: 'Լեհաստան', ru: 'Польша', en: 'Poland' } },
      { name: 'BOSCH', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'Շարժիչի օդի զտիչ',
      ru: 'Воздушный фильтр двигателя',
      en: 'Engine Air Filter',
    },
    shortDesc: {
      hy: 'Բազմաշերտ սինթետիկ թղթով օդային զտիչ՝ մաքուր օդամատակարարման համար։',
      ru: 'Многослойный воздушный фильтр для стабильного наполнения цилиндров.',
      en: 'Multi-pleat intake air filter for clean airflow and fuel economy.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Կանխում է փոշու և մանր մասնիկների ներթափանցումը ներարկման համակարգ՝ պահպանելով վառելիքի օպտիմալ ծախսը։',
      ru: 'Демо-позиция. Задерживает дорожную пыль и абразивные частицы, поддерживая правильное смесеобразование.',
      en: 'Demo entry. Captures fine road dust before it reaches the intake manifold and MAF sensor.',
    },
    oemPrefix: 'AF',
    crossPrefixes: ['C2', 'LX', 'FA'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Նյութ', ru: 'Материал', en: 'Filter Media' },
        value: { hy: 'Խոնավակայուն միկրոֆիբրա', ru: 'Влагостойкое микроволокно', en: 'Moisture-resistant Microfiber' },
      },
    ],
  },
  {
    code: 'CABF',
    category: 'filters',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'MAHLE', origin: { hy: 'Ավստրիա', ru: 'Австрия', en: 'Austria' } },
      { name: 'CORTECO', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'Սրահի ածխային զտիչ',
      ru: 'Угольный салонный фильтр',
      en: 'Activated Carbon Cabin Filter',
    },
    shortDesc: {
      hy: 'Ակտիվացված ածխով սրահի զտիչ՝ փոշուց և հոտերից պաշտպանության համար։',
      ru: 'Салонный фильтр с активированным углём от пыли и выхлопных запахов.',
      en: 'Activated carbon cabin air filter for dust and odor reduction.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Արդյունավետ կլանում է քաղաքային ծուխը, փոշին և ալերգենները կլիմա-կոնտրոլի համակարգում։',
      ru: 'Демо-позиция. Задерживает мелкодисперсную пыль и неприятные запахи в системе кондиционирования и отопления.',
      en: 'Demo entry. Captures fine particulates, pollen, and exhaust odors inside the HVAC blower housing.',
    },
    oemPrefix: 'CF',
    crossPrefixes: ['CUK', 'LAK', 'MC'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Շերտ', ru: 'Слой', en: 'Filtration Layer' },
        value: { hy: 'Ակտիվացված ածուխ', ru: 'Активированный уголь', en: 'Activated Carbon' },
      },
    ],
  },
  {
    code: 'BRKP',
    category: 'braking',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'BREMBO', origin: { hy: 'Իտալիա', ru: 'Италия', en: 'Italy' } },
      { name: 'ATE', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'TRW', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'TEXTAR', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'Առջևի արգելակման կոճղակների հավաքածու',
      ru: 'Комплект передних тормозных колодок',
      en: 'Front Brake Pad Set',
    },
    shortDesc: {
      hy: 'Ցածր աղմուկով և կայուն արգելակման հատկությամբ առջևի կոճղակներ։',
      ru: 'Передние тормозные колодки с противоскрипными пластинами и стабильным фрикционным составом.',
      en: 'Low-dust front brake pads engineered for quiet, predictable stopping.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Նախատեսված է առօրյա քաղաքային և մայրուղային երթևեկության համար՝ առանց սկավառակի ավելորդ մաշվածության։',
      ru: 'Демо-позиция. Обеспечивают предсказуемое торможение в городском цикле и на трассе, устойчивы к перегреву.',
      en: 'Demo entry. Formulated for consistent cold and high-temperature bite with anti-squeal shims included.',
    },
    oemPrefix: 'BP',
    crossPrefixes: ['P85', 'GDB', '13.0460'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Առանցք', ru: 'Ось установки', en: 'Axle Position' },
        value: { hy: 'Առջևի առանցք', ru: 'Передняя ось', en: 'Front Axle' },
      },
      {
        label: { hy: 'Հավաստագիր', ru: 'Сертификация', en: 'Standard' },
        value: { hy: 'ECE R90', ru: 'ECE R90', en: 'ECE R90' },
      },
    ],
  },
  {
    code: 'BRKD',
    category: 'braking',
    grade: 'oem',
    aftermarketBrands: [
      { name: 'BREMBO', origin: { hy: 'Իտալիա', ru: 'Италия', en: 'Italy' } },
      { name: 'ZIMMERMANN', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'Օդափոխվող առջևի արգելակման սկավառակ',
      ru: 'Вентилируемый передний тормозной диск',
      en: 'Ventilated Front Brake Rotor',
    },
    shortDesc: {
      hy: 'Հակակոռոզիոն ծածկույթով բարձրածխածնային արգելակման սկավառակ։',
      ru: 'Высокоуглеродистый вентилируемый тормозной диск с антикоррозийным покрытием.',
      en: 'High-carbon internally ventilated brake disc with anti-corrosion coating.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Բարձր ջերմային կայունություն և նվազագույն թրթռում երկար իջեցումների ժամանակ։',
      ru: 'Демо-позиция. Эффективно отводит тепло при интенсивном торможении на спусках и предотвращает биение руля.',
      en: 'Demo entry. Resists thermal warping during mountain descents and maintains smooth pedal feedback.',
    },
    oemPrefix: 'BD',
    crossPrefixes: ['09.9', '24.0128', 'DF'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Տեսակ', ru: 'Конструкция', en: 'Disc Type' },
        value: { hy: 'Ներքին օդափոխությամբ', ru: 'Вентилируемый', en: 'Internally Vented' },
      },
    ],
  },
  {
    code: 'SHCK',
    category: 'suspension',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'KYB', origin: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' } },
      { name: 'BILSTEIN', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'SACHS', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'Առջևի գազալցված ամորտիզատոր',
      ru: 'Передний газомасляный амортизатор',
      en: 'Front Gas-Pressurized Shock Absorber',
    },
    shortDesc: {
      hy: 'Կրկնակի խողովակով գազայուղային ամորտիզատոր՝ կայուն կառավարելիության համար։',
      ru: 'Двухтрубный газомасляный амортизатор для уверенной устойчивости на дороге.',
      en: 'Twin-tube gas-pressurized strut for balanced comfort and body control.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Կլանում է ճանապարհի անհարթությունները՝ նվազեցնելով թափքի տատանումներն ու անվադողերի անհավասար մաշվածությունը։',
      ru: 'Демо-позиция. Восстанавливает заводскую энергоёмкость подвески и снижает крены в поворотах.',
      en: 'Demo entry. Restores factory damping performance and reduces nose dive under braking.',
    },
    oemPrefix: 'SA',
    crossPrefixes: ['339', '22-2', '315'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Համակարգ', ru: 'Система демпфирования', en: 'Damper System' },
        value: { hy: 'Գազայուղային երկխողովակ', ru: 'Газомасляный двухтрубный', en: 'Twin-Tube Gas' },
      },
    ],
  },
  {
    code: 'CARM',
    category: 'suspension',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'LEMFÖRDER', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'TRW', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'FEBI BILSTEIN', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'Առջևի ստորին կախոցի լծակ (ռիչագ)',
      ru: 'Нижний рычаг передней подвески',
      en: 'Front Lower Control Arm',
    },
    shortDesc: {
      hy: 'Սայլենթբլոկներով հավաքված առջևի լծակ՝ ճշգրիտ երկրաչափության համար։',
      ru: 'Рычаг подвески в сборе с сайлентблоками для точных углов установки колёс.',
      en: 'Complete front lower control arm with pre-installed bushings.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Ապահովում է անիվների կայուն դիրքը և կանխում է թակոցները առջևի կախոցում։',
      ru: 'Демо-позиция. Устраняет стуки в передней части подвески и сохраняет точную геометрию развал-схождения.',
      en: 'Demo entry. Precision-forged arm with high-durometer rubber bushings to maintain alignment geometry.',
    },
    oemPrefix: 'CA',
    crossPrefixes: ['354', 'JTC', '448'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'by_order',
    specs: [
      {
        label: { hy: 'Առանցք', ru: 'Расположение', en: 'Position' },
        value: { hy: 'Առջևի ստորին', ru: 'Передний нижний', en: 'Front Lower' },
      },
    ],
  },
  {
    code: 'TIER',
    category: 'steering',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'LEMFÖRDER', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'CTR', origin: { hy: 'Հարավային Կորեա', ru: 'Южная Корея', en: 'South Korea' } },
    ],
    name: {
      hy: 'Ղեկային ձգանի ծայրակալ (նականեչնիկ)',
      ru: 'Наконечник рулевой тяги',
      en: 'Outer Tie Rod End',
    },
    shortDesc: {
      hy: 'Հուսալի գնդաձև հոդով ղեկային ծայրակալ՝ ճշգրիտ կառավարման համար։',
      ru: 'Рулевой наконечник с усиленным пыльником для точного отклика руля.',
      en: 'Precision ball-joint outer tie rod end for crisp steering response.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Կայուն է խոնավության և ճանապարհային աղերի նկատմամբ, կանխում է ղեկի ազատ ընթացքը։',
      ru: 'Демо-позиция. Герметичный пыльник защищает шарнир от воды и грязи, устраняя люфт рулевого управления.',
      en: 'Demo entry. Sealed polymer-lined joint eliminates steering play and premature tire wear.',
    },
    oemPrefix: 'TR',
    crossPrefixes: ['271', 'CEK', 'JTE'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Կողմ', ru: 'Сторона', en: 'Side' },
        value: { hy: 'Առջևի արտաքին', ru: 'Передний наружный', en: 'Front Outer' },
      },
    ],
  },
  {
    code: 'SPARK',
    category: 'ignition',
    grade: 'oem',
    aftermarketBrands: [
      { name: 'NGK', origin: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' } },
      { name: 'DENSO', origin: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' } },
      { name: 'BOSCH', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'Իրիդիումային բռնկման մոմ',
      ru: 'Иридиевая свеча зажигания',
      en: 'Iridium Spark Plug',
    },
    shortDesc: {
      hy: 'Երկարակյաց իրիդիումային էլեկտրոդով բռնկման մոմ՝ կայուն այրման համար։',
      ru: 'Свеча зажигания с иридиевым центральным электродом для ровной работы двигателя.',
      en: 'Laser-iridium spark plug for reliable ignition and smooth idle.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Ապահովում է արագ մեկնարկ ցուրտ եղանակին և կայուն բռնկում բարձր պտույտների տակ։',
      ru: 'Демо-позиция. Способствует уверенному пуску зимой и снижает пропуски зажигания при нагрузках.',
      en: 'Demo entry. Fine-wire iridium tip supports long service life and clean combustion.',
    },
    oemPrefix: 'SP',
    crossPrefixes: ['ILZ', 'IKH', 'FR7'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Էլեկտրոդ', ru: 'Электрод', en: 'Electrode' },
        value: { hy: 'Իրիդիում / Պլատին', ru: 'Иридий / Платина', en: 'Iridium / Platinum' },
      },
    ],
  },
  {
    code: 'WPMP',
    category: 'cooling',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'AISIN', origin: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' } },
      { name: 'HEPU', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'DOLZ', origin: { hy: 'Իսպանիա', ru: 'Испания', en: 'Spain' } },
    ],
    name: {
      hy: 'Շարժիչի հովացման ջրի պոմպ',
      ru: 'Водяной насос системы охлаждения (помпа)',
      en: 'Engine Cooling Water Pump',
    },
    shortDesc: {
      hy: 'Մետաղական թևանիվով և միջադիրով հովացման համակարգի ջրի պոմպ։',
      ru: 'Водяная помпа двигателя в комплекте с уплотнительной прокладкой.',
      en: 'Precision-cast engine water pump supplied with mounting gasket.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Կանխում է շարժիչի գերտաքացումը՝ ապահովելով հովացուցիչ հեղուկի անխափան շրջանառություն։',
      ru: 'Демо-позиция. Гарантирует стабильную циркуляцию антифриза в городских пробках и на трассе.',
      en: 'Demo entry. Balanced impeller and sealed bearing prevent coolant leaks and engine overheating.',
    },
    oemPrefix: 'WP',
    crossPrefixes: ['WPT', 'P57', 'PA1'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Հավաքածու', ru: 'Комплектация', en: 'Included' },
        value: { hy: 'Միջադիրով', ru: 'С прокладкой', en: 'With Gasket' },
      },
    ],
  },
  {
    code: 'RADI',
    category: 'cooling',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'NISSENS', origin: { hy: 'Դանիա', ru: 'Дания', en: 'Denmark' } },
      { name: 'DENSO', origin: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' } },
    ],
    name: {
      hy: 'Շարժիչի հովացման հիմնական ռադիատոր',
      ru: 'Основной радиатор охлаждения двигателя',
      en: 'Engine Cooling Radiator',
    },
    shortDesc: {
      hy: 'Ալյումինե միջուկով հովացման ռադիատոր՝ բարձր ջերմատվությամբ։',
      ru: 'Алюминиевый радиатор охлаждения с повышенной теплоотдачей.',
      en: 'Brazed aluminum core radiator for efficient thermal dissipation.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Ապահովում է շարժիչի ջերմաստիճանի կայուն պահպանում ամառային շոգին և բարձր ծանրաբեռնվածության դեպքում։',
      ru: 'Демо-позиция. Проходит проверку на герметичность и полностью соответствует штатным креплениям.',
      en: 'Demo entry. Pressure-tested aluminum tubes and OEM-style mounting tabs for direct replacement.',
    },
    oemPrefix: 'RD',
    crossPrefixes: ['646', 'DRM', 'CR1'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'by_order',
    specs: [
      {
        label: { hy: 'Միջուկ', ru: 'Материал сердцевины', en: 'Core Material' },
        value: { hy: 'Ալյումին', ru: 'Алюминий', en: 'Aluminum' },
      },
    ],
  },
  {
    code: 'BELT',
    category: 'belts_chains',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'CONTITECH', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'GATES', origin: { hy: 'Բելգիա', ru: 'Бельгия', en: 'Belgium' } },
      { name: 'DAYCO', origin: { hy: 'Իտալիա', ru: 'Италия', en: 'Italy' } },
    ],
    name: {
      hy: 'Օժանդակ հանգույցների բազմաակոս փոկ (6PK)',
      ru: 'Поликлиновой приводной ремень навесного оборудования',
      en: 'Serpentine Drive Belt (Multi-Rib)',
    },
    shortDesc: {
      hy: 'EPDM ռետինից դիմացկուն շարժաբեր փոկ գեներատորի և կոմպրեսորի համար։',
      ru: 'Износостойкий приводной ремень генератора и компрессора из EPDM.',
      en: 'EPDM multi-rib serpentine belt for alternator and A/C drive.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Դիմացկուն է ջերմաստիճանային տատանումներին և ճաքերին՝ ապահովելով անաղմուկ աշխատանք։',
      ru: 'Демо-позиция. Устойчив к растрескиванию и проскальзыванию при высокой влажности и перепадах температур.',
      en: 'Demo entry. Reinforced tensile cords resist stretching and belt squeal under heavy electrical load.',
    },
    oemPrefix: 'BL',
    crossPrefixes: ['6PK', 'K06', '7PK'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Նյութ', ru: 'Состав', en: 'Compound' },
        value: { hy: 'EPDM', ru: 'EPDM', en: 'EPDM Synthetic Rubber' },
      },
    ],
  },
  {
    code: 'HUBB',
    category: 'bearings_hubs',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'SKF', origin: { hy: 'Շվեդիա', ru: 'Швеция', en: 'Sweden' } },
      { name: 'FAG', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'NTN-SNR', origin: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' } },
    ],
    name: {
      hy: 'Առջևի անիվի ստուպիցա և առանցքակալ',
      ru: 'Ступица переднего колеса с подшипником в сборе',
      en: 'Front Wheel Hub & Bearing Assembly',
    },
    shortDesc: {
      hy: 'ABS մագնիսական օղակով ինտեգրված անիվի ստուպիցա։',
      ru: 'Ступичный узел в сборе с встроенным магнитным энкодером ABS.',
      en: 'Pre-sealed wheel hub bearing unit with integrated ABS encoder.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Վերացնում է անիվի աղմուկը և խաղը՝ ապահովելով երկարաժամկետ հուսալի շահագործում։',
      ru: 'Демо-позиция. Снижает гул при движении и гарантирует корректное считывание скорости колес системой ABS.',
      en: 'Demo entry. Precision-ground raceways and multi-lip seals protect grease from water ingress.',
    },
    oemPrefix: 'HB',
    crossPrefixes: ['VKBA', '713', 'R15'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'ABS սենսոր', ru: 'Кольцо ABS', en: 'ABS Ring' },
        value: { hy: 'Ինտեգրված', ru: 'Встроенное магнитное', en: 'Integrated Magnetic Encoder' },
      },
    ],
  },
  {
    code: 'ABSS',
    category: 'sensors',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'BOSCH', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'DELPHI', origin: { hy: 'Մեծ Բրիտանիա', ru: 'Великобритания', en: 'United Kingdom' } },
    ],
    name: {
      hy: 'Անիվի արագության ABS տվիչ',
      ru: 'Датчик скорости вращения колеса (ABS)',
      en: 'ABS Wheel Speed Sensor',
    },
    shortDesc: {
      hy: 'Ճշգրիտ Հոլի էֆեկտով ABS տվիչ՝ արգելակման և կայունացման համակարգերի համար։',
      ru: 'Активный датчик ABS для корректной работы систем торможения и курсовой устойчивости.',
      en: 'Active wheel speed sensor for reliable ABS and ESP signal feedback.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Կայուն ազդանշան է փոխանցում կառավարման բլոկին՝ վերացնելով վահանակի ABS սխալները։',
      ru: 'Демо-позиция. Герметичный разъём и термостойкий кабель обеспечивают надёжную передачу сигнала.',
      en: 'Demo entry. Weather-sealed connector and shielded harness maintain clean wheel-speed telemetry.',
    },
    oemPrefix: 'AB',
    crossPrefixes: ['0986', 'SS20', '24.0711'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Ազդանշան', ru: 'Тип сигнала', en: 'Signal Type' },
        value: { hy: 'Ակտիվ (Hall)', ru: 'Активный (Холла)', en: 'Active Hall Effect' },
      },
    ],
  },
  {
    code: 'ATFF',
    category: 'transmission',
    grade: 'oem',
    aftermarketBrands: [
      { name: 'MANN-FILTER', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'MEYLE', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'Ավտոմատ փոխանցման տուփի զտիչ և միջադիր',
      ru: 'Фильтр АКПП с прокладкой поддона',
      en: 'Automatic Transmission Filter & Pan Gasket Kit',
    },
    shortDesc: {
      hy: 'Հիդրավլիկ զտիչ և կարտերի միջադիր՝ ԱՓՏ յուղի փոխարինման համար։',
      ru: 'Сервисный комплект фильтра АКПП и прокладки для плановой замены масла.',
      en: 'Complete automatic gearbox service kit with strainer and pan gasket.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Պահպանում է փոխանցման տուփի հիդրոբլոկի մաքրությունը և սահուն փոխարկումը։',
      ru: 'Демо-позиция. Защищает соленоиды и гидроблок коробки передач от продуктов износа фрикционов.',
      en: 'Demo entry. Filters clutch wear debris and provides leak-free sump sealing after ATF service.',
    },
    oemPrefix: 'TF',
    crossPrefixes: ['HX', '3001', 'JT'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Ներառված է', ru: 'Комплект', en: 'Kit Contents' },
        value: { hy: 'Զտիչ + միջադիր', ru: 'Фильтр + прокладка', en: 'Filter + Pan Gasket' },
      },
    ],
  },
  {
    code: 'CVJT',
    category: 'drivetrain',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'GKN / LOBRO', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'SKF', origin: { hy: 'Շվեդիա', ru: 'Швеция', en: 'Sweden' } },
    ],
    name: {
      hy: 'Արտաքին շարնիրի (ՇՌՈՒՍ) հավաքածու',
      ru: 'Наружный ШРУС с пыльником и смазкой',
      en: 'Outer CV Joint Kit',
    },
    shortDesc: {
      hy: 'Ջերմամշակված արտաքին շարնիր՝ փոշեկալով և քսուքով։',
      ru: 'Комплект наружного ШРУСа с пыльником, хомутами и смазкой.',
      en: 'Induction-hardened outer CV joint kit with boot, clamps, and grease.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Ապահովում է ոլորող մոմենտի անաղմուկ փոխանցում շրջադարձերի ժամանակ։',
      ru: 'Демо-позиция. Устраняет хруст при поворотах и выдерживает высокие нагрузки на переднюю ось.',
      en: 'Demo entry. Precision-machined splines and neoprene boot ensure smooth torque delivery on turns.',
    },
    oemPrefix: 'CV',
    crossPrefixes: ['VKJA', '304', 'G1'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'by_order',
    specs: [
      {
        label: { hy: 'Դիրք', ru: 'Установка', en: 'Position' },
        value: { hy: 'Անիվի կողմ (արտաքին)', ru: 'Со стороны колеса', en: 'Wheel Side (Outer)' },
      },
    ],
  },
  {
    code: 'ACCM',
    category: 'heating_ac',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'DENSO', origin: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' } },
      { name: 'MAHLE', origin: { hy: 'Ավստրիա', ru: 'Австрия', en: 'Austria' } },
    ],
    name: {
      hy: 'Օդորակիչի կոմպրեսոր',
      ru: 'Компрессор кондиционера',
      en: 'A/C Compressor Assembly',
    },
    shortDesc: {
      hy: 'Գործարանային պարամետրերով օդորակիչի կոմպրեսոր՝ նախալցված PAG յուղով։',
      ru: 'Компрессор системы кондиционирования, заправленный маслом PAG.',
      en: 'OEM-spec A/C compressor pre-filled with PAG lubricant.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Արագ և կայուն սառեցում սրահում ամենաշոգ օրերին։',
      ru: 'Демо-позиция. Обеспечивает стабильное давление хладагента R134a / R1234yf и тихую работу.',
      en: 'Demo entry. Dynamically balanced clutch pulley and verified displacement for rapid cabin cooling.',
    },
    oemPrefix: 'AC',
    crossPrefixes: ['DCP', 'ACP', '8FK'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'by_order',
    specs: [
      {
        label: { hy: 'Յուղ', ru: 'Масло', en: 'Lubricant' },
        value: { hy: 'PAG 46', ru: 'PAG 46', en: 'Pre-filled PAG 46' },
      },
    ],
  },
  {
    code: 'FPMP',
    category: 'fuel_system',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'BOSCH', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'DENSO', origin: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' } },
    ],
    name: {
      hy: 'Բակի էլեկտրական բենզոնասոս',
      ru: 'Погружной электрический топливный насос',
      en: 'In-Tank Electric Fuel Pump Module',
    },
    shortDesc: {
      hy: 'Կայուն ճնշում ապահովող վառելիքի պոմպի մոդուլ՝ ներկառուցված զտիչով։',
      ru: 'Топливный модуль с насосом и фильтром грубой очистки в сборе.',
      en: 'Complete in-tank electric fuel pump delivering steady rail pressure.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Կանխում է շարժիչի ընդհատումները արագացման ժամանակ և հեշտացնում մեկնարկը։',
      ru: 'Демо-позиция. Восстанавливает штатное давление в топливной рампе и динамику разгона.',
      en: 'Demo entry. Quiet turbine impeller and integrated strainer restore factory fuel delivery.',
    },
    oemPrefix: 'FP',
    crossPrefixes: ['0580', 'DFP', 'E90'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'by_order',
    specs: [
      {
        label: { hy: 'Աշխատանքային ճնշում', ru: 'Давление', en: 'Operating Pressure' },
        value: { hy: '3.5–4.5 բար', ru: '3.5–4.5 бар', en: '3.5–4.5 bar' },
      },
    ],
  },
  {
    code: 'O2SN',
    category: 'exhaust',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'NGK / NTK', origin: { hy: 'Ճապոնիա', ru: 'Япония', en: 'Japan' } },
      { name: 'BOSCH', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'Թթվածնային լամբդա-զոնդ (O2 տվիչ)',
      ru: 'Кислородный датчик (лямбда-зонд)',
      en: 'Oxygen Lambda Sensor',
    },
    shortDesc: {
      hy: 'Արագ տաքացմամբ թթվածնային տվիչ՝ վառելիքի խառնուրդի ճշգրիտ կարգավորման համար։',
      ru: 'Кислородный датчик с подогревом для точного контроля состава выхлопных газов.',
      en: 'Heated zirconia oxygen sensor for optimal air-fuel ratio regulation.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Օգնում է նվազեցնել վառելիքի ծախսը և կանխել Check Engine ազդանշանները։',
      ru: 'Демо-позиция. Снижает расход топлива и защищает катализатор от преждевременного выхода из строя.',
      en: 'Demo entry. Direct-fit connector protects catalytic efficiency and stabilizes closed-loop fuel trim.',
    },
    oemPrefix: 'OX',
    crossPrefixes: ['0258', 'OZA', 'DOX'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Դիրք', ru: 'Расположение', en: 'Sensor Position' },
        value: { hy: 'Կատալիզատորից առաջ', ru: 'До катализатора', en: 'Upstream (Pre-Cat)' },
      },
    ],
  },
  {
    code: 'TCKT',
    category: 'engine',
    grade: 'oem',
    aftermarketBrands: [
      { name: 'INA', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'FEBI BILSTEIN', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'ԳՌՄ շղթայի և ձգիչի ամբողջական հավաքածու',
      ru: 'Комплект цепи ГРМ с натяжителем и башмаками',
      en: 'Timing Chain & Tensioner Kit',
    },
    shortDesc: {
      hy: 'Գործարանային ռեսուրսով ԳՌՄ շղթա, հիդրավլիկ ձգիչ և ուղղորդիչներ։',
      ru: 'Полный комплект привода ГРМ: цепь, гидравлический натяжитель и направляющие планки.',
      en: 'Complete timing drive kit including chain, hydraulic tensioner, and guides.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Վերացնում է սառը մեկնարկի մետաղական աղմուկը և ապահովում ֆազերի ճշգրիտ համաժամանակեցում։',
      ru: 'Демо-позиция. Устраняет шум цепи на холодном пуске и гарантирует точную синхронизацию фаз газораспределения.',
      en: 'Demo entry. Restores quiet cam-to-crank timing synchronization and prevents chain elongation.',
    },
    oemPrefix: 'TC',
    crossPrefixes: ['559', '309', 'TCK'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'by_order',
    specs: [
      {
        label: { hy: 'Հավաքածու', ru: 'Состав', en: 'Kit Contents' },
        value: { hy: 'Շղթա, ձգիչ, ուղղորդիչներ', ru: 'Цепь, натяжитель, успокоители', en: 'Chain, Tensioner, Guides' },
      },
    ],
  },
  {
    code: 'GSKT',
    category: 'gaskets_seals',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'ELRING', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'VICTOR REINZ', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'Փականների կափարիչի միջադիր',
      ru: 'Прокладка клапанной крышки двигателя',
      en: 'Valve Cover Gasket Set',
    },
    shortDesc: {
      hy: 'Ջերմակայուն սիլիկոնե և ֆտորկաուչուկե միջադիր՝ յուղի արտահոսքը կանխելու համար։',
      ru: 'Термостойкая прокладка клапанной крышки для герметизации от течей масла.',
      en: 'Heat-resistant molded elastomer gasket to stop upper-engine oil seepage.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Ապահովում է հուսալի հերմետիկություն շարժիչի բարձր ջերմաստիճանների պայմաններում։',
      ru: 'Демо-позиция. Не дубеет при высоких температурах и надёжно защищает свечные колодцы от масла.',
      en: 'Demo entry. Precision-molded profile seals valve cover perimeter and spark plug tube wells.',
    },
    oemPrefix: 'GK',
    crossPrefixes: ['71-', '455.', 'VS5'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Նյութ', ru: 'Материал', en: 'Material' },
        value: { hy: 'ACM / FKM էլաստոմեր', ru: 'Термостойкий эластомер', en: 'High-Temp ACM / FKM' },
      },
    ],
  },
  {
    code: 'CLCH',
    category: 'clutch',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'LuK', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'SACHS', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'VALEO', origin: { hy: 'Ֆրանսիա', ru: 'Франция', en: 'France' } },
    ],
    name: {
      hy: 'Կցորդման սկավառակի և զամբյուղի հավաքածու',
      ru: 'Комплект сцепления (корзина, диск, выжимной)',
      en: 'Clutch Kit (Pressure Plate, Disc & Bearing)',
    },
    shortDesc: {
      hy: 'Սահուն միացում ապահովող կցորդման լրիվ հավաքածու։',
      ru: 'Полный комплект сцепления для плавного включения передач.',
      en: 'Complete clutch assembly for smooth engagement and pedal feel.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Կանխում է սահքն ու թրթռումները մեկնարկի ժամանակ՝ վերականգնելով քարշակումը։',
      ru: 'Демо-позиция. Предотвращает пробуксовку и вибрации при трогании с места.',
      en: 'Demo entry. Balanced diaphragm pressure plate and damped hub reduce drivetrain chatter.',
    },
    oemPrefix: 'CL',
    crossPrefixes: ['624', '3000', '826'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'by_order',
    specs: [
      {
        label: { hy: 'Հավաքածու', ru: 'Состав', en: 'Contents' },
        value: { hy: 'Սկավառակ, զամբյուղ, սեղմիչ առանցքակալ', ru: 'Диск, корзина, выжимной подшипник', en: 'Disc, Cover, Release Bearing' },
      },
    ],
  },
  {
    code: 'HDLT',
    category: 'lighting',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'HELLA', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'TYC', origin: { hy: 'Թայվան', ru: 'Тайвань', en: 'Taiwan' } },
      { name: 'DEPO', origin: { hy: 'Թայվան', ru: 'Тайвань', en: 'Taiwan' } },
    ],
    name: {
      hy: 'Առջևի լուսարձակի հավաքածու (LED / Հալոգեն)',
      ru: 'Передняя фара головного освещения в сборе',
      en: 'Front Headlight Assembly',
    },
    shortDesc: {
      hy: 'Գործարանային երկրաչափությամբ առջևի լուսարձակ՝ ճշգրիտ լուսային փնջով։',
      ru: 'Головная фара со штатными креплениями и корректной светотеневой границей.',
      en: 'Direct-fit front headlamp assembly with UV-coated polycarbonate lens.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Ուլտրամանուշակագույն պաշտպանիչ շերտով ոսպնյակը չի դեղնում և ապահովում է գերազանց տեսանելիություն գիշերը։',
      ru: 'Демо-позиция. Устойчивое к помутнению стекло и заводская регулировка корректора угла наклона.',
      en: 'Demo entry. Clear hard-coated lens resists yellowing and delivers crisp nighttime visibility.',
    },
    oemPrefix: 'HL',
    crossPrefixes: ['1EL', '20-', '441-'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'by_order',
    specs: [
      {
        label: { hy: 'Ստուգում', ru: 'Стандарт', en: 'Compliance' },
        value: { hy: 'ECE ստանդարտ', ru: 'Стандарт ECE', en: 'ECE Approved' },
      },
    ],
  },
  {
    code: 'ALTR',
    category: 'electrical',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'BOSCH', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'VALEO', origin: { hy: 'Ֆրանսիա', ru: 'Франция', en: 'France' } },
    ],
    name: {
      hy: 'Գեներատորի լարման կարգավորիչ և ռելե',
      ru: 'Генератор и регулятор напряжения бортовой сети',
      en: 'Alternator Assembly',
    },
    shortDesc: {
      hy: 'Բարձր արդյունավետությամբ գեներատոր՝ մարտկոցի կայուն լիցքավորման համար։',
      ru: 'Высокопроизводительный генератор для стабильной зарядки аккумулятора.',
      en: 'High-output alternator for steady 14.2V charging across all loads.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Ապահովում է կայուն լարում՝ անգամ ձմռանը միացված տաքացումների ու լուսարձակների պայմաններում։',
      ru: 'Демо-позиция. Проходит стендовую проверку и стабильно питает всю бортовую электронику.',
      en: 'Demo entry. Bench-tested stator and voltage regulator deliver reliable charging performance.',
    },
    oemPrefix: 'AL',
    crossPrefixes: ['0124', 'TG1', 'DAN'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'by_order',
    specs: [
      {
        label: { hy: 'Լարում', ru: 'Напряжение', en: 'Voltage' },
        value: { hy: '14V / 130–150A', ru: '14V / 130–150А', en: '14V / 130–150A' },
      },
    ],
  },
  {
    code: 'BMPR',
    category: 'body',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'KLOKKERHOLM', origin: { hy: 'Դանիա', ru: 'Дания', en: 'Denmark' } },
      { name: 'BLIC', origin: { hy: 'Լեհաստան', ru: 'Польша', en: 'Poland' } },
    ],
    name: {
      hy: 'Առջևի թափարգելի վանդակաճաղ և ուժեղարար',
      ru: 'Решётка и усилитель переднего бампера',
      en: 'Front Bumper Grille & Reinforcement Bar',
    },
    shortDesc: {
      hy: 'Գործարանային չափսերով թափքի առջևի դետալ՝ ներկման կամ տեղադրման պատրաստ։',
      ru: 'Кузовная деталь передней части с точной геометрией креплений.',
      en: 'Precision-molded front bumper trim and impact bar for direct fit.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Ապահովում է հստակ բացակներ թափքի և լուսարձակների միջև՝ առանց լրացուցիչ հարմարեցման։',
      ru: 'Демо-позиция. Изготовлена из ударопрочного ABS-пластика и алюминия, полностью повторяет заводские зазоры.',
      en: 'Demo entry. Impact-grade ABS grille and structural bar match factory panel gaps.',
    },
    oemPrefix: 'BDY',
    crossPrefixes: ['6502', '951', 'BM'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'by_order',
    specs: [
      {
        label: { hy: 'Նյութ', ru: 'Материал', en: 'Material' },
        value: { hy: 'ABS պլաստիկ / Ալյումին', ru: 'ABS-пластик / Алюминий', en: 'ABS Polymer / Aluminum' },
      },
    ],
  },
  {
    code: 'WIPR',
    category: 'wipers_glass',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'BOSCH', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'VALEO', origin: { hy: 'Ֆրանսիա', ru: 'Франция', en: 'France' } },
    ],
    name: {
      hy: 'Դիմապակու անկարկաս մաքրիչների հավաքածու',
      ru: 'Комплект бескаркасных щёток стеклоочистителя',
      en: 'Flat Beam Wiper Blade Set',
    },
    shortDesc: {
      hy: 'Գրաֆիտային շերտով անկարկաս դվորնիկներ՝ անաղմուկ և մաքուր սրբման համար։',
      ru: 'Бескаркасные дворники с графитовым покрытием без разводов и скрипа.',
      en: 'Aerodynamic flat wiper blades for streak-free visibility.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Հավասարաչափ սեղմում է ապակուն բարձր արագության և ձմեռային եղանակի պայմաններում։',
      ru: 'Демо-позиция. Аэродинамический спойлер обеспечивает плотный прижим к лобовому стеклу в дождь и снег.',
      en: 'Demo entry. Dual-compound rubber edge resists freezing and clears rain cleanly without chatter.',
    },
    oemPrefix: 'WPB',
    crossPrefixes: ['A18', '3397', '574'],
    warranty: { hy: '6 ամիս', ru: '6 месяцев', en: '6 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Տեսակ', ru: 'Конструкция', en: 'Blade Style' },
        value: { hy: 'Անկարկաս աերոդինամիկ', ru: 'Бескаркасные аэродинамические', en: 'Aerodynamic Beam' },
      },
    ],
  },
  {
    code: 'WNSW',
    category: 'interior',
    grade: 'oem',
    aftermarketBrands: [
      { name: 'FEBI BILSTEIN', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'MEYLE', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'Վարորդի դռան ապակեբարձիչների կառավարման վահանակ',
      ru: 'Блок кнопок стеклоподъёмников водительской двери',
      en: 'Driver Master Window Switch Module',
    },
    shortDesc: {
      hy: 'Սրահի բնօրինակ տեսքով էլեկտրական կառավարման վահանակ։',
      ru: 'Штатный блок управления стеклоподъёмниками и блокировкой стёкол.',
      en: 'Direct-replacement driver door power window switch panel.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Ապահովում է ապակիների և կողային հայելիների սահուն կառավարում՝ գործարանային լուսավորությամբ։',
      ru: 'Демо-позиция. Полная совместимость со штатным разъёмом и подсветкой салона.',
      en: 'Demo entry. Plug-and-play connector with factory-matched tactile switches and backlighting.',
    },
    oemPrefix: 'WS',
    crossPrefixes: ['V10-', '103', '905'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'by_order',
    specs: [
      {
        label: { hy: 'Տեղադրում', ru: 'Установка', en: 'Fitment Side' },
        value: { hy: 'Վարորդի դուռ (առջևի ձախ)', ru: 'Водительская дверь', en: 'Driver Door (Front Left)' },
      },
    ],
  },
  {
    code: 'MOIL',
    category: 'fluids_oils',
    grade: 'oem',
    aftermarketBrands: [
      { name: 'LIQUI MOLY', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'MOBIL 1', origin: { hy: 'ԱՄՆ / ԵՄ', ru: 'США / ЕС', en: 'USA / EU' } },
      { name: 'CASTROL', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'Լրիվ սինթետիկ շարժիչի յուղ 5W-30 (5Լ)',
      ru: 'Полностью синтетическое моторное масло 5W-30 (5 л)',
      en: 'Full Synthetic Engine Oil 5W-30 (5L)',
    },
    shortDesc: {
      hy: 'Բարձր արդյունավետության սինթետիկ յուղ բենզինային և դիզելային շարժիչների համար։',
      ru: 'Синтетическое масло премиум-класса для современных бензиновых и дизельных двигателей.',
      en: 'Low-SAPS full synthetic motor oil formulated for modern turbocharged and naturally aspirated engines.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Կանխում է նստվածքի առաջացումը և պաշտպանում է շարժիչը բարձր ջերմաստիճանների ու ցուրտ մեկնարկի ժամանակ։',
      ru: 'Демо-позиция. Снижает трение и расход на угар, соответствует допускам API SP и ACEA C3.',
      en: 'Demo entry. Protects timing chains, turbochargers, and emission systems across extended drain intervals.',
    },
    oemPrefix: 'SYN',
    crossPrefixes: ['LM5W30', 'M1-530', 'EDGE530'],
    warranty: { hy: 'Գործարանային կնիք', ru: 'Заводская пломба', en: 'Factory Sealed' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Մածուցիկություն', ru: 'Вязкость', en: 'Viscosity' },
        value: { hy: 'SAE 5W-30', ru: 'SAE 5W-30', en: 'SAE 5W-30' },
      },
      {
        label: { hy: 'Ծավալ', ru: 'Объём', en: 'Volume' },
        value: { hy: '5 լիտր', ru: '5 литров', en: '5 Liters' },
      },
    ],
  },
  {
    code: 'WHBL',
    category: 'other',
    grade: 'aftermarket',
    aftermarketBrands: [
      { name: 'FEBI BILSTEIN', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
      { name: 'SWAG', origin: { hy: 'Գերմանիա', ru: 'Германия', en: 'Germany' } },
    ],
    name: {
      hy: 'Անիվի ամրացման պտուտակների և գայլիկների հավաքածու',
      ru: 'Комплект колёсных болтов / гаек',
      en: 'Wheel Lug Bolt & Nut Service Set',
    },
    shortDesc: {
      hy: 'Քրոմապատ բարձր ամրության անիվի պտուտակներ գործարանային սկավառակների համար։',
      ru: 'Высокопрочный колёсный крепёж с антикоррозийным покрытием.',
      en: 'Class 10.9 zinc-plated wheel lug hardware for alloy and steel rims.',
    },
    fullDesc: {
      hy: 'Դեմո օրինակ։ Կայուն է կոռոզիայի նկատմամբ և համապատասխանում է գործարանային կոնաձև կամ գնդաձև նստատեղին։',
      ru: 'Демо-позиция. Прочный крепёж под оригинальные легкосплавные диски.',
      en: 'Demo entry. Cold-forged steel hardware engineered to factory torque specs.',
    },
    oemPrefix: 'WB',
    crossPrefixes: ['270', '466', 'M12'],
    warranty: { hy: '12 ամիս', ru: '12 месяцев', en: '12 Months' },
    availability: 'available',
    specs: [
      {
        label: { hy: 'Ամրության դաս', ru: 'Класс прочности', en: 'Strength Class' },
        value: { hy: '10.9', ru: '10.9', en: 'Grade 10.9' },
      },
    ],
  },
];

function slugSegment(input: string, maxLen = 10): string {
  return input
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, maxLen);
}

function buildExpandedCatalog(): SparePart[] {
  const parts: SparePart[] = [];
  const usedIds = new Set<string>();
  const usedSkus = new Set<string>();

  // Cover every brand in VEHICLES_DATABASE across multiple models and categories
  // producing >1,000 deduplicated, realistic demo spare-part entries cleanly.
  VEHICLES_DATABASE.forEach((brandEntry, brandIdx) => {
    const brandCode = slugSegment(brandEntry.name, 4) || `BR${brandIdx}`;

    brandEntry.models.forEach((modelEntry, modelIdx) => {
      const modelCode = slugSegment(modelEntry.model, 5) || `MD${modelIdx}`;
      const primaryEngine = modelEntry.engines[0] || 'All';
      const secondaryEngine = modelEntry.engines[1] || primaryEngine;

      // Pair popular Armenian brands with the full set of templates, and other brands with key systems
      const templateStep = brandEntry.isPopularInArmenia ? 1 : 2;

      TEMPLATES.forEach((tpl, tplIdx) => {
        if (tplIdx % templateStep !== 0 && tpl.category !== 'filters' && tpl.category !== 'braking') {
          return;
        }

        const isOem = tpl.grade === 'oem' || (tplIdx + modelIdx) % 3 === 0;
        const chosenGrade: PartGrade = isOem ? 'oem' : 'aftermarket';
        const brandPick = tpl.aftermarketBrands[(brandIdx + modelIdx + tplIdx) % tpl.aftermarketBrands.length];
        const manufacturer = isOem ? `${brandEntry.name} Genuine` : brandPick.name;
        const originCountry = isOem ? brandEntry.country : brandPick.origin;

        const numericCode = String(100 + ((brandIdx * 37 + modelIdx * 13 + tplIdx * 7) % 899));
        const id = `cm-demo-${brandCode.toLowerCase()}-${modelCode.toLowerCase()}-${tpl.code.toLowerCase()}-${brandIdx}-${modelIdx}`
          .replace(/[^a-z0-9\-]/g, '-')
          .slice(0, 64);

        const sku = `CM-${brandCode}-${modelCode}-${tpl.code}-${numericCode}`.slice(0, 48);
        if (usedIds.has(id) || usedSkus.has(sku)) return;
        usedIds.add(id);
        usedSkus.add(sku);

        const oemNumber = `${tpl.oemPrefix}-${brandCode}${numericCode}-${modelCode}`.slice(0, 40);
        const crossNumbers = tpl.crossPrefixes.map((p, cIdx) => `${p}-${brandCode}${numericCode}${cIdx}`);

        const fitment: VehicleFitment[] = [
          {
            make: brandEntry.name,
            model: modelEntry.model,
            years: `${modelEntry.yearFrom}–${modelEntry.yearTo}`,
            yearFrom: modelEntry.yearFrom,
            yearTo: modelEntry.yearTo,
            engine: primaryEngine,
          },
        ];

        if (secondaryEngine !== primaryEngine) {
          fitment.push({
            make: brandEntry.name,
            model: modelEntry.model,
            years: `${modelEntry.yearFrom}–${modelEntry.yearTo}`,
            yearFrom: modelEntry.yearFrom,
            yearTo: modelEntry.yearTo,
            engine: secondaryEngine,
          });
        }

        const cleanModelLabel = modelEntry.model;
        const availability: AvailabilityStatus =
          (brandIdx + modelIdx + tplIdx) % 11 === 0
            ? 'temporarily_unavailable'
            : (brandIdx + modelIdx + tplIdx) % 3 === 0
            ? 'by_order'
            : tpl.availability;

        parts.push({
          id,
          sku,
          oemNumber,
          crossNumbers,
          name: {
            hy: `${tpl.name.hy} — ${brandEntry.name} ${cleanModelLabel}`.slice(0, 180),
            ru: `${tpl.name.ru} — ${brandEntry.name} ${cleanModelLabel}`.slice(0, 180),
            en: `${tpl.name.en} — ${brandEntry.name} ${cleanModelLabel}`.slice(0, 180),
          },
          shortDescription: {
            hy: `[Դեմո] ${tpl.shortDesc.hy} (${brandEntry.name} ${cleanModelLabel}, ${manufacturer})`.slice(0, 500),
            ru: `[Демо] ${tpl.shortDesc.ru} (${brandEntry.name} ${cleanModelLabel}, ${manufacturer})`.slice(0, 500),
            en: `[Demo] ${tpl.shortDesc.en} (${brandEntry.name} ${cleanModelLabel}, ${manufacturer})`.slice(0, 500),
          },
          fullDescription: {
            hy: `${tpl.fullDesc.hy} Համատեղելիություն՝ ${brandEntry.name} ${cleanModelLabel} (${modelEntry.yearFrom}–${modelEntry.yearTo})։ Վերջնական համապատասխանությունը ստուգվում է 17-նիշ VIN կոդով։`.slice(0, 2500),
            ru: `${tpl.fullDesc.ru} Применимость: ${brandEntry.name} ${cleanModelLabel} (${modelEntry.yearFrom}–${modelEntry.yearTo}). Точная проверка перед подбором выполняется по 17-значному VIN-коду.`.slice(0, 2500),
            en: `${tpl.fullDesc.en} Listed application: ${brandEntry.name} ${cleanModelLabel} (${modelEntry.yearFrom}–${modelEntry.yearTo}). Final fitment is verified manually by 17-character VIN.`.slice(0, 2500),
          },
          category: tpl.category,
          grade: chosenGrade,
          manufacturer,
          originCountry,
          warranty: tpl.warranty,
          availability,
          images: [CATEGORY_IMG_MAP[tpl.category] || IMG_HERO],
          fitment,
          specs: [
            ...tpl.specs,
            {
              label: { hy: 'Արտադրող', ru: 'Производитель', en: 'Manufacturer' },
              value: { hy: manufacturer, ru: manufacturer, en: manufacturer },
            },
            {
              label: { hy: 'Տվյալի կարգավիճակ', ru: 'Статус позиции', en: 'Catalog Entry' },
              value: {
                hy: 'Դեմո օրինակ (փոխարինելի է ադմինից)',
                ru: 'Демо-пример (редактируется в админ-панели)',
                en: 'Demo sample (editable by Admin)',
              },
            },
          ],
          isFeatured: modelIdx === 0 && tplIdx < 2 && brandEntry.isPopularInArmenia,
          isRecent: modelIdx <= 1 && tplIdx % 5 === 0,
          popularity: (brandEntry.isPopularInArmenia ? 180 : 90) - tplIdx * 2 - modelIdx,
        });
      });
    });
  });

  return parts;
}

export const EXPANDED_DEMO_PARTS: SparePart[] = buildExpandedCatalog();
