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

export const TALUK_SUBAREAS: Record<string, Array<{ code: string; name: string }>> = {
  // Thiruvananthapuram
  'thiruvananthapuram-taluk': [
    { code: 'TMP', name: 'Thampanoor' },
    { code: 'KZK', name: 'Kazhakkoottam' },
    { code: 'KVL', name: 'Kovalam' },
    { code: 'PTM', name: 'Pattom' },
  ],
  chirayinkeezhu: [
    { code: 'ATG', name: 'Attingal' },
    { code: 'CRZ', name: 'Chirayinkeezhu' },
    { code: 'KDK', name: 'Kadakkavoor' },
    { code: 'VKM', name: 'Vakkom' },
  ],
  neyyattinkara: [
    { code: 'NYT', name: 'Neyyattinkara' },
    { code: 'PRS', name: 'Parassala' },
    { code: 'BLR', name: 'Balaramapuram' },
    { code: 'VZN', name: 'Vizhinjam' },
  ],
  nedumangad: [
    { code: 'NDM', name: 'Nedumangad' },
    { code: 'VRD', name: 'Vithura' },
    { code: 'ARY', name: 'Aryanad' },
    { code: 'PLK', name: 'Palode' },
  ],
  varkala: [
    { code: 'VRK', name: 'Varkala' },
    { code: 'SVN', name: 'Sivagiri' },
    { code: 'EDV', name: 'Edava' },
    { code: 'KLM', name: 'Kilimanoor' },
  ],
  kattakada: [
    { code: 'KTK', name: 'Kattakada' },
    { code: 'MLY', name: 'Malayinkeezh' },
    { code: 'VLR', name: 'Vellarada' },
    { code: 'PRG', name: 'Poovachal' },
  ],
  // Kollam
  'kollam-taluk': [
    { code: 'CNE', name: 'Chinnakada' },
    { code: 'KND', name: 'Kundara' },
    { code: 'PRV', name: 'Paravur' },
    { code: 'CHV', name: 'Chavara' },
  ],
  karunagappally: [
    { code: 'KGP', name: 'Karunagappally' },
    { code: 'OCH', name: 'Oachira' },
    { code: 'KLS', name: 'Kulasekharapuram' },
    { code: 'TDV', name: 'Thazhava' },
  ],
  kunnathur: [
    { code: 'KNT', name: 'Kunnathur' },
    { code: 'SHT', name: 'Sasthamkotta' },
    { code: 'BHR', name: 'Bharanikkavu' },
    { code: 'MYG', name: 'Mynagappally' },
  ],
  kottarakkara: [
    { code: 'KTR', name: 'Kottarakkara' },
    { code: 'CDK', name: 'Chadayamangalam' },
    { code: 'EZK', name: 'Ezhukone' },
    { code: 'VLC', name: 'Veliyam' },
  ],
  pathanapuram: [
    { code: 'PTP', name: 'Pathanapuram' },
    { code: 'KLR', name: 'Kunnicode' },
    { code: 'PRL', name: 'Pattazhy' },
    { code: 'TLV', name: 'Thalavoor' },
  ],
  punalur: [
    { code: 'PNL', name: 'Punalur' },
    { code: 'ACL', name: 'Anchal' },
    { code: 'KLT', name: 'Kulathupuzha' },
    { code: 'TML', name: 'Thenmala' },
  ],
  // Pathanamthitta
  adoor: [
    { code: 'ADR', name: 'Adoor' },
    { code: 'PDM', name: 'Pandalam' },
    { code: 'KDM', name: 'Kadampanad' },
    { code: 'EZH', name: 'Ezhamkulam' },
  ],
  kozhencherry: [
    { code: 'PTA', name: 'Pathanamthitta' },
    { code: 'KZC', name: 'Kozhencherry' },
    { code: 'ARM', name: 'Aranmula' },
    { code: 'ELN', name: 'Elanthoor' },
  ],
  mallappally: [
    { code: 'MLP', name: 'Mallappally' },
    { code: 'KTG', name: 'Kottangal' },
    { code: 'EZM', name: 'Ezhumattoor' },
    { code: 'KNM', name: 'Kunnamthanam' },
  ],
  ranni: [
    { code: 'RNN', name: 'Ranni' },
    { code: 'VDK', name: 'Vadasserikkara' },
    { code: 'PRN', name: 'Perunad' },
    { code: 'ANG', name: 'Angadi' },
  ],
  thiruvalla: [
    { code: 'TVL', name: 'Thiruvalla' },
    { code: 'KMB', name: 'Kumbanad' },
    { code: 'KPR', name: 'Kadapra' },
    { code: 'NRM', name: 'Niranam' },
  ],
  konni: [
    { code: 'KNI', name: 'Konni' },
    { code: 'MLY', name: 'Malayalapuzha' },
    { code: 'PRG', name: 'Pramadom' },
    { code: 'TNZ', name: 'Thannithodu' },
  ],
  // Alappuzha
  chengannur: [
    { code: 'KTD', name: 'Kurattikadu (Mannar)' },
    { code: 'TWN', name: 'Chengannur Town' },
    { code: 'MLK', name: 'Mulakuzha' },
    { code: 'PDN', name: 'Pandanad' },
    { code: 'VNM', name: 'Venmony' },
  ],
  ambalappuzha: [
    { code: 'ALP', name: 'Alappuzha Town' },
    { code: 'AMP', name: 'Ambalappuzha' },
    { code: 'PKD', name: 'Punnapra' },
    { code: 'MRK', name: 'Mararikulam' },
  ],
  cherthala: [
    { code: 'CTL', name: 'Cherthala' },
    { code: 'ARO', name: 'Aroor' },
    { code: 'PTC', name: 'Pattanakkad' },
    { code: 'KUT', name: 'Kuthiathode' },
  ],
  karthikappally: [
    { code: 'KYM', name: 'Kayamkulam' },
    { code: 'HRP', name: 'Haripad' },
    { code: 'KRG', name: 'Karthikappally' },
    { code: 'KDM', name: 'Kandalloor' },
  ],
  kuttanad: [
    { code: 'MKT', name: 'Mankombu' },
    { code: 'EDV', name: 'Edathua' },
    { code: 'RMP', name: 'Ramankary' },
    { code: 'CMK', name: 'Champakulam' },
  ],
  mavelikkara: [
    { code: 'MVK', name: 'Mavelikkara' },
    { code: 'CHR', name: 'Charummoodu' },
    { code: 'NRA', name: 'Nooranad' },
    { code: 'TLK', name: 'Thazhakara' },
  ],
  // Kottayam
  'kottayam-taluk': [
    { code: 'KTM', name: 'Kottayam Town' },
    { code: 'ETR', name: 'Ettumanoor' },
    { code: 'KMR', name: 'Kumarakom' },
    { code: 'PMD', name: 'Pampady' },
  ],
  changanassery: [
    { code: 'CGY', name: 'Changanassery' },
    { code: 'KRK', name: 'Karukachal' },
    { code: 'VKZ', name: 'Vakathanam' },
    { code: 'MDM', name: 'Madappally' },
  ],
  kanjirappally: [
    { code: 'KJP', name: 'Kanjirappally' },
    { code: 'ERT', name: 'Erattupetta' },
    { code: 'PND', name: 'Ponkunnam' },
    { code: 'MND', name: 'Mundakayam' },
  ],
  meenachil: [
    { code: 'PLA', name: 'Pala' },
    { code: 'BDG', name: 'Bharananganam' },
    { code: 'KDR', name: 'Kidangoor' },
    { code: 'RMP', name: 'Ramapuram' },
  ],
  vaikom: [
    { code: 'VKM', name: 'Vaikom' },
    { code: 'KDT', name: 'Kaduthuruthy' },
    { code: 'TLV', name: 'Thalayolaparambu' },
    { code: 'TVR', name: 'TV Puram' },
  ],
  // Idukki
  devikulam: [
    { code: 'MNR', name: 'Munnar' },
    { code: 'DVK', name: 'Devikulam' },
    { code: 'ADM', name: 'Adimali' },
    { code: 'MRY', name: 'Marayoor' },
  ],
  peermade: [
    { code: 'PMD', name: 'Peermade' },
    { code: 'KML', name: 'Kumily' },
    { code: 'VND', name: 'Vandiperiyar' },
    { code: 'ELP', name: 'Elappara' },
  ],
  thodupuzha: [
    { code: 'TDP', name: 'Thodupuzha' },
    { code: 'MLM', name: 'Moolamattom' },
    { code: 'KRM', name: 'Karimannoor' },
    { code: 'VZK', name: 'Vazhakulam' },
  ],
  udumbanchola: [
    { code: 'KTP', name: 'Kattappana' },
    { code: 'NDK', name: 'Nedumkandam' },
    { code: 'RJN', name: 'Rajakkad' },
    { code: 'VND', name: 'Vandanmedu' },
  ],
  'idukki-taluk': [
    { code: 'CRT', name: 'Cheruthoni' },
    { code: 'PNV', name: 'Painavu' },
    { code: 'MRK', name: 'Murickassery' },
    { code: 'KMP', name: 'Kamakshy' },
  ],
  // Ernakulam
  aluva: [
    { code: 'ALV', name: 'Aluva' },
    { code: 'ANG', name: 'Angamaly' },
    { code: 'NDM', name: 'Nedumbassery' },
    { code: 'KLD', name: 'Kalady' },
  ],
  kanayannur: [
    { code: 'ERN', name: 'Ernakulam South' },
    { code: 'EDP', name: 'Edappally' },
    { code: 'TRP', name: 'Thrippunithura' },
    { code: 'KKD', name: 'Kakkanad' },
  ],
  kochi: [
    { code: 'FTK', name: 'Fort Kochi' },
    { code: 'MTC', name: 'Mattancherry' },
    { code: 'VYP', name: 'Vypin' },
    { code: 'PLR', name: 'Palluruthy' },
  ],
  kothamangalam: [
    { code: 'KMG', name: 'Kothamangalam' },
    { code: 'NLZ', name: 'Nellimattom' },
    { code: 'OTH', name: 'Oonnukal' },
    { code: 'KRM', name: 'Keerampara' },
  ],
  kunnathunad: [
    { code: 'PRB', name: 'Perumbavoor' },
    { code: 'KLC', name: 'Kolenchery' },
    { code: 'PTG', name: 'Pattimattom' },
    { code: 'KZN', name: 'Kizhakkambalam' },
  ],
  muvattupuzha: [
    { code: 'MVP', name: 'Muvattupuzha' },
    { code: 'PRV', name: 'Piravom' },
    { code: 'KTD', name: 'Koothattukulam' },
    { code: 'VZK', name: 'Vazhakulam' },
  ],
  paravur: [
    { code: 'NPR', name: 'North Paravur' },
    { code: 'ELR', name: 'Eloor' },
    { code: 'VRP', name: 'Varapuzha' },
    { code: 'CND', name: 'Chendamangalam' },
  ],
  // Thrissur
  'thrissur-taluk': [
    { code: 'SWJ', name: 'Swaraj Round' },
    { code: 'OLR', name: 'Ollur' },
    { code: 'MNT', name: 'Mannuthy' },
    { code: 'PRL', name: 'Puranattukara' },
  ],
  chalakudy: [
    { code: 'CLD', name: 'Chalakudy' },
    { code: 'KRT', name: 'Koratty' },
    { code: 'MLL', name: 'Mala' },
    { code: 'ATR', name: 'Athirappilly' },
  ],
  chavakkad: [
    { code: 'CVK', name: 'Chavakkad' },
    { code: 'GVR', name: 'Guruvayur' },
    { code: 'PVD', name: 'Pavaratty' },
    { code: 'BLG', name: 'Blangad' },
  ],
  kodungallur: [
    { code: 'KDG', name: 'Kodungallur' },
    { code: 'MTK', name: 'Mathilakam' },
    { code: 'SNK', name: 'Sringapuram' },
    { code: 'AZK', name: 'Azhikode' },
  ],
  kunnamkulam: [
    { code: 'KNK', name: 'Kunnamkulam' },
    { code: 'KCV', name: 'Kechery' },
    { code: 'PRK', name: 'Porkulam' },
    { code: 'CHV', name: 'Chowannur' },
  ],
  mukundapuram: [
    { code: 'IJK', name: 'Irinjalakuda' },
    { code: 'PDK', name: 'Pudukkad' },
    { code: 'KDL', name: 'Kodakara' },
    { code: 'MRM', name: 'Muriyad' },
  ],
  thalapilly: [
    { code: 'WDK', name: 'Wadakkanchery' },
    { code: 'CLG', name: 'Chelakkara' },
    { code: 'PZN', name: 'Pazhayannur' },
    { code: 'TRM', name: 'Thiruvilwamala' },
  ],
  // Palakkad
  'palakkad-taluk': [
    { code: 'PKD', name: 'Palakkad Town' },
    { code: 'OLV', name: 'Olavakkode' },
    { code: 'KLT', name: 'Kalpathy' },
    { code: 'MLP', name: 'Malampuzha' },
  ],
  alathur: [
    { code: 'ALT', name: 'Alathur' },
    { code: 'VDK', name: 'Vadakkencherry' },
    { code: 'KZJ', name: 'Kizhakkencherry' },
    { code: 'MYP', name: 'Mangalam Dam' },
  ],
  chittur: [
    { code: 'CTR', name: 'Chittur' },
    { code: 'KLG', name: 'Kollengode' },
    { code: 'NMR', name: 'Nemmara' },
    { code: 'KZN', name: 'Kozhinjampara' },
  ],
  mannarkkad: [
    { code: 'MNK', name: 'Mannarkkad' },
    { code: 'KMR', name: 'Kumaramputhur' },
    { code: 'KNG', name: 'Kongad' },
    { code: 'SLV', name: 'Silent Valley Gate' },
  ],
  ottappalam: [
    { code: 'OTP', name: 'Ottappalam' },
    { code: 'SRR', name: 'Shoranur' },
    { code: 'LKD', name: 'Lakkidi' },
    { code: 'VNM', name: 'Vaniyamkulam' },
  ],
  pattambi: [
    { code: 'PTB', name: 'Pattambi' },
    { code: 'CRP', name: 'Cherpulassery' },
    { code: 'TRP', name: 'Thrithala' },
    { code: 'KPL', name: 'Koppam' },
  ],
  attappadi: [
    { code: 'AGL', name: 'Agali' },
    { code: 'SHL', name: 'Sholayur' },
    { code: 'PDP', name: 'Pudur' },
    { code: 'ANK', name: 'Anakkatti' },
  ],
  // Malappuram
  eranad: [
    { code: 'MJR', name: 'Manjeri' },
    { code: 'MLP', name: 'Malappuram' },
    { code: 'ARV', name: 'Areekode' },
    { code: 'PDK', name: 'Pandikkad' },
  ],
  kondotty: [
    { code: 'KDT', name: 'Kondotty' },
    { code: 'KPR', name: 'Karipur Airport' },
    { code: 'PLK', name: 'Pulikkal' },
    { code: 'VZM', name: 'Vazhayoor' },
  ],
  nilambur: [
    { code: 'NLB', name: 'Nilambur' },
    { code: 'WND', name: 'Wandoor' },
    { code: 'EDK', name: 'Edakkara' },
    { code: 'KLK', name: 'Kalikavu' },
  ],
  perinthalmanna: [
    { code: 'PTM', name: 'Perinthalmanna' },
    { code: 'MLT', name: 'Melattur' },
    { code: 'MKR', name: 'Mankada' },
    { code: 'ANG', name: 'Angadipuram' },
  ],
  ponnani: [
    { code: 'PNN', name: 'Ponnani' },
    { code: 'VLN', name: 'Valanchery' },
    { code: 'EDP', name: 'Edappal' },
    { code: 'MRN', name: 'Maranchery' },
  ],
  tirur: [
    { code: 'TRR', name: 'Tirur' },
    { code: 'KTK', name: 'Kottakkal' },
    { code: 'TNR', name: 'Tanur' },
    { code: 'TPV', name: 'Tirunavaya' },
  ],
  tirurangadi: [
    { code: 'TRG', name: 'Tirurangadi' },
    { code: 'PRP', name: 'Parappanangadi' },
    { code: 'VGR', name: 'Vengara' },
    { code: 'CLD', name: 'Chelembra' },
  ],
  // Kozhikode
  'kozhikode-taluk': [
    { code: 'SMR', name: 'SM Street / Kozhikode' },
    { code: 'BYP', name: 'Beypore' },
    { code: 'FRK', name: 'Feroke' },
    { code: 'KNR', name: 'Kunnamangalam' },
  ],
  koyilandy: [
    { code: 'KYL', name: 'Koyilandy' },
    { code: 'PYL', name: 'Payyoli' },
    { code: 'BLR', name: 'Balussery' },
    { code: 'PRB', name: 'Perambra' },
  ],
  thamarassery: [
    { code: 'TMS', name: 'Thamarassery' },
    { code: 'KDL', name: 'Koduvally' },
    { code: 'MKM', name: 'Mukkam' },
    { code: 'ODN', name: 'Omassery' },
  ],
  vatakara: [
    { code: 'VTK', name: 'Vatakara' },
    { code: 'NDM', name: 'Nadapuram' },
    { code: 'KTY', name: 'Kuttiady' },
    { code: 'ORC', name: 'Orkkatteri' },
  ],
  // Wayanad
  mananthavady: [
    { code: 'MNV', name: 'Mananthavady' },
    { code: 'PRY', name: 'Panamaram' },
    { code: 'TRN', name: 'Thirunelli' },
    { code: 'VLM', name: 'Vellamunda' },
  ],
  'sulthan-bathery': [
    { code: 'SBT', name: 'Sulthan Bathery' },
    { code: 'MLP', name: 'Meenangadi' },
    { code: 'PLP', name: 'Pulpally' },
    { code: 'AMB', name: 'Ambalavayal' },
  ],
  vythiri: [
    { code: 'KLP', name: 'Kalpetta' },
    { code: 'VTR', name: 'Vythiri' },
    { code: 'MPD', name: 'Meppadi' },
    { code: 'PDG', name: 'Padinharathara' },
  ],
  // Kannur
  'kannur-taluk': [
    { code: 'KNR', name: 'Kannur Town' },
    { code: 'ANT', name: 'Anthoor' },
    { code: 'AZK', name: 'Azhikode' },
    { code: 'CHK', name: 'Chakkarakkal' },
  ],
  iritty: [
    { code: 'IRT', name: 'Iritty' },
    { code: 'MTN', name: 'Mattannur' },
    { code: 'PRV', name: 'Peravoor' },
    { code: 'ULK', name: 'Ulikkal' },
  ],
  payyanur: [
    { code: 'PYN', name: 'Payyanur' },
    { code: 'PRG', name: 'Peringome' },
    { code: 'KRN', name: 'Karivellur' },
    { code: 'RMT', name: 'Ramanthali' },
  ],
  taliparamba: [
    { code: 'TLB', name: 'Taliparamba' },
    { code: 'SRK', name: 'Sreekandapuram' },
    { code: 'ALR', name: 'Alakode' },
    { code: 'PRY', name: 'Pariyaram' },
  ],
  thalassery: [
    { code: 'TLS', name: 'Thalassery' },
    { code: 'KTP', name: 'Koothuparamba' },
    { code: 'PNR', name: 'Panoor' },
    { code: 'DRM', name: 'Dharmadam' },
  ],
  // Kasaragod
  'kasaragod-taluk': [
    { code: 'KGD', name: 'Kasaragod Town' },
    { code: 'CMN', name: 'Chemnad' },
    { code: 'BDK', name: 'Badiadka' },
    { code: 'KMB', name: 'Kumbala' },
  ],
  hosdurg: [
    { code: 'KHG', name: 'Kanhangad' },
    { code: 'NLS', name: 'Nileshwaram' },
    { code: 'TRK', name: 'Trikaripur' },
    { code: 'BKL', name: 'Bekal' },
  ],
  manjeshwaram: [
    { code: 'MJS', name: 'Manjeshwaram' },
    { code: 'UPL', name: 'Uppala' },
    { code: 'PVL', name: 'Paivalike' },
    { code: 'ENK', name: 'Enmakaje' },
  ],
  vellarikundu: [
    { code: 'VLK', name: 'Vellarikundu' },
    { code: 'BLR', name: 'Balal' },
    { code: 'KDN', name: 'Kodom Belur' },
    { code: 'PNT', name: 'Panathady' },
  ],
};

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
  // Karthikappally Taluk (18 Live Local Bodies)
  {
    slug: 'haripad-municipality',
    localBodyName: 'Haripad Municipality',
    localBodyNameMl: 'ഹരിപ്പാട് നഗരസഭ',
    localBodyCode: 'HPD',
    areas: [
      { code: 'HPD', name: 'Haripad Town', name_ml: 'ഹരിപ്പാട് ടൗൺ' },
      { code: 'NDK', name: 'Nangiarkulangara', name_ml: 'നങ്ങ്യാർകുളങ്ങര' },
      { code: 'DND', name: 'Danapadi', name_ml: 'ദാനപ്പടി' },
      { code: 'PYD', name: 'Payipad', name_ml: 'പായിപ്പാട്' },
    ],
  },
  {
    slug: 'kayamkulam-municipality',
    localBodyName: 'Kayamkulam Municipality',
    localBodyNameMl: 'കായംകുളം നഗരസഭ',
    localBodyCode: 'KYM',
    areas: [
      { code: 'KYM', name: 'Kayamkulam Town', name_ml: 'കായംകുളം ടൗൺ' },
      { code: 'ONK', name: 'Oachira / NH66', name_ml: 'ഓച്ചിറ / NH66' },
      { code: 'PRG', name: 'Pullukulangara', name_ml: 'പുല്ലുകുളങ്ങര' },
      { code: 'KRM', name: 'Kareelakulangara', name_ml: 'കരീലക്കുളങ്ങര' },
    ],
  },
  {
    slug: 'arattupuzha-gp',
    localBodyName: 'Arattupuzha Grama Panchayat',
    localBodyNameMl: 'ആറാട്ടുപുഴ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'ARP',
    areas: [
      { code: 'ARP', name: 'Arattupuzha Center', name_ml: 'ആറാട്ടുപുഴ സെന്റർ' },
      { code: 'VLY', name: 'Valiyazheekkal', name_ml: 'വലിയഴീക്കൽ' },
      { code: 'PRK', name: 'Perumpally', name_ml: 'പെരുമ്പള്ളി' },
    ],
  },
  {
    slug: 'cheppad-gp',
    localBodyName: 'Cheppad Grama Panchayat',
    localBodyNameMl: 'ചേപ്പാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'CPD',
    areas: [
      { code: 'CPD', name: 'Cheppad Center', name_ml: 'ചേപ്പാട് സെന്റർ' },
      { code: 'EVR', name: 'Evoor', name_ml: 'ഏവൂർ' },
      { code: 'KND', name: 'Kanichanalloor', name_ml: 'കണിച്ചനല്ലൂർ' },
    ],
  },
  {
    slug: 'cheruthana-gp',
    localBodyName: 'Cheruthana Grama Panchayat',
    localBodyNameMl: 'ചെറുതന ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'CRT',
    areas: [
      { code: 'CRT', name: 'Cheruthana Center', name_ml: 'ചെറുതന സെന്റർ' },
      { code: 'AYP', name: 'Ayaparambu', name_ml: 'ആയാപറമ്പ്' },
    ],
  },
  {
    slug: 'chingoli-gp',
    localBodyName: 'Chingoli Grama Panchayat',
    localBodyNameMl: 'ചിങ്ങോലി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'CNG',
    areas: [
      { code: 'CNG', name: 'Chingoli Center', name_ml: 'ചിങ്ങോലി സെന്റർ' },
      { code: 'KRT', name: 'Karthikappally Jn', name_ml: 'കാർത്തികപ്പള്ളി ജംഗ്ഷൻ' },
    ],
  },
  {
    slug: 'devikulangara-gp',
    localBodyName: 'Devikulangara Grama Panchayat',
    localBodyNameMl: 'ദേവികുളങ്ങര ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'DVK',
    areas: [
      { code: 'DVK', name: 'Devikulangara Center', name_ml: 'ദേവികുളങ്ങര സെന്റർ' },
      { code: 'PTG', name: 'Puthuppally', name_ml: 'പുതുപ്പള്ളി' },
    ],
  },
  {
    slug: 'kandalloor-gp',
    localBodyName: 'Kandalloor Grama Panchayat',
    localBodyNameMl: 'കണ്ടല്ലൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KDL',
    areas: [
      { code: 'KDL', name: 'Kandalloor Center', name_ml: 'കണ്ടല്ലൂർ സെന്റർ' },
      { code: 'PTK', name: 'Puthiyavila', name_ml: 'പുതിയവിള' },
    ],
  },
  {
    slug: 'karthikappally-gp',
    localBodyName: 'Karthikappally Grama Panchayat',
    localBodyNameMl: 'കാർത്തികപ്പള്ളി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KRG',
    areas: [
      { code: 'KRG', name: 'Karthikappally Center', name_ml: 'കാർത്തികപ്പള്ളി സെന്റർ' },
      { code: 'MLC', name: 'Mahadevikad', name_ml: 'മഹാദേവികാട്' },
    ],
  },
  {
    slug: 'karuvatta-gp',
    localBodyName: 'Karuvatta Grama Panchayat',
    localBodyNameMl: 'കരുവാറ്റ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KRV',
    areas: [
      { code: 'KRV', name: 'Karuvatta Center', name_ml: 'കരുവാറ്റ സെന്റർ' },
      { code: 'KRD', name: 'Karuvatta North', name_ml: 'കരുവാറ്റ നോർത്ത്' },
    ],
  },
  {
    slug: 'keerikkad-gp',
    localBodyName: 'Keerikkad Grama Panchayat',
    localBodyNameMl: 'കീരിക്കാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KRK',
    areas: [
      { code: 'KRK', name: 'Keerikkad Center', name_ml: 'കീരിക്കാട് സെന്റർ' },
      { code: 'KML', name: 'Kallumala', name_ml: 'കല്ലുമല' },
    ],
  },
  {
    slug: 'krishnapuram-gp',
    localBodyName: 'Krishnapuram Grama Panchayat',
    localBodyNameMl: 'കൃഷ്ണപുരം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KSP',
    areas: [
      { code: 'KSP', name: 'Krishnapuram Center', name_ml: 'കൃഷ്ണപുരം സെന്റർ' },
      { code: 'KPK', name: 'Kappil East', name_ml: 'കാപ്പിൽ ഈസ്റ്റ്' },
    ],
  },
  {
    slug: 'kumarapuram-gp',
    localBodyName: 'Kumarapuram Grama Panchayat',
    localBodyNameMl: 'കുമാരപുരം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KMP',
    areas: [
      { code: 'KMP', name: 'Kumarapuram Center', name_ml: 'കുമാരപുരം സെന്റർ' },
      { code: 'ERL', name: 'Eramallikkara', name_ml: 'എരമല്ലിക്കര' },
    ],
  },
  {
    slug: 'muthukulam-gp',
    localBodyName: 'Muthukulam Grama Panchayat',
    localBodyNameMl: 'മുതുകുളം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'MTK',
    areas: [
      { code: 'MTK', name: 'Muthukulam Center', name_ml: 'മുതുകുളം സെന്റർ' },
      { code: 'MTH', name: 'Muthukulam South', name_ml: 'മുതുകുളം സൗത്ത്' },
    ],
  },
  {
    slug: 'pallipad-gp',
    localBodyName: 'Pallipad Grama Panchayat',
    localBodyNameMl: 'പള്ളിപ്പാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PLP',
    areas: [
      { code: 'PLP', name: 'Pallipad Center', name_ml: 'പള്ളിപ്പാട് സെന്റർ' },
      { code: 'NDK', name: 'Neendoor', name_ml: 'നീണ്ടൂർ' },
    ],
  },
  {
    slug: 'pathiyoor-gp',
    localBodyName: 'Pathiyoor Grama Panchayat',
    localBodyNameMl: 'പത്തിയൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PTY',
    areas: [
      { code: 'PTY', name: 'Pathiyoor Center', name_ml: 'പത്തിയൂർ സെന്റർ' },
      { code: 'KRD', name: 'Kareelakulangara', name_ml: 'കരീലക്കുളങ്ങര' },
    ],
  },
  {
    slug: 'thrikkunnapuzha-gp',
    localBodyName: 'Thrikkunnapuzha Grama Panchayat',
    localBodyNameMl: 'തൃക്കുന്നപ്പുഴ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'TKP',
    areas: [
      { code: 'TKP', name: 'Thrikkunnapuzha Center', name_ml: 'തൃക്കുന്നപ്പുഴ സെന്റർ' },
      { code: 'PRN', name: 'Pallana', name_ml: 'പല്ലന' },
    ],
  },
  {
    slug: 'veeyapuram-gp',
    localBodyName: 'Veeyapuram Grama Panchayat',
    localBodyNameMl: 'വീയപുരം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'VYP',
    areas: [
      { code: 'VYP', name: 'Veeyapuram Center', name_ml: 'വീയപുരം സെന്റർ' },
      { code: 'MLV', name: 'Melpadom', name_ml: 'മേൽപാടം' },
    ],
  },
  // Cherthala Taluk (18 Live Local Bodies)
  {
    slug: 'cherthala-municipality',
    localBodyName: 'Cherthala Municipality',
    localBodyNameMl: 'ചേർത്തല നഗരസഭ',
    localBodyCode: 'CTL',
    areas: [
      { code: 'CTL', name: 'Cherthala Town', name_ml: 'ചേർത്തല ടൗൺ' },
      { code: 'XRY', name: 'X-Ray Junction', name_ml: 'എക്സ്-റേ ജംഗ്ഷൻ' },
      { code: 'MTP', name: 'Muttom', name_ml: 'മുട്ടം' },
    ],
  },
  {
    slug: 'arookutty-gp',
    localBodyName: 'Arookutty Grama Panchayat',
    localBodyNameMl: 'അരൂക്കുറ്റി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'ARK',
    areas: [
      { code: 'ARK', name: 'Arookutty Center', name_ml: 'അരൂക്കുറ്റി സെന്റർ' },
      { code: 'VDL', name: 'Vaduthala', name_ml: 'വടുതല' },
    ],
  },
  {
    slug: 'aroor-gp',
    localBodyName: 'Aroor Grama Panchayat',
    localBodyNameMl: 'അരൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'ARO',
    areas: [
      { code: 'ARO', name: 'Aroor Junction', name_ml: 'അരൂർ ജംഗ്ഷൻ' },
      { code: 'CDR', name: 'Chandiroor', name_ml: 'ചന്ദിരൂർ' },
    ],
  },
  {
    slug: 'chennam-pallippuram-gp',
    localBodyName: 'Chennam Pallippuram Grama Panchayat',
    localBodyNameMl: 'ചേന്നം പള്ളിപ്പുറം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'CNP',
    areas: [
      { code: 'CNP', name: 'Pallippuram Center', name_ml: 'പള്ളിപ്പുറം സെന്റർ' },
      { code: 'TRN', name: 'Thirunalloor', name_ml: 'തിരുനല്ലൂർ' },
    ],
  },
  {
    slug: 'cherthala-south-gp',
    localBodyName: 'Cherthala South Grama Panchayat',
    localBodyNameMl: 'ചേർത്തല സൗത്ത് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'CTS',
    areas: [
      { code: 'CTS', name: 'Cherthala South', name_ml: 'ചേർത്തല സൗത്ത്' },
      { code: 'ART', name: 'Arthunkal', name_ml: 'അർത്തുങ്കൽ' },
    ],
  },
  {
    slug: 'ezhupunna-gp',
    localBodyName: 'Ezhupunna Grama Panchayat',
    localBodyNameMl: 'എഴുപുന്ന ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'EZP',
    areas: [
      { code: 'EZP', name: 'Ezhupunna Center', name_ml: 'എഴുപുന്ന സെന്റർ' },
      { code: 'NRK', name: 'Neendakara', name_ml: 'നീണ്ടകര' },
    ],
  },
  {
    slug: 'kadakkarappally-gp',
    localBodyName: 'Kadakkarappally Grama Panchayat',
    localBodyNameMl: 'കടക്കരപ്പള്ളി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KDK',
    areas: [
      { code: 'KDK', name: 'Kadakkarappally Center', name_ml: 'കടക്കരപ്പള്ളി സെന്റർ' },
      { code: 'THK', name: 'Thankey', name_ml: 'തങ്കി' },
    ],
  },
  {
    slug: 'kanjikkuzhy-gp',
    localBodyName: 'Kanjikkuzhy Grama Panchayat',
    localBodyNameMl: 'കഞ്ഞിക്കുഴി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KJK',
    areas: [
      { code: 'KJK', name: 'Kanjikkuzhy Center', name_ml: 'കഞ്ഞിക്കുഴി സെന്റർ' },
      { code: 'SLK', name: 'S.L. Puram', name_ml: 'എസ്.എൽ. പുരം' },
    ],
  },
  {
    slug: 'kodamthuruth-gp',
    localBodyName: 'Kodamthuruth Grama Panchayat',
    localBodyNameMl: 'കോടംതുരുത്ത് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KDT',
    areas: [
      { code: 'KDT', name: 'Kodamthuruth Center', name_ml: 'കോടംതുരുത്ത് സെന്റർ' },
      { code: 'KTD', name: 'Kuthiathode East', name_ml: 'കുത്തിയതോട് ഈസ്റ്റ്' },
    ],
  },
  {
    slug: 'kuthiathode-gp',
    localBodyName: 'Kuthiathode Grama Panchayat',
    localBodyNameMl: 'കുത്തിയതോട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KUT',
    areas: [
      { code: 'KUT', name: 'Kuthiathode Center', name_ml: 'കുത്തിയതോട് സെന്റർ' },
      { code: 'PTD', name: 'Parayakad', name_ml: 'പറയകാട്' },
    ],
  },
  {
    slug: 'mararikulam-north-gp',
    localBodyName: 'Mararikulam North Grama Panchayat',
    localBodyNameMl: 'മാരാരിക്കുളം നോർത്ത് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'MRN',
    areas: [
      { code: 'MRN', name: 'Mararikulam North', name_ml: 'മാരാരിക്കുളം നോർത്ത്' },
      { code: 'CHV', name: 'Chethi', name_ml: 'ചെത്തി' },
    ],
  },
  {
    slug: 'panavally-gp',
    localBodyName: 'Panavally Grama Panchayat',
    localBodyNameMl: 'പാണാവള്ളി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PNV',
    areas: [
      { code: 'PNV', name: 'Panavally Center', name_ml: 'പാണാവള്ളി സെന്റർ' },
      { code: 'POO', name: 'Poochakkal', name_ml: 'പൂച്ചാക്കൽ' },
    ],
  },
  {
    slug: 'pattanakkad-gp',
    localBodyName: 'Pattanakkad Grama Panchayat',
    localBodyNameMl: 'പട്ടണക്കാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PTK',
    areas: [
      { code: 'PTK', name: 'Pattanakkad Center', name_ml: 'പട്ടണക്കാട് സെന്റർ' },
      { code: 'AND', name: 'Andhakaranazhi', name_ml: 'അന്ധകാരനഴി' },
    ],
  },
  {
    slug: 'perumbalam-gp',
    localBodyName: 'Perumbalam Grama Panchayat',
    localBodyNameMl: 'പെരുമ്പളം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PBL',
    areas: [
      { code: 'PBL', name: 'Perumbalam Center', name_ml: 'പെരുമ്പളം സെന്റർ' },
      { code: 'PBL', name: 'Perumbalam Jetty', name_ml: 'പെരുമ്പളം ജെട്ടി' },
    ],
  },
  {
    slug: 'thaikattussery-gp',
    localBodyName: 'Thaikattussery Grama Panchayat',
    localBodyNameMl: 'തൈക്കാട്ടുശ്ശേരി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'TKS',
    areas: [
      { code: 'TKS', name: 'Thaikattussery Center', name_ml: 'തൈക്കാട്ടുശ്ശേരി സെന്റർ' },
      { code: 'ULV', name: 'Ulavaypu', name_ml: 'ഉളവയ്പ്' },
    ],
  },
  {
    slug: 'thanneermukkom-gp',
    localBodyName: 'Thanneermukkom Grama Panchayat',
    localBodyNameMl: 'തണ്ണീർമുക്കം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'TNM',
    areas: [
      { code: 'TNM', name: 'Thanneermukkom Bund', name_ml: 'തണ്ണീർമുക്കം ബണ്ട്' },
      { code: 'VRM', name: 'Varanam', name_ml: 'വാരണം' },
    ],
  },
  {
    slug: 'thuravoor-gp',
    localBodyName: 'Thuravoor Grama Panchayat',
    localBodyNameMl: 'തുറവൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'TRV',
    areas: [
      { code: 'TRV', name: 'Thuravoor Junction', name_ml: 'തുറവൂർ ജംഗ്ഷൻ' },
      { code: 'VLR', name: 'Valamangalam', name_ml: 'വളമംഗലം' },
    ],
  },
  {
    slug: 'vayalar-gp',
    localBodyName: 'Vayalar Grama Panchayat',
    localBodyNameMl: 'വയലാർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'VYL',
    areas: [
      { code: 'VYL', name: 'Vayalar Center', name_ml: 'വയലാർ സെന്റർ' },
      { code: 'KLN', name: 'Kalavamkodam', name_ml: 'കളവംകോടം' },
    ],
  },
  // Ambalappuzha Taluk (9 Live Local Bodies)
  {
    slug: 'alappuzha-municipality',
    localBodyName: 'Alappuzha Municipality',
    localBodyNameMl: 'ആലപ്പുഴ നഗരസഭ',
    localBodyCode: 'ALP',
    areas: [
      { code: 'ALP', name: 'Alappuzha Town / Boat Jetty', name_ml: 'ആലപ്പുഴ ടൗൺ' },
      { code: 'BCH', name: 'Alappuzha Beach', name_ml: 'ആലപ്പുഴ ബീച്ച്' },
      { code: 'MLL', name: 'Mullakkal', name_ml: 'മുല്ലയ്ക്കൽ' },
      { code: 'ZLM', name: 'Zillah Court Ward', name_ml: 'ജില്ലാ കോടതി വാർഡ്' },
    ],
  },
  {
    slug: 'ambalappuzha-north-gp',
    localBodyName: 'Ambalappuzha North Grama Panchayat',
    localBodyNameMl: 'അമ്പലപ്പുഴ നോർത്ത് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'AMN',
    areas: [
      { code: 'AMN', name: 'Ambalappuzha North', name_ml: 'അമ്പലപ്പുഴ നോർത്ത്' },
      { code: 'KMC', name: 'Kakkazham', name_ml: 'കക്കാഴം' },
    ],
  },
  {
    slug: 'ambalappuzha-south-gp',
    localBodyName: 'Ambalappuzha South Grama Panchayat',
    localBodyNameMl: 'അമ്പലപ്പുഴ സൗത്ത് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'AMS',
    areas: [
      { code: 'AMS', name: 'Ambalappuzha Temple Jn', name_ml: 'അമ്പലപ്പുഴ ക്ഷേത്രം ജംഗ്ഷൻ' },
      { code: 'KRD', name: 'Karumadi', name_ml: 'കരുമാടി' },
    ],
  },
  {
    slug: 'aryad-gp',
    localBodyName: 'Aryad Grama Panchayat',
    localBodyNameMl: 'ആര്യാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'ARY',
    areas: [
      { code: 'ARY', name: 'Aryad Center', name_ml: 'ആര്യാട് സെന്റർ' },
      { code: 'KMD', name: 'Komalapuram', name_ml: 'കോമളപുരം' },
    ],
  },
  {
    slug: 'mannanchery-gp',
    localBodyName: 'Mannanchery Grama Panchayat',
    localBodyNameMl: 'മണ്ണഞ്ചേരി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'MNC',
    areas: [
      { code: 'MNC', name: 'Mannanchery Center', name_ml: 'മണ്ണഞ്ചേരി സെന്റർ' },
      { code: 'KLV', name: 'Kalavoor', name_ml: 'കലവൂർ' },
    ],
  },
  {
    slug: 'mararikulam-south-gp',
    localBodyName: 'Mararikulam South Grama Panchayat',
    localBodyNameMl: 'മാരാരിക്കുളം സൗത്ത് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'MRS',
    areas: [
      { code: 'MRS', name: 'Marari Beach / South', name_ml: 'മാരാരി ബീച്ച്' },
      { code: 'PTK', name: 'Pathirappally', name_ml: 'പാതിരപ്പള്ളി' },
    ],
  },
  {
    slug: 'punnapra-north-gp',
    localBodyName: 'Punnapra North Grama Panchayat',
    localBodyNameMl: 'പുന്നപ്ര നോർത്ത് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PPN',
    areas: [
      { code: 'PPN', name: 'Punnapra North', name_ml: 'പുന്നപ്ര നോർത്ത്' },
      { code: 'VND', name: 'Vandanam Medical College', name_ml: 'വണ്ടാനം മെഡിക്കൽ കോളേജ്' },
    ],
  },
  {
    slug: 'punnapra-south-gp',
    localBodyName: 'Punnapra South Grama Panchayat',
    localBodyNameMl: 'പുന്നപ്ര സൗത്ത് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PPS',
    areas: [
      { code: 'PPS', name: 'Punnapra South', name_ml: 'പുന്നപ്ര സൗത്ത്' },
      { code: 'ARV', name: 'Aravukad', name_ml: 'അറവുകാട്' },
    ],
  },
  {
    slug: 'purakkad-gp',
    localBodyName: 'Purakkad Grama Panchayat',
    localBodyNameMl: 'പുറക്കാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PRK',
    areas: [
      { code: 'PRK', name: 'Purakkad Center', name_ml: 'പുറക്കാട് സെന്റർ' },
      { code: 'TTH', name: 'Thottappally', name_ml: 'തോട്ടപ്പള്ളി' },
    ],
  },
  // Kuttanad Taluk (12 Live Local Bodies)
  {
    slug: 'champakulam-gp',
    localBodyName: 'Champakulam Grama Panchayat',
    localBodyNameMl: 'ചമ്പക്കുളം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'CMK',
    areas: [
      { code: 'CMK', name: 'Champakulam Center', name_ml: 'ചമ്പക്കുളം സെന്റർ' },
      { code: 'KND', name: 'Kandankary', name_ml: 'കണ്ടങ്കരി' },
    ],
  },
  {
    slug: 'edathua-gp',
    localBodyName: 'Edathua Grama Panchayat',
    localBodyNameMl: 'എടത്വ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'EDT',
    areas: [
      { code: 'EDT', name: 'Edathua Town', name_ml: 'എടത്വ ടൗൺ' },
      { code: 'PCK', name: 'Pacha', name_ml: 'പച്ച' },
    ],
  },
  {
    slug: 'kainakary-gp',
    localBodyName: 'Kainakary Grama Panchayat',
    localBodyNameMl: 'കൈനകരി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KNK',
    areas: [
      { code: 'KNK', name: 'Kainakary Center', name_ml: 'കൈനകരി സെന്റർ' },
      { code: 'KTM', name: 'Kuttamangalam', name_ml: 'കുട്ടമംഗലം' },
    ],
  },
  {
    slug: 'kavalam-gp',
    localBodyName: 'Kavalam Grama Panchayat',
    localBodyNameMl: 'കാവാലം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KVL',
    areas: [
      { code: 'KVL', name: 'Kavalam Center', name_ml: 'കാവാലം സെന്റർ' },
      { code: 'LSP', name: 'Lisieux / Kunnumma', name_ml: 'കുന്നുമ്മ' },
    ],
  },
  {
    slug: 'muttar-gp',
    localBodyName: 'Muttar Grama Panchayat',
    localBodyNameMl: 'മുട്ടാർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'MTR',
    areas: [
      { code: 'MTR', name: 'Muttar Center', name_ml: 'മുട്ടാർ സെന്റർ' },
      { code: 'MTC', name: 'Mithrakary', name_ml: 'മിത്രക്കരി' },
    ],
  },
  {
    slug: 'nedumudi-gp',
    localBodyName: 'Nedumudi Grama Panchayat',
    localBodyNameMl: 'നെടുമുടി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'NDM',
    areas: [
      { code: 'NDM', name: 'Nedumudi Center', name_ml: 'നെടുമുടി സെന്റർ' },
      { code: 'MNK', name: 'Mankombu', name_ml: 'മങ്കൊമ്പ്' },
    ],
  },
  {
    slug: 'neelamperoor-gp',
    localBodyName: 'Neelamperoor Grama Panchayat',
    localBodyNameMl: 'നീലംപേരൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'NLP',
    areas: [
      { code: 'NLP', name: 'Neelamperoor Center', name_ml: 'നീലംപേരൂർ സെന്റർ' },
      { code: 'ERB', name: 'Eara', name_ml: 'ഈര' },
    ],
  },
  {
    slug: 'pulincunnoo-gp',
    localBodyName: 'Pulincunnoo Grama Panchayat',
    localBodyNameMl: 'പുളിങ്കുന്ന് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PLC',
    areas: [
      { code: 'PLC', name: 'Pulincunnoo Center', name_ml: 'പുളിങ്കുന്ന് സെന്റർ' },
      { code: 'KNR', name: 'Kannady', name_ml: 'കണ്ണാടി' },
    ],
  },
  {
    slug: 'ramankary-gp',
    localBodyName: 'Ramankary Grama Panchayat',
    localBodyNameMl: 'രാമങ്കരി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'RMK',
    areas: [
      { code: 'RMK', name: 'Ramankary Center', name_ml: 'രാമങ്കരി സെന്റർ' },
      { code: 'MNP', name: 'Manalady', name_ml: 'മണലാടി' },
    ],
  },
  {
    slug: 'thakazhy-gp',
    localBodyName: 'Thakazhy Grama Panchayat',
    localBodyNameMl: 'തകഴി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'TKZ',
    areas: [
      { code: 'TKZ', name: 'Thakazhy Center', name_ml: 'തകഴി സെന്റർ' },
      { code: 'KLK', name: 'Kelamangalam', name_ml: 'കേളമംഗലം' },
    ],
  },
  {
    slug: 'thalavady-gp',
    localBodyName: 'Thalavady Grama Panchayat',
    localBodyNameMl: 'തലവടി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'TLV',
    areas: [
      { code: 'TLV', name: 'Thalavady Center', name_ml: 'തലവടി സെന്റർ' },
      { code: 'NRN', name: 'Neerettupuram', name_ml: 'നീരേറ്റുപുരം' },
    ],
  },
  {
    slug: 'veliyanad-gp',
    localBodyName: 'Veliyanad Grama Panchayat',
    localBodyNameMl: 'വെളിയനാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'VLY',
    areas: [
      { code: 'VLY', name: 'Veliyanad Center', name_ml: 'വെളിയനാട് സെന്റർ' },
      { code: 'KDM', name: 'Kidangara', name_ml: 'കിടങ്ങറ' },
    ],
  },
  // Mavelikkara Taluk (11 Live Local Bodies)
  {
    slug: 'mavelikkara-municipality',
    localBodyName: 'Mavelikkara Municipality',
    localBodyNameMl: 'മാവേലിക്കര നഗരസഭ',
    localBodyCode: 'MVK',
    areas: [
      { code: 'MVK', name: 'Mavelikkara Town', name_ml: 'മാവേലിക്കര ടൗൺ' },
      { code: 'KND', name: 'Kandiyoor', name_ml: 'കണ്ടിയൂർ' },
      { code: 'PTN', name: 'Punnammoodu', name_ml: 'പുന്നമ്മൂട്' },
    ],
  },
  {
    slug: 'bharanikkavu-gp',
    localBodyName: 'Bharanikkavu Grama Panchayat',
    localBodyNameMl: 'ഭരണിക്കാവ് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'BHK',
    areas: [
      { code: 'BHK', name: 'Bharanikkavu Center', name_ml: 'ഭരണിക്കാവ് സെന്റർ' },
      { code: 'KTT', name: 'Kattanam', name_ml: 'കട്ടണം' },
    ],
  },
  {
    slug: 'chettikulangara-gp',
    localBodyName: 'Chettikulangara Grama Panchayat',
    localBodyNameMl: 'ചെട്ടികുളങ്ങര ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'CTK',
    areas: [
      { code: 'CTK', name: 'Chettikulangara Center', name_ml: 'ചെട്ടികുളങ്ങര സെന്റർ' },
      { code: 'ERM', name: 'Erezha', name_ml: 'ഇറഴ' },
    ],
  },
  {
    slug: 'chennithala-gp',
    localBodyName: 'Chennithala Thriperumthura Grama Panchayat',
    localBodyNameMl: 'ചെന്നിത്തല തൃപ്പെരുന്തുറ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'CNT',
    areas: [
      { code: 'CNT', name: 'Chennithala Center', name_ml: 'ചെന്നിത്തല സെന്റർ' },
      { code: 'TRP', name: 'Thriperumthura', name_ml: 'തൃപ്പെരുന്തുറ' },
    ],
  },
  {
    slug: 'chunakkara-gp',
    localBodyName: 'Chunakkara Grama Panchayat',
    localBodyNameMl: 'ചുനക്കര ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'CNK',
    areas: [
      { code: 'CNK', name: 'Chunakkara Center', name_ml: 'ചുനക്കര സെന്റർ' },
      { code: 'KRM', name: 'Komalloor', name_ml: 'കോമല്ലൂർ' },
    ],
  },
  {
    slug: 'thamarakulam-gp',
    localBodyName: 'Mavelikkara Thamarakulam Grama Panchayat',
    localBodyNameMl: 'മാവേലിക്കര താമരക്കുളം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'TMK',
    areas: [
      { code: 'TMK', name: 'Thamarakulam Center', name_ml: 'താമരക്കുളം സെന്റർ' },
      { code: 'CVD', name: 'Chavady', name_ml: 'ചാവടി' },
    ],
  },
  {
    slug: 'thekkekkara-gp',
    localBodyName: 'Mavelikkara Thekkekkara Grama Panchayat',
    localBodyNameMl: 'മാവേലിക്കര തെക്കേക്കര ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'TKK',
    areas: [
      { code: 'TKK', name: 'Thekkekkara Center', name_ml: 'തെക്കേക്കര സെന്റർ' },
      { code: 'KRY', name: 'Kurathikad', name_ml: 'കുറത്തികാട്' },
    ],
  },
  {
    slug: 'nooranad-gp',
    localBodyName: 'Nooranad Grama Panchayat',
    localBodyNameMl: 'നൂറനാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'NRD',
    areas: [
      { code: 'NRD', name: 'Nooranad / Padanilam', name_ml: 'നൂറനാട് / പടനിലം' },
      { code: 'PLM', name: 'Pulimel', name_ml: 'പുലിമേൽ' },
    ],
  },
  {
    slug: 'palamel-gp',
    localBodyName: 'Palamel Grama Panchayat',
    localBodyNameMl: 'പാലമേൽ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PML',
    areas: [
      { code: 'PML', name: 'Palamel Center', name_ml: 'പാലമേൽ സെന്റർ' },
      { code: 'KDK', name: 'Kudassanad', name_ml: 'കുടശ്ശനാട്' },
    ],
  },
  {
    slug: 'thazhakara-gp',
    localBodyName: 'Thazhakara Grama Panchayat',
    localBodyNameMl: 'തഴക്കര ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'TZK',
    areas: [
      { code: 'TZK', name: 'Thazhakara Center', name_ml: 'തഴക്കര സെന്റർ' },
      { code: 'KLL', name: 'Kallimel West', name_ml: 'കല്ലിമേൽ വെസ്റ്റ്' },
    ],
  },
  {
    slug: 'vallikunnam-gp',
    localBodyName: 'Vallikunnam Grama Panchayat',
    localBodyNameMl: 'വള്ളികുന്നം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'VLK',
    areas: [
      { code: 'VLK', name: 'Vallikunnam Center', name_ml: 'വള്ളികുന്നം സെന്റർ' },
      { code: 'KMB', name: 'Kambisserry', name_ml: 'കമ്പിശ്ശേരി' },
    ],
  },
  // Pathanamthitta District — Adoor, Konni, Kozhencherry, Mallappally, Ranni, Thiruvalla
  {
    slug: 'adoor-municipality',
    localBodyName: 'Adoor Municipality',
    localBodyNameMl: 'അടൂർ നഗരസഭ',
    localBodyCode: 'ADR',
    areas: [
      { code: 'ADR', name: 'Adoor Town', name_ml: 'അടൂർ ടൗൺ' },
      { code: 'KTP', name: 'Kottapuram', name_ml: 'കോട്ടപ്പുറം' },
    ],
  },
  {
    slug: 'pandalam-municipality',
    localBodyName: 'Pandalam Municipality',
    localBodyNameMl: 'പന്തളം നഗരസഭ',
    localBodyCode: 'PDM',
    areas: [
      { code: 'PDM', name: 'Pandalam Town', name_ml: 'പന്തളം ടൗൺ' },
      { code: 'KDL', name: 'Kulanada Border', name_ml: 'കുളനട ബോർഡർ' },
    ],
  },
  {
    slug: 'enadimangalam-gp',
    localBodyName: 'Enadimangalam Grama Panchayat',
    localBodyNameMl: 'ഏനാദിമംഗലം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'END',
    areas: [{ code: 'END', name: 'Enadimangalam Center', name_ml: 'ഏനാദിമംഗലം' }],
  },
  {
    slug: 'erathu-gp',
    localBodyName: 'Erathu Grama Panchayat',
    localBodyNameMl: 'ഏറത്ത് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'ERT',
    areas: [{ code: 'ERT', name: 'Erathu Center', name_ml: 'ഏറത്ത്' }],
  },
  {
    slug: 'ezhamkulam-gp',
    localBodyName: 'Ezhamkulam Grama Panchayat',
    localBodyNameMl: 'ഏഴംകുളം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'EZH',
    areas: [{ code: 'EZH', name: 'Ezhamkulam Center', name_ml: 'ഏഴംകുളം' }],
  },
  {
    slug: 'kadampanad-gp',
    localBodyName: 'Kadampanad Grama Panchayat',
    localBodyNameMl: 'കടമ്പനാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KDM',
    areas: [{ code: 'KDM', name: 'Kadampanad Center', name_ml: 'കടമ്പനാട്' }],
  },
  {
    slug: 'kodumon-gp',
    localBodyName: 'Kodumon Grama Panchayat',
    localBodyNameMl: 'കൊടുമൺ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KDN',
    areas: [{ code: 'KDN', name: 'Kodumon Center', name_ml: 'കൊടുമൺ' }],
  },
  {
    slug: 'pallickal-gp',
    localBodyName: 'Pallickal Grama Panchayat',
    localBodyNameMl: 'പള്ളിക്കൽ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PLK',
    areas: [{ code: 'PLK', name: 'Pallickal Center', name_ml: 'പള്ളിക്കൽ' }],
  },
  {
    slug: 'pandalam-thekkekkara-gp',
    localBodyName: 'Pandalam Thekkekkara Grama Panchayat',
    localBodyNameMl: 'പന്തളം തെക്കേക്കര ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PTK',
    areas: [{ code: 'PTK', name: 'Thekkekkara Center', name_ml: 'തെക്കേക്കര' }],
  },
  {
    slug: 'konni-gp',
    localBodyName: 'Konni Grama Panchayat',
    localBodyNameMl: 'കോന്നി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KNI',
    areas: [{ code: 'KNI', name: 'Konni Town', name_ml: 'കോന്നി ടൗൺ' }],
  },
  {
    slug: 'aruvappulam-gp',
    localBodyName: 'Aruvappulam Grama Panchayat',
    localBodyNameMl: 'അരുവാപ്പുലം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'ARV',
    areas: [{ code: 'ARV', name: 'Aruvappulam Center', name_ml: 'അരുവാപ്പുലം' }],
  },
  {
    slug: 'chittar-gp',
    localBodyName: 'Chittar Grama Panchayat',
    localBodyNameMl: 'ചിറ്റാർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'CHT',
    areas: [{ code: 'CHT', name: 'Chittar Center', name_ml: 'ചിറ്റാർ' }],
  },
  {
    slug: 'kalanjoor-gp',
    localBodyName: 'Kalanjoor Grama Panchayat',
    localBodyNameMl: 'കലഞ്ഞൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KLJ',
    areas: [{ code: 'KLJ', name: 'Kalanjoor Center', name_ml: 'കലഞ്ഞൂർ' }],
  },
  {
    slug: 'malayalapuzha-gp',
    localBodyName: 'Malayalapuzha Grama Panchayat',
    localBodyNameMl: 'മലയാലപ്പുഴ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'MLP',
    areas: [{ code: 'MLP', name: 'Malayalapuzha Center', name_ml: 'മലയാലപ്പുഴ' }],
  },
  {
    slug: 'mylapra-gp',
    localBodyName: 'Mylapra Grama Panchayat',
    localBodyNameMl: 'മൈലപ്ര ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'MYP',
    areas: [{ code: 'MYP', name: 'Mylapra Center', name_ml: 'മൈലപ്ര' }],
  },
  {
    slug: 'pramadom-gp',
    localBodyName: 'Pramadom Grama Panchayat',
    localBodyNameMl: 'പ്രമാടം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PRM',
    areas: [{ code: 'PRM', name: 'Pramadom Center', name_ml: 'പ്രമാടം' }],
  },
  {
    slug: 'seethathodu-gp',
    localBodyName: 'Seethathodu Grama Panchayat',
    localBodyNameMl: 'സീതത്തോട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'STD',
    areas: [{ code: 'STD', name: 'Seethathodu Center', name_ml: 'സീതത്തോട്' }],
  },
  {
    slug: 'thannithodu-gp',
    localBodyName: 'Thannithodu Grama Panchayat',
    localBodyNameMl: 'തണ്ണിത്തോട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'TNZ',
    areas: [{ code: 'TNZ', name: 'Thannithodu Center', name_ml: 'തണ്ണിത്തോട്' }],
  },
  {
    slug: 'vallicode-gp',
    localBodyName: 'Vallicode Grama Panchayat',
    localBodyNameMl: 'വള്ളിക്കോട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'VLC',
    areas: [{ code: 'VLC', name: 'Vallicode Center', name_ml: 'വള്ളിക്കോട്' }],
  },
  {
    slug: 'pathanamthitta-municipality',
    localBodyName: 'Pathanamthitta Municipality',
    localBodyNameMl: 'പത്തനംതിട്ട നഗരസഭ',
    localBodyCode: 'PTA',
    areas: [
      { code: 'PTA', name: 'Pathanamthitta Town', name_ml: 'പത്തനംതിട്ട ടൗൺ' },
      { code: 'KMB', name: 'Kumbazha', name_ml: 'കുമ്പഴ' },
    ],
  },
  {
    slug: 'aranmula-gp',
    localBodyName: 'Aranmula Grama Panchayat',
    localBodyNameMl: 'ആറന്മുള ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'ARM',
    areas: [{ code: 'ARM', name: 'Aranmula Center', name_ml: 'ആറന്മുള' }],
  },
  {
    slug: 'chenneerkara-gp',
    localBodyName: 'Chenneerkara Grama Panchayat',
    localBodyNameMl: 'ചെന്നീർക്കര ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'CNK',
    areas: [{ code: 'CNK', name: 'Chenneerkara Center', name_ml: 'ചെന്നീർക്കര' }],
  },
  {
    slug: 'elanthoor-gp',
    localBodyName: 'Elanthoor Grama Panchayat',
    localBodyNameMl: 'ഇലന്തൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'ELN',
    areas: [{ code: 'ELN', name: 'Elanthoor Center', name_ml: 'ഇലന്തൂർ' }],
  },
  {
    slug: 'kozhencherry-gp',
    localBodyName: 'Kozhencherry Grama Panchayat',
    localBodyNameMl: 'കോഴഞ്ചേരി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KZC',
    areas: [{ code: 'KZC', name: 'Kozhencherry Town', name_ml: 'കോഴഞ്ചേരി' }],
  },
  {
    slug: 'kulanada-gp',
    localBodyName: 'Kulanada Grama Panchayat',
    localBodyNameMl: 'കുളനട ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KLN',
    areas: [{ code: 'KLN', name: 'Kulanada Center', name_ml: 'കുളനട' }],
  },
  {
    slug: 'mallapuzhassery-gp',
    localBodyName: 'Mallapuzhassery Grama Panchayat',
    localBodyNameMl: 'മല്ലപ്പുഴശ്ശേരി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'MPZ',
    areas: [{ code: 'MPZ', name: 'Mallapuzhassery Center', name_ml: 'മല്ലപ്പുഴശ്ശേരി' }],
  },
  {
    slug: 'mezhuveli-gp',
    localBodyName: 'Mezhuveli Grama Panchayat',
    localBodyNameMl: 'മെഴുവേലി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'MZV',
    areas: [{ code: 'MZV', name: 'Mezhuveli Center', name_ml: 'മെഴുവേലി' }],
  },
  {
    slug: 'naranganam-gp',
    localBodyName: 'Naranganam Grama Panchayat',
    localBodyNameMl: 'നാരങ്ങാനം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'NRG',
    areas: [{ code: 'NRG', name: 'Naranganam Center', name_ml: 'നാരങ്ങാനം' }],
  },
  {
    slug: 'omalloor-gp',
    localBodyName: 'Omalloor Grama Panchayat',
    localBodyNameMl: 'ഓമല്ലൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'OML',
    areas: [{ code: 'OML', name: 'Omalloor Center', name_ml: 'ഓമല്ലൂർ' }],
  },
  {
    slug: 'mallappally-gp',
    localBodyName: 'Mallappally Grama Panchayat',
    localBodyNameMl: 'മല്ലപ്പള്ളി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'MLP',
    areas: [{ code: 'MLP', name: 'Mallappally Town', name_ml: 'മല്ലപ്പള്ളി' }],
  },
  {
    slug: 'anicadu-gp',
    localBodyName: 'Anicadu Grama Panchayat',
    localBodyNameMl: 'ആനിക്കാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'ANC',
    areas: [{ code: 'ANC', name: 'Anicadu Center', name_ml: 'ആനിക്കാട്' }],
  },
  {
    slug: 'ezhumattoor-gp',
    localBodyName: 'Ezhumattoor Grama Panchayat',
    localBodyNameMl: 'എഴുമറ്റൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'EZM',
    areas: [{ code: 'EZM', name: 'Ezhumattoor Center', name_ml: 'എഴുമറ്റൂർ' }],
  },
  {
    slug: 'kallooppara-gp',
    localBodyName: 'Kallooppara Grama Panchayat',
    localBodyNameMl: 'കല്ലൂപ്പാറ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KLP',
    areas: [{ code: 'KLP', name: 'Kallooppara Center', name_ml: 'കല്ലൂപ്പാറ' }],
  },
  {
    slug: 'kottanad-gp',
    localBodyName: 'Kottanad Grama Panchayat',
    localBodyNameMl: 'കൊറ്റനാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KTN',
    areas: [{ code: 'KTN', name: 'Kottanad Center', name_ml: 'കൊറ്റനാട്' }],
  },
  {
    slug: 'kottangal-gp',
    localBodyName: 'Kottangal Grama Panchayat',
    localBodyNameMl: 'കോട്ടാങ്ങൽ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KTG',
    areas: [{ code: 'KTG', name: 'Kottangal Center', name_ml: 'കോട്ടാങ്ങൽ' }],
  },
  {
    slug: 'kunnamthanam-gp',
    localBodyName: 'Kunnamthanam Grama Panchayat',
    localBodyNameMl: 'കുന്നന്താനം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KNM',
    areas: [{ code: 'KNM', name: 'Kunnamthanam Center', name_ml: 'കുന്നന്താനം' }],
  },
  {
    slug: 'puramattom-gp',
    localBodyName: 'Puramattom Grama Panchayat',
    localBodyNameMl: 'പുറമറ്റം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PRT',
    areas: [{ code: 'PRT', name: 'Puramattom Center', name_ml: 'പുറമറ്റം' }],
  },
  {
    slug: 'thelliyoor-gp',
    localBodyName: 'Thelliyoor Grama Panchayat',
    localBodyNameMl: 'തെള്ളിയൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'TLY',
    areas: [{ code: 'TLY', name: 'Thelliyoor Center', name_ml: 'തെള്ളിയൂർ' }],
  },
  {
    slug: 'ranni-gp',
    localBodyName: 'Ranni Grama Panchayat',
    localBodyNameMl: 'റാന്നി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'RNN',
    areas: [{ code: 'RNN', name: 'Ranni Town', name_ml: 'റാന്നി ടൗൺ' }],
  },
  {
    slug: 'ayroor-gp',
    localBodyName: 'Ayroor Grama Panchayat',
    localBodyNameMl: 'അയിരൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'AYR',
    areas: [{ code: 'AYR', name: 'Ayroor Center', name_ml: 'അയിരൂർ' }],
  },
  {
    slug: 'cherukole-gp',
    localBodyName: 'Cherukole Grama Panchayat',
    localBodyNameMl: 'ചെറുകോൽ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'CRK',
    areas: [{ code: 'CRK', name: 'Cherukole Center', name_ml: 'ചെറുകോൽ' }],
  },
  {
    slug: 'naranammoozhy-gp',
    localBodyName: 'Naranammoozhy Grama Panchayat',
    localBodyNameMl: 'നാറാണംമൂഴി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'NRM',
    areas: [{ code: 'NRM', name: 'Naranammoozhy Center', name_ml: 'നാറാണംമൂഴി' }],
  },
  {
    slug: 'ranni-angadi-gp',
    localBodyName: 'Ranni Angadi Grama Panchayat',
    localBodyNameMl: 'റാന്നി അങ്ങാടി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'ANG',
    areas: [{ code: 'ANG', name: 'Ranni Angadi', name_ml: 'റാന്നി അങ്ങാടി' }],
  },
  {
    slug: 'ranni-pazhavangadi-gp',
    localBodyName: 'Ranni Pazhavangadi Grama Panchayat',
    localBodyNameMl: 'റാന്നി പഴവങ്ങാടി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PZV',
    areas: [{ code: 'PZV', name: 'Pazhavangadi', name_ml: 'പഴവങ്ങാടി' }],
  },
  {
    slug: 'ranni-perunad-gp',
    localBodyName: 'Ranni Perunad Grama Panchayat',
    localBodyNameMl: 'റാന്നി പെരുനാട് ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PRN',
    areas: [{ code: 'PRN', name: 'Perunad', name_ml: 'പെരുനാട്' }],
  },
  {
    slug: 'vadasserikkara-gp',
    localBodyName: 'Vadasserikkara Grama Panchayat',
    localBodyNameMl: 'വടശ്ശേരിക്കര ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'VDK',
    areas: [{ code: 'VDK', name: 'Vadasserikkara', name_ml: 'വടശ്ശേരിക്കര' }],
  },
  {
    slug: 'vechoochira-gp',
    localBodyName: 'Vechoochira Grama Panchayat',
    localBodyNameMl: 'വെച്ചൂച്ചിറ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'VCC',
    areas: [{ code: 'VCC', name: 'Vechoochira', name_ml: 'വെച്ചൂച്ചിറ' }],
  },
  {
    slug: 'thiruvalla-municipality',
    localBodyName: 'Thiruvalla Municipality',
    localBodyNameMl: 'തിരുവല്ല നഗരസഭ',
    localBodyCode: 'TVL',
    areas: [
      { code: 'TVL', name: 'Thiruvalla Town', name_ml: 'തിരുവല്ല ടൗൺ' },
      { code: 'MTP', name: 'Muthoor', name_ml: 'മുത്തൂർ' },
    ],
  },
  {
    slug: 'eraviperoor-gp',
    localBodyName: 'Eraviperoor Grama Panchayat',
    localBodyNameMl: 'ഇരവിപേരൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'ERV',
    areas: [{ code: 'ERV', name: 'Eraviperoor Center', name_ml: 'ഇരവിപേരൂർ' }],
  },
  {
    slug: 'kadapra-gp',
    localBodyName: 'Kadapra Grama Panchayat',
    localBodyNameMl: 'കടപ്ര ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KPR',
    areas: [{ code: 'KPR', name: 'Kadapra Center', name_ml: 'കടപ്ര' }],
  },
  {
    slug: 'kaviyoor-gp',
    localBodyName: 'Kaviyoor Grama Panchayat',
    localBodyNameMl: 'കവിയൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KVY',
    areas: [{ code: 'KVY', name: 'Kaviyoor Center', name_ml: 'കവിയൂർ' }],
  },
  {
    slug: 'koipuram-gp',
    localBodyName: 'Koipuram Grama Panchayat',
    localBodyNameMl: 'കോയിപ്രം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KYP',
    areas: [{ code: 'KYP', name: 'Koipuram / Pullad', name_ml: 'കോയിപ്രം / പുല്ലാട്' }],
  },
  {
    slug: 'kuttoor-gp',
    localBodyName: 'Kuttoor Grama Panchayat',
    localBodyNameMl: 'കുറ്റൂർ ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'KTR',
    areas: [{ code: 'KTR', name: 'Kuttoor Center', name_ml: 'കുറ്റൂർ' }],
  },
  {
    slug: 'nedumpuram-gp',
    localBodyName: 'Nedumpuram Grama Panchayat',
    localBodyNameMl: 'നെടുമ്പുറം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'NDP',
    areas: [{ code: 'NDP', name: 'Nedumpuram Center', name_ml: 'നെടുമ്പുറം' }],
  },
  {
    slug: 'niranam-gp',
    localBodyName: 'Niranam Grama Panchayat',
    localBodyNameMl: 'നിരണം ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'NRN',
    areas: [{ code: 'NRN', name: 'Niranam Center', name_ml: 'നിരണം' }],
  },
  {
    slug: 'peringara-gp',
    localBodyName: 'Peringara Grama Panchayat',
    localBodyNameMl: 'പെരിങ്ങര ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'PRG',
    areas: [{ code: 'PRG', name: 'Peringara Center', name_ml: 'പെരിങ്ങര' }],
  },
  {
    slug: 'thottappuzhassery-gp',
    localBodyName: 'Thottappuzhassery Grama Panchayat',
    localBodyNameMl: 'തോട്ടപ്പുഴശ്ശേരി ഗ്രാമപഞ്ചായത്ത്',
    localBodyCode: 'TPZ',
    areas: [{ code: 'TPZ', name: 'Maramon / Thottappuzhassery', name_ml: 'മാരാമൺ' }],
  },
  // Idukki District — Devikulam, Peermade, Thodupuzha, Udumbanchola, Idukki
  { slug: 'munnar-gp', localBodyName: 'Munnar Grama Panchayat', localBodyNameMl: 'മൂന്നാർ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'MNR', areas: [{ code: 'MNR', name: 'Munnar Town', name_ml: 'മൂന്നാർ ടൗൺ' }] },
  { slug: 'adimali-gp', localBodyName: 'Adimali Grama Panchayat', localBodyNameMl: 'അടിമാലി ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'ADM', areas: [{ code: 'ADM', name: 'Adimali Town', name_ml: 'അടിമാലി ടൗൺ' }] },
  { slug: 'bisonvalley-gp', localBodyName: 'Bisonvalley Grama Panchayat', localBodyNameMl: 'ബൈസൺവാലി ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'BSV', areas: [{ code: 'BSV', name: 'Bisonvalley', name_ml: 'ബൈസൺവാലി' }] },
  { slug: 'chinnakanal-gp', localBodyName: 'Chinnakanal Grama Panchayat', localBodyNameMl: 'ചിന്നക്കനാൽ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'CKL', areas: [{ code: 'CKL', name: 'Chinnakanal', name_ml: 'ചിന്നക്കനാൽ' }] },
  { slug: 'devikulam-gp', localBodyName: 'Devikulam Grama Panchayat', localBodyNameMl: 'ദേവികുളം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'DVK', areas: [{ code: 'DVK', name: 'Devikulam', name_ml: 'ദേവികുളം' }] },
  { slug: 'edamalakkudy-gp', localBodyName: 'Edamalakkudy Grama Panchayat', localBodyNameMl: 'ഇടമലക്കുടി ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'EDM', areas: [{ code: 'EDM', name: 'Edamalakkudy', name_ml: 'ഇടമലക്കുടി' }] },
  { slug: 'kanthalloor-gp', localBodyName: 'Kanthalloor Grama Panchayat', localBodyNameMl: 'കാന്തല്ലൂർ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'KTL', areas: [{ code: 'KTL', name: 'Kanthalloor', name_ml: 'കാന്തല്ലൂർ' }] },
  { slug: 'mankulam-gp', localBodyName: 'Mankulam Grama Panchayat', localBodyNameMl: 'മാങ്കുളം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'MKL', areas: [{ code: 'MKL', name: 'Mankulam', name_ml: 'മാങ്കുളം' }] },
  { slug: 'marayoor-gp', localBodyName: 'Marayoor Grama Panchayat', localBodyNameMl: 'മറയൂർ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'MRY', areas: [{ code: 'MRY', name: 'Marayoor', name_ml: 'മറയൂർ' }] },
  { slug: 'pallivasal-gp', localBodyName: 'Pallivasal Grama Panchayat', localBodyNameMl: 'പള്ളിവാസൽ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'PLV', areas: [{ code: 'PLV', name: 'Pallivasal', name_ml: 'പള്ളിവാസൽ' }] },
  { slug: 'vattavada-gp', localBodyName: 'Vattavada Grama Panchayat', localBodyNameMl: 'വട്ടവട ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'VTV', areas: [{ code: 'VTV', name: 'Vattavada', name_ml: 'വട്ടവട' }] },
  { slug: 'vellathooval-gp', localBodyName: 'Vellathooval Grama Panchayat', localBodyNameMl: 'വെള്ളത്തൂവൽ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'VLT', areas: [{ code: 'VLT', name: 'Vellathooval', name_ml: 'വെള്ളത്തൂവൽ' }] },
  { slug: 'peermade-gp', localBodyName: 'Peermade Grama Panchayat', localBodyNameMl: 'പീരുമേട് ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'PMD', areas: [{ code: 'PMD', name: 'Peermade', name_ml: 'പീരുമേട്' }] },
  { slug: 'elappara-gp', localBodyName: 'Elappara Grama Panchayat', localBodyNameMl: 'ഏലപ്പാറ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'ELP', areas: [{ code: 'ELP', name: 'Elappara', name_ml: 'ഏലപ്പാറ' }] },
  { slug: 'kokkayar-gp', localBodyName: 'Kokkayar Grama Panchayat', localBodyNameMl: 'കൊക്കയാർ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'KKY', areas: [{ code: 'KKY', name: 'Kokkayar', name_ml: 'കൊക്കയാർ' }] },
  { slug: 'kumily-gp', localBodyName: 'Kumily Grama Panchayat', localBodyNameMl: 'കുമളി ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'KML', areas: [{ code: 'KML', name: 'Kumily / Thekkady', name_ml: 'കുമളി / തേക്കടി' }] },
  { slug: 'peruvanthanam-gp', localBodyName: 'Peruvanthanam Grama Panchayat', localBodyNameMl: 'പെരുവന്താനം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'PRV', areas: [{ code: 'PRV', name: 'Peruvanthanam', name_ml: 'പെരുവന്താനം' }] },
  { slug: 'upputhara-gp', localBodyName: 'Upputhara Grama Panchayat', localBodyNameMl: 'ഉപ്പുതറ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'UPT', areas: [{ code: 'UPT', name: 'Upputhara', name_ml: 'ഉപ്പുതറ' }] },
  { slug: 'vandiperiyar-gp', localBodyName: 'Vandiperiyar Grama Panchayat', localBodyNameMl: 'വണ്ടിപ്പെരിയാർ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'VND', areas: [{ code: 'VND', name: 'Vandiperiyar', name_ml: 'വണ്ടിപ്പെരിയാർ' }] },
  { slug: 'thodupuzha-municipality', localBodyName: 'Thodupuzha Municipality', localBodyNameMl: 'തൊടുപുഴ നഗരസഭ', localBodyCode: 'TDP', areas: [{ code: 'TDP', name: 'Thodupuzha Town', name_ml: 'തൊടുപുഴ ടൗൺ' }] },
  { slug: 'alakode-idukki-gp', localBodyName: 'Alakode Grama Panchayat', localBodyNameMl: 'ആലക്കോട് ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'ALK', areas: [{ code: 'ALK', name: 'Alakode', name_ml: 'ആലക്കോട്' }] },
  { slug: 'edavetty-gp', localBodyName: 'Edavetty Grama Panchayat', localBodyNameMl: 'ഇടവെട്ടി ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'EDV', areas: [{ code: 'EDV', name: 'Edavetty', name_ml: 'ഇടവെട്ടി' }] },
  { slug: 'karimannoor-gp', localBodyName: 'Karimannoor Grama Panchayat', localBodyNameMl: 'കരിമണ്ണൂർ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'KRM', areas: [{ code: 'KRM', name: 'Karimannoor', name_ml: 'കരിമണ്ണൂർ' }] },
  { slug: 'karimkunnam-gp', localBodyName: 'Karimkunnam Grama Panchayat', localBodyNameMl: 'കരിങ്കുന്നം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'KKM', areas: [{ code: 'KKM', name: 'Karimkunnam', name_ml: 'കരിങ്കുന്നം' }] },
  { slug: 'kodikulam-gp', localBodyName: 'Kodikulam Grama Panchayat', localBodyNameMl: 'കോടിക്കുളം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'KDK', areas: [{ code: 'KDK', name: 'Kodikulam', name_ml: 'കോടിക്കുളം' }] },
  { slug: 'kudayathoor-gp', localBodyName: 'Kudayathoor Grama Panchayat', localBodyNameMl: 'കുടയത്തൂർ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'KDY', areas: [{ code: 'KDY', name: 'Kudayathoor', name_ml: 'കുടയത്തൂർ' }] },
  { slug: 'kumaramangalam-gp', localBodyName: 'Kumaramangalam Grama Panchayat', localBodyNameMl: 'കുമാരമംഗലം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'KMG', areas: [{ code: 'KMG', name: 'Kumaramangalam', name_ml: 'കുമാരമംഗലം' }] },
  { slug: 'manakkad-gp', localBodyName: 'Manakkad Grama Panchayat', localBodyNameMl: 'മണക്കാട് ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'MNK', areas: [{ code: 'MNK', name: 'Manakkad', name_ml: 'മണക്കാട്' }] },
  { slug: 'muttom-gp', localBodyName: 'Muttom Grama Panchayat', localBodyNameMl: 'മുട്ടം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'MTM', areas: [{ code: 'MTM', name: 'Muttom', name_ml: 'മുട്ടം' }] },
  { slug: 'purapuzha-gp', localBodyName: 'Purapuzha Grama Panchayat', localBodyNameMl: 'പുറപ്പുഴ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'PRP', areas: [{ code: 'PRP', name: 'Purapuzha', name_ml: 'പുറപ്പുഴ' }] },
  { slug: 'udumbannoor-gp', localBodyName: 'Udumbannoor Grama Panchayat', localBodyNameMl: 'ഉടുമ്പന്നൂർ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'UDN', areas: [{ code: 'UDN', name: 'Udumbannoor', name_ml: 'ഉടുമ്പന്നൂർ' }] },
  { slug: 'vannappuram-gp', localBodyName: 'Vannappuram Grama Panchayat', localBodyNameMl: 'വണ്ണപ്പുറം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'VNP', areas: [{ code: 'VNP', name: 'Vannappuram', name_ml: 'വണ്ണപ്പുറം' }] },
  { slug: 'velliyamattom-gp', localBodyName: 'Velliyamattom Grama Panchayat', localBodyNameMl: 'വെള്ളിയാമറ്റം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'VLM', areas: [{ code: 'VLM', name: 'Velliyamattom', name_ml: 'വെള്ളിയാമറ്റം' }] },
  { slug: 'kattappana-municipality', localBodyName: 'Kattappana Municipality', localBodyNameMl: 'കട്ടപ്പന നഗരസഭ', localBodyCode: 'KTP', areas: [{ code: 'KTP', name: 'Kattappana Town', name_ml: 'കട്ടപ്പന ടൗൺ' }] },
  { slug: 'chakkupallam-gp', localBodyName: 'Chakkupallam Grama Panchayat', localBodyNameMl: 'ചക്കുപള്ളം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'CKP', areas: [{ code: 'CKP', name: 'Chakkupallam', name_ml: 'ചക്കുപള്ളം' }] },
  { slug: 'erattayar-gp', localBodyName: 'Erattayar Grama Panchayat', localBodyNameMl: 'ഇരട്ടയാർ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'ERT', areas: [{ code: 'ERT', name: 'Erattayar', name_ml: 'ഇരട്ടയാർ' }] },
  { slug: 'karunapuram-gp', localBodyName: 'Karunapuram Grama Panchayat', localBodyNameMl: 'കരുണാപുരം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'KRN', areas: [{ code: 'KRN', name: 'Karunapuram', name_ml: 'കരുണാപുരം' }] },
  { slug: 'nedumkandam-gp', localBodyName: 'Nedumkandam Grama Panchayat', localBodyNameMl: 'നെടുങ്കണ്ടം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'NDK', areas: [{ code: 'NDK', name: 'Nedumkandam', name_ml: 'നെടുങ്കണ്ടം' }] },
  { slug: 'pampadumpara-gp', localBodyName: 'Pampadumpara Grama Panchayat', localBodyNameMl: 'പാമ്പാടുംപാറ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'PMP', areas: [{ code: 'PMP', name: 'Pampadumpara', name_ml: 'പാമ്പാടുംപാറ' }] },
  { slug: 'rajakkad-gp', localBodyName: 'Rajakkad Grama Panchayat', localBodyNameMl: 'രാജാക്കാട് ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'RJN', areas: [{ code: 'RJN', name: 'Rajakkad', name_ml: 'രാജാക്കാട്' }] },
  { slug: 'rajakumary-gp', localBodyName: 'Rajakumary Grama Panchayat', localBodyNameMl: 'രാജകുമാരി ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'RJK', areas: [{ code: 'RJK', name: 'Rajakumary', name_ml: 'രാജകുമാരി' }] },
  { slug: 'santhanpara-gp', localBodyName: 'Santhanpara Grama Panchayat', localBodyNameMl: 'ശാന്തൻപാറ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'SNP', areas: [{ code: 'SNP', name: 'Santhanpara', name_ml: 'ശാന്തൻപാറ' }] },
  { slug: 'senapathy-gp', localBodyName: 'Senapathy Grama Panchayat', localBodyNameMl: 'സേനാപതി ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'SEN', areas: [{ code: 'SEN', name: 'Senapathy', name_ml: 'സേനാപതി' }] },
  { slug: 'udumbanchola-gp', localBodyName: 'Udumbanchola Grama Panchayat', localBodyNameMl: 'ഉടുമ്പൻചോല ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'UDC', areas: [{ code: 'UDC', name: 'Udumbanchola', name_ml: 'ഉടുമ്പൻചോല' }] },
  { slug: 'vandanmedu-gp', localBodyName: 'Vandanmedu Grama Panchayat', localBodyNameMl: 'വണ്ടൻമേട് ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'VDM', areas: [{ code: 'VDM', name: 'Vandanmedu', name_ml: 'വണ്ടൻമേട്' }] },
  { slug: 'vazhathope-gp', localBodyName: 'Vazhathope Grama Panchayat', localBodyNameMl: 'വാഴത്തോപ്പ് ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'VZT', areas: [{ code: 'VZT', name: 'Cheruthoni / Vazhathope', name_ml: 'ചെറുതോണി / വാഴത്തോപ്പ്' }] },
  { slug: 'arakulam-gp', localBodyName: 'Arakulam Grama Panchayat', localBodyNameMl: 'അറക്കുളം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'ARK', areas: [{ code: 'ARK', name: 'Arakulam', name_ml: 'അറക്കുളം' }] },
  { slug: 'ayyappancoil-gp', localBodyName: 'Ayyappancoil Grama Panchayat', localBodyNameMl: 'അയ്യപ്പൻകോവിൽ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'AYP', areas: [{ code: 'AYP', name: 'Ayyappancoil', name_ml: 'അയ്യപ്പൻകോവിൽ' }] },
  { slug: 'kamakshy-gp', localBodyName: 'Kamakshy Grama Panchayat', localBodyNameMl: 'കാമക്ഷി ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'KMK', areas: [{ code: 'KMK', name: 'Kamakshy', name_ml: 'കാമക്ഷി' }] },
  { slug: 'kanchiyar-gp', localBodyName: 'Kanchiyar Grama Panchayat', localBodyNameMl: 'കാഞ്ചിയാർ ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'KNC', areas: [{ code: 'KNC', name: 'Kanchiyar', name_ml: 'കാഞ്ചിയാർ' }] },
  { slug: 'kanjikuzhy-idukki-gp', localBodyName: 'Kanjikuzhy Grama Panchayat (Idukki)', localBodyNameMl: 'കഞ്ഞിക്കുഴി ഗ്രാമപഞ്ചായത്ത് (ഇടുക്കി)', localBodyCode: 'KJK', areas: [{ code: 'KJK', name: 'Kanjikuzhy (Idukki)', name_ml: 'കഞ്ഞിക്കുഴി' }] },
  { slug: 'konnathady-gp', localBodyName: 'Konnathady Grama Panchayat', localBodyNameMl: 'കൊന്നത്തടി ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'KNT', areas: [{ code: 'KNT', name: 'Konnathady', name_ml: 'കൊന്നത്തടി' }] },
  { slug: 'mariyapuram-gp', localBodyName: 'Mariyapuram Grama Panchayat', localBodyNameMl: 'മരിയാപുരം ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'MRP', areas: [{ code: 'MRP', name: 'Mariyapuram', name_ml: 'മരിയാപുരം' }] },
  { slug: 'vathikudy-gp', localBodyName: 'Vathikudy Grama Panchayat', localBodyNameMl: 'വാത്തിക്കുടി ഗ്രാമപഞ്ചായത്ത്', localBodyCode: 'VTK', areas: [{ code: 'VTK', name: 'Vathikudy', name_ml: 'വാത്തിക്കുടി' }] },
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
