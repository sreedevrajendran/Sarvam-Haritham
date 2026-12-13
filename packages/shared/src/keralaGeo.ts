export interface StaticLocalBody {
  name: string;
  name_ml: string;
  slug: string;
  type: 'municipality' | 'grama_panchayat';
  lat: number;
  lng: number;
}

export interface StaticTaluk {
  name: string;
  name_ml: string;
  slug: string;
  is_live: boolean;
  local_bodies?: StaticLocalBody[];
}

export interface StaticDistrict {
  name: string;
  name_ml: string;
  slug: string;
  is_live: boolean;
  taluks: StaticTaluk[];
}

export const CHENGANNUR_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Chengannur Municipality', name_ml: 'ചെങ്ങന്നൂർ നഗരസഭ', slug: 'chengannur-municipality', type: 'municipality', lat: 9.3186, lng: 76.6152 },
  { name: 'Ala Grama Panchayat', name_ml: 'ആല ഗ്രാമപഞ്ചായത്ത്', slug: 'ala-gp', type: 'grama_panchayat', lat: 9.2981, lng: 76.6285 },
  { name: 'Budhanoor Grama Panchayat', name_ml: 'ബുധനൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'budhanoor-gp', type: 'grama_panchayat', lat: 9.2894, lng: 76.5783 },
  { name: 'Cheriyanad Grama Panchayat', name_ml: 'ചെറിയനാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'cheriyanad-gp', type: 'grama_panchayat', lat: 9.2867, lng: 76.6189 },
  { name: 'Ennakkad Grama Panchayat', name_ml: 'എണ്ണയ്ക്കാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'ennakkad-gp', type: 'grama_panchayat', lat: 9.2775, lng: 76.5642 },
  { name: 'Kurattissery Grama Panchayat', name_ml: 'കുരട്ടിശ്ശേരി ഗ്രാമപഞ്ചായത്ത്', slug: 'kurattissery-gp', type: 'grama_panchayat', lat: 9.3278, lng: 76.5514 },
  { name: 'Mannar Grama Panchayat', name_ml: 'മാന്നാർ ഗ്രാമപഞ്ചായത്ത്', slug: 'mannar-gp', type: 'grama_panchayat', lat: 9.3172, lng: 76.5356 },
  { name: 'Mulakuzha Grama Panchayat', name_ml: 'മുളക്കുഴ ഗ്രാമപഞ്ചായത്ത്', slug: 'mulakuzha-gp', type: 'grama_panchayat', lat: 9.2724, lng: 76.6478 },
  { name: 'Pandanad Grama Panchayat', name_ml: 'പാണ്ടനാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'pandanad-gp', type: 'grama_panchayat', lat: 9.3358, lng: 76.5822 },
  { name: 'Puliyoor Grama Panchayat', name_ml: 'പുലിയൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'puliyoor-gp', type: 'grama_panchayat', lat: 9.2932, lng: 76.5978 },
  { name: 'Thiruvanvandoor Grama Panchayat', name_ml: 'തിരുവൻവണ്ടൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'thiruvanvandoor-gp', type: 'grama_panchayat', lat: 9.3492, lng: 76.5994 },
  { name: 'Venmony Grama Panchayat', name_ml: 'വെണ്മണി ഗ്രാമപഞ്ചായത്ത്', slug: 'venmony-gp', type: 'grama_panchayat', lat: 9.2564, lng: 76.6392 },
];

export const KARTHIKAPPALLY_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Haripad Municipality', name_ml: 'ഹരിപ്പാട് നഗരസഭ', slug: 'haripad-municipality', type: 'municipality', lat: 9.2804, lng: 76.4622 },
  { name: 'Kayamkulam Municipality', name_ml: 'കായംകുളം നഗരസഭ', slug: 'kayamkulam-municipality', type: 'municipality', lat: 9.1748, lng: 76.5015 },
  { name: 'Arattupuzha Grama Panchayat', name_ml: 'ആറാട്ടുപുഴ ഗ്രാമപഞ്ചായത്ത്', slug: 'arattupuzha-gp', type: 'grama_panchayat', lat: 9.1892, lng: 76.4021 },
  { name: 'Cheppad Grama Panchayat', name_ml: 'ചേപ്പാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'cheppad-gp', type: 'grama_panchayat', lat: 9.2392, lng: 76.4671 },
  { name: 'Cheruthana Grama Panchayat', name_ml: 'ചെറുതന ഗ്രാമപഞ്ചായത്ത്', slug: 'cheruthana-gp', type: 'grama_panchayat', lat: 9.3095, lng: 76.4678 },
  { name: 'Chingoli Grama Panchayat', name_ml: 'ചിങ്ങോലി ഗ്രാമപഞ്ചായത്ത്', slug: 'chingoli-gp', type: 'grama_panchayat', lat: 9.2225, lng: 76.4539 },
  { name: 'Devikulangara Grama Panchayat', name_ml: 'ദേവികുളങ്ങര ഗ്രാമപഞ്ചായത്ത്', slug: 'devikulangara-gp', type: 'grama_panchayat', lat: 9.1462, lng: 76.4841 },
  { name: 'Kandalloor Grama Panchayat', name_ml: 'കണ്ടല്ലൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'kandalloor-gp', type: 'grama_panchayat', lat: 9.1931, lng: 76.4492 },
  { name: 'Karthikappally Grama Panchayat', name_ml: 'കാർത്തികപ്പള്ളി ഗ്രാമപഞ്ചായത്ത്', slug: 'karthikappally-gp', type: 'grama_panchayat', lat: 9.2571, lng: 76.4525 },
  { name: 'Karuvatta Grama Panchayat', name_ml: 'കരുവാറ്റ ഗ്രാമപഞ്ചായത്ത്', slug: 'karuvatta-gp', type: 'grama_panchayat', lat: 9.3075, lng: 76.4375 },
  { name: 'Keerikkad Grama Panchayat', name_ml: 'കീരിക്കാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'keerikkad-gp', type: 'grama_panchayat', lat: 9.2055, lng: 76.4658 },
  { name: 'Krishnapuram Grama Panchayat', name_ml: 'കൃഷ്ണപുരം ഗ്രാമപഞ്ചായത്ത്', slug: 'krishnapuram-gp', type: 'grama_panchayat', lat: 9.1422, lng: 76.5192 },
  { name: 'Kumarapuram Grama Panchayat', name_ml: 'കുമാരപുരം ഗ്രാമപഞ്ചായത്ത്', slug: 'kumarapuram-gp', type: 'grama_panchayat', lat: 9.2614, lng: 76.4322 },
  { name: 'Muthukulam Grama Panchayat', name_ml: 'മുതുകുളം ഗ്രാമപഞ്ചായത്ത്', slug: 'muthukulam-gp', type: 'grama_panchayat', lat: 9.2188, lng: 76.4347 },
  { name: 'Pallipad Grama Panchayat', name_ml: 'പള്ളിപ്പാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'pallipad-gp', type: 'grama_panchayat', lat: 9.2932, lng: 76.4892 },
  { name: 'Pathiyoor Grama Panchayat', name_ml: 'പത്തിയൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'pathiyoor-gp', type: 'grama_panchayat', lat: 9.2041, lng: 76.4945 },
  { name: 'Thrikkunnapuzha Grama Panchayat', name_ml: 'തൃക്കുന്നപ്പുഴ ഗ്രാമപഞ്ചായത്ത്', slug: 'thrikkunnapuzha-gp', type: 'grama_panchayat', lat: 9.2535, lng: 76.4045 },
  { name: 'Veeyapuram Grama Panchayat', name_ml: 'വീയപുരം ഗ്രാമപഞ്ചായത്ത്', slug: 'veeyapuram-gp', type: 'grama_panchayat', lat: 9.3214, lng: 76.4912 },
];

export const CHERTHALA_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Cherthala Municipality', name_ml: 'ചേർത്തല നഗരസഭ', slug: 'cherthala-municipality', type: 'municipality', lat: 9.6838, lng: 76.3361 },
  { name: 'Arookutty Grama Panchayat', name_ml: 'അരൂക്കുറ്റി ഗ്രാമപഞ്ചായത്ത്', slug: 'arookutty-gp', type: 'grama_panchayat', lat: 9.8256, lng: 76.3536 },
  { name: 'Aroor Grama Panchayat', name_ml: 'അരൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'aroor-gp', type: 'grama_panchayat', lat: 9.8732, lng: 76.3069 },
  { name: 'Chennam Pallippuram Grama Panchayat', name_ml: 'ചേന്നം പള്ളിപ്പുറം ഗ്രാമപഞ്ചായത്ത്', slug: 'chennam-pallippuram-gp', type: 'grama_panchayat', lat: 9.7385, lng: 76.3489 },
  { name: 'Cherthala South Grama Panchayat', name_ml: 'ചേർത്തല സൗത്ത് ഗ്രാമപഞ്ചായത്ത്', slug: 'cherthala-south-gp', type: 'grama_panchayat', lat: 9.6562, lng: 76.3274 },
  { name: 'Ezhupunna Grama Panchayat', name_ml: 'എഴുപുന്ന ഗ്രാമപഞ്ചായത്ത്', slug: 'ezhupunna-gp', type: 'grama_panchayat', lat: 9.8142, lng: 76.3106 },
  { name: 'Kadakkarappally Grama Panchayat', name_ml: 'കടക്കരപ്പള്ളി ഗ്രാമപഞ്ചായത്ത്', slug: 'kadakkarappally-gp', type: 'grama_panchayat', lat: 9.6921, lng: 76.3025 },
  { name: 'Kanjikkuzhy Grama Panchayat', name_ml: 'കഞ്ഞിക്കുഴി ഗ്രാമപഞ്ചായത്ത്', slug: 'kanjikkuzhy-gp', type: 'grama_panchayat', lat: 9.6226, lng: 76.3396 },
  { name: 'Kodamthuruth Grama Panchayat', name_ml: 'കോടംതുരുത്ത് ഗ്രാമപഞ്ചായത്ത്', slug: 'kodamthuruth-gp', type: 'grama_panchayat', lat: 9.7972, lng: 76.3168 },
  { name: 'Kuthiathode Grama Panchayat', name_ml: 'കുത്തിയതോട് ഗ്രാമപഞ്ചായത്ത്', slug: 'kuthiathode-gp', type: 'grama_panchayat', lat: 9.7824, lng: 76.3145 },
  { name: 'Mararikulam North Grama Panchayat', name_ml: 'മാരാരിക്കുളം നോർത്ത് ഗ്രാമപഞ്ചായത്ത്', slug: 'mararikulam-north-gp', type: 'grama_panchayat', lat: 9.6054, lng: 76.3148 },
  { name: 'Panavally Grama Panchayat', name_ml: 'പാണാവള്ളി ഗ്രാമപഞ്ചായത്ത്', slug: 'panavally-gp', type: 'grama_panchayat', lat: 9.8058, lng: 76.3452 },
  { name: 'Pattanakkad Grama Panchayat', name_ml: 'പട്ടണക്കാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'pattanakkad-gp', type: 'grama_panchayat', lat: 9.7336, lng: 76.3175 },
  { name: 'Perumbalam Grama Panchayat', name_ml: 'പെരുമ്പളം ഗ്രാമപഞ്ചായത്ത്', slug: 'perumbalam-gp', type: 'grama_panchayat', lat: 9.8472, lng: 76.3578 },
  { name: 'Thaikattussery Grama Panchayat', name_ml: 'തൈക്കാട്ടുശ്ശേരി ഗ്രാമപഞ്ചായത്ത്', slug: 'thaikattussery-gp', type: 'grama_panchayat', lat: 9.7545, lng: 76.3472 },
  { name: 'Thanneermukkom Grama Panchayat', name_ml: 'തണ്ണീർമുക്കം ഗ്രാമപഞ്ചായത്ത്', slug: 'thanneermukkom-gp', type: 'grama_panchayat', lat: 9.6738, lng: 76.3869 },
  { name: 'Thuravoor Grama Panchayat', name_ml: 'തുറവൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'thuravoor-gp', type: 'grama_panchayat', lat: 9.7618, lng: 76.3156 },
  { name: 'Vayalar Grama Panchayat', name_ml: 'വയലാർ ഗ്രാമപഞ്ചായത്ത്', slug: 'vayalar-gp', type: 'grama_panchayat', lat: 9.7118, lng: 76.3274 },
];

export const AMBALAPPUZHA_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Alappuzha Municipality', name_ml: 'ആലപ്പുഴ നഗരസഭ', slug: 'alappuzha-municipality', type: 'municipality', lat: 9.4981, lng: 76.3388 },
  { name: 'Ambalappuzha North Grama Panchayat', name_ml: 'അമ്പലപ്പുഴ നോർത്ത് ഗ്രാമപഞ്ചായത്ത്', slug: 'ambalappuzha-north-gp', type: 'grama_panchayat', lat: 9.3895, lng: 76.3642 },
  { name: 'Ambalappuzha South Grama Panchayat', name_ml: 'അമ്പലപ്പുഴ സൗത്ത് ഗ്രാമപഞ്ചായത്ത്', slug: 'ambalappuzha-south-gp', type: 'grama_panchayat', lat: 9.3738, lng: 76.3678 },
  { name: 'Aryad Grama Panchayat', name_ml: 'ആര്യാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'aryad-gp', type: 'grama_panchayat', lat: 9.5342, lng: 76.3352 },
  { name: 'Mannanchery Grama Panchayat', name_ml: 'മണ്ണഞ്ചേരി ഗ്രാമപഞ്ചായത്ത്', slug: 'mannanchery-gp', type: 'grama_panchayat', lat: 9.5724, lng: 76.3575 },
  { name: 'Mararikulam South Grama Panchayat', name_ml: 'മാരാരിക്കുളം സൗത്ത് ഗ്രാമപഞ്ചായത്ത്', slug: 'mararikulam-south-gp', type: 'grama_panchayat', lat: 9.5668, lng: 76.3182 },
  { name: 'Punnapra North Grama Panchayat', name_ml: 'പുന്നപ്ര നോർത്ത് ഗ്രാമപഞ്ചായത്ത്', slug: 'punnapra-north-gp', type: 'grama_panchayat', lat: 9.4422, lng: 76.3492 },
  { name: 'Punnapra South Grama Panchayat', name_ml: 'പുന്നപ്ര സൗത്ത് ഗ്രാമപഞ്ചായത്ത്', slug: 'punnapra-south-gp', type: 'grama_panchayat', lat: 9.4235, lng: 76.3548 },
  { name: 'Purakkad Grama Panchayat', name_ml: 'പുറക്കാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'purakkad-gp', type: 'grama_panchayat', lat: 9.3542, lng: 76.3742 },
];

export const KUTTANAD_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Champakulam Grama Panchayat', name_ml: 'ചമ്പക്കുളം ഗ്രാമപഞ്ചായത്ത്', slug: 'champakulam-gp', type: 'grama_panchayat', lat: 9.4138, lng: 76.4106 },
  { name: 'Edathua Grama Panchayat', name_ml: 'എടത്വ ഗ്രാമപഞ്ചായത്ത്', slug: 'edathua-gp', type: 'grama_panchayat', lat: 9.3642, lng: 76.4692 },
  { name: 'Kainakary Grama Panchayat', name_ml: 'കൈനകരി ഗ്രാമപഞ്ചായത്ത്', slug: 'kainakary-gp', type: 'grama_panchayat', lat: 9.4902, lng: 76.3865 },
  { name: 'Kavalam Grama Panchayat', name_ml: 'കാവാലം ഗ്രാമപഞ്ചായത്ത്', slug: 'kavalam-gp', type: 'grama_panchayat', lat: 9.4612, lng: 76.4732 },
  { name: 'Muttar Grama Panchayat', name_ml: 'മുട്ടാർ ഗ്രാമപഞ്ചായത്ത്', slug: 'muttar-gp', type: 'grama_panchayat', lat: 9.3924, lng: 76.4658 },
  { name: 'Nedumudi Grama Panchayat', name_ml: 'നെടുമുടി ഗ്രാമപഞ്ചായത്ത്', slug: 'nedumudi-gp', type: 'grama_panchayat', lat: 9.4392, lng: 76.4285 },
  { name: 'Neelamperoor Grama Panchayat', name_ml: 'നീലംപേരൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'neelamperoor-gp', type: 'grama_panchayat', lat: 9.4978, lng: 76.4945 },
  { name: 'Pulincunnoo Grama Panchayat', name_ml: 'പുളിങ്കുന്ന് ഗ്രാമപഞ്ചായത്ത്', slug: 'pulincunnoo-gp', type: 'grama_panchayat', lat: 9.4432, lng: 76.4472 },
  { name: 'Ramankary Grama Panchayat', name_ml: 'രാമങ്കരി ഗ്രാമപഞ്ചായത്ത്', slug: 'ramankary-gp', type: 'grama_panchayat', lat: 9.4132, lng: 76.4648 },
  { name: 'Thakazhy Grama Panchayat', name_ml: 'തകഴി ഗ്രാമപഞ്ചായത്ത്', slug: 'thakazhy-gp', type: 'grama_panchayat', lat: 9.3802, lng: 76.4252 },
  { name: 'Thalavady Grama Panchayat', name_ml: 'തലവടി ഗ്രാമപഞ്ചായത്ത്', slug: 'thalavady-gp', type: 'grama_panchayat', lat: 9.3568, lng: 76.5015 },
  { name: 'Veliyanad Grama Panchayat', name_ml: 'വെളിയനാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'veliyanad-gp', type: 'grama_panchayat', lat: 9.4418, lng: 76.4892 },
];

export const MAVELIKKARA_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Mavelikkara Municipality', name_ml: 'മാവേലിക്കര നഗരസഭ', slug: 'mavelikkara-municipality', type: 'municipality', lat: 9.2458, lng: 76.5442 },
  { name: 'Bharanikkavu Grama Panchayat', name_ml: 'ഭരണിക്കാവ് ഗ്രാമപഞ്ചായത്ത്', slug: 'bharanikkavu-gp', type: 'grama_panchayat', lat: 9.1815, lng: 76.5782 },
  { name: 'Chettikulangara Grama Panchayat', name_ml: 'ചെട്ടികുളങ്ങര ഗ്രാമപഞ്ചായത്ത്', slug: 'chettikulangara-gp', type: 'grama_panchayat', lat: 9.2368, lng: 76.5205 },
  { name: 'Chennithala Thriperumthura Grama Panchayat', name_ml: 'ചെന്നിത്തല തൃപ്പെരുന്തുറ ഗ്രാമപഞ്ചായത്ത്', slug: 'chennithala-gp', type: 'grama_panchayat', lat: 9.2775, lng: 76.5432 },
  { name: 'Chunakkara Grama Panchayat', name_ml: 'ചുനക്കര ഗ്രാമപഞ്ചായത്ത്', slug: 'chunakkara-gp', type: 'grama_panchayat', lat: 9.1892, lng: 76.6205 },
  { name: 'Mavelikkara Thamarakulam Grama Panchayat', name_ml: 'മാവേലിക്കര താമരക്കുളം ഗ്രാമപഞ്ചായത്ത്', slug: 'thamarakulam-gp', type: 'grama_panchayat', lat: 9.1462, lng: 76.5978 },
  { name: 'Mavelikkara Thekkekkara Grama Panchayat', name_ml: 'മാവേലിക്കര തെക്കേക്കര ഗ്രാമപഞ്ചായത്ത്', slug: 'thekkekkara-gp', type: 'grama_panchayat', lat: 9.2185, lng: 76.5642 },
  { name: 'Nooranad Grama Panchayat', name_ml: 'നൂറനാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'nooranad-gp', type: 'grama_panchayat', lat: 9.1885, lng: 76.6525 },
  { name: 'Palamel Grama Panchayat', name_ml: 'പാലമേൽ ഗ്രാമപഞ്ചായത്ത്', slug: 'palamel-gp', type: 'grama_panchayat', lat: 9.1528, lng: 76.6422 },
  { name: 'Thazhakara Grama Panchayat', name_ml: 'തഴക്കര ഗ്രാമപഞ്ചായത്ത്', slug: 'thazhakara-gp', type: 'grama_panchayat', lat: 9.2405, lng: 76.5712 },
  { name: 'Vallikunnam Grama Panchayat', name_ml: 'വള്ളികുന്നം ഗ്രാമപഞ്ചായത്ത്', slug: 'vallikunnam-gp', type: 'grama_panchayat', lat: 9.1268, lng: 76.5572 },
];

export const ADOOR_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Adoor Municipality', name_ml: 'അടൂർ നഗരസഭ', slug: 'adoor-municipality', type: 'municipality', lat: 9.1526, lng: 76.7358 },
  { name: 'Pandalam Municipality', name_ml: 'പന്തളം നഗരസഭ', slug: 'pandalam-municipality', type: 'municipality', lat: 9.2254, lng: 76.6782 },
  { name: 'Enadimangalam Grama Panchayat', name_ml: 'ഏനാദിമംഗലം ഗ്രാമപഞ്ചായത്ത്', slug: 'enadimangalam-gp', type: 'grama_panchayat', lat: 9.1225, lng: 76.8124 },
  { name: 'Erathu Grama Panchayat', name_ml: 'ഏറത്ത് ഗ്രാമപഞ്ചായത്ത്', slug: 'erathu-gp', type: 'grama_panchayat', lat: 9.1362, lng: 76.7265 },
  { name: 'Ezhamkulam Grama Panchayat', name_ml: 'ഏഴംകുളം ഗ്രാമപഞ്ചായത്ത്', slug: 'ezhamkulam-gp', type: 'grama_panchayat', lat: 9.1635, lng: 76.7745 },
  { name: 'Kadampanad Grama Panchayat', name_ml: 'കടമ്പനാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'kadampanad-gp', type: 'grama_panchayat', lat: 9.0928, lng: 76.6952 },
  { name: 'Kodumon Grama Panchayat', name_ml: 'കൊടുമൺ ഗ്രാമപഞ്ചായത്ത്', slug: 'kodumon-gp', type: 'grama_panchayat', lat: 9.1924, lng: 76.7728 },
  { name: 'Pallickal Grama Panchayat', name_ml: 'പള്ളിക്കൽ ഗ്രാമപഞ്ചായത്ത്', slug: 'pallickal-gp', type: 'grama_panchayat', lat: 9.1462, lng: 76.6738 },
  { name: 'Pandalam Thekkekkara Grama Panchayat', name_ml: 'പന്തളം തെക്കേക്കര ഗ്രാമപഞ്ചായത്ത്', slug: 'pandalam-thekkekkara-gp', type: 'grama_panchayat', lat: 9.2054, lng: 76.6924 },
];

export const KONNI_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Konni Grama Panchayat', name_ml: 'കോന്നി ഗ്രാമപഞ്ചായത്ത്', slug: 'konni-gp', type: 'grama_panchayat', lat: 9.2292, lng: 76.8492 },
  { name: 'Aruvappulam Grama Panchayat', name_ml: 'അരുവാപ്പുലം ഗ്രാമപഞ്ചായത്ത്', slug: 'aruvappulam-gp', type: 'grama_panchayat', lat: 9.2215, lng: 76.8758 },
  { name: 'Chittar Grama Panchayat', name_ml: 'ചിറ്റാർ ഗ്രാമപഞ്ചായത്ത്', slug: 'chittar-gp', type: 'grama_panchayat', lat: 9.3365, lng: 76.9428 },
  { name: 'Kalanjoor Grama Panchayat', name_ml: 'കലഞ്ഞൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'kalanjoor-gp', type: 'grama_panchayat', lat: 9.1452, lng: 76.8495 },
  { name: 'Malayalapuzha Grama Panchayat', name_ml: 'മലയാലപ്പുഴ ഗ്രാമപഞ്ചായത്ത്', slug: 'malayalapuzha-gp', type: 'grama_panchayat', lat: 9.2615, lng: 76.8352 },
  { name: 'Mylapra Grama Panchayat', name_ml: 'മൈലപ്ര ഗ്രാമപഞ്ചായത്ത്', slug: 'mylapra-gp', type: 'grama_panchayat', lat: 9.2598, lng: 76.8092 },
  { name: 'Pramadom Grama Panchayat', name_ml: 'പ്രമാടം ഗ്രാമപഞ്ചായത്ത്', slug: 'pramadom-gp', type: 'grama_panchayat', lat: 9.2165, lng: 76.8125 },
  { name: 'Seethathodu Grama Panchayat', name_ml: 'സീതത്തോട് ഗ്രാമപഞ്ചായത്ത്', slug: 'seethathodu-gp', type: 'grama_panchayat', lat: 9.3185, lng: 76.9825 },
  { name: 'Thannithodu Grama Panchayat', name_ml: 'തണ്ണിത്തോട് ഗ്രാമപഞ്ചായത്ത്', slug: 'thannithodu-gp', type: 'grama_panchayat', lat: 9.2562, lng: 76.9245 },
  { name: 'Vallicode Grama Panchayat', name_ml: 'വള്ളിക്കോട് ഗ്രാമപഞ്ചായത്ത്', slug: 'vallicode-gp', type: 'grama_panchayat', lat: 9.2185, lng: 76.7792 },
];

export const KOZHENCHERRY_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Pathanamthitta Municipality', name_ml: 'പത്തനംതിട്ട നഗരസഭ', slug: 'pathanamthitta-municipality', type: 'municipality', lat: 9.2648, lng: 76.7870 },
  { name: 'Aranmula Grama Panchayat', name_ml: 'ആറന്മുള ഗ്രാമപഞ്ചായത്ത്', slug: 'aranmula-gp', type: 'grama_panchayat', lat: 9.3278, lng: 76.6882 },
  { name: 'Chenneerkara Grama Panchayat', name_ml: 'ചെന്നീർക്കര ഗ്രാമപഞ്ചായത്ത്', slug: 'chenneerkara-gp', type: 'grama_panchayat', lat: 9.2422, lng: 76.7325 },
  { name: 'Elanthoor Grama Panchayat', name_ml: 'ഇലന്തൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'elanthoor-gp', type: 'grama_panchayat', lat: 9.2952, lng: 76.7425 },
  { name: 'Kozhencherry Grama Panchayat', name_ml: 'കോഴഞ്ചേരി ഗ്രാമപഞ്ചായത്ത്', slug: 'kozhencherry-gp', type: 'grama_panchayat', lat: 9.3362, lng: 76.7115 },
  { name: 'Kulanada Grama Panchayat', name_ml: 'കുളനട ഗ്രാമപഞ്ചായത്ത്', slug: 'kulanada-gp', type: 'grama_panchayat', lat: 9.2485, lng: 76.6885 },
  { name: 'Mallapuzhassery Grama Panchayat', name_ml: 'മല്ലപ്പുഴശ്ശേരി ഗ്രാമപഞ്ചായത്ത്', slug: 'mallapuzhassery-gp', type: 'grama_panchayat', lat: 9.3215, lng: 76.7275 },
  { name: 'Mezhuveli Grama Panchayat', name_ml: 'മെഴുവേലി ഗ്രാമപഞ്ചായത്ത്', slug: 'mezhuveli-gp', type: 'grama_panchayat', lat: 9.2915, lng: 76.6782 },
  { name: 'Naranganam Grama Panchayat', name_ml: 'നാരങ്ങാനം ഗ്രാമപഞ്ചായത്ത്', slug: 'naranganam-gp', type: 'grama_panchayat', lat: 9.3285, lng: 76.7625 },
  { name: 'Omalloor Grama Panchayat', name_ml: 'ഓമല്ലൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'omalloor-gp', type: 'grama_panchayat', lat: 9.2425, lng: 76.7685 },
];

export const MALLAPPALLY_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Mallappally Grama Panchayat', name_ml: 'മല്ലപ്പള്ളി ഗ്രാമപഞ്ചായത്ത്', slug: 'mallappally-gp', type: 'grama_panchayat', lat: 9.4495, lng: 76.6525 },
  { name: 'Anicadu Grama Panchayat', name_ml: 'ആനിക്കാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'anicadu-gp', type: 'grama_panchayat', lat: 9.4765, lng: 76.6712 },
  { name: 'Ezhumattoor Grama Panchayat', name_ml: 'എഴുമറ്റൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'ezhumattoor-gp', type: 'grama_panchayat', lat: 9.4065, lng: 76.6852 },
  { name: 'Kallooppara Grama Panchayat', name_ml: 'കല്ലൂപ്പാറ ഗ്രാമപഞ്ചായത്ത്', slug: 'kallooppara-gp', type: 'grama_panchayat', lat: 9.4135, lng: 76.6425 },
  { name: 'Kottanad Grama Panchayat', name_ml: 'കൊറ്റനാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'kottanad-gp', type: 'grama_panchayat', lat: 9.4235, lng: 76.7425 },
  { name: 'Kottangal Grama Panchayat', name_ml: 'കോട്ടാങ്ങൽ ഗ്രാമപഞ്ചായത്ത്', slug: 'kottangal-gp', type: 'grama_panchayat', lat: 9.4615, lng: 76.7295 },
  { name: 'Kunnamthanam Grama Panchayat', name_ml: 'കുന്നന്താനം ഗ്രാമപഞ്ചായത്ത്', slug: 'kunnamthanam-gp', type: 'grama_panchayat', lat: 9.4395, lng: 76.6095 },
  { name: 'Puramattom Grama Panchayat', name_ml: 'പുറമറ്റം ഗ്രാമപഞ്ചായത്ത്', slug: 'puramattom-gp', type: 'grama_panchayat', lat: 9.3665, lng: 76.6625 },
  { name: 'Thelliyoor Grama Panchayat', name_ml: 'തെള്ളിയൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'thelliyoor-gp', type: 'grama_panchayat', lat: 9.3925, lng: 76.7125 },
];

export const RANNI_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Ranni Grama Panchayat', name_ml: 'റാന്നി ഗ്രാമപഞ്ചായത്ത്', slug: 'ranni-gp', type: 'grama_panchayat', lat: 9.3865, lng: 76.7852 },
  { name: 'Ayroor Grama Panchayat', name_ml: 'അയിരൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'ayroor-gp', type: 'grama_panchayat', lat: 9.3545, lng: 76.7195 },
  { name: 'Cherukole Grama Panchayat', name_ml: 'ചെറുകോൽ ഗ്രാമപഞ്ചായത്ത്', slug: 'cherukole-gp', type: 'grama_panchayat', lat: 9.3565, lng: 76.7525 },
  { name: 'Naranammoozhy Grama Panchayat', name_ml: 'നാറാണംമൂഴി ഗ്രാമപഞ്ചായത്ത്', slug: 'naranammoozhy-gp', type: 'grama_panchayat', lat: 9.3725, lng: 76.8495 },
  { name: 'Ranni Angadi Grama Panchayat', name_ml: 'റാന്നി അങ്ങാടി ഗ്രാമപഞ്ചായത്ത്', slug: 'ranni-angadi-gp', type: 'grama_panchayat', lat: 9.3945, lng: 76.7745 },
  { name: 'Ranni Pazhavangadi Grama Panchayat', name_ml: 'റാന്നി പഴവങ്ങാടി ഗ്രാമപഞ്ചായത്ത്', slug: 'ranni-pazhavangadi-gp', type: 'grama_panchayat', lat: 9.3895, lng: 76.8125 },
  { name: 'Ranni Perunad Grama Panchayat', name_ml: 'റാന്നി പെരുനാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'ranni-perunad-gp', type: 'grama_panchayat', lat: 9.3555, lng: 76.8795 },
  { name: 'Vadasserikkara Grama Panchayat', name_ml: 'വടശ്ശേരിക്കര ഗ്രാമപഞ്ചായത്ത്', slug: 'vadasserikkara-gp', type: 'grama_panchayat', lat: 9.3295, lng: 76.8355 },
  { name: 'Vechoochira Grama Panchayat', name_ml: 'വെച്ചൂച്ചിറ ഗ്രാമപഞ്ചായത്ത്', slug: 'vechoochira-gp', type: 'grama_panchayat', lat: 9.4245, lng: 76.8545 },
];

export const THIRUVALLA_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Thiruvalla Municipality', name_ml: 'തിരുവല്ല നഗരസഭ', slug: 'thiruvalla-municipality', type: 'municipality', lat: 9.3853, lng: 76.5750 },
  { name: 'Eraviperoor Grama Panchayat', name_ml: 'ഇരവിപേരൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'eraviperoor-gp', type: 'grama_panchayat', lat: 9.3735, lng: 76.6315 },
  { name: 'Kadapra Grama Panchayat', name_ml: 'കടപ്ര ഗ്രാമപഞ്ചായത്ത്', slug: 'kadapra-gp', type: 'grama_panchayat', lat: 9.3495, lng: 76.5355 },
  { name: 'Kaviyoor Grama Panchayat', name_ml: 'കവിയൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'kaviyoor-gp', type: 'grama_panchayat', lat: 9.3925, lng: 76.6125 },
  { name: 'Koipuram Grama Panchayat', name_ml: 'കോയിപ്രം ഗ്രാമപഞ്ചായത്ത്', slug: 'koipuram-gp', type: 'grama_panchayat', lat: 9.3535, lng: 76.6625 },
  { name: 'Kuttoor Grama Panchayat', name_ml: 'കുറ്റൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'kuttoor-gp', type: 'grama_panchayat', lat: 9.3485, lng: 76.5795 },
  { name: 'Nedumpuram Grama Panchayat', name_ml: 'നെടുമ്പുറം ഗ്രാമപഞ്ചായത്ത്', slug: 'nedumpuram-gp', type: 'grama_panchayat', lat: 9.3825, lng: 76.5325 },
  { name: 'Niranam Grama Panchayat', name_ml: 'നിരണം ഗ്രാമപഞ്ചായത്ത്', slug: 'niranam-gp', type: 'grama_panchayat', lat: 9.3425, lng: 76.5125 },
  { name: 'Peringara Grama Panchayat', name_ml: 'പെരിങ്ങര ഗ്രാമപഞ്ചായത്ത്', slug: 'peringara-gp', type: 'grama_panchayat', lat: 9.3835, lng: 76.5515 },
  { name: 'Thottappuzhassery Grama Panchayat', name_ml: 'തോട്ടപ്പുഴശ്ശേരി ഗ്രാമപഞ്ചായത്ത്', slug: 'thottappuzhassery-gp', type: 'grama_panchayat', lat: 9.3565, lng: 76.6885 },
];

export const DEVIKULAM_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Munnar Grama Panchayat', name_ml: 'മൂന്നാർ ഗ്രാമപഞ്ചായത്ത്', slug: 'munnar-gp', type: 'grama_panchayat', lat: 10.0889, lng: 77.0595 },
  { name: 'Adimali Grama Panchayat', name_ml: 'അടിമാലി ഗ്രാമപഞ്ചായത്ത്', slug: 'adimali-gp', type: 'grama_panchayat', lat: 10.0155, lng: 76.9525 },
  { name: 'Bisonvalley Grama Panchayat', name_ml: 'ബൈസൺവാലി ഗ്രാമപഞ്ചായത്ത്', slug: 'bisonvalley-gp', type: 'grama_panchayat', lat: 9.9925, lng: 77.1245 },
  { name: 'Chinnakanal Grama Panchayat', name_ml: 'ചിന്നക്കനാൽ ഗ്രാമപഞ്ചായത്ത്', slug: 'chinnakanal-gp', type: 'grama_panchayat', lat: 10.0325, lng: 77.1755 },
  { name: 'Devikulam Grama Panchayat', name_ml: 'ദേവികുളം ഗ്രാമപഞ്ചായത്ത്', slug: 'devikulam-gp', type: 'grama_panchayat', lat: 10.0625, lng: 77.1055 },
  { name: 'Edamalakkudy Grama Panchayat', name_ml: 'ഇടമലക്കുടി ഗ്രാമപഞ്ചായത്ത്', slug: 'edamalakkudy-gp', type: 'grama_panchayat', lat: 10.1745, lng: 77.0425 },
  { name: 'Kanthalloor Grama Panchayat', name_ml: 'കാന്തല്ലൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'kanthalloor-gp', type: 'grama_panchayat', lat: 10.2155, lng: 77.1955 },
  { name: 'Mankulam Grama Panchayat', name_ml: 'മാങ്കുളം ഗ്രാമപഞ്ചായത്ത്', slug: 'mankulam-gp', type: 'grama_panchayat', lat: 10.1155, lng: 76.9255 },
  { name: 'Marayoor Grama Panchayat', name_ml: 'മറയൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'marayoor-gp', type: 'grama_panchayat', lat: 10.2755, lng: 77.1625 },
  { name: 'Pallivasal Grama Panchayat', name_ml: 'പള്ളിവാസൽ ഗ്രാമപഞ്ചായത്ത്', slug: 'pallivasal-gp', type: 'grama_panchayat', lat: 10.0455, lng: 77.0355 },
  { name: 'Vattavada Grama Panchayat', name_ml: 'വട്ടവട ഗ്രാമപഞ്ചായത്ത്', slug: 'vattavada-gp', type: 'grama_panchayat', lat: 10.1755, lng: 77.2625 },
  { name: 'Vellathooval Grama Panchayat', name_ml: 'വെള്ളത്തൂവൽ ഗ്രാമപഞ്ചായത്ത്', slug: 'vellathooval-gp', type: 'grama_panchayat', lat: 9.9955, lng: 77.0155 },
];

export const PEERMADE_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Peermade Grama Panchayat', name_ml: 'പീരുമേട് ഗ്രാമപഞ്ചായത്ത്', slug: 'peermade-gp', type: 'grama_panchayat', lat: 9.5755, lng: 76.9855 },
  { name: 'Elappara Grama Panchayat', name_ml: 'ഏലപ്പാറ ഗ്രാമപഞ്ചായത്ത്', slug: 'elappara-gp', type: 'grama_panchayat', lat: 9.6255, lng: 76.9825 },
  { name: 'Kokkayar Grama Panchayat', name_ml: 'കൊക്കയാർ ഗ്രാമപഞ്ചായത്ത്', slug: 'kokkayar-gp', type: 'grama_panchayat', lat: 9.5455, lng: 76.8955 },
  { name: 'Kumily Grama Panchayat', name_ml: 'കുമളി ഗ്രാമപഞ്ചായത്ത്', slug: 'kumily-gp', type: 'grama_panchayat', lat: 9.6055, lng: 77.1655 },
  { name: 'Peruvanthanam Grama Panchayat', name_ml: 'പെരുവന്താനം ഗ്രാമപഞ്ചായത്ത്', slug: 'peruvanthanam-gp', type: 'grama_panchayat', lat: 9.5455, lng: 76.9255 },
  { name: 'Upputhara Grama Panchayat', name_ml: 'ഉപ്പുതറ ഗ്രാമപഞ്ചായത്ത്', slug: 'upputhara-gp', type: 'grama_panchayat', lat: 9.6855, lng: 77.0255 },
  { name: 'Vandiperiyar Grama Panchayat', name_ml: 'വണ്ടിപ്പെരിയാർ ഗ്രാമപഞ്ചായത്ത്', slug: 'vandiperiyar-gp', type: 'grama_panchayat', lat: 9.5725, lng: 77.0955 },
];

export const THODUPUZHA_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Thodupuzha Municipality', name_ml: 'തൊടുപുഴ നഗരസഭ', slug: 'thodupuzha-municipality', type: 'municipality', lat: 9.8959, lng: 76.7184 },
  { name: 'Alakode Grama Panchayat', name_ml: 'ആലക്കോട് ഗ്രാമപഞ്ചായത്ത്', slug: 'alakode-idukki-gp', type: 'grama_panchayat', lat: 9.8525, lng: 76.7625 },
  { name: 'Edavetty Grama Panchayat', name_ml: 'ഇടവെട്ടി ഗ്രാമപഞ്ചായത്ത്', slug: 'edavetty-gp', type: 'grama_panchayat', lat: 9.9055, lng: 76.7455 },
  { name: 'Karimannoor Grama Panchayat', name_ml: 'കരിമണ്ണൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'karimannoor-gp', type: 'grama_panchayat', lat: 9.9355, lng: 76.7855 },
  { name: 'Karimkunnam Grama Panchayat', name_ml: 'കരിങ്കുന്നം ഗ്രാമപഞ്ചായത്ത്', slug: 'karimkunnam-gp', type: 'grama_panchayat', lat: 9.8555, lng: 76.6955 },
  { name: 'Kodikulam Grama Panchayat', name_ml: 'കോടിക്കുളം ഗ്രാമപഞ്ചായത്ത്', slug: 'kodikulam-gp', type: 'grama_panchayat', lat: 9.9655, lng: 76.7755 },
  { name: 'Kudayathoor Grama Panchayat', name_ml: 'കുടയത്തൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'kudayathoor-gp', type: 'grama_panchayat', lat: 9.8255, lng: 76.8255 },
  { name: 'Kumaramangalam Grama Panchayat', name_ml: 'കുമാരമംഗലം ഗ്രാമപഞ്ചായത്ത്', slug: 'kumaramangalam-gp', type: 'grama_panchayat', lat: 9.9255, lng: 76.6955 },
  { name: 'Manakkad Grama Panchayat', name_ml: 'മണക്കാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'manakkad-gp', type: 'grama_panchayat', lat: 9.8855, lng: 76.6855 },
  { name: 'Muttom Grama Panchayat', name_ml: 'മുട്ടം ഗ്രാമപഞ്ചായത്ത്', slug: 'muttom-gp', type: 'grama_panchayat', lat: 9.8355, lng: 76.7355 },
  { name: 'Purapuzha Grama Panchayat', name_ml: 'പുറപ്പുഴ ഗ്രാമപഞ്ചായത്ത്', slug: 'purapuzha-gp', type: 'grama_panchayat', lat: 9.8655, lng: 76.6555 },
  { name: 'Udumbannoor Grama Panchayat', name_ml: 'ഉടുമ്പന്നൂർ ഗ്രാമപഞ്ചായത്ത്', slug: 'udumbannoor-gp', type: 'grama_panchayat', lat: 9.9555, lng: 76.8155 },
  { name: 'Vannappuram Grama Panchayat', name_ml: 'വണ്ണപ്പുറം ഗ്രാമപഞ്ചായത്ത്', slug: 'vannappuram-gp', type: 'grama_panchayat', lat: 9.9855, lng: 76.8355 },
  { name: 'Velliyamattom Grama Panchayat', name_ml: 'വെള്ളിയാമറ്റം ഗ്രാമപഞ്ചായത്ത്', slug: 'velliyamattom-gp', type: 'grama_panchayat', lat: 9.8755, lng: 76.8355 },
];

export const UDUMBANCHOLA_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Kattappana Municipality', name_ml: 'കട്ടപ്പന നഗരസഭ', slug: 'kattappana-municipality', type: 'municipality', lat: 9.7555, lng: 77.1155 },
  { name: 'Chakkupallam Grama Panchayat', name_ml: 'ചക്കുപള്ളം ഗ്രാമപഞ്ചായത്ത്', slug: 'chakkupallam-gp', type: 'grama_panchayat', lat: 9.6655, lng: 77.1555 },
  { name: 'Erattayar Grama Panchayat', name_ml: 'ഇരട്ടയാർ ഗ്രാമപഞ്ചായത്ത്', slug: 'erattayar-gp', type: 'grama_panchayat', lat: 9.8155, lng: 77.1155 },
  { name: 'Karunapuram Grama Panchayat', name_ml: 'കരുണാപുരം ഗ്രാമപഞ്ചായത്ത്', slug: 'karunapuram-gp', type: 'grama_panchayat', lat: 9.7755, lng: 77.1955 },
  { name: 'Nedumkandam Grama Panchayat', name_ml: 'നെടുങ്കണ്ടം ഗ്രാമപഞ്ചായത്ത്', slug: 'nedumkandam-gp', type: 'grama_panchayat', lat: 9.8455, lng: 77.1555 },
  { name: 'Pampadumpara Grama Panchayat', name_ml: 'പാമ്പാടുംപാറ ഗ്രാമപഞ്ചായത്ത്', slug: 'pampadumpara-gp', type: 'grama_panchayat', lat: 9.8055, lng: 77.1655 },
  { name: 'Rajakkad Grama Panchayat', name_ml: 'രാജാക്കാട് ഗ്രാമപഞ്ചായത്ത്', slug: 'rajakkad-gp', type: 'grama_panchayat', lat: 9.9455, lng: 77.1055 },
  { name: 'Rajakumary Grama Panchayat', name_ml: 'രാജകുമാരി ഗ്രാമപഞ്ചായത്ത്', slug: 'rajakumary-gp', type: 'grama_panchayat', lat: 9.9255, lng: 77.1555 },
  { name: 'Santhanpara Grama Panchayat', name_ml: 'ശാന്തൻപാറ ഗ്രാമപഞ്ചായത്ത്', slug: 'santhanpara-gp', type: 'grama_panchayat', lat: 9.9655, lng: 77.2155 },
  { name: 'Senapathy Grama Panchayat', name_ml: 'സേനാപതി ഗ്രാമപഞ്ചായത്ത്', slug: 'senapathy-gp', type: 'grama_panchayat', lat: 9.9155, lng: 77.1855 },
  { name: 'Udumbanchola Grama Panchayat', name_ml: 'ഉടുമ്പൻചോല ഗ്രാമപഞ്ചായത്ത്', slug: 'udumbanchola-gp', type: 'grama_panchayat', lat: 9.8855, lng: 77.2055 },
  { name: 'Vandanmedu Grama Panchayat', name_ml: 'വണ്ടൻമേട് ഗ്രാമപഞ്ചായത്ത്', slug: 'vandanmedu-gp', type: 'grama_panchayat', lat: 9.7055, lng: 77.1655 },
];

export const IDUKKI_TALUK_LOCAL_BODIES: StaticLocalBody[] = [
  { name: 'Vazhathope Grama Panchayat', name_ml: 'വാഴത്തോപ്പ് ഗ്രാമപഞ്ചായത്ത്', slug: 'vazhathope-gp', type: 'grama_panchayat', lat: 9.8455, lng: 76.9655 },
  { name: 'Arakulam Grama Panchayat', name_ml: 'അറക്കുളം ഗ്രാമപഞ്ചായത്ത്', slug: 'arakulam-gp', type: 'grama_panchayat', lat: 9.8055, lng: 76.8755 },
  { name: 'Ayyappancoil Grama Panchayat', name_ml: 'അയ്യപ്പൻകോവിൽ ഗ്രാമപഞ്ചായത്ത്', slug: 'ayyappancoil-gp', type: 'grama_panchayat', lat: 9.7055, lng: 77.0555 },
  { name: 'Kamakshy Grama Panchayat', name_ml: 'കാമക്ഷി ഗ്രാമപഞ്ചായത്ത്', slug: 'kamakshy-gp', type: 'grama_panchayat', lat: 9.8455, lng: 77.0655 },
  { name: 'Kanchiyar Grama Panchayat', name_ml: 'കാഞ്ചിയാർ ഗ്രാമപഞ്ചായത്ത്', slug: 'kanchiyar-gp', type: 'grama_panchayat', lat: 9.7555, lng: 77.0655 },
  { name: 'Kanjikuzhy Grama Panchayat (Idukki)', name_ml: 'കഞ്ഞിക്കുഴി ഗ്രാമപഞ്ചായത്ത് (ഇടുക്കി)', slug: 'kanjikuzhy-idukki-gp', type: 'grama_panchayat', lat: 9.9355, lng: 76.9255 },
  { name: 'Konnathady Grama Panchayat', name_ml: 'കൊന്നത്തടി ഗ്രാമപഞ്ചായത്ത്', slug: 'konnathady-gp', type: 'grama_panchayat', lat: 9.9755, lng: 77.0355 },
  { name: 'Mariyapuram Grama Panchayat', name_ml: 'മരിയാപുരം ഗ്രാമപഞ്ചായത്ത്', slug: 'mariyapuram-gp', type: 'grama_panchayat', lat: 9.8655, lng: 77.0155 },
  { name: 'Vathikudy Grama Panchayat', name_ml: 'വാത്തിക്കുടി ഗ്രാമപഞ്ചായത്ത്', slug: 'vathikudy-gp', type: 'grama_panchayat', lat: 9.9155, lng: 77.0455 },
];

export const LIVE_LOCAL_BODIES: StaticLocalBody[] = [
  ...CHENGANNUR_LOCAL_BODIES,
  ...KARTHIKAPPALLY_LOCAL_BODIES,
  ...CHERTHALA_LOCAL_BODIES,
  ...AMBALAPPUZHA_LOCAL_BODIES,
  ...KUTTANAD_LOCAL_BODIES,
  ...MAVELIKKARA_LOCAL_BODIES,
  ...ADOOR_LOCAL_BODIES,
  ...KONNI_LOCAL_BODIES,
  ...KOZHENCHERRY_LOCAL_BODIES,
  ...MALLAPPALLY_LOCAL_BODIES,
  ...RANNI_LOCAL_BODIES,
  ...THIRUVALLA_LOCAL_BODIES,
  ...DEVIKULAM_LOCAL_BODIES,
  ...PEERMADE_LOCAL_BODIES,
  ...THODUPUZHA_LOCAL_BODIES,
  ...UDUMBANCHOLA_LOCAL_BODIES,
  ...IDUKKI_TALUK_LOCAL_BODIES,
];

export const KERALA_DISTRICTS: StaticDistrict[] = [
  {
    name: 'Thiruvananthapuram',
    name_ml: 'തിരുവനന്തപുരം',
    slug: 'thiruvananthapuram',
    is_live: false,
    taluks: [
      { name: 'Thiruvananthapuram', name_ml: 'തിരുവനന്തപുരം', slug: 'thiruvananthapuram-taluk', is_live: false },
      { name: 'Chirayinkeezhu', name_ml: 'ചിറയിൻകീഴ്', slug: 'chirayinkeezhu', is_live: false },
      { name: 'Neyyattinkara', name_ml: 'നെയ്യാറ്റിൻകര', slug: 'neyyattinkara', is_live: false },
      { name: 'Nedumangad', name_ml: 'നെടുമങ്ങാട്', slug: 'nedumangad', is_live: false },
      { name: 'Varkala', name_ml: 'വർക്കല', slug: 'varkala', is_live: false },
      { name: 'Kattakada', name_ml: 'കാട്ടാക്കട', slug: 'kattakada', is_live: false },
    ],
  },
  {
    name: 'Kollam',
    name_ml: 'കൊല്ലം',
    slug: 'kollam',
    is_live: false,
    taluks: [
      { name: 'Kollam', name_ml: 'കൊല്ലം', slug: 'kollam-taluk', is_live: false },
      { name: 'Karunagappally', name_ml: 'കരുനാഗപ്പള്ളി', slug: 'karunagappally', is_live: false },
      { name: 'Kunnathur', name_ml: 'കുന്നത്തൂർ', slug: 'kunnathur', is_live: false },
      { name: 'Kottarakkara', name_ml: 'കൊട്ടാരക്കര', slug: 'kottarakkara', is_live: false },
      { name: 'Pathanapuram', name_ml: 'പത്തനാപുരം', slug: 'pathanapuram', is_live: false },
      { name: 'Punalur', name_ml: 'പുനലൂർ', slug: 'punalur', is_live: false },
    ],
  },
  {
    name: 'Pathanamthitta',
    name_ml: 'പത്തനംതിട്ട',
    slug: 'pathanamthitta',
    is_live: true,
    taluks: [
      { name: 'Adoor', name_ml: 'അടൂർ', slug: 'adoor', is_live: true, local_bodies: ADOOR_LOCAL_BODIES },
      { name: 'Kozhencherry', name_ml: 'കോഴഞ്ചേരി', slug: 'kozhencherry', is_live: true, local_bodies: KOZHENCHERRY_LOCAL_BODIES },
      { name: 'Mallappally', name_ml: 'മല്ലപ്പള്ളി', slug: 'mallappally', is_live: true, local_bodies: MALLAPPALLY_LOCAL_BODIES },
      { name: 'Ranni', name_ml: 'റാന്നി', slug: 'ranni', is_live: true, local_bodies: RANNI_LOCAL_BODIES },
      { name: 'Thiruvalla', name_ml: 'തിരുവല്ല', slug: 'thiruvalla', is_live: true, local_bodies: THIRUVALLA_LOCAL_BODIES },
      { name: 'Konni', name_ml: 'കോന്നി', slug: 'konni', is_live: true, local_bodies: KONNI_LOCAL_BODIES },
    ],
  },
  {
    name: 'Alappuzha',
    name_ml: 'ആലപ്പുഴ',
    slug: 'alappuzha',
    is_live: true,
    taluks: [
      {
        name: 'Chengannur',
        name_ml: 'ചെങ്ങന്നൂർ',
        slug: 'chengannur',
        is_live: true,
        local_bodies: CHENGANNUR_LOCAL_BODIES,
      },
      {
        name: 'Ambalappuzha',
        name_ml: 'അമ്പലപ്പുഴ',
        slug: 'ambalappuzha',
        is_live: true,
        local_bodies: AMBALAPPUZHA_LOCAL_BODIES,
      },
      {
        name: 'Cherthala',
        name_ml: 'ചേർത്തല',
        slug: 'cherthala',
        is_live: true,
        local_bodies: CHERTHALA_LOCAL_BODIES,
      },
      {
        name: 'Karthikappally',
        name_ml: 'കാർത്തികപ്പള്ളി',
        slug: 'karthikappally',
        is_live: true,
        local_bodies: KARTHIKAPPALLY_LOCAL_BODIES,
      },
      {
        name: 'Kuttanad',
        name_ml: 'കുട്ടനാട്',
        slug: 'kuttanad',
        is_live: true,
        local_bodies: KUTTANAD_LOCAL_BODIES,
      },
      {
        name: 'Mavelikkara',
        name_ml: 'മാവേലിക്കര',
        slug: 'mavelikkara',
        is_live: true,
        local_bodies: MAVELIKKARA_LOCAL_BODIES,
      },
    ],
  },
  {
    name: 'Kottayam',
    name_ml: 'കോട്ടയം',
    slug: 'kottayam',
    is_live: false,
    taluks: [
      { name: 'Kottayam', name_ml: 'കോട്ടയം', slug: 'kottayam-taluk', is_live: false },
      { name: 'Changanassery', name_ml: 'ചങ്ങനാശ്ശേരി', slug: 'changanassery', is_live: false },
      { name: 'Kanjirappally', name_ml: 'കാഞ്ഞിരപ്പള്ളി', slug: 'kanjirappally', is_live: false },
      { name: 'Meenachil', name_ml: 'മീനച്ചിൽ', slug: 'meenachil', is_live: false },
      { name: 'Vaikom', name_ml: 'വൈക്കം', slug: 'vaikom', is_live: false },
    ],
  },
  {
    name: 'Idukki',
    name_ml: 'ഇടുക്കി',
    slug: 'idukki',
    is_live: true,
    taluks: [
      { name: 'Devikulam', name_ml: 'ദേവികുളം', slug: 'devikulam', is_live: true, local_bodies: DEVIKULAM_LOCAL_BODIES },
      { name: 'Peermade', name_ml: 'പീരുമേട്', slug: 'peermade', is_live: true, local_bodies: PEERMADE_LOCAL_BODIES },
      { name: 'Thodupuzha', name_ml: 'തൊടുപുഴ', slug: 'thodupuzha', is_live: true, local_bodies: THODUPUZHA_LOCAL_BODIES },
      { name: 'Udumbanchola', name_ml: 'ഉടുമ്പൻചോല', slug: 'udumbanchola', is_live: true, local_bodies: UDUMBANCHOLA_LOCAL_BODIES },
      { name: 'Idukki', name_ml: 'ഇടുക്കി', slug: 'idukki-taluk', is_live: true, local_bodies: IDUKKI_TALUK_LOCAL_BODIES },
    ],
  },
  {
    name: 'Ernakulam',
    name_ml: 'എറണാകുളം',
    slug: 'ernakulam',
    is_live: false,
    taluks: [
      { name: 'Aluva', name_ml: 'ആലുവ', slug: 'aluva', is_live: false },
      { name: 'Kanayannur', name_ml: 'കണയന്നൂർ', slug: 'kanayannur', is_live: false },
      { name: 'Kochi', name_ml: 'കൊച്ചി', slug: 'kochi', is_live: false },
      { name: 'Kothamangalam', name_ml: 'കോതമംഗലം', slug: 'kothamangalam', is_live: false },
      { name: 'Kunnathunad', name_ml: 'കുന്നത്തുനാട്', slug: 'kunnathunad', is_live: false },
      { name: 'Muvattupuzha', name_ml: 'മൂവാറ്റുപുഴ', slug: 'muvattupuzha', is_live: false },
      { name: 'Paravur', name_ml: 'പറവൂർ', slug: 'paravur', is_live: false },
    ],
  },
  {
    name: 'Thrissur',
    name_ml: 'തൃശ്ശൂർ',
    slug: 'thrissur',
    is_live: false,
    taluks: [
      { name: 'Thrissur', name_ml: 'തൃശ്ശൂർ', slug: 'thrissur-taluk', is_live: false },
      { name: 'Chalakudy', name_ml: 'ചാലക്കുടി', slug: 'chalakudy', is_live: false },
      { name: 'Chavakkad', name_ml: 'ചാവക്കാട്', slug: 'chavakkad', is_live: false },
      { name: 'Kodungallur', name_ml: 'കൊടുങ്ങല്ലൂർ', slug: 'kodungallur', is_live: false },
      { name: 'Kunnamkulam', name_ml: 'കുന്നംകുളം', slug: 'kunnamkulam', is_live: false },
      { name: 'Mukundapuram', name_ml: 'മുകുന്ദപുരം', slug: 'mukundapuram', is_live: false },
      { name: 'Thalapilly', name_ml: 'തലപ്പിള്ളി', slug: 'thalapilly', is_live: false },
    ],
  },
  {
    name: 'Palakkad',
    name_ml: 'പാലക്കാട്',
    slug: 'palakkad',
    is_live: false,
    taluks: [
      { name: 'Palakkad', name_ml: 'പാലക്കാട്', slug: 'palakkad-taluk', is_live: false },
      { name: 'Alathur', name_ml: 'ആലത്തൂർ', slug: 'alathur', is_live: false },
      { name: 'Chittur', name_ml: 'ചിറ്റൂർ', slug: 'chittur', is_live: false },
      { name: 'Mannarkkad', name_ml: 'മണ്ണാർക്കാട്', slug: 'mannarkkad', is_live: false },
      { name: 'Ottappalam', name_ml: 'ഒറ്റപ്പാലം', slug: 'ottappalam', is_live: false },
      { name: 'Pattambi', name_ml: 'പട്ടാമ്പി', slug: 'pattambi', is_live: false },
      { name: 'Attappadi', name_ml: 'അട്ടപ്പാടി', slug: 'attappadi', is_live: false },
    ],
  },
  {
    name: 'Malappuram',
    name_ml: 'മലപ്പുറം',
    slug: 'malappuram',
    is_live: false,
    taluks: [
      { name: 'Eranad', name_ml: 'ഏറനാട്', slug: 'eranad', is_live: false },
      { name: 'Kondotty', name_ml: 'കൊണ്ടോട്ടി', slug: 'kondotty', is_live: false },
      { name: 'Nilambur', name_ml: 'നിലമ്പൂർ', slug: 'nilambur', is_live: false },
      { name: 'Perinthalmanna', name_ml: 'പെരിന്തൽമണ്ണ', slug: 'perinthalmanna', is_live: false },
      { name: 'Ponnani', name_ml: 'പൊന്നാനി', slug: 'ponnani', is_live: false },
      { name: 'Tirur', name_ml: 'തിരൂർ', slug: 'tirur', is_live: false },
      { name: 'Tirurangadi', name_ml: 'തിരൂരങ്ങാടി', slug: 'tirurangadi', is_live: false },
    ],
  },
  {
    name: 'Kozhikode',
    name_ml: 'കോഴിക്കോട്',
    slug: 'kozhikode',
    is_live: false,
    taluks: [
      { name: 'Kozhikode', name_ml: 'കോഴിക്കോട്', slug: 'kozhikode-taluk', is_live: false },
      { name: 'Koyilandy', name_ml: 'കൊയിലാണ്ടി', slug: 'koyilandy', is_live: false },
      { name: 'Thamarassery', name_ml: 'താമരശ്ശേരി', slug: 'thamarassery', is_live: false },
      { name: 'Vatakara', name_ml: 'വടകര', slug: 'vatakara', is_live: false },
    ],
  },
  {
    name: 'Wayanad',
    name_ml: 'വയനാട്',
    slug: 'wayanad',
    is_live: false,
    taluks: [
      { name: 'Mananthavady', name_ml: 'മാനന്തവാടി', slug: 'mananthavady', is_live: false },
      { name: 'Sulthan Bathery', name_ml: 'സുൽത്താൻ ബത്തേരി', slug: 'sulthan-bathery', is_live: false },
      { name: 'Vythiri', name_ml: 'വൈത്തിരി', slug: 'vythiri', is_live: false },
    ],
  },
  {
    name: 'Kannur',
    name_ml: 'കണ്ണൂർ',
    slug: 'kannur',
    is_live: false,
    taluks: [
      { name: 'Kannur', name_ml: 'കണ്ണൂർ', slug: 'kannur-taluk', is_live: false },
      { name: 'Iritty', name_ml: 'ഇരിട്ടി', slug: 'iritty', is_live: false },
      { name: 'Payyanur', name_ml: 'പയ്യന്നൂർ', slug: 'payyanur', is_live: false },
      { name: 'Taliparamba', name_ml: 'തളിപ്പറമ്പ്', slug: 'taliparamba', is_live: false },
      { name: 'Thalassery', name_ml: 'തലശ്ശേരി', slug: 'thalassery', is_live: false },
    ],
  },
  {
    name: 'Kasaragod',
    name_ml: 'കാസർഗോഡ്',
    slug: 'kasaragod',
    is_live: false,
    taluks: [
      { name: 'Kasaragod', name_ml: 'കാസർഗോഡ്', slug: 'kasaragod-taluk', is_live: false },
      { name: 'Hosdurg', name_ml: 'ഹോസ്ദുർഗ്', slug: 'hosdurg', is_live: false },
      { name: 'Manjeshwaram', name_ml: 'മഞ്ചേശ്വരം', slug: 'manjeshwaram', is_live: false },
      { name: 'Vellarikundu', name_ml: 'വെള്ളരിക്കുണ്ട്', slug: 'vellarikundu', is_live: false },
    ],
  },
];
