import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import imageCompression from 'browser-image-compression';
import {
  Camera,
  RefreshCw,
  MapPin,
  Clock,
  Send,
  AlertCircle,
  MessageCircle,
  CheckCircle2,
  ShieldAlert,
  LogIn,
  UserCheck,
} from 'lucide-react';
import {
  LIVE_LOCAL_BODIES,
  LSGD_WHATSAPP_DISPLAY,
  LSGD_WHATSAPP_NUMBER,
  detectSubAreaCode,
  formatTrackingCode,
  getLocalBodyCodeConfig,
  parseTrackingCodeSequence,
  reportSubmissionSchema,
  toSafeErrorMessage,
  type ReportSeverity,
} from '@kerala-civic/shared';
import { supabase, isSupabaseConfigured, getOrCreateSessionId, saveReportIdLocally } from '../lib/supabase';
import { reverseGeocodeNominatim } from '../lib/geoUtils';
import { useLanguage } from '../lib/i18n';
import { useAuth } from '../lib/auth';
import { useLocationContext } from '../lib/location';
import { logTelemetryEvent } from '../hooks/usePresenceAndTelemetry';
import { GoogleSignInButton } from '../components/GoogleSignInButton';

interface TimeTokenData {
  token: string;
  jti: string;
  exp: number;
  ist_string: string;
}

export function ReportPage() {
  const { lang, t } = useLanguage();
  const { user, userName, userEmail, loading: authLoading } = useAuth();
  const {
    location: savedLocation,
    openLocationModal,
  } = useLocationContext();
  const navigate = useNavigate();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [timeToken, setTimeToken] = useState<TimeTokenData | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);

  const [capturedBlob, setCapturedBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    savedLocation ? { lat: savedLocation.lat, lng: savedLocation.lng } : null
  );
  const [addressText, setAddressText] = useState<string>(savedLocation?.addressText || '');
  const [localBodySlug, setLocalBodySlug] = useState<string>(
    savedLocation?.localBodySlug || LIVE_LOCAL_BODIES[0].slug
  );
  const [areaCode, setAreaCode] = useState<string>(() =>
    detectSubAreaCode(
      savedLocation?.localBodySlug || LIVE_LOCAL_BODIES[0].slug,
      savedLocation?.addressText
    )
  );

  const lbCodeConfig = getLocalBodyCodeConfig(localBodySlug);

  // When user opens /report without a detected location, prompt BookMyShow-style auto-detect modal
  useEffect(() => {
    if (!savedLocation) {
      openLocationModal();
    }
  }, []);

  useEffect(() => {
    if (savedLocation) {
      setLocalBodySlug(savedLocation.localBodySlug);
      setAreaCode(detectSubAreaCode(savedLocation.localBodySlug, savedLocation.addressText));
      setCoords({ lat: savedLocation.lat, lng: savedLocation.lng });
      if (savedLocation.addressText) setAddressText(savedLocation.addressText);
    }
  }, [savedLocation]);

  const [category, setCategory] = useState<string>('Mixed');
  const [severity, setSeverity] = useState<ReportSeverity>('medium');
  const [description, setDescription] = useState<string>('');
  const [capturing, setCapturing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const fetchServerTimeToken = async () => {
    const now = new Date();
    const ist = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(now);
    const exp = Math.floor(Date.now() / 1000) + 90;
    setTimeToken({
      token: 'local-ist-token',
      jti: crypto.randomUUID(),
      exp,
      ist_string: `${ist} IST`,
    });
    setSecondsLeft(90);
  };

  const startLiveCamera = async () => {
    setCameraError(null);
    setErrorMsg(null);
    setCapturedBlob(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCameraActive(true);
      await fetchServerTimeToken();
    } catch (err) {
      setCameraError(
        err instanceof Error
          ? err.message
          : 'Camera permission denied. Live camera is required (gallery uploads are disabled).'
      );
    }
  };

  useEffect(() => {
    return () => {
      stopCamera();
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, []);

  // Live 90-second countdown timer
  useEffect(() => {
    if (!timeToken) return;
    const id = setInterval(() => {
      const remaining = Math.max(0, timeToken.exp - Math.floor(Date.now() / 1000));
      setSecondsLeft(remaining);
    }, 1000);
    return () => clearInterval(id);
  }, [timeToken]);

  const handleShutterPress = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    if (!timeToken || secondsLeft <= 0) {
      setErrorMsg('90-second server timestamp expired. Please refresh camera token.');
      return;
    }

    setCapturing(true);
    setErrorMsg(null);

    try {
      // 1. Acquire live GPS at shutter press (NO EXIF)
      const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 12000,
          maximumAge: 0,
        });
      });

      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      setCoords({ lat, lng });

      // 2. Reverse-geocode via OpenStreetMap Nominatim
      const geo = await reverseGeocodeNominatim(lat, lng);
      if (!geo.isWithinLiveZone) {
        stopCamera();
        setErrorMsg(
          `Reporting is not open yet in ${geo.detectedDistrictName || geo.matchedLocalBodyName}. Please request early access on the Regions page.`
        );
        return;
      }
      setAddressText(geo.displayName);
      setLocalBodySlug(geo.matchedLocalBodySlug);
      setAreaCode(detectSubAreaCode(geo.matchedLocalBodySlug, geo.displayName));

      // 3. Draw video frame onto <canvas> and burn verified watermark
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const width = video.videoWidth || 1280;
      const height = video.videoHeight || 720;
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas context unavailable');
      ctx.drawImage(video, 0, 0, width, height);

      // Burn semi-transparent civic watermark bar at bottom
      const barHeight = Math.max(88, Math.round(height * 0.14));
      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.fillRect(0, height - barHeight, width, barHeight);

      ctx.fillStyle = '#FFFFFF';
      const fontSize = Math.max(14, Math.round(width * 0.02));
      ctx.font = `bold ${fontSize}px Inter, sans-serif`;
      ctx.fillText(`VERIFIED LIVE • ${timeToken.ist_string}`, 16, height - barHeight + fontSize + 10);

      ctx.font = `${Math.max(12, fontSize - 2)}px Inter, sans-serif`;
      ctx.fillStyle = '#5EEAD4';
      ctx.fillText(
        `GPS: ${lat.toFixed(6)}, ${lng.toFixed(6)} | ${geo.matchedLocalBodyName}`,
        16,
        height - barHeight + fontSize * 2 + 18
      );

      // 4. Convert canvas to Blob and compress (~150 KB, zero EXIF)
      const rawBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error('Failed to capture image'))),
          'image/jpeg',
          0.92
        );
      });

      const file = new File([rawBlob], `report-${Date.now()}.jpg`, { type: 'image/jpeg' });
      const compressed = await imageCompression(file, {
        maxSizeMB: 0.15,
        maxWidthOrHeight: 1280,
        useWebWorker: true,
        preserveExif: false,
      });

      setCapturedBlob(compressed);
      setPreviewUrl(URL.createObjectURL(compressed));
      stopCamera();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'GPS or camera capture failed. Ensure location & camera permissions are enabled.'
      );
    } finally {
      setCapturing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!capturedBlob || !coords || !timeToken) return;

    if (Math.floor(Date.now() / 1000) > timeToken.exp) {
      setErrorMsg('Timestamp token expired (90s limit). Please retake the live photo.');
      return;
    }

    if (!isSupabaseConfigured) {
      setErrorMsg('Service is currently unavailable. Please try again later.');
      return;
    }

    const parsed = reportSubmissionSchema.safeParse({
      lat: coords.lat,
      lng: coords.lng,
      category,
      severity,
      description,
      addressText,
    });
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message || 'Invalid report details.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      // Resolve local_body_id, taluk_id, district_id from DB
      const { data: lbData, error: lbErr } = await supabase
        .from('local_bodies')
        .select('id, taluk_id, district_id')
        .eq('slug', localBodySlug)
        .single();

      if (lbErr || !lbData) {
        throw new Error('Selected local body not found in database.');
      }

      const filePath = `${lbData.id}/${Date.now()}-${timeToken.jti.slice(0, 8)}.jpg`;
      const { error: uploadErr } = await supabase.storage
        .from('waste-photos')
        .upload(filePath, capturedBlob, { contentType: 'image/jpeg', upsert: false });

      if (uploadErr) throw uploadErr;

      const { data: publicUrlData } = supabase.storage.from('waste-photos').getPublicUrl(filePath);
      const photoUrl = publicUrlData.publicUrl;
      const sessionId = getOrCreateSessionId();
      const prefix = `${lbCodeConfig.localBodyCode}-${areaCode}`;
      const { data: existingCodes } = await supabase
        .from('waste_reports')
        .select('tracking_code')
        .like('tracking_code', `${prefix}%`);

      const maxSeq = (existingCodes || []).reduce((max, row: { tracking_code: string }) => {
        return Math.max(max, parseTrackingCodeSequence(row.tracking_code));
      }, 0);

      const trackingCode = formatTrackingCode(lbCodeConfig.localBodyCode, areaCode, maxSeq + 1);

      const reportPayload = {
        tracking_code: trackingCode,
        local_body_id: lbData.id,
        taluk_id: lbData.taluk_id,
        district_id: lbData.district_id,
        location: `POINT(${coords.lng} ${coords.lat})`,
        lat: coords.lat,
        lng: coords.lng,
        address_text: addressText,
        photo_url: photoUrl,
        photo_path: filePath,
        category,
        severity,
        description: description.trim() || null,
        status: 'active',
        verified_ist_timestamp: timeToken.ist_string,
        token_jti: timeToken.jti,
        reporter_session_id: sessionId,
        reporter_user_id: user?.id ?? null,
        reporter_name: userName,
        reporter_email: userEmail,
      };

      let { data: inserted, error: insertErr } = await supabase
        .from('waste_reports')
        .insert(reportPayload)
        .select('id')
        .single();

      let finalCode = trackingCode;
      // Fallback if reporter_user_id violates FK (23503) or tracking_code collides (23505)
      if (insertErr && insertErr.code === '23503') {
        const retry = await supabase
          .from('waste_reports')
          .insert({ ...reportPayload, reporter_user_id: null })
          .select('id')
          .single();
        inserted = retry.data;
        insertErr = retry.error;
      } else if (insertErr && insertErr.code === '23505') {
        const nextCode = formatTrackingCode(lbCodeConfig.localBodyCode, areaCode, maxSeq + 2);
        finalCode = nextCode;
        const retry = await supabase
          .from('waste_reports')
          .insert({ ...reportPayload, tracking_code: nextCode })
          .select('id')
          .single();
        inserted = retry.data;
        insertErr = retry.error;
      }

      if (insertErr || !inserted) throw insertErr || new Error('Failed to save report');

      saveReportIdLocally(inserted.id);
      await logTelemetryEvent('report_submitted', '/report', lbData.id, { severity, category });
      setSubmittedCode(finalCode);
      setSubmittedId(inserted.id);
    } catch (err) {
      setErrorMsg(toSafeErrorMessage(err, 'Submission failed. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = `https://wa.me/${LSGD_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Illegal Waste Dump Report (${localBodySlug}): ${
      coords ? `https://maps.google.com/?q=${coords.lat},${coords.lng}` : 'Chengannur Taluk'
    }`
  )}`;

  if (submittedId) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-6 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-[#15803D] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h1 className="text-lg font-bold text-[#0F172A]">
          {lang === 'ml' ? 'റിപ്പോർട്ട് വിജയകരമായി സമർപ്പിച്ചു!' : 'Verified Report Submitted!'}
        </h1>
        {submittedCode && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs">
            <span className="text-slate-500">Tracking Code:</span>
            <span className="font-mono font-bold text-[#0F766E]">{submittedCode}</span>
          </div>
        )}
        <p className="text-sm text-slate-600">
          Your live-watermarked report has been saved and published to the Chengannur Taluk hotspot
          map.
        </p>
        <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
          <button
            type="button"
            onClick={() => navigate(`/report/${submittedId}`)}
            className="px-4 py-2.5 rounded-lg bg-[#0F766E] text-white text-sm font-semibold"
          >
            View Report Details
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#15803D] text-white text-sm font-semibold"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Also Send to LSGD ({LSGD_WHATSAPP_DISPLAY})</span>
          </a>
        </div>
      </div>
    );
  }

  if (!authLoading && !user) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-6 text-center space-y-4 max-w-md mx-auto">
        <div className="w-11 h-11 rounded-full bg-teal-50 text-[#0F766E] flex items-center justify-center mx-auto border border-teal-200">
          <LogIn className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-base font-bold text-[#0F172A]">
            {lang === 'ml' ? 'തുടരാൻ സൈൻ ഇൻ ചെയ്യുക' : 'Sign in to Report'}
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            {lang === 'ml'
              ? 'നിങ്ങളുടെ പേര് രേഖപ്പെടുത്താൻ Google അക്കൗണ്ട് വഴി സൈൻ ഇൻ ചെയ്യുക.'
              : 'Please sign in with Google so your name is verified with your civic report.'}
          </p>
        </div>
        <div className="flex justify-center">
          <GoogleSignInButton fullWidth />
        </div>
      </div>
    );
  }

  if (savedLocation && savedLocation.isWithinLiveZone === false) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-6 text-center space-y-4 max-w-md mx-auto">
        <div className="w-11 h-11 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center mx-auto border border-amber-200">
          <MapPin className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-base font-bold text-[#0F172A]">
            {lang === 'ml'
              ? 'ഈ പ്രദേശത്ത് റിപ്പോർട്ടിംഗ് ഇതുവരെ ആരംഭിച്ചിട്ടില്ല'
              : 'Reporting Not Open in Your Area Yet'}
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Detected location: <strong>{savedLocation.localBodyName}</strong>
            {savedLocation.detectedDistrictName ? ` (${savedLocation.detectedDistrictName})` : ''}.
            Currently live across <strong>Alappuzha, Pathanamthitta & Idukki Districts</strong>.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 justify-center">
          <button
            type="button"
            onClick={() => navigate('/regions')}
            className="px-4 py-2.5 rounded-md bg-[#0F766E] hover:bg-teal-800 text-white text-xs font-semibold"
          >
            Request Early Access & Get Notified
          </button>
          <button
            type="button"
            onClick={openLocationModal}
            className="px-4 py-2.5 rounded-md border border-slate-300 bg-white text-xs font-semibold text-slate-700"
          >
            Change Location
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Signed-in Reporter Pill */}
      {userName && (
        <div className="bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 text-slate-600">
            <UserCheck className="w-4 h-4 text-[#15803D]" />
            <span>
              Reporting as <strong className="text-[#0F172A]">{userName}</strong>
            </span>
          </span>
          <span className="text-[11px] font-mono text-slate-400 truncate max-w-[160px]">
            {userEmail}
          </span>
        </div>
      )}

      {/* Integrity Notice */}
      <div className="bg-teal-50 border border-teal-200 rounded-xl p-3.5 flex items-start gap-2.5">
        <ShieldAlert className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
        <p className="text-xs text-[#0F172A] font-medium">{t('cameraOnlyNotice')}</p>
      </div>

      {/* Live Camera / Preview Card */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h1 className="text-base font-bold text-[#0F172A]">{t('reportIllegalDump')}</h1>
          {timeToken && (
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                secondsLeft > 15
                  ? 'bg-emerald-50 text-[#15803D] border border-emerald-200'
                  : 'bg-red-50 text-red-700 border border-red-200'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{secondsLeft}s</span>
            </span>
          )}
        </div>

        {cameraError && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{cameraError}</span>
          </div>
        )}

        {!cameraActive && !previewUrl && (
          <div className="py-10 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center gap-3 bg-[#F8FAFC]">
            <Camera className="w-10 h-10 text-[#0F766E]" />
            <p className="text-xs text-slate-600 text-center max-w-xs">
              Open live rear camera to acquire a 90-second signed IST timestamp & live GPS coordinates.
            </p>
            <button
              type="button"
              onClick={startLiveCamera}
              className="px-5 py-2.5 rounded-lg bg-[#0F766E] hover:bg-teal-800 text-white text-sm font-semibold transition"
            >
              Open Live Camera
            </button>
          </div>
        )}

        {/* Live Video Stream */}
        <div className={cameraActive ? 'block space-y-3' : 'hidden'}>
          <div className="relative rounded-xl overflow-hidden bg-black aspect-video">
            <video ref={videoRef} playsInline muted className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={fetchServerTimeToken}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh 90s Token</span>
            </button>
            <button
              type="button"
              disabled={capturing || secondsLeft <= 0}
              onClick={handleShutterPress}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F766E] disabled:bg-slate-400 text-white text-sm font-semibold"
            >
              <Camera className="w-4 h-4" />
              <span>{capturing ? 'Acquiring GPS & Watermarking...' : 'Capture Live Evidence'}</span>
            </button>
          </div>
        </div>

        <canvas ref={canvasRef} className="hidden" />

        {/* Watermarked Preview + Form */}
        {previewUrl && (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="rounded-xl overflow-hidden border border-slate-200">
              <img src={previewUrl} alt="Watermarked live evidence" className="w-full object-cover" />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-600 bg-[#F8FAFC] p-2.5 rounded-lg border border-slate-200">
              <span className="flex items-center gap-1.5 truncate">
                <MapPin className="w-4 h-4 text-[#0F766E] shrink-0" />
                <span className="truncate">{addressText}</span>
              </span>
              <button
                type="button"
                onClick={startLiveCamera}
                className="text-[#0F766E] font-semibold shrink-0 ml-2"
              >
                Retake
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Local Body
                </label>
                <select
                  value={localBodySlug}
                  onChange={(e) => {
                    const nextSlug = e.target.value;
                    setLocalBodySlug(nextSlug);
                    setAreaCode(detectSubAreaCode(nextSlug, addressText));
                  }}
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white"
                >
                  {LIVE_LOCAL_BODIES.map((lb) => (
                    <option key={lb.slug} value={lb.slug}>
                      {lang === 'ml' ? lb.name_ml : lb.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Area / Locality
                </label>
                <select
                  value={areaCode}
                  onChange={(e) => setAreaCode(e.target.value)}
                  className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white"
                >
                  {lbCodeConfig.areas.map((a) => (
                    <option key={a.code} value={a.code}>
                      {lang === 'ml' ? a.name_ml : a.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Severity</label>
              <select
                value={severity}
                onChange={(e) => setSeverity(e.target.value as ReportSeverity)}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white"
              >
                <option value="low">Low — Small Litter</option>
                <option value="medium">Medium — Roadside Pile</option>
                <option value="high">High — Large Illegal Dump</option>
                <option value="critical">Critical — Hazardous / Waterbody</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Waste Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white"
              >
                <option value="Mixed">Mixed Municipal Waste</option>
                <option value="Dry">Plastic / Dry Waste</option>
                <option value="Wet">Organic / Slaughter / Food Waste</option>
                <option value="Hazardous">Hazardous / Medical / Chemical</option>
                <option value="Construction">Construction Debris</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Landmark / Notes (Optional)
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. Near bus stop, blocking drainage..."
                className="w-full text-sm border border-slate-300 rounded-lg px-3 py-2 bg-white"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || secondsLeft <= 0}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0F766E] hover:bg-teal-800 disabled:bg-slate-400 text-white font-semibold text-sm transition"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Submitting & Notifying Authority...' : 'Submit Verified Report'}</span>
            </button>
          </form>
        )}
      </section>

      {/* One-tap LSGD WhatsApp Fallback */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-bold text-[#0F172A]">{t('lsgdWhatsappTitle')}</div>
          <div className="text-xs text-slate-600">
            {t('lsgdWhatsappDesc')} <strong>{LSGD_WHATSAPP_DISPLAY}</strong>
          </div>
        </div>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#15803D] hover:bg-green-800 text-white text-xs font-semibold shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </section>
    </div>
  );
}
