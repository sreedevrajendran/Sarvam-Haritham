import { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, Hand, CheckCircle2, Clock, Bell } from 'lucide-react';
import {
  MOCK_DISTRICTS,
  MOCK_LOCAL_BODIES,
  MOCK_TALUKS,
  type District,
  type Taluk,
  type LocalBody,
} from '@kerala-civic/shared';
import {
  supabase,
  isSupabaseConfigured,
  getSavedEarlyAccessTargets,
  saveEarlyAccessTargetLocally,
} from '../lib/supabase';
import { useAuth } from '../lib/auth';
import { useLanguage } from '../lib/i18n';

export function RegionsPage() {
  const { lang, t } = useLanguage();
  const { user, userName, userEmail } = useAuth();
  const [districts, setDistricts] = useState<District[]>([]);
  const [taluks, setTaluks] = useState<Taluk[]>([]);
  const [localBodies, setLocalBodies] = useState<LocalBody[]>([]);
  const [expandedDistrict, setExpandedDistrict] = useState<string>('alappuzha');
  const [requestedIds, setRequestedIds] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    for (const id of getSavedEarlyAccessTargets()) map[id] = true;
    return map;
  });

  useEffect(() => {
    async function loadHierarchy() {
      if (!isSupabaseConfigured) {
        setDistricts(MOCK_DISTRICTS);
        setTaluks(MOCK_TALUKS);
        setLocalBodies(MOCK_LOCAL_BODIES);
        return;
      }

      const [dRes, tRes, lbRes] = await Promise.all([
        supabase.from('districts').select('*').order('name'),
        supabase.from('taluks').select('*').order('name'),
        supabase.from('local_bodies').select('*').order('name'),
      ]);
      if (dRes.data) setDistricts(dRes.data as District[]);
      if (tRes.data) setTaluks(tRes.data as Taluk[]);
      if (lbRes.data) setLocalBodies(lbRes.data as LocalBody[]);
    }
    loadHierarchy();
  }, []);

  const handleEarlyAccess = async (targetType: 'district' | 'taluk', id: string, targetName: string) => {
    if (requestedIds[id]) return;
    setRequestedIds((prev) => ({ ...prev, [id]: true }));
    saveEarlyAccessTargetLocally(id);

    if (!isSupabaseConfigured) {
      if (targetType === 'district') {
        setDistricts((prev) =>
          prev.map((d) => (d.id === id ? { ...d, early_access_requests: d.early_access_requests + 1 } : d))
        );
      } else {
        setTaluks((prev) =>
          prev.map((tk) => (tk.id === id ? { ...tk, early_access_requests: tk.early_access_requests + 1 } : tk))
        );
      }
      return;
    }

    const [{ data: newCount }] = await Promise.all([
      supabase.rpc('increment_early_access', {
        target_type: targetType,
        target_id: id,
      }),
      supabase.from('early_access_subscribers').insert({
        target_type: targetType,
        target_id: id,
        target_name: targetName,
        user_id: user?.id ?? null,
        user_email: userEmail,
        user_name: userName,
        status: 'waiting',
      }),
    ]);

    if (typeof newCount === 'number') {
      if (targetType === 'district') {
        setDistricts((prev) =>
          prev.map((d) => (d.id === id ? { ...d, early_access_requests: newCount } : d))
        );
      } else {
        setTaluks((prev) =>
          prev.map((tk) => (tk.id === id ? { ...tk, early_access_requests: newCount } : tk))
        );
      }
    }
  };

  const newlyOpenedRegions = [
    ...districts.filter((d) => d.is_live && requestedIds[d.id]).map((d) => d.name),
    ...taluks.filter((tk) => tk.is_live && requestedIds[tk.id]).map((tk) => `${tk.name} Taluk`),
  ];

  return (
    <div className="space-y-4">
      {newlyOpenedRegions.length > 0 && (
        <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-3.5 flex items-start gap-2.5">
          <Bell className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
          <div className="text-xs text-[#0F172A]">
            <strong className="text-[#15803D]">Area Now Live!</strong>{' '}
            {newlyOpenedRegions.join(', ')} is now open for waste reporting.
          </div>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <h1 className="text-base font-bold text-[#0F172A]">
          {lang === 'ml' ? 'കേരള പ്രാദേശിക ഭരണകൂടങ്ങൾ' : 'Kerala District → Taluk → Local Body Directory'}
        </h1>
        <p className="text-xs text-slate-600 mt-1">
          Chengannur Taluk (Alappuzha District) is currently live in Beta. Request early access for
          your district or taluk below.
        </p>
      </div>

      <div className="space-y-2.5">
        {districts.map((dist) => {
          const isOpen = expandedDistrict === dist.slug;
          const distTaluks = taluks.filter((tk) => tk.district_id === dist.id);

          return (
            <div key={dist.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="p-3.5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setExpandedDistrict(isOpen ? '' : dist.slug)}
                  className="flex items-center gap-2.5 text-left flex-1 min-w-0"
                >
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#0F172A] truncate">
                      {lang === 'ml' ? dist.name_ml : dist.name}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {distTaluks.length} Taluks
                    </div>
                  </div>
                </button>

                {dist.is_live ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-[#15803D] border border-emerald-200 shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t('liveNow')}</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    disabled={requestedIds[dist.id]}
                    onClick={() => handleEarlyAccess('district', dist.id, dist.name)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border border-slate-300 bg-[#F8FAFC] hover:bg-slate-100 disabled:opacity-60 text-[#0F172A] shrink-0"
                  >
                    <Hand className="w-3.5 h-3.5 text-[#0F766E]" />
                    <span>
                      {requestedIds[dist.id] ? 'Requested' : t('requestEarlyAccess')} (
                      {dist.early_access_requests})
                    </span>
                  </button>
                )}
              </div>

              {isOpen && (
                <div className="border-t border-slate-200 bg-[#F8FAFC] p-3 space-y-2">
                  {distTaluks.map((tk) => {
                    const lbs = localBodies.filter((l) => l.taluk_id === tk.id);
                    return (
                      <div key={tk.id} className="bg-white border border-slate-200 rounded-lg p-3">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="text-sm font-semibold text-[#0F172A]">
                              {lang === 'ml' ? tk.name_ml : tk.name} Taluk
                            </div>
                            {!tk.is_live && (
                              <div className="text-[11px] text-amber-700 inline-flex items-center gap-1 mt-0.5">
                                <Clock className="w-3 h-3" />
                                <span>{t('openingSoon')}</span>
                              </div>
                            )}
                          </div>

                          {tk.is_live ? (
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-[#15803D] border border-emerald-200">
                              {lbs.length} Local Bodies Live
                            </span>
                          ) : (
                            <button
                              type="button"
                              disabled={requestedIds[tk.id]}
                              onClick={() => handleEarlyAccess('taluk', tk.id, tk.name)}
                              className="px-2.5 py-1 rounded text-[11px] font-semibold border border-slate-300 bg-[#F8FAFC] hover:bg-slate-100 disabled:opacity-60"
                            >
                              {requestedIds[tk.id] ? 'Requested' : '+1 Early Access'} (
                              {tk.early_access_requests})
                            </button>
                          )}
                        </div>

                        {tk.is_live && lbs.length > 0 && (
                          <div className="mt-2.5 pt-2.5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {lbs.map((lb) => (
                              <div
                                key={lb.id}
                                className="text-xs px-2.5 py-1.5 rounded bg-[#F8FAFC] border border-slate-200 flex items-center justify-between"
                              >
                                <span className="font-medium text-[#0F172A] truncate">
                                  {lang === 'ml' ? lb.name_ml : lb.name}
                                </span>
                                <span className="text-[10px] uppercase text-[#0F766E] font-bold ml-1">
                                  {lb.type === 'municipality' ? 'Muni' : 'GP'}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
