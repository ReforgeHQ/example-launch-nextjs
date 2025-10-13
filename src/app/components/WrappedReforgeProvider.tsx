"use client";

import { type Contexts, ReforgeProvider } from "@reforge-com/react";
import type { PropsWithChildren } from "react";

interface WrappedReforgeProviderProps extends PropsWithChildren {
  sdkKey: string;
  contextAttributes: Contexts;
  initialFlags: Record<string, unknown>;
}

export function WrappedReforgeProvider({
  children,
  contextAttributes,
  sdkKey,
  initialFlags,
}: WrappedReforgeProviderProps) {
  const onError = (reason: Error) => {
    console.error(reason);
  };

  return (
    <ReforgeProvider
      sdkKey={sdkKey}
      contextAttributes={contextAttributes}
      onError={onError}
      initialFlags={initialFlags}
    >
      {children}
    </ReforgeProvider>
  );
}
