import { readSheet } from 'read-excel-file/browser';
import writeXlsxFile, { type SheetData } from 'write-excel-file/browser';
import {
  ALL_CATEGORIES,
  AvailabilityStatus,
  CATEGORY_IMAGES,
  PartCategory,
  PartGrade,
  SparePart,
  VehicleFitment,
} from '../data/catalog';
import { sanitizeProductId } from './firestoreCatalog';
import { isValidImageInput } from './imageUtils';

export const MAX_IMPORT_FILE_BYTES = 5 * 1024 * 1024; // 5 MB max spreadsheet import
export const MAX_IMPORT_ROWS = 5000;

const FORMULA_TRIGGER_REGEX = /^[\s\u0000]*[=+\-@\t\r]/;
const UNSAFE_IMPORT_FORMULA_REGEX = /^[\s\u0000]*[=+@\t\r]/;
const FORBIDDEN_RECORD_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export interface ParsedImportRow {
  rowNumber: number;
  sku: string;
  oemNumber: string;
  nameHy: string;
  nameRu: string;
  nameEn: string;
  category: PartCategory;
  grade: PartGrade;
  manufacturer: string;
  availability: AvailabilityStatus;
  compatibilityRaw: string;
  action: 'create' | 'update' | 'error';
  errors: string[];
  part?: SparePart;
  existingCreatedAt?: unknown;
}

export interface ImportParseResult {
  missingColumns: string[];
  rows: ParsedImportRow[];
  duplicateSkusInFile: string[];
  summary: {
    total: number;
    validNew: number;
    validUpdate: number;
    errors: number;
  };
}

const REQUIRED_COLUMNS = ['sku', 'oemNumber', 'manufacturer'];

export function neutralizeSpreadsheetFormula(value: unknown): string {
  const str = value === undefined || value === null ? '' : String(value);
  if (!str) return '';
  return FORMULA_TRIGGER_REGEX.test(str) ? `'${str}` : str;
}

function stripExportNeutralizerPrefix(value: string): string {
  // If re-importing a previously neutralized cell that started with `'=`, keep readable unless unsafe
  if (value.startsWith("'") && FORMULA_TRIGGER_REGEX.test(value.slice(1))) {
    return value.slice(1).trim();
  }
  return value;
}

function normalizeHeader(key: string): string {
  return key.trim().toLowerCase().replace(/[\s_-]+/g, '');
}

function getField(row: Map<string, string>, ...aliases: string[]): string {
  for (const alias of aliases) {
    const normAlias = normalizeHeader(alias);
    for (const [k, v] of row.entries()) {
      if (normalizeHeader(k) === normAlias && v !== '') {
        return v;
      }
    }
  }
  return '';
}

function parseCsvMatrix(text: string): string[][] {
  const clean = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"') {
        if (clean[i + 1] === '"') {
          currentCell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        currentCell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      currentRow.push(currentCell);
      currentCell = '';
    } else if (ch === '\r') {
      if (clean[i + 1] === '\n') i += 1;
      currentRow.push(currentCell);
      if (currentRow.some((cell) => cell.trim() !== '')) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentCell = '';
      if (rows.length > MAX_IMPORT_ROWS + 1) {
        throw new Error('too_many_rows');
      }
    } else if (ch === '\n') {
      currentRow.push(currentCell);
      if (currentRow.some((cell) => cell.trim() !== '')) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentCell = '';
      if (rows.length > MAX_IMPORT_ROWS + 1) {
        throw new Error('too_many_rows');
      }
    } else {
      currentCell += ch;
    }
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell);
    if (currentRow.some((cell) => cell.trim() !== '')) {
      rows.push(currentRow);
    }
  }
  return rows;
}

function parseCategory(raw: string): PartCategory | null {
  const v = raw.trim().toLowerCase();
  if ((ALL_CATEGORIES as string[]).includes(v)) return v as PartCategory;
  if (v.includes('steer') || v.includes('ղեկ') || v.includes('рулев')) return 'steering';
  if (v.includes('clutch') || v.includes('կցորդ') || v.includes('сцепл')) return 'clutch';
  if (v.includes('drivetr') || v.includes('axle') || v.includes('շարնիր') || v.includes('шрус') || v.includes('привод')) return 'drivetrain';
  if (v.includes('heating') || v.includes('hvac') || v.includes('condit') || v.includes('օդորակ') || v.includes('ջեռուց') || v.includes('кондиц') || v.includes('отоп')) return 'heating_ac';
  if (v.includes('fuel') || v.includes('վառել') || v.includes('топлив')) return 'fuel_system';
  if (v.includes('exhaust') || v.includes('արտանետ') || v.includes('выхлоп')) return 'exhaust';
  if (v.includes('ignit') || v.includes('spark') || v.includes('բռնկ') || v.includes('зажиг') || v.includes('свеч')) return 'ignition';
  if (v.includes('belt') || v.includes('chain') || v.includes('փոկ') || v.includes('շղթա') || v.includes('ремен') || v.includes('цеп')) return 'belts_chains';
  if (v.includes('sensor') || v.includes('տվիչ') || v.includes('датчик')) return 'sensors';
  if (v.includes('bear') || v.includes('hub') || v.includes('առանցքակալ') || v.includes('ստուպից') || v.includes('ступиц') || v.includes('подшип')) return 'bearings_hubs';
  if (v.includes('gasket') || v.includes('seal') || v.includes('միջադիր') || v.includes('проклад') || v.includes('сальник')) return 'gaskets_seals';
  if (v.includes('wiper') || v.includes('glass') || v.includes('մաքրիչ') || v.includes('ապակ') || v.includes('щетк') || v.includes('стекл')) return 'wipers_glass';
  if (v.includes('fluid') || v.includes('oil') || v.includes('lubric') || v.includes('յուղ') || v.includes('հեղուկ') || v.includes('масл') || v.includes('жидкост')) return 'fluids_oils';
  if (v.includes('engine') || v.includes('շարժիչ') || v.includes('двигат')) return 'engine';
  if (v.includes('susp') || v.includes('կախոց') || v.includes('подвес')) return 'suspension';
  if (v.includes('brak') || v.includes('արգել') || v.includes('тормоз')) return 'braking';
  if (v.includes('trans') || v.includes('փոխանց') || v.includes('трансмис')) return 'transmission';
  if (v.includes('elec') || v.includes('էլեկտր') || v.includes('электр')) return 'electrical';
  if (v.includes('filt') || v.includes('զտիչ') || v.includes('фильтр')) return 'filters';
  if (v.includes('cool') || v.includes('հովաց') || v.includes('охлаж')) return 'cooling';
  if (v.includes('body') || v.includes('թափք') || v.includes('кузов')) return 'body';
  if (v.includes('light') || v.includes('լուս') || v.includes('освещ')) return 'lighting';
  if (v.includes('inter') || v.includes('սրահ') || v.includes('салон')) return 'interior';
  if (v.includes('other') || v.includes('այլ') || v.includes('друг')) return 'other';
  return null;
}

function parseGrade(raw: string): PartGrade | null {
  const v = raw.trim().toLowerCase();
  if (v === 'oem' || v === 'original' || v.includes('օրիգինալ') || v.includes('оригинал')) {
    return 'oem';
  }
  if (v === 'aftermarket' || v === 'analog' || v.includes('անալոգ') || v.includes('аналог')) {
    return 'aftermarket';
  }
  return null;
}

function parseAvailability(raw: string): AvailabilityStatus | null {
  const v = raw.trim().toLowerCase();
  if (v === 'available' || v === 'in_stock' || v.includes('հասանելի է') || v.includes('в наличии')) {
    return 'available';
  }
  if (v === 'by_order' || v === 'order' || v.includes('պատվեր') || v.includes('под заказ')) {
    return 'by_order';
  }
  if (
    v === 'temporarily_unavailable' ||
    v === 'unavailable' ||
    v.includes('անհասանելի') ||
    v.includes('отсутств')
  ) {
    return 'temporarily_unavailable';
  }
  return null;
}

function parseCompatibility(raw: string): VehicleFitment[] {
  if (!raw.trim()) {
    return [
      {
        make: 'Toyota',
        model: 'Camry',
        years: '2015–2024',
        yearFrom: 2015,
        yearTo: 2024,
        engine: 'All',
      },
    ];
  }
  const segments = raw
    .split(/[;|]/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 25);

  return segments.map((seg) => {
    const yearMatch = seg.match(/\(?\s*(\d{4})\s*[-–]\s*(\d{4})\s*\)?/);
    const rawFrom = yearMatch ? Number(yearMatch[1]) : 2015;
    const rawTo = yearMatch ? Number(yearMatch[2]) : 2024;
    const yearFrom = Math.min(2100, Math.max(1950, Number.isFinite(rawFrom) ? rawFrom : 2015));
    const yearTo = Math.min(2100, Math.max(yearFrom, Number.isFinite(rawTo) ? rawTo : 2024));
    const years = yearMatch ? `${yearFrom}–${yearTo}` : '2015–2024';

    const withoutYears = seg.replace(/\(?\s*\d{4}\s*[-–]\s*\d{4}\s*\)?/, '').trim();
    const parts = withoutYears.split(',').map((p) => p.trim());
    const makeModel = (parts[0] || 'Toyota Camry').split(/\s+/);
    const make = (makeModel[0] || 'Toyota').slice(0, 60);
    const model = (makeModel.slice(1).join(' ') || 'Camry').slice(0, 60);
    const engine = (parts[1] || 'All').slice(0, 60);

    return { make, model, years, yearFrom, yearTo, engine };
  });
}

export async function parsePartsSpreadsheet(
  file: File,
  existingProducts: SparePart[]
): Promise<ImportParseResult> {
  if (!file || file.size <= 0) {
    throw new Error('empty_file');
  }
  if (file.size > MAX_IMPORT_FILE_BYTES) {
    throw new Error('file_too_large');
  }

  const lowerName = (file.name || '').toLowerCase();
  const isCsv = lowerName.endsWith('.csv');
  const isXlsx = lowerName.endsWith('.xlsx');

  if (!isCsv && !isXlsx) {
    throw new Error('unsupported_file_type');
  }

  let matrix: unknown[][];
  if (isCsv) {
    matrix = parseCsvMatrix(await file.text());
  } else {
    const sheets = await readSheet(file);
    matrix = sheets as unknown[][];
  }

  if (!matrix || matrix.length < 2) {
    return {
      missingColumns: REQUIRED_COLUMNS,
      rows: [],
      duplicateSkusInFile: [],
      summary: { total: 0, validNew: 0, validUpdate: 0, errors: 0 },
    };
  }

  if (matrix.length - 1 > MAX_IMPORT_ROWS) {
    throw new Error('too_many_rows');
  }

  const headers = matrix[0]
    .map((cell) => (cell === null || cell === undefined ? '' : String(cell).trim()))
    .map((h) => (FORBIDDEN_RECORD_KEYS.has(h) ? '' : h));

  const firstRowHeaders = headers.filter(Boolean).map(normalizeHeader);
  const missingColumns: string[] = [];
  if (!firstRowHeaders.some((h) => h === 'sku' || h === 'productcode' || h === 'code')) {
    missingColumns.push('sku');
  }
  if (!firstRowHeaders.some((h) => h === 'oemnumber' || h === 'oem')) {
    missingColumns.push('oemNumber');
  }
  if (!firstRowHeaders.some((h) => h === 'manufacturer' || h === 'brand')) {
    missingColumns.push('manufacturer');
  }
  if (!firstRowHeaders.some((h) => h === 'namehy' || h === 'nameen' || h === 'nameru' || h === 'name')) {
    missingColumns.push('name_hy / name_en');
  }

  const rawRows: Map<string, string>[] = [];
  for (let rIdx = 1; rIdx < matrix.length; rIdx += 1) {
    const line = matrix[rIdx];
    if (!Array.isArray(line)) continue;
    const rowMap = new Map<string, string>();
    let hasValue = false;
    for (let cIdx = 0; cIdx < headers.length; cIdx += 1) {
      const header = headers[cIdx];
      if (!header) continue;
      const cellVal = line[cIdx];
      const textVal =
        cellVal === null || cellVal === undefined ? '' : String(cellVal).trim();
      if (textVal) hasValue = true;
      rowMap.set(header, textVal);
    }
    if (hasValue) {
      rawRows.push(rowMap);
    }
  }

  if (rawRows.length === 0) {
    return {
      missingColumns: REQUIRED_COLUMNS,
      rows: [],
      duplicateSkusInFile: [],
      summary: { total: 0, validNew: 0, validUpdate: 0, errors: 0 },
    };
  }

  const existingBySku = new Map<string, SparePart>();
  for (const p of existingProducts) {
    existingBySku.set(p.sku.trim().toUpperCase(), p);
  }

  const skuCounts = new Map<string, number>();
  for (const r of rawRows) {
    const sku = stripExportNeutralizerPrefix(getField(r, 'sku', 'product_code', 'code')).toUpperCase();
    if (sku) skuCounts.set(sku, (skuCounts.get(sku) || 0) + 1);
  }
  const duplicateSkusInFile = Array.from(skuCounts.entries())
    .filter(([, count]) => count > 1)
    .map(([sku]) => sku);

  const parsedRows: ParsedImportRow[] = rawRows.map((raw, idx) => {
    const rowNumber = idx + 2;
    const sku = stripExportNeutralizerPrefix(getField(raw, 'sku', 'product_code', 'code'));
    const oemNumber = stripExportNeutralizerPrefix(getField(raw, 'oemNumber', 'oem_number', 'oem'));
    const nameHy = stripExportNeutralizerPrefix(getField(raw, 'name_hy', 'nameHy', 'name'));
    const nameRu = stripExportNeutralizerPrefix(getField(raw, 'name_ru', 'nameRu', 'name'));
    const nameEn = stripExportNeutralizerPrefix(getField(raw, 'name_en', 'nameEn', 'name'));
    const manufacturer = stripExportNeutralizerPrefix(getField(raw, 'manufacturer', 'brand'));
    const categoryRaw = getField(raw, 'category');
    const gradeRaw = getField(raw, 'grade', 'type');
    const availabilityRaw = getField(raw, 'availability', 'status');
    const compatibilityRaw = stripExportNeutralizerPrefix(getField(raw, 'compatibility', 'fitment'));
    const crossRaw = stripExportNeutralizerPrefix(getField(raw, 'crossNumbers', 'cross_numbers', 'cross'));
    const descHy = stripExportNeutralizerPrefix(getField(raw, 'shortDescription_hy', 'description_hy', 'short_hy'));
    const descRu = stripExportNeutralizerPrefix(getField(raw, 'shortDescription_ru', 'description_ru', 'short_ru'));
    const descEn = stripExportNeutralizerPrefix(getField(raw, 'shortDescription_en', 'description_en', 'short_en'));
    const fullHy = stripExportNeutralizerPrefix(getField(raw, 'fullDescription_hy', 'full_hy'));
    const fullRu = stripExportNeutralizerPrefix(getField(raw, 'fullDescription_ru', 'full_ru'));
    const fullEn = stripExportNeutralizerPrefix(getField(raw, 'fullDescription_en', 'full_en'));
    const imagesRaw = getField(raw, 'images', 'image');

    const errors: string[] = [];
    if (!sku || sku.length < 2) errors.push('missing_sku');
    if (!oemNumber) errors.push('missing_oem');
    if (!manufacturer) errors.push('missing_manufacturer');
    if (!nameHy && !nameEn && !nameRu) errors.push('missing_name');
    if (
      UNSAFE_IMPORT_FORMULA_REGEX.test(sku) ||
      UNSAFE_IMPORT_FORMULA_REGEX.test(oemNumber) ||
      UNSAFE_IMPORT_FORMULA_REGEX.test(manufacturer)
    ) {
      errors.push('unsafe_formula_prefix');
    }
    if (sku && duplicateSkusInFile.includes(sku.toUpperCase())) {
      errors.push('duplicate_sku_in_file');
    }

    const parsedCat = parseCategory(categoryRaw || 'other');
    if (!parsedCat) errors.push('invalid_category');

    const parsedGrade = parseGrade(gradeRaw || 'aftermarket');
    if (!parsedGrade) errors.push('invalid_grade');

    const parsedAvail = parseAvailability(availabilityRaw || 'available');
    if (!parsedAvail) errors.push('invalid_availability');

    const category = parsedCat ?? 'other';
    const grade = parsedGrade ?? 'aftermarket';
    const availability = parsedAvail ?? 'available';

    const existingMatch = sku ? existingBySku.get(sku.toUpperCase()) : undefined;

    if (errors.length > 0) {
      return {
        rowNumber,
        sku,
        oemNumber,
        nameHy: nameHy || nameEn || nameRu,
        nameRu: nameRu || nameEn || nameHy,
        nameEn: nameEn || nameHy || nameRu,
        category,
        grade,
        manufacturer,
        availability,
        compatibilityRaw,
        action: 'error',
        errors,
      };
    }

    const fitment = parseCompatibility(compatibilityRaw);
    const images = imagesRaw
      .split(/[,|]/)
      .map((u) => u.trim())
      .filter((u) => isValidImageInput(u))
      .slice(0, 6);
    if (images.length === 0) {
      images.push(existingMatch?.images?.[0] || CATEGORY_IMAGES[category]);
    }

    const resolvedNameHy = (nameHy || nameEn || nameRu).slice(0, 180);
    const resolvedNameRu = (nameRu || nameEn || nameHy).slice(0, 180);
    const resolvedNameEn = (nameEn || nameHy || nameRu).slice(0, 180);

    const partId = existingMatch
      ? existingMatch.id
      : sanitizeProductId(`cm-${sku.toLowerCase()}`);

    const part: SparePart = {
      id: partId,
      sku: sku.slice(0, 64),
      oemNumber: oemNumber.slice(0, 64),
      crossNumbers: crossRaw
        ? crossRaw.split(/[,;|]/).map((s) => s.trim().slice(0, 64)).filter(Boolean).slice(0, 15)
        : existingMatch?.crossNumbers ?? [],
      name: { hy: resolvedNameHy, ru: resolvedNameRu, en: resolvedNameEn },
      shortDescription: {
        hy: (descHy || descEn || descRu || `${manufacturer} — ${resolvedNameHy}`).slice(0, 500),
        ru: (descRu || descEn || descHy || `${manufacturer} — ${resolvedNameRu}`).slice(0, 500),
        en: (descEn || descHy || descRu || `${manufacturer} — ${resolvedNameEn}`).slice(0, 500),
      },
      fullDescription: {
        hy: (fullHy || descHy || `${manufacturer} — ${resolvedNameHy}`).slice(0, 2500),
        ru: (fullRu || descRu || `${manufacturer} — ${resolvedNameRu}`).slice(0, 2500),
        en: (fullEn || descEn || `${manufacturer} — ${resolvedNameEn}`).slice(0, 2500),
      },
      category,
      grade,
      manufacturer: manufacturer.slice(0, 80),
      originCountry: existingMatch?.originCountry ?? {
        hy: manufacturer.slice(0, 100),
        ru: manufacturer.slice(0, 100),
        en: manufacturer.slice(0, 100),
      },
      warranty: existingMatch?.warranty ?? {
        hy: '12 ամիս',
        ru: '12 месяцев',
        en: '12 Months',
      },
      availability,
      images,
      fitment,
      specs: existingMatch?.specs ?? [
        {
          label: { hy: 'OEM կոդ', ru: 'OEM-номер', en: 'OEM Number' },
          value: { hy: oemNumber.slice(0, 240), ru: oemNumber.slice(0, 240), en: oemNumber.slice(0, 240) },
        },
      ],
      isFeatured: existingMatch?.isFeatured ?? false,
      isRecent: true,
      popularity: existingMatch?.popularity ?? 80,
    };

    return {
      rowNumber,
      sku,
      oemNumber,
      nameHy: resolvedNameHy,
      nameRu: resolvedNameRu,
      nameEn: resolvedNameEn,
      category,
      grade,
      manufacturer,
      availability,
      compatibilityRaw,
      action: existingMatch ? 'update' : 'create',
      errors: [],
      part,
      existingCreatedAt: existingMatch?.createdAt,
    };
  });

  return {
    missingColumns,
    rows: parsedRows,
    duplicateSkusInFile,
    summary: {
      total: parsedRows.length,
      validNew: parsedRows.filter((r) => r.action === 'create').length,
      validUpdate: parsedRows.filter((r) => r.action === 'update').length,
      errors: parsedRows.filter((r) => r.action === 'error').length,
    },
  };
}

const EXPORT_HEADERS = [
  'sku',
  'oemNumber',
  'crossNumbers',
  'name_hy',
  'name_ru',
  'name_en',
  'category',
  'grade',
  'manufacturer',
  'availability',
  'compatibility',
  'shortDescription_hy',
  'shortDescription_ru',
  'shortDescription_en',
  'fullDescription_hy',
  'fullDescription_ru',
  'fullDescription_en',
] as const;

function textCell(raw: unknown) {
  return {
    value: neutralizeSpreadsheetFormula(raw),
    type: String,
  };
}

export async function exportProductsToXlsx(
  products: SparePart[],
  filename = 'carmagic-catalog.xlsx'
): Promise<void> {
  const safeFileName = filename.replace(/[^a-zA-Z0-9._\-]/g, '_') || 'carmagic-catalog.xlsx';
  const sheetData: SheetData = [
    EXPORT_HEADERS.map((h) => ({
      value: h,
      type: String,
      fontWeight: 'bold' as const,
    })),
    ...products.map((p) => [
      textCell(p.sku),
      textCell(p.oemNumber),
      textCell((p.crossNumbers || []).join(', ')),
      textCell(p.name.hy),
      textCell(p.name.ru),
      textCell(p.name.en),
      textCell(p.category),
      textCell(p.grade),
      textCell(p.manufacturer),
      textCell(p.availability),
      textCell(
        (p.fitment || [])
          .map((f) => `${f.make} ${f.model} (${f.years}), ${f.engine}`)
          .join('; ')
      ),
      textCell(p.shortDescription.hy),
      textCell(p.shortDescription.ru),
      textCell(p.shortDescription.en),
      textCell(p.fullDescription.hy),
      textCell(p.fullDescription.ru),
      textCell(p.fullDescription.en),
    ]),
  ];

  await writeXlsxFile(sheetData, { sheet: 'CarMagic Catalog' }).toFile(safeFileName);
}

export async function downloadImportTemplateXlsx(): Promise<void> {
  const sheetData: SheetData = [
    EXPORT_HEADERS.map((h) => ({
      value: h,
      type: String,
      fontWeight: 'bold' as const,
    })),
    [
      textCell('CM-TOY-90915'),
      textCell('90915-YZZD4'),
      textCell('OX414D1, W712/83'),
      textCell('Շարժիչի յուղի զտիչ (Toyota Genuine)'),
      textCell('Масляный фильтр двигателя (Toyota Genuine)'),
      textCell('Engine Oil Filter (Toyota Genuine)'),
      textCell('filters'),
      textCell('oem'),
      textCell('Toyota Genuine'),
      textCell('available'),
      textCell('Toyota Camry (2018-2024), 2.5L; Toyota RAV4 (2019-2024), 2.5L'),
      textCell('Օրիգինալ յուղի զտիչ Toyota բենզինային շարժիչների համար։'),
      textCell('Оригинальный масляный фильтр для бензиновых двигателей Toyota.'),
      textCell('Genuine oil filter for Toyota petrol engines.'),
      textCell('Գործարանային յուղի զտիչ՝ նախատեսված պլանային տեխսպասարկման համար։'),
      textCell('Заводской фильтр для планового технического обслуживания.'),
      textCell('Factory-grade spin-on oil filter for scheduled maintenance.'),
    ],
  ];

  await writeXlsxFile(sheetData, { sheet: 'Template' }).toFile('carmagic-import-template.xlsx');
}
