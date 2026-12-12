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
