"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type CountContextValue = {
  count: number;
  setCount: (n: number | ((prev: number) => number)) => void;
};

const CountContext = createContext<CountContextValue | null>(null);

export function CountProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  
  return (
    <CountContext.Provider value={{ count, setCount }}>
      {children}
    </CountContext.Provider>
  );
}

export function useCount() {
  const ctx = useContext(CountContext);
  if (!ctx) throw new Error("useCount must be used within CountProvider");
  return ctx;
}
