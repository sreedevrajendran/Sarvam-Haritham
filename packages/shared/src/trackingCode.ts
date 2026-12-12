import { KERALA_DISTRICTS } from './keralaGeo';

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

export interface MasterDistrictCode {
  districtCode: string;
  districtName: string;
  districtNameMl: string;
  slug: string;
  isLive: boolean;
  taluks: Array<{
    talukCode: string;
    talukName: string;
    talukNameMl: string;
    slug: string;
    isLive: boolean;
    municipalities: Array<{ code: string; name: string; type: 'Corporation' | 'Municipality' }>;
  }>;
}

export const DISTRICT_CODES: Record<string, string> = {
  thiruvananthapuram: 'TVM',
  kollam: 'KLM',
  pathanamthitta: 'PTA',
  alappuzha: 'ALP',
  kottayam: 'KTM',
  idukki: 'IDK',
  ernakulam: 'EKM',
  thrissur: 'TSR',
  palakkad: 'PKD',
  malappuram: 'MPM',
  kozhikode: 'KKD',
  wayanad: 'WYD',
  kannur: 'KNR',
  kasaragod: 'KGD',
};

export const TALUK_CODES: Record<string, string> = {
  // Thiruvananthapuram
  'thiruvananthapuram-taluk': 'TVT',
  chirayinkeezhu: 'CRZ',
  neyyattinkara: 'NYT',
  nedumangad: 'NDM',
  varkala: 'VRK',
  kattakada: 'KTK',
  // Kollam
  'kollam-taluk': 'KLT',
  karunagappally: 'KGP',
  kunnathur: 'KNT',
  kottarakkara: 'KTR',
  pathanapuram: 'PTP',
  punalur: 'PNL',
  // Pathanamthitta
  adoor: 'ADR',
  kozhencherry: 'KZC',
  mallappally: 'MLP',
  ranni: 'RNN',
  thiruvalla: 'TVL',
  konni: 'KNI',
  // Alappuzha
  chengannur: 'CGN',
  ambalappuzha: 'AMP',
  cherthala: 'CTL',
  karthikappally: 'KTP',
  kuttanad: 'KTN',
  mavelikkara: 'MVK',
  // Kottayam
  'kottayam-taluk': 'KTT',
  changanassery: 'CGY',
  kanjirappally: 'KJP',
  meenachil: 'MNC',
  vaikom: 'VKM',
  // Idukki
  devikulam: 'DVK',
  peermade: 'PMD',
  thodupuzha: 'TDP',
  udumbanchola: 'UDC',
  'idukki-taluk': 'IDT',
  // Ernakulam
  aluva: 'ALV',
  kanayannur: 'KNY',
  kochi: 'KCH',
  kothamangalam: 'KTM',
  kunnathunad: 'KND',
  muvattupuzha: 'MVP',
  paravur: 'PRV',
  // Thrissur
  'thrissur-taluk': 'TST',
  chalakudy: 'CLD',
  chavakkad: 'CVK',
  kodungallur: 'KDG',
  kunnamkulam: 'KNK',
  mukundapuram: 'MKP',
  thalapilly: 'TLP',
  // Palakkad
  'palakkad-taluk': 'PKT',
  alathur: 'ALT',
  chittur: 'CTR',
  mannarkkad: 'MNK',
  ottappalam: 'OTP',
  pattambi: 'PTB',
  attappadi: 'ATP',
  // Malappuram
  eranad: 'ERN',
  kondotty: 'KDT',
  nilambur: 'NLB',
  perinthalmanna: 'PTM',
  ponnani: 'PNN',
  tirur: 'TRR',
  tirurangadi: 'TRG',
  // Kozhikode
  'kozhikode-taluk': 'KKT',
  koyilandy: 'KYL',
  thamarassery: 'TMS',
  vatakara: 'VTK',
  // Wayanad
  mananthavady: 'MNV',
  'sulthan-bathery': 'SBT',
  vythiri: 'VTR',
  // Kannur
  'kannur-taluk': 'KRT',
  iritty: 'IRT',
  payyanur: 'PYN',
  taliparamba: 'TLB',
  thalassery: 'TLS',
  // Kasaragod
  'kasaragod-taluk': 'KGT',
  hosdurg: 'HSD',
  manjeshwaram: 'MJS',
  vellarikundu: 'VLK',
};

const MUNICIPALITIES_BY_TALUK: Record<
  string,
  Array<{ code: string; name: string; type: 'Corporation' | 'Municipality' }>
> = {
  'thiruvananthapuram-taluk': [{ code: 'TVC', name: 'Thiruvananthapuram Corporation', type: 'Corporation' }],
  chirayinkeezhu: [{ code: 'ATG', name: 'Attingal Municipality', type: 'Municipality' }],
  neyyattinkara: [{ code: 'NYT', name: 'Neyyattinkara Municipality', type: 'Municipality' }],
  nedumangad: [{ code: 'NDM', name: 'Nedumangad Municipality', type: 'Municipality' }],
  varkala: [{ code: 'VRK', name: 'Varkala Municipality', type: 'Municipality' }],
  'kollam-taluk': [
    { code: 'KLC', name: 'Kollam Corporation', type: 'Corporation' },
    { code: 'PRV', name: 'Paravur Municipality', type: 'Municipality' },
  ],
  karunagappally: [{ code: 'KGP', name: 'Karunagappally Municipality', type: 'Municipality' }],
  kottarakkara: [{ code: 'KTR', name: 'Kottarakkara Municipality', type: 'Municipality' }],
  punalur: [{ code: 'PNL', name: 'Punalur Municipality', type: 'Municipality' }],
  adoor: [
    { code: 'ADR', name: 'Adoor Municipality', type: 'Municipality' },
    { code: 'PDM', name: 'Pandalam Municipality', type: 'Municipality' },
  ],
  kozhencherry: [{ code: 'PTA', name: 'Pathanamthitta Municipality', type: 'Municipality' }],
  thiruvalla: [{ code: 'TVL', name: 'Thiruvalla Municipality', type: 'Municipality' }],
  chengannur: [{ code: 'CGN', name: 'Chengannur Municipality', type: 'Municipality' }],
  ambalappuzha: [{ code: 'ALP', name: 'Alappuzha Municipality', type: 'Municipality' }],
  cherthala: [{ code: 'CTL', name: 'Cherthala Municipality', type: 'Municipality' }],
  karthikappally: [
    { code: 'KYM', name: 'Kayamkulam Municipality', type: 'Municipality' },
    { code: 'HRP', name: 'Haripad Municipality', type: 'Municipality' },
  ],
  mavelikkara: [{ code: 'MVK', name: 'Mavelikkara Municipality', type: 'Municipality' }],
  'kottayam-taluk': [{ code: 'KTM', name: 'Kottayam Municipality', type: 'Municipality' }],
  changanassery: [{ code: 'CGY', name: 'Changanassery Municipality', type: 'Municipality' }],
  kanjirappally: [{ code: 'ERT', name: 'Erattupetta Municipality', type: 'Municipality' }],
  meenachil: [{ code: 'PLA', name: 'Pala Municipality', type: 'Municipality' }],
  vaikom: [{ code: 'VKM', name: 'Vaikom Municipality', type: 'Municipality' }],
  thodupuzha: [{ code: 'TDP', name: 'Thodupuzha Municipality', type: 'Municipality' }],
  udumbanchola: [{ code: 'KTP', name: 'Kattappana Municipality', type: 'Municipality' }],
  aluva: [
    { code: 'ALV', name: 'Aluva Municipality', type: 'Municipality' },
    { code: 'ANG', name: 'Angamaly Municipality', type: 'Municipality' },
  ],
  kanayannur: [
    { code: 'KCC', name: 'Kochi Corporation', type: 'Corporation' },
    { code: 'TRP', name: 'Thrippunithura Municipality', type: 'Municipality' },
    { code: 'TRK', name: 'Thrikkakara Municipality', type: 'Municipality' },
    { code: 'MRD', name: 'Maradu Municipality', type: 'Municipality' },
    { code: 'KMS', name: 'Kalamassery Municipality', type: 'Municipality' },
  ],
  kochi: [{ code: 'KCC', name: 'Kochi Corporation (West)', type: 'Corporation' }],
  kothamangalam: [{ code: 'KMG', name: 'Kothamangalam Municipality', type: 'Municipality' }],
  kunnathunad: [{ code: 'PRB', name: 'Perumbavoor Municipality', type: 'Municipality' }],
  muvattupuzha: [{ code: 'MVP', name: 'Muvattupuzha Municipality', type: 'Municipality' }],
  paravur: [
    { code: 'NPR', name: 'North Paravur Municipality', type: 'Municipality' },
    { code: 'ELR', name: 'Eloor Municipality', type: 'Municipality' },
  ],
  'thrissur-taluk': [{ code: 'TSC', name: 'Thrissur Corporation', type: 'Corporation' }],
  chalakudy: [{ code: 'CLD', name: 'Chalakudy Municipality', type: 'Municipality' }],
  chavakkad: [
    { code: 'CVK', name: 'Chavakkad Municipality', type: 'Municipality' },
    { code: 'GVR', name: 'Guruvayur Municipality', type: 'Municipality' },
  ],
  kodungallur: [{ code: 'KDG', name: 'Kodungallur Municipality', type: 'Municipality' }],
  kunnamkulam: [{ code: 'KNK', name: 'Kunnamkulam Municipality', type: 'Municipality' }],
  mukundapuram: [{ code: 'IJK', name: 'Irinjalakuda Municipality', type: 'Municipality' }],
  thalapilly: [{ code: 'WDK', name: 'Wadakkanchery Municipality', type: 'Municipality' }],
  'palakkad-taluk': [{ code: 'PKD', name: 'Palakkad Municipality', type: 'Municipality' }],
  chittur: [{ code: 'CTR', name: 'Chittur-Thathamangalam Municipality', type: 'Municipality' }],
  mannarkkad: [{ code: 'MNK', name: 'Mannarkkad Municipality', type: 'Municipality' }],
  ottappalam: [
    { code: 'OTP', name: 'Ottappalam Municipality', type: 'Municipality' },
    { code: 'SRR', name: 'Shoranur Municipality', type: 'Municipality' },
  ],
  pattambi: [
    { code: 'PTB', name: 'Pattambi Municipality', type: 'Municipality' },
    { code: 'CRP', name: 'Cherpulassery Municipality', type: 'Municipality' },
  ],
  eranad: [
    { code: 'MJR', name: 'Manjeri Municipality', type: 'Municipality' },
    { code: 'MLP', name: 'Malappuram Municipality', type: 'Municipality' },
  ],
  kondotty: [{ code: 'KDT', name: 'Kondotty Municipality', type: 'Municipality' }],
  nilambur: [{ code: 'NLB', name: 'Nilambur Municipality', type: 'Municipality' }],
  perinthalmanna: [{ code: 'PTM', name: 'Perinthalmanna Municipality', type: 'Municipality' }],
  ponnani: [
    { code: 'PNN', name: 'Ponnani Municipality', type: 'Municipality' },
    { code: 'VLN', name: 'Valanchery Municipality', type: 'Municipality' },
  ],
  tirur: [
    { code: 'TRR', name: 'Tirur Municipality', type: 'Municipality' },
    { code: 'KTK', name: 'Kottakkal Municipality', type: 'Municipality' },
    { code: 'TNR', name: 'Tanur Municipality', type: 'Municipality' },
  ],
  tirurangadi: [
    { code: 'TRG', name: 'Tirurangadi Municipality', type: 'Municipality' },
    { code: 'PRP', name: 'Parappanangadi Municipality', type: 'Municipality' },
  ],
  'kozhikode-taluk': [
    { code: 'KKC', name: 'Kozhikode Corporation', type: 'Corporation' },
    { code: 'FRK', name: 'Feroke Municipality', type: 'Municipality' },
    { code: 'RMN', name: 'Ramanattukara Municipality', type: 'Municipality' },
  ],
  koyilandy: [
    { code: 'KYL', name: 'Koyilandy Municipality', type: 'Municipality' },
    { code: 'PYL', name: 'Payyoli Municipality', type: 'Municipality' },
  ],
  thamarassery: [
    { code: 'KDL', name: 'Koduvally Municipality', type: 'Municipality' },
    { code: 'MKM', name: 'Mukkam Municipality', type: 'Municipality' },
  ],
  vatakara: [{ code: 'VTK', name: 'Vatakara Municipality', type: 'Municipality' }],
  mananthavady: [{ code: 'MNV', name: 'Mananthavady Municipality', type: 'Municipality' }],
  'sulthan-bathery': [{ code: 'SBT', name: 'Sulthan Bathery Municipality', type: 'Municipality' }],
  vythiri: [{ code: 'KLP', name: 'Kalpetta Municipality', type: 'Municipality' }],
  'kannur-taluk': [
    { code: 'KNC', name: 'Kannur Corporation', type: 'Corporation' },
    { code: 'ANT', name: 'Anthoor Municipality', type: 'Municipality' },
  ],
  iritty: [
    { code: 'IRT', name: 'Iritty Municipality', type: 'Municipality' },
    { code: 'MTN', name: 'Mattannur Municipality', type: 'Municipality' },
  ],
  payyanur: [{ code: 'PYN', name: 'Payyanur Municipality', type: 'Municipality' }],
  taliparamba: [
    { code: 'TLB', name: 'Taliparamba Municipality', type: 'Municipality' },
    { code: 'SRK', name: 'Sreekandapuram Municipality', type: 'Municipality' },
  ],
  thalassery: [
    { code: 'TLS', name: 'Thalassery Municipality', type: 'Municipality' },
    { code: 'KTP', name: 'Koothuparamba Municipality', type: 'Municipality' },
    { code: 'PNR', name: 'Panoor Municipality', type: 'Municipality' },
  ],
  'kasaragod-taluk': [{ code: 'KGD', name: 'Kasaragod Municipality', type: 'Municipality' }],
  hosdurg: [
    { code: 'KHG', name: 'Kanhangad Municipality', type: 'Municipality' },
    { code: 'NLS', name: 'Nileshwaram Municipality', type: 'Municipality' },
  ],
};

export const KERALA_MASTER_CODES: MasterDistrictCode[] = KERALA_DISTRICTS.map((d) => ({
  districtCode: DISTRICT_CODES[d.slug] || d.slug.slice(0, 3).toUpperCase(),
  districtName: d.name,
  districtNameMl: d.name_ml,
  slug: d.slug,
  isLive: d.is_live,
  taluks: d.taluks.map((t) => ({
    talukCode: TALUK_CODES[t.slug] || t.slug.slice(0, 3).toUpperCase(),
    talukName: t.name,
    talukNameMl: t.name_ml,
    slug: t.slug,
    isLive: t.is_live,
    municipalities: MUNICIPALITIES_BY_TALUK[t.slug] || [],
  })),
}));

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

export function parseTrackingCodeSequence(code: string): number {
  const m = code.match(/(\d{3})([A-Z])$/);
  if (!m) return 0;
  const num = parseInt(m[1], 10);
  const seriesIdx = m[2].charCodeAt(0) - 65;
  return seriesIdx * 999 + num;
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
