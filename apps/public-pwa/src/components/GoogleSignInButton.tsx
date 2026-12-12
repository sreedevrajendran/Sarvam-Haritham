import { useEffect, useRef, useState } from 'react';
import { LogIn } from 'lucide-react';
import { useAuth } from '../lib/auth';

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
          shape: 'rectangular',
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
      <div ref={btnRef} className={gsiReady ? 'inline-block' : 'hidden'} />
      {!gsiReady && (
        <button
          type="button"
          onClick={signInWithGoogle}
          className={`${
            fullWidth ? 'w-full' : ''
          } inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#0F766E] hover:bg-teal-800 text-white text-xs font-semibold transition`}
        >
          <LogIn className="w-4 h-4" />
          <span>Continue with Google</span>
        </button>
      )}
      {authError && <p className="text-[11px] text-red-600">{authError}</p>}
    </div>
  );
}
