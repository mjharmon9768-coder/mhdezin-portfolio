"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";
import { LOADER_SESSION_KEY } from "@/lib/constants";

type IntroContextValue = {
  /** True once loader has finished (or was skipped) — safe to run home entrance */
  introReady: boolean;
  markIntroReady: () => void;
};

const IntroContext = createContext<IntroContextValue>({
  introReady: false,
  markIntroReady: () => {},
});

export function useIntroReady() {
  return useContext(IntroContext);
}

export function IntroProvider({ children }: { children: ReactNode }) {
  const [introReady, setIntroReady] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(LOADER_SESSION_KEY) === "true") {
      setIntroReady(true);
    }
  }, []);

  const markIntroReady = useCallback(() => {
    setIntroReady(true);
  }, []);

  const value = useMemo(
    () => ({ introReady, markIntroReady }),
    [introReady, markIntroReady]
  );

  return (
    <IntroContext.Provider value={value}>{children}</IntroContext.Provider>
  );
}
