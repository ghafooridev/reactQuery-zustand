"use client";
import { QueryClient, QueryClientProvider as QCProvider } from "@tanstack/react-query";
import { useState } from "react";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export default function QueryClientProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QCProvider client={queryClient}>
      {children}
      <ReactQueryDevtools />
    </QCProvider>
  );
}
