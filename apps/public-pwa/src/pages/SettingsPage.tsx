import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Globe,
  Smartphone,
  MessageCircle,
  FileText,
  ArrowUpRight,
  UserCheck,
  LogOut,
  Globe2,
} from 'lucide-react';
import { LSGD_WHATSAPP_DISPLAY, LSGD_WHATSAPP_NUMBER } from '@kerala-civic/shared';
import { useLanguage } from '../lib/i18n';
import { useAuth } from '../lib/auth';
import { GoogleSignInButton } from '../components/GoogleSignInButton';

export function SettingsPage() {
  const { lang, setLang, t } = useLanguage();
  const { user, userName, userEmail, signOut } = useAuth();

  return (
    <div className="space-y-4">
      {/* Citizen Account (Google OAuth) */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
        <div className="flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-[#0F766E]" />
          <h1 className="text-base font-bold text-[#0F172A]">
            {lang === 'ml' ? 'ഉപയോക്തൃ അക്കൗണ്ട്' : 'Citizen Account'}
          </h1>
        </div>
        {user ? (
          <div className="flex items-center justify-between gap-3 p-3 rounded-md bg-[#F8FAFC] border border-slate-200">
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#0F172A] truncate">{userName}</div>
              <div className="text-xs text-slate-500 truncate">{userEmail}</div>
            </div>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-slate-600">
              {lang === 'ml'
                ? 'റിപ്പോർട്ടുകളിൽ നിങ്ങളുടെ പേര് രേഖപ്പെടുത്താൻ Google ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക.'
                : 'Sign in with Google so your verified name is attached to your civic reports.'}
            </p>
            <GoogleSignInButton />
          </div>
        )}
      </div>
      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-[#0F766E]" />
          <h1 className="text-base font-bold text-[#0F172A]">Language / ഭാഷ</h1>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`py-2.5 rounded-md border text-sm font-semibold transition ${
              lang === 'en'
                ? 'bg-[#0F766E] text-white border-[#0F766E]'
                : 'bg-[#F8FAFC] text-[#0F172A] border-slate-300'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('ml')}
            className={`py-2.5 rounded-md border text-sm font-semibold transition ${
              lang === 'ml'
                ? 'bg-[#0F766E] text-white border-[#0F766E]'
                : 'bg-[#F8FAFC] text-[#0F172A] border-slate-300'
            }`}
          >
            മലയാളം
          </button>
        </div>
      </div>

      {/* Moved from Home: Regions Directory, My Submitted Reports & LSGD WhatsApp */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Link
          to="/regions"
          className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-[#0F766E] transition"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Globe2 className="w-5 h-5 text-[#0F766E] shrink-0" />
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#0F172A] truncate">{t('openRegions')}</div>
              <div className="text-xs text-slate-500">14 Districts • Early Access</div>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" />
        </Link>

        <Link
          to="/my-reports"
          className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-[#0F766E] transition"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#0F766E]" />
            <div>
              <div className="text-sm font-bold text-[#0F172A]">{t('myReports')}</div>
              <div className="text-xs text-slate-500">Track submissions from this device</div>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-400" />
        </Link>

        <a
          href={`https://wa.me/${LSGD_WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-[#15803D] transition"
        >
          <div className="flex items-center gap-3">
            <MessageCircle className="w-5 h-5 text-[#15803D]" />
            <div>
              <div className="text-sm font-bold text-[#0F172A]">{t('lsgdWhatsappTitle')}</div>
              <div className="text-xs font-mono text-slate-600">{LSGD_WHATSAPP_DISPLAY}</div>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 text-slate-400" />
        </a>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#15803D]" />
          <h2 className="text-sm font-bold text-[#0F172A]">Civic Integrity & Zero-EXIF Guarantee</h2>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          All waste dump evidence is captured directly via your live rear camera using a signed
          90-second server timestamp (IST) and live browser GPS. Gallery uploads are disabled and
          EXIF metadata is stripped before compression (~150 KB).
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
        <div className="flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-[#0F766E]" />
          <h2 className="text-sm font-bold text-[#0F172A]">Active Coverage</h2>
        </div>
        <p className="text-xs text-slate-600">
          Currently active for <strong>Chengannur Taluk, Alappuzha District</strong> (Chengannur
          Municipality + 11 Grama Panchayats).
        </p>
      </div>
    </div>
  );
}
