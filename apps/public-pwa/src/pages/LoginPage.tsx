import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, LogIn, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../lib/auth';
import { useLanguage } from '../lib/i18n';

export function LoginPage() {
  const { lang } = useLanguage();
  const { user, loading, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from || '/';

  useEffect(() => {
    if (!loading && user) {
      navigate(from, { replace: true });
    }
  }, [user, loading, navigate, from]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-8">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#0F766E] text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-[#0F172A]">
              {lang === 'ml' ? 'സർവ്വം ഹരിതം — സൈൻ ഇൻ' : 'Sign in to Sarvam Haritham'}
            </h1>
            <p className="text-xs text-slate-500">
              {lang === 'ml'
                ? 'ചെങ്ങന്നൂർ താലൂക്ക് ശുചിത്വ പോർട്ടൽ'
                : 'Chengannur Taluk Civic Waste Portal'}
            </p>
          </div>
        </div>

        <div className="space-y-2 text-xs text-slate-600 bg-[#F8FAFC] border border-slate-200 rounded-lg p-3.5">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
            <span>
              {lang === 'ml'
                ? 'നിങ്ങളുടെ പേര് റിപ്പോർട്ടുകളിൽ സുരക്ഷിതമായി രേഖപ്പെടുത്തുന്നു.'
                : 'Attaches your verified name to every waste dump report you submit.'}
            </span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
            <span>
              {lang === 'ml'
                ? 'ഒരിക്കൽ സൈൻ ഇൻ ചെയ്താൽ ദീർഘകാലം ലോഗിൻ ആയി തുടരും.'
                : 'Stays signed in automatically on this device for smooth future access.'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={signInWithGoogle}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0F766E] hover:bg-teal-800 text-white text-sm font-semibold transition"
        >
          <LogIn className="w-4 h-4" />
          <span>{lang === 'ml' ? 'Google ഉപയോഗിച്ച് തുടരുക' : 'Continue with Google'}</span>
        </button>
      </div>
    </div>
  );
}
