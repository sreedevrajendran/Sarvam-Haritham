import { useEffect, useRef, useState } from 'react';
import imageCompression from 'browser-image-compression';
import { Camera, Sparkles, RotateCcw, AlertCircle } from 'lucide-react';
import type { SegregationResult } from '@kerala-civic/shared';
import { supabase, isSupabaseConfigured, getOrCreateSessionId } from '../lib/supabase';
import { useLanguage } from '../lib/i18n';
import { logTelemetryEvent } from '../hooks/usePresenceAndTelemetry';

export function SegregatePage() {
  const { lang, t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<SegregationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, []);

  const startCamera = async () => {
    setError(null);
    setResult(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1024 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraActive(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Camera access denied.');
    }
  };

  const scanItem = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    setScanning(true);
    setError(null);

    try {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 800;
      canvas.height = video.videoHeight || 600;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const rawBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Capture failed'))), 'image/jpeg', 0.85);
      });

      const compressed = await imageCompression(
        new File([rawBlob], 'scan.jpg', { type: 'image/jpeg' }),
        { maxSizeMB: 0.15, maxWidthOrHeight: 1024, useWebWorker: true, preserveExif: false }
      );

      setPreviewUrl(URL.createObjectURL(compressed));
      stopCamera();

      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(String(reader.result));
        reader.onerror = reject;
        reader.readAsDataURL(compressed);
      });

      if (!isSupabaseConfigured) {
        setResult({
          category: 'Dry',
          confidence: 0.92,
          item_name: 'Plastic Bottle (Demo)',
          item_name_ml: 'പ്ലാസ്റ്റിക് കുപ്പി (ഡെമോ)',
          disposal_tip_en: 'Rinse, dry, and hand over to Haritha Karma Sena.',
          disposal_tip_ml: 'കഴുകി ഉണക്കി ഹരിത കർമ്മ സേനയ്ക്ക് കൈമാറുക.',
          bin_color: 'Blue',
        });
        return;
      }

      const { data, error: fnErr } = await supabase.functions.invoke('classify-waste', {
        body: {
          imageBase64: base64,
          mimeType: 'image/jpeg',
          sessionId: getOrCreateSessionId(),
        },
      });

      if (fnErr || !data?.category) {
        throw new Error(fnErr?.message || data?.error || 'AI classification failed');
      }

      setResult(data as SegregationResult);
      await logTelemetryEvent('segregate_scan', '/segregate', null, { category: data.category });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to classify waste item');
    } finally {
      setScanning(false);
    }
  };

  const badgeStyle =
    result?.category === 'Wet'
      ? 'bg-emerald-100 text-[#15803D] border-emerald-300'
      : result?.category === 'Dry'
        ? 'bg-blue-100 text-blue-800 border-blue-300'
        : 'bg-red-100 text-red-800 border-red-300';

  return (
    <div className="space-y-4">
      <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#0F766E]" />
          <h1 className="text-base font-bold text-[#0F172A]">{t('aiSegregator')}</h1>
        </div>
        <p className="text-xs text-slate-600">
          {lang === 'ml'
            ? 'മാലിന്യം പച്ച (Wet), നീല (Dry), ചുവപ്പ് (Hazardous) വിഭാഗങ്ങളായി വേർതിരിക്കാൻ ക്യാമറ ഉപയോഗിക്കുക.'
            : 'Point your camera at any household waste item to classify it into Wet (Green), Dry (Blue), or Hazardous (Red) per Suchitwa Mission rules.'}
        </p>

        {error && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {!cameraActive && !previewUrl && (
          <div className="py-10 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center gap-3 bg-[#F8FAFC]">
            <Camera className="w-10 h-10 text-[#0F766E]" />
            <button
              type="button"
              onClick={startCamera}
              className="px-5 py-2.5 rounded-lg bg-[#0F766E] hover:bg-teal-800 text-white text-sm font-semibold"
            >
              Start Waste Scanner
            </button>
          </div>
        )}

        <div className={cameraActive ? 'block space-y-3' : 'hidden'}>
          <div className="rounded-xl overflow-hidden bg-black aspect-video">
            <video ref={videoRef} playsInline muted className="w-full h-full object-cover" />
          </div>
          <button
            type="button"
            disabled={scanning}
            onClick={scanItem}
            className="w-full py-3 rounded-lg bg-[#0F766E] disabled:bg-slate-400 text-white text-sm font-semibold"
          >
            {scanning ? 'Analyzing with Gemini AI...' : 'Scan & Classify Item'}
          </button>
        </div>

        <canvas ref={canvasRef} className="hidden" />

        {previewUrl && (
          <div className="space-y-3">
            <img
              src={previewUrl}
              alt="Scanned waste item"
              className="w-full max-h-64 object-cover rounded-xl border border-slate-200"
            />
            {result && (
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${badgeStyle}`}>
                    {result.category} Waste • {result.bin_color} Bin
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {Math.round((result.confidence || 0.9) * 100)}% match
                  </span>
                </div>
                <div className="text-base font-bold text-[#0F172A]">
                  {lang === 'ml' ? result.item_name_ml : result.item_name}
                </div>
                <p className="text-sm text-slate-700">
                  {lang === 'ml' ? result.disposal_tip_ml : result.disposal_tip_en}
                </p>
                <p className="text-xs text-slate-500 pt-1 border-t border-slate-200">
                  {lang === 'ml' ? result.disposal_tip_en : result.disposal_tip_ml}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={startCamera}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-[#0F172A]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Scan Another Item</span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
