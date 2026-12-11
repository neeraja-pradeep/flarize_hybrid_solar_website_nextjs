import { create } from 'zustand';
import type { FitAnswers, SystemPath } from '@/features/leads';

interface PathRequest {
  path: SystemPath;
  /** Increments on every request so repeating the same path still applies it. */
  id: number;
}

interface PlannerState {
  /** Suitability-check answers; also sent with the assessment lead. */
  fit: FitAnswers;
  setFitAnswer: <K extends keyof FitAnswers>(key: K, value: FitAnswers[K]) => void;
  /** Set by the recommendation CTA; the assessment form preselects this path. */
  pathRequest: PathRequest | null;
  requestPath: (path: SystemPath) => void;
}

export const usePlannerStore = create<PlannerState>()((set) => ({
  fit: {},
  setFitAnswer: (key, value) => set((state) => ({ fit: { ...state.fit, [key]: value } })),
  pathRequest: null,
  requestPath: (path) => set((state) => ({ pathRequest: { path, id: (state.pathRequest?.id ?? 0) + 1 } })),
}));
