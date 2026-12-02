import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { isLowEndDevice } from '../../utils/devicePerf';

const LazyHeroBurgerCanvas = lazy(() => import('./HeroBurgerCanvas'));

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface HeroBurgerSlotProps {
  hoverHint: string;
  fallback2D: ReactNode;
  modelUrl?: string;
}

/**
 * Progressive enhancement wrapper for the 3D hero burger:
 * - Renders the fast 2D LCP fallback immediately on first paint
 * - Checks low-end hardware / reduced motion / ?force2d=1
 * - Lazy-loads the R3F Three.js chunk after first paint
 */
export function HeroBurgerSlot({ hoverHint, fallback2D, modelUrl }: HeroBurgerSlotProps) {
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('force2d') === '1' || isLowEndDevice()) {
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(() => {
      if (!cancelled) setEnable3D(true);
    }, 80);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  if (!enable3D) {
    return <>{fallback2D}</>;
  }

  return (
    <CanvasErrorBoundary fallback={fallback2D}>
      <Suspense fallback={fallback2D}>
        <div className="hero-3d-wrapper">
          <LazyHeroBurgerCanvas hoverHint={hoverHint} modelUrl={modelUrl} />
        </div>
      </Suspense>
    </CanvasErrorBoundary>
  );
}
