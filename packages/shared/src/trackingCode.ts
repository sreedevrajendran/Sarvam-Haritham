export interface SubAreaEntry {
  code: string;
  name: string;
  name_ml: string;
}

export interface LocalBodyCodeConfig {
  slug: string;
  localBodyName: string;
  localBodyNameMl: string;
  localBodyCode: string;
  areas: SubAreaEntry[];
}

export const AREA_CODE_REGISTRY: LocalBodyCodeConfig[] = [
  {
    slug: 'chengannur-municipality',
    localBodyName: 'Chengannur Municipality',
    localBodyNameMl: 'ചെങ്ങന്നൂർ നഗരസഭ',
    localBodyCode: 'CGN',
    areas: [
      { code: 'TWN', name: 'Chengannur Town / Railway Jn', name_ml: 'ചെങ്ങന്നൂർ ടൗൺ' },
      { code: 'BTL', name: 'Bethel Junction', name_ml: 'ബഥേൽ ജംഗ്ഷൻ' },
      { code: 'MND', name: 'Mundancavu', name_ml: 'മുണ്ടൻകാവ്' },
      { code: 'IDV', name: 'Idavanadu', name_ml: 'ഇടവനാട്' },
      { code: 'ANG', name: 'Angadickal South', name_ml: 'അങ്ങാടിക്കൽ സൗത്ത്' },
    ],
  },
  {
    slug: 'ala-gp',
    localBodyName: 'Ala Grama Panchayat',
    localBodyNameMl: 'ആല ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'ALA',
    areas: [
      { code: 'ALA', name: 'Ala Center', name_ml: 'ആല സെന്റർ' },
      { code: 'PNK', name: 'Pennukkara', name_ml: 'പെണ്ണുക്കര' },
      { code: 'KLM', name: 'Kallimel', name_ml: 'കല്ലിമേൽ' },
      { code: 'NDP', name: 'Nedumprayar', name_ml: 'നെടുമ്പ്രയാർ' },
    ],
  },
  {
    slug: 'budhanoor-gp',
    localBodyName: 'Budhanoor Grama Panchayat',
    localBodyNameMl: 'ബുധനൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'BDN',
    areas: [
      { code: 'BDN', name: 'Budhanoor Center', name_ml: 'ബുധനൂർ സെന്റർ' },
      { code: 'ELM', name: 'Elanjimel', name_ml: 'ഇലഞ്ഞിമേൽ' },
      { code: 'KDP', name: 'Kadapra Border', name_ml: 'കടപ്ര ബോർഡർ' },
      { code: 'PLB', name: 'Puliyoor Border', name_ml: 'പുലിയൂർ ബോർഡർ' },
    ],
  },
  {
    slug: 'cheriyanad-gp',
    localBodyName: 'Cheriyanad Grama Panchayat',
    localBodyNameMl: 'ചെറിയനാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'CRN',
    areas: [
      { code: 'CRN', name: 'Cheriyanad Center', name_ml: 'ചെറിയനാട് സെന്റർ' },
      { code: 'KLD', name: 'Kollakadavu', name_ml: 'കൊല്ലകടവ്' },
      { code: 'MPR', name: 'Mampra', name_ml: 'മാമ്പ്ര' },
      { code: 'TRM', name: 'Thuruthimel', name_ml: 'തുരുത്തിമേൽ' },
    ],
  },
  {
    slug: 'ennakkad-gp',
    localBodyName: 'Ennakkad Grama Panchayat',
    localBodyNameMl: 'എണ്ണയ്ക്കാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'ENK',
    areas: [
      { code: 'ENK', name: 'Ennakkad Center', name_ml: 'എണ്ണയ്ക്കാട് സെന്റർ' },
      { code: 'ULN', name: 'Ulunthi', name_ml: 'ഉളുന്തി' },
      { code: 'GRM', name: 'Gramam', name_ml: 'ഗ്രാമം' },
      { code: 'KDN', name: 'Kadambanad North', name_ml: 'കടമ്പനാട് നോർത്ത്' },
    ],
  },
  {
    slug: 'kurattissery-gp',
    localBodyName: 'Kurattissery Grama Panchayat',
    localBodyNameMl: 'കുരട്ടിശ്ശേരി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KRS',
    areas: [
      { code: 'KRS', name: 'Kurattissery Center', name_ml: 'കുരട്ടിശ്ശേരി സെന്റർ' },
      { code: 'PVK', name: 'Pavukkara', name_ml: 'പാവുക്കര' },
      { code: 'MNW', name: 'Mannar West', name_ml: 'മാന്നാർ വെസ്റ്റ്' },
      { code: 'KTB', name: 'Kuttoor Border', name_ml: 'കുറ്റൂർ ബോർഡർ' },
    ],
  },
  {
    slug: 'mannar-gp',
    localBodyName: 'Mannar Grama Panchayat',
    localBodyNameMl: 'മാന്നാർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'MNR',
    areas: [
      { code: 'KTD', name: 'Kurattikadu', name_ml: 'കുരട്ടിക്കാട്' },
      { code: 'MNR', name: 'Mannar Town / Market', name_ml: 'മാന്നാർ ടൗൺ' },
      { code: 'KTP', name: 'Kuttamperoor', name_ml: 'കുട്ടമ്പേരൂർ' },
      { code: 'VLP', name: 'Valiyakulangara', name_ml: 'വലിയകുളങ്ങര' },
    ],
  },
  {
    slug: 'mulakuzha-gp',
    localBodyName: 'Mulakuzha Grama Panchayat',
    localBodyNameMl: 'മുളക്കുഴ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'MLK',
    areas: [
      { code: 'MLK', name: 'Mulakuzha Center', name_ml: 'മുളക്കുഴ സെന്റർ' },
      { code: 'PRL', name: 'Piralassery', name_ml: 'പിരളശ്ശേരി' },
      { code: 'KZN', name: 'Kozhencherry Road', name_ml: 'കോഴഞ്ചേരി റോഡ്' },
      { code: 'ARK', name: 'Areekkara', name_ml: 'അരീക്കര' },
    ],
  },
  {
    slug: 'pandanad-gp',
    localBodyName: 'Pandanad Grama Panchayat',
    localBodyNameMl: 'പാണ്ടനാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PDN',
    areas: [
      { code: 'PDN', name: 'Pandanad Center', name_ml: 'പാണ്ടനാട് സെന്റർ' },
      { code: 'PRY', name: 'Prayar', name_ml: 'പ്രയാർ' },
      { code: 'KZV', name: 'Keezhvanmazhy', name_ml: 'കീഴ്‌വന്മഴി' },
      { code: 'MTR', name: 'Mithramadom', name_ml: 'മിത്രമഠം' },
    ],
  },
  {
    slug: 'puliyoor-gp',
    localBodyName: 'Puliyoor Grama Panchayat',
    localBodyNameMl: 'പുലിയൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PLY',
    areas: [
      { code: 'PLY', name: 'Puliyoor Center', name_ml: 'പുലിയൂർ സെന്റർ' },
      { code: 'PLK', name: 'Puliyoor Kadavu', name_ml: 'പുലിയൂർ കടവ്' },
      { code: 'NDR', name: 'Neduvarancode', name_ml: 'നെടുവാരങ്കോട്' },
      { code: 'PRS', name: 'Perissery', name_ml: 'പേരിശ്ശേരി' },
    ],
  },
  {
    slug: 'thiruvanvandoor-gp',
    localBodyName: 'Thiruvanvandoor Grama Panchayat',
    localBodyNameMl: 'തിരുവൻവണ്ടൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'TVD',
    areas: [
      { code: 'TVD', name: 'Thiruvanvandoor Center', name_ml: 'തിരുവൻവണ്ടൂർ സെന്റർ' },
      { code: 'KLN', name: 'Kallissery', name_ml: 'കല്ലിശ്ശേരി' },
      { code: 'MZG', name: 'Mazhukeer', name_ml: 'മഴുക്കീർ' },
      { code: 'UMC', name: 'Ummanchira', name_ml: 'ഉമ്മൻചിറ' },
    ],
  },
  {
    slug: 'venmony-gp',
    localBodyName: 'Venmony Grama Panchayat',
    localBodyNameMl: 'വെണ്മണി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'VNM',
    areas: [
      { code: 'VNM', name: 'Venmony Center', name_ml: 'വെണ്മണി സെന്റർ' },
      { code: 'KLS', name: 'Kallisserry South', name_ml: 'കല്ലിശ്ശേരി സൗത്ത്' },
      { code: 'PNM', name: 'Punnathala', name_ml: 'പുന്നത്തല' },
      { code: 'CRK', name: 'Cherickal', name_ml: 'ചെരിക്കൽ' },
    ],
  },
];

export function getLocalBodyCodeConfig(slug: string): LocalBodyCodeConfig {
  return AREA_CODE_REGISTRY.find((c) => c.slug === slug) || AREA_CODE_REGISTRY[0];
}

export function detectSubAreaCode(localBodySlug: string, addressText?: string | null): string {
  const config = getLocalBodyCodeConfig(localBodySlug);
  if (addressText) {
    const lower = addressText.toLowerCase();
    const match = config.areas.find((a) =>
      a.name
        .toLowerCase()
        .split(/[\s/]+/)
        .some((word) => word.length >= 4 && lower.includes(word))
    );
    if (match) return match.code;
  }
  return config.areas[0].code;
}

/**
 * Generates structured case codes like `MNR-KTD001A`:
 * - MNR: 3-letter Local Body code (Mannar)
 * - KTD: 3-letter Sub-Area code (Kurattikadu)
 * - 001: 3-digit zero-padded case number (001..999)
 * - A: Series letter (A for 1..999, B for 1000..1998, etc.)
 */
export function formatTrackingCode(
  localBodyCode: string,
  areaCode: string,
  sequenceNumber: number
): string {
  const safeSeq = Math.max(1, Math.floor(sequenceNumber));
  const zeroIdx = safeSeq - 1;
  const seriesIndex = Math.floor(zeroIdx / 999);
  const caseNum = (zeroIdx % 999) + 1;
  const seriesLetter = String.fromCharCode(65 + (seriesIndex % 26));
  const paddedCase = String(caseNum).padStart(3, '0');
  return `${localBodyCode.toUpperCase()}-${areaCode.toUpperCase()}${paddedCase}${seriesLetter}`;
}
