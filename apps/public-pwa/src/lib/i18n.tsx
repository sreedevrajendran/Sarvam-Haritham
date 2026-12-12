import React, { createContext, useContext, useState, useEffect } from 'react';
import type { LanguageCode } from '@kerala-civic/shared';

const STORAGE_KEY = 'kl_civic_lang';

const translations = {
  en: {
    appTitle: 'Sarvam Haritham',
    regionSubtitle: 'Chengannur Taluk, Alappuzha',
    navHome: 'Home',
    navMap: 'Map',
    navReport: 'Report',
    navMySubmits: 'My Submits',
    navSettings: 'Settings',
    reportIllegalDump: 'Report Illegal Dump',
    aiSegregator: 'AI Waste Segregator',
    dailyTopBannerTitle: 'Daily Most Polluted District',
    todayLabel: 'Today (IST)',
    yesterdayFallback: 'Yesterday (IST) — 0 reports today so far',
    topHotspotsTitle: 'Top 3 Hotspot Ranking',
    panchayatMunicipality: 'Panchayat / Municipality',
    talukScope: 'Taluk',
    activeLabel: 'Active',
    cleanedLabel: 'Cleaned',
    openRegions: 'View All Kerala Districts & Taluks',
    myReports: 'My Submitted Reports',
    lsgdWhatsappTitle: 'Official LSGD Waste Helpline (WhatsApp)',
    lsgdWhatsappDesc: 'Also report directly to Kerala LSGD Waste Management Cell:',
    cameraOnlyNotice: 'Live camera + GPS only. Gallery uploads & EXIF metadata are disabled for civic integrity.',
    openingSoon: 'Opening Requests Soon',
    requestEarlyAccess: 'Request Early Access',
    liveNow: 'Live Now',
    noReportsYet: 'No verified reports in this period yet.',
  },
  ml: {
    appTitle: 'സർവ്വം ഹരിതം',
    regionSubtitle: 'ചെങ്ങന്നൂർ താലൂക്ക്, ആലപ്പുഴ',
    navHome: 'ഹോം',
    navMap: 'മാപ്പ്',
    navReport: 'റിപ്പോർട്ട്',
    navMySubmits: 'എന്റെ റിപ്പോർട്ടുകൾ',
    navSettings: 'സെറ്റിംഗ്സ്',
    reportIllegalDump: 'മാലിന്യക്കൂമ്പാരം റിപ്പോർട്ട് ചെയ്യുക',
    aiSegregator: 'AI മാലിന്യ വേർതിരിക്കൽ',
    dailyTopBannerTitle: 'ഇന്നത്തെ ഏറ്റവും കൂടുതൽ മലിനീകരണമുള്ള ജില്ല',
    todayLabel: 'ഇന്ന് (IST)',
    yesterdayFallback: 'ഇന്നലെ (IST) — ഇന്ന് ഇതുവരെ റിപ്പോർട്ടുകളില്ല',
    topHotspotsTitle: 'ടോപ്പ് 3 ഹോട്ട്‌സ്‌പോട്ട് റാങ്കിംഗ്',
    panchayatMunicipality: 'പഞ്ചായത്ത് / നഗരസഭ',
    talukScope: 'താലൂക്ക്',
    activeLabel: 'സജീവം',
    cleanedLabel: 'വൃത്തിയാക്കിയത്',
    openRegions: 'എല്ലാ കേരള ജില്ലകളും താലൂക്കുകളും കാണുക',
    myReports: 'എന്റെ റിപ്പോർട്ടുകൾ',
    lsgdWhatsappTitle: 'ഔദ്യോഗിക LSGD വാട്സ്ആപ്പ് ഹെൽപ്പ്‌ലൈൻ',
    lsgdWhatsappDesc: 'കേരള LSGD മാലിന്യ നിർമാർജന സെല്ലിലേക്ക് നേരിട്ട് റിപ്പോർട്ട് ചെയ്യുക:',
    cameraOnlyNotice: 'തത്സമയ ക്യാമറയും GPS-ഉം മാത്രം. ഗാലറി അപ്‌ലോഡുകളും EXIF ഡാറ്റയും അനുവദനീയമല്ല.',
    openingSoon: 'ഉടൻ പ്രവർത്തനസജ്ജമാകും',
    requestEarlyAccess: 'നേരത്തെ ആക്‌സസ് അഭ്യർത്ഥിക്കുക',
    liveNow: 'ഇപ്പോൾ ലൈവ്',
    noReportsYet: 'ഈ കാലയളവിൽ റിപ്പോർട്ടുകളൊന്നുമില്ല.',
  },
} as const;

type TranslationKeys = keyof typeof translations.en;

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  toggleLang: () => void;
  t: (key: TranslationKeys) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'ml' ? 'ml' : 'en';
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: LanguageCode) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'en' ? 'ml' : 'en'));
  const t = (key: TranslationKeys) => translations[lang][key] ?? translations.en[key];

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
