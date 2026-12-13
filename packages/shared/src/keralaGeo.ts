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

export const LIVE_LOCAL_BODIES: StaticLocalBody[] = [
  ...CHENGANNUR_LOCAL_BODIES,
  ...KARTHIKAPPALLY_LOCAL_BODIES,
  ...CHERTHALA_LOCAL_BODIES,
  ...AMBALAPPUZHA_LOCAL_BODIES,
  ...KUTTANAD_LOCAL_BODIES,
  ...MAVELIKKARA_LOCAL_BODIES,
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
    is_live: false,
    taluks: [
      { name: 'Adoor', name_ml: 'അടൂർ', slug: 'adoor', is_live: false },
      { name: 'Kozhencherry', name_ml: 'കോഴഞ്ചേരി', slug: 'kozhencherry', is_live: false },
      { name: 'Mallappally', name_ml: 'മല്ലപ്പള്ളി', slug: 'mallappally', is_live: false },
      { name: 'Ranni', name_ml: 'റാന്നി', slug: 'ranni', is_live: false },
      { name: 'Thiruvalla', name_ml: 'തിരുവല്ല', slug: 'thiruvalla', is_live: false },
      { name: 'Konni', name_ml: 'കോന്നി', slug: 'konni', is_live: false },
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
    is_live: false,
    taluks: [
      { name: 'Devikulam', name_ml: 'ദേവികുളം', slug: 'devikulam', is_live: false },
      { name: 'Peermade', name_ml: 'പീരുമേട്', slug: 'peermade', is_live: false },
      { name: 'Thodupuzha', name_ml: 'തൊടുപുഴ', slug: 'thodupuzha', is_live: false },
      { name: 'Udumbanchola', name_ml: 'ഉടുമ്പൻചോല', slug: 'udumbanchola', is_live: false },
      { name: 'Idukki', name_ml: 'ഇടുക്കി', slug: 'idukki-taluk', is_live: false },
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
