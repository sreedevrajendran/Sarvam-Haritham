import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../lib/auth';

export function GoogleLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: {
          initialize: (config: {
            client_id: string;
            callback: (res: { credential?: string }) => void;
            ux_mode?: 'popup' | 'redirect';
          }) => void;
          renderButton: (
            parent: HTMLElement,
            options: {
              theme?: 'outline' | 'filled_blue' | 'filled_black';
              size?: 'large' | 'medium' | 'small';
              text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
              shape?: 'rectangular' | 'pill';
              width?: number;
            }
          ) => void;
        };
      };
    };
  }
}

export function GoogleSignInButton({ fullWidth = false }: { fullWidth?: boolean }) {
  const { signInWithGoogleToken, signInWithGoogle, authError } = useAuth();
  const btnRef = useRef<HTMLDivElement | null>(null);
  const [gsiReady, setGsiReady] = useState(false);

  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  useEffect(() => {
    if (!clientId) return;

    let attempts = 0;
    const timer = setInterval(() => {
      attempts += 1;
      const gsi = window.google?.accounts?.id;
      if (gsi && btnRef.current) {
        clearInterval(timer);
        gsi.initialize({
          client_id: clientId,
          ux_mode: 'popup',
          callback: (res) => {
            if (res.credential) {
              signInWithGoogleToken(res.credential);
            }
          },
        });
        btnRef.current.innerHTML = '';
        gsi.renderButton(btnRef.current, {
          theme: 'outline',
          size: 'large',
          text: 'continue_with',
          shape: 'pill',
          width: fullWidth ? 320 : 240,
        });
        setGsiReady(true);
      } else if (attempts > 25) {
        clearInterval(timer);
      }
    }, 150);

    return () => clearInterval(timer);
  }, [clientId, fullWidth, signInWithGoogleToken]);

  return (
    <div className="space-y-1.5">
      <div ref={btnRef} className={gsiReady ? 'inline-flex justify-center' : 'hidden'} />
      {!gsiReady && (
        <button
          type="button"
          onClick={signInWithGoogle}
          className={`${
            fullWidth ? 'w-full' : ''
          } inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 active:bg-slate-100 text-[#1F1F1F] border border-slate-300 shadow-sm text-sm font-medium transition`}
        >
          <GoogleLogo className="w-4 h-4 shrink-0" />
          <span>Continue with Google</span>
        </button>
      )}
      {authError && <p className="text-[11px] text-red-600">{authError}</p>}
    </div>
  );
}
