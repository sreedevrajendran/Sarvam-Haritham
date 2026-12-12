import { useEffect, useState } from 'react';
import { Plus, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import {
  MOCK_AUTHORITIES,
  MOCK_DISTRICTS,
  MOCK_LOCAL_BODIES,
  MOCK_TALUKS,
  type LocalBody,
  type LocalBodyAuthority,
  type District,
  type Taluk,
} from '@kerala-civic/shared';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export function AuthoritiesPage() {
  const [authorities, setAuthorities] = useState<LocalBodyAuthority[]>([]);
  const [localBodies, setLocalBodies] = useState<LocalBody[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [taluks, setTaluks] = useState<Taluk[]>([]);

  const [newLbId, setNewLbId] = useState('');
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newTelegram, setNewTelegram] = useState('');
  const [saving, setSaving] = useState(false);

  const loadAll = async () => {
    if (!isSupabaseConfigured) {
      setAuthorities(MOCK_AUTHORITIES);
      setLocalBodies(MOCK_LOCAL_BODIES);
      if (!newLbId && MOCK_LOCAL_BODIES.length > 0) setNewLbId(MOCK_LOCAL_BODIES[0].id);
      setDistricts(MOCK_DISTRICTS);
      setTaluks(MOCK_TALUKS);
      return;
    }
    const [authRes, lbRes, dRes, tRes] = await Promise.all([
      supabase
        .from('local_body_authorities')
        .select('*, local_body:local_bodies(id, name, name_ml, type, slug, is_live)')
        .order('created_at', { ascending: false }),
      supabase.from('local_bodies').select('*').order('name'),
      supabase.from('districts').select('*').order('name'),
      supabase.from('taluks').select('*').order('name'),
    ]);
    if (authRes.data) setAuthorities(authRes.data as LocalBodyAuthority[]);
    if (lbRes.data) {
      setLocalBodies(lbRes.data as LocalBody[]);
      if (!newLbId && lbRes.data.length > 0) setNewLbId(lbRes.data[0].id);
    }
    if (dRes.data) setDistricts(dRes.data as District[]);
    if (tRes.data) setTaluks(tRes.data as Taluk[]);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleAddAuthority = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLbId || !newName.trim() || !newEmail.trim()) return;
    setSaving(true);
    try {
      const { error } = await supabase.from('local_body_authorities').insert({
        local_body_id: newLbId,
        authority_name: newName.trim(),
        email: newEmail.trim(),
        telegram_chat_id: newTelegram.trim() || null,
        is_active: true,
      });
      if (!error) {
        setNewName('');
        setNewEmail('');
        setNewTelegram('');
        await loadAll();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAuthority = async (id: string) => {
    if (!window.confirm('Remove this authority contact?')) return;
    await supabase.from('local_body_authorities').delete().eq('id', id);
    await loadAll();
  };

  const toggleRegionLive = async (
    table: 'districts' | 'taluks' | 'local_bodies',
    id: string,
    currentLive: boolean
  ) => {
    const nextLive = !currentLive;
    await supabase.from(table).update({ is_live: nextLive }).eq('id', id);
    if (nextLive && (table === 'districts' || table === 'taluks')) {
      await supabase
        .from('early_access_subscribers')
        .update({ status: 'notified', notified_at: new Date().toISOString() })
        .eq('target_id', id)
        .eq('status', 'waiting');
    }
    await loadAll();
  };

  return (
    <div className="space-y-6">
      {/* Add Authority Form */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <h1 className="text-lg font-bold text-[#0F172A]">Local Body Authorities</h1>
        <form onSubmit={handleAddAuthority} className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
          <select
            value={newLbId}
            onChange={(e) => setNewLbId(e.target.value)}
            className="text-xs border border-slate-300 rounded-lg px-2.5 py-2 bg-white"
          >
            {localBodies.map((lb) => (
              <option key={lb.id} value={lb.id}>
                {lb.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            required
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Authority / Wing Name"
            className="text-xs border border-slate-300 rounded-lg px-2.5 py-2"
          />
          <input
            type="email"
            required
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            placeholder="sanitation@panchayat.gov.in"
            className="text-xs border border-slate-300 rounded-lg px-2.5 py-2"
          />
          <input
            type="text"
            value={newTelegram}
            onChange={(e) => setNewTelegram(e.target.value)}
            placeholder="Telegram Chat ID (opt)"
            className="text-xs border border-slate-300 rounded-lg px-2.5 py-2"
          />
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F766E] text-white text-xs font-semibold"
          >
            <Plus className="w-4 h-4" />
            <span>Add Authority</span>
          </button>
        </form>

        {/* Authorities Table */}
        <div className="overflow-x-auto pt-2">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-slate-200 text-slate-600">
                <th className="p-2.5 font-semibold">Local Body</th>
                <th className="p-2.5 font-semibold">Authority Name</th>
                <th className="p-2.5 font-semibold">Email</th>
                <th className="p-2.5 font-semibold">Telegram</th>
                <th className="p-2.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {authorities.map((auth) => (
                <tr key={auth.id}>
                  <td className="p-2.5 font-semibold text-[#0F172A]">
                    {auth.local_body?.name || '—'}
                  </td>
                  <td className="p-2.5">{auth.authority_name}</td>
                  <td className="p-2.5 text-[#0F766E]">{auth.email}</td>
                  <td className="p-2.5 text-slate-500">{auth.telegram_chat_id || '—'}</td>
                  <td className="p-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleDeleteAuthority(auth.id)}
                      className="p-1 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Region Live / Opening Soon Toggles */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <h2 className="text-base font-bold text-[#0F172A]">
          Region Rollout Control (Live vs. Opening Soon)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">Districts</h3>
            <div className="space-y-1.5 max-h-80 overflow-y-auto pr-1">
              {districts.map((d) => (
                <div
                  key={d.id}
                  className="flex items-center justify-between p-2 rounded-lg border border-slate-200 bg-[#F8FAFC] text-xs"
                >
                  <span className="font-semibold text-[#0F172A]">
                    {d.name} ({d.early_access_requests} reqs)
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleRegionLive('districts', d.id, d.is_live)}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded font-semibold ${
                      d.is_live
                        ? 'bg-emerald-100 text-[#15803D]'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {d.is_live ? (
                      <ToggleRight className="w-4 h-4" />
                    ) : (
                      <ToggleLeft className="w-4 h-4" />
                    )}
                    <span>{d.is_live ? 'Live' : 'Opening Soon'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">
              Taluks (Alappuzha & Popular)
            </h3>
            <div className="space-y-1.5 max-h-80 overflow-y-auto pr-1">
              {taluks.map((tk) => (
                <div
                  key={tk.id}
                  className="flex items-center justify-between p-2 rounded-lg border border-slate-200 bg-[#F8FAFC] text-xs"
                >
                  <span className="font-semibold text-[#0F172A]">
                    {tk.name} ({tk.early_access_requests} reqs)
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleRegionLive('taluks', tk.id, tk.is_live)}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded font-semibold ${
                      tk.is_live
                        ? 'bg-emerald-100 text-[#15803D]'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {tk.is_live ? (
                      <ToggleRight className="w-4 h-4" />
                    ) : (
                      <ToggleLeft className="w-4 h-4" />
                    )}
                    <span>{tk.is_live ? 'Live' : 'Opening Soon'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
