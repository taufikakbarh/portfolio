"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import Loader from "./Loader";

const LoadingContext = createContext<{ loading: boolean }>({ loading: false });

export const useLoading = () => useContext(LoadingContext);

export default function LoadingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);

  // Stable reference so the Loader's effect doesn't re-run when `loading` flips.
  const handleReveal = useCallback(() => setLoading(false), []);

  // Lock scroll while the loader is on screen
  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <LoadingContext.Provider value={{ loading }}>
      <Loader onReveal={handleReveal} />
      {children}
    </LoadingContext.Provider>
  );
}
