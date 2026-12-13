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
  Lock,
  Sun,
  Moon,
} from 'lucide-react';
import { LSGD_WHATSAPP_DISPLAY, LSGD_WHATSAPP_NUMBER } from '@kerala-civic/shared';
import { useLanguage } from '../lib/i18n';
import { useTheme } from '../lib/theme';
import { useAuth } from '../lib/auth';
import { GoogleSignInButton } from '../components/GoogleSignInButton';

export function SettingsPage() {
  const { lang, setLang, t } = useLanguage();
  const { theme, setTheme } = useTheme();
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

      {/* Appearance / Theme Switch */}
      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
        <div className="flex items-center gap-2">
          {theme === 'dark' ? (
            <Moon className="w-5 h-5 text-[#0F766E]" />
          ) : (
            <Sun className="w-5 h-5 text-[#0F766E]" />
          )}
          <h2 className="text-base font-bold text-[#0F172A]">
            {lang === 'ml' ? 'തീം / Appearance' : 'Theme / Appearance'}
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`py-2.5 rounded-md border text-sm font-semibold inline-flex items-center justify-center gap-2 transition ${
              theme === 'light'
                ? 'bg-[#0F766E] text-white border-[#0F766E]'
                : 'bg-[#F8FAFC] text-[#0F172A] border-slate-300'
            }`}
          >
            <Sun className="w-4 h-4" />
            <span>{lang === 'ml' ? 'ലൈറ്റ്' : 'Light'}</span>
          </button>
          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`py-2.5 rounded-md border text-sm font-semibold inline-flex items-center justify-center gap-2 transition ${
              theme === 'dark'
                ? 'bg-[#0F766E] text-white border-[#0F766E]'
                : 'bg-[#F8FAFC] text-[#0F172A] border-slate-300'
            }`}
          >
            <Moon className="w-4 h-4" />
            <span>{lang === 'ml' ? 'ഡാർക്ക്' : 'Dark'}</span>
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

      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-[#0F766E]" />
          <h2 className="text-sm font-bold text-[#0F172A]">
            {lang === 'ml' ? 'ഡാറ്റ സുരക്ഷയും സ്വകാര്യതയും' : 'How Your Data Is Handled'}
          </h2>
        </div>
        <ul className="space-y-2 text-xs text-slate-600 leading-relaxed list-disc pl-4">
          <li>
            <strong>{lang === 'ml' ? 'അക്കൗണ്ട് വിവരങ്ങൾ:' : 'Account & Identity:'}</strong>{' '}
            {lang === 'ml'
              ? 'Google സൈൻ-ഇൻ വഴി ലഭിക്കുന്ന പേരും ഇമെയിലും നിങ്ങളുടെ റിപ്പോർട്ടുകളും നോട്ടിഫിക്കേഷനുകളും തിരിച്ചറിയാൻ മാത്രമാണ് ഉപയോഗിക്കുന്നത്. പൊതുവായ മാപ്പിൽ നിങ്ങളുടെ ഇമെയിൽ പ്രദർശിപ്പിക്കില്ല.'
              : 'Your Google name and email are used only to link your submitted reports, removal requests, and early-access alerts. Your email is never shown publicly.'}
          </li>
          <li>
            <strong>{lang === 'ml' ? 'ക്യാമറയും ലൊക്കേഷനും:' : 'Camera & GPS:'}</strong>{' '}
            {lang === 'ml'
              ? 'ഗാലറി അപ്‌ലോഡുകൾ അനുവദിക്കില്ല; ഫോട്ടോയിലെ EXIF വിവരങ്ങൾ നീക്കം ചെയ്ത് മാലിന്യം കിടക്കുന്ന സ്ഥലത്തിന്റെ GPS ഉം സമയവും മാത്രമാണ് രേഖപ്പെടുത്തുന്നത്.'
              : 'Gallery uploads are disabled. EXIF metadata is stripped and only the dump site GPS coordinates and verified IST timestamp are stored.'}
          </li>
          <li>
            <strong>{lang === 'ml' ? '7 ദിവസത്തെ ഓട്ടോ-ക്ലീനപ്പ്:' : '7-Day Retention After Cleanup:'}</strong>{' '}
            {lang === 'ml'
              ? 'വൃത്തിയാക്കിയ റിപ്പോർട്ടുകളുടെ ഫോട്ടോകൾ 7 ദിവസത്തിന് ശേഷം സ്വയമേവ നീക്കം ചെയ്യപ്പെടും; സ്ഥലവും തീയതിയും എണ്ണവും മാത്രമാണ് സൂക്ഷിക്കുക.'
              : 'Cleared reports and photos are automatically removed 7 days after cleanup, retaining only the location, reported date/time, and cleared count.'}
          </li>
          <li>
            <strong>{lang === 'ml' ? 'അധികാരികളും സൈൻ-ഔട്ടും:' : 'Authority Sharing & Sign-Out:'}</strong>{' '}
            {lang === 'ml'
              ? 'റിപ്പോർട്ട് വിവരങ്ങൾ ബന്ധപ്പെട്ട തദ്ദേശ സ്വയംഭരണ സ്ഥാപനത്തിന് കൈമാറും. സൈൻ ഔട്ട് ചെയ്യുമ്പോൾ ഈ ഉപകരണത്തിലെ ലോക്കൽ ഡാറ്റ പൂർണ്ണമായി മായ്ക്കപ്പെടും.'
              : 'Verified dump evidence is shared with the relevant local body authority. Signing out clears your local report and notification state from this device.'}
          </li>
        </ul>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-2">
        <div className="flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-[#0F766E]" />
          <h2 className="text-sm font-bold text-[#0F172A]">Active Coverage</h2>
        </div>
        <p className="text-xs text-slate-600">
          Currently active across <strong>Alappuzha, Pathanamthitta, and Idukki Districts</strong>.
          Other Kerala districts can be requested in{' '}
          <Link to="/regions" className="text-[#0F766E] font-semibold hover:underline">
            Kerala Districts &amp; Taluks
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
