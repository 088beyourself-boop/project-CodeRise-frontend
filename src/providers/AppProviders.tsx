"use client";

import type { ReactNode } from "react";
import { QueryProvider } from "./QueryProvider";

type AppProvidersProps = Readonly<{
  children: ReactNode;
}>;

export function AppProviders({ children }: AppProvidersProps) {
  return <QueryProvider>{children}</QueryProvider>;
}
