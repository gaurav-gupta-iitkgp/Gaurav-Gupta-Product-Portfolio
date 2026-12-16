import { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE, type MediaAsset } from './config/media';
import {
  calculateReadingProgress,
  resolveRoute,
  type AppRoute,
} from './utils/navigation';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { LightboxModal, type LightboxPayload } from './components/LightboxModal';
import { VideoModal, type VideoModalPayload } from './components/VideoModal';
import { HomePage } from './pages/HomePage';
import { NbaCaseStudy } from './pages/NbaCaseStudy';
import { JarvisCaseStudy } from './pages/JarvisCaseStudy';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    resolveRoute(window.location.pathname, window.location.hash)
  );
  const [readingProgress, setReadingProgress] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState<boolean>(false);
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoModalPayload | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  // Sync browser back/forward & hash changes
  useEffect(() => {
    const syncRoute = () => {
      setRoute(resolveRoute(window.location.pathname, window.location.hash));
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  // Update document title per route
  useEffect(() => {
    if (route === '/work/nashik-bus-assistant') {
      document.title = 'Nashik Bus Assistant — Gaurav Gupta';
    } else if (route === '/work/jarvis') {
      document.title = 'Jarvis AI Assistant — Gaurav Gupta';
    } else {
      document.title = 'Gaurav Gupta — Product Manager Portfolio';
    }
  }, [route]);

  // Track reading progress on case study pages
  useEffect(() => {
    if (route === '/') {
      setReadingProgress(0);
      return;
    }

    const updateProgress = () => {
      const progress = calculateReadingProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      setReadingProgress(progress);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [route]);

  const navigate = useCallback((nextRoute: AppRoute, sectionId?: string) => {
    const targetUrl = sectionId ? `${nextRoute}#${sectionId}` : nextRoute;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState(null, '', targetUrl);
    }
    setRoute(nextRoute);

    if (sectionId) {
      // Wait for DOM commit if switching routes before scrolling to section
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    let copied = false;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const tempInput = document.createElement('textarea');
        tempInput.value = PROFILE.email;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.top = '0';
        tempInput.style.left = '-9999px';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.focus();
        tempInput.select();
        copied = document.execCommand('copy');
        document.body.removeChild(tempInput);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setEmailCopied(true);
      setToastMessage('Email copied!');
    } else {
      setToastMessage(`Email: ${PROFILE.email}`);
    }

    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      setEmailCopied(false);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleInspectMedia = useCallback((asset: MediaAsset, resolvedSrc: string | null) => {
    setLightbox({ asset, resolvedSrc });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F6F7] text-[#102026]">
      <Navbar
        currentRoute={route}
        readingProgress={route === '/' ? undefined : readingProgress}
        onNavigate={navigate}
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopied}
      />

      <main className="flex-1">
        {route === '/' && (
          <HomePage onNavigate={navigate} onOpenVideo={(video) => setActiveVideo(video)} />
        )}
        {route === '/work/nashik-bus-assistant' && (
          <NbaCaseStudy onNavigate={navigate} onInspectMedia={handleInspectMedia} />
        )}
        {route === '/work/jarvis' && (
          <JarvisCaseStudy onNavigate={navigate} onInspectMedia={handleInspectMedia} />
        )}
      </main>

      <Footer
        onNavigate={(nextRoute) => navigate(nextRoute)}
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopied}
      />

      <Toast message={toastMessage} />
      <LightboxModal payload={lightbox} onClose={() => setLightbox(null)} />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
