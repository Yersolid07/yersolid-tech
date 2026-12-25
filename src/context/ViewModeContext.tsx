import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export type ViewMode = 'studio' | 'classic';

const SCENE_SLUG_TO_INDEX: Record<string, number> = {
  desk: 0,
  drawer: 1,
  license: 2,
  faq: 3,
  wall: 4,
};

function readInitialMode(): ViewMode {
  if (typeof window === 'undefined') return 'studio';
  const params = new URLSearchParams(window.location.search);
  const sceneParam = params.get('scene')?.toLowerCase();
  if (sceneParam && sceneParam in SCENE_SLUG_TO_INDEX) {
    return 'studio';
  }
  const viewParam = params.get('view')?.toLowerCase();
  if (viewParam === 'classic' || viewParam === 'studio') {
    return viewParam;
  }
  try {
    const saved = localStorage.getItem('ys-view-mode');
    if (saved === 'classic' || saved === 'studio') {
      return saved;
    }
  } catch {
    // Ignore restricted storage contexts
  }
  // Phones open the lighter catalog first; larger screens open the 3D studio.
  return window.matchMedia('(max-width: 767px)').matches ? 'classic' : 'studio';
}

function readInitialSceneIndex(): number | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const sceneParam = params.get('scene')?.toLowerCase();
  if (sceneParam && sceneParam in SCENE_SLUG_TO_INDEX) {
    return SCENE_SLUG_TO_INDEX[sceneParam];
  }
  return null;
}

interface ViewModeContextValue {
  mode: ViewMode;
  setMode: (next: ViewMode) => void;
  initialSceneIndex: number | null;
}

const ViewModeContext = createContext<ViewModeContextValue>({
  mode: 'studio',
  setMode: () => {},
  initialSceneIndex: null,
});

export function ViewModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ViewMode>(readInitialMode);
  const [initialSceneIndex] = useState<number | null>(readInitialSceneIndex);

  const setMode = useCallback((next: ViewMode) => {
    setModeState(next);
    try {
      localStorage.setItem('ys-view-mode', next);
    } catch {
      // Ignore storage errors
    }
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('view', next);
      if (next === 'classic') {
        url.searchParams.delete('scene');
      }
      window.history.replaceState(window.history.state, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.view = mode;
  }, [mode]);

  return (
    <ViewModeContext.Provider value={{ mode, setMode, initialSceneIndex }}>
      {children}
    </ViewModeContext.Provider>
  );
}

export function useViewMode() {
  return useContext(ViewModeContext);
}
