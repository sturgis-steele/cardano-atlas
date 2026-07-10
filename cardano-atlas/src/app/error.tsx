"use client";

import { RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto grid min-h-[70vh] max-w-2xl place-items-center px-4 text-center">
      <div>
        <h1 className="text-3xl font-semibold">Something went sideways</h1>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          The hub could not render this view. Try again, or check the API/provider configuration if this keeps happening.
        </p>
        <p className="mt-3 font-mono text-xs text-muted-foreground">{error.digest ?? error.message}</p>
        <Button type="button" className="mt-6" onClick={reset}>
          <RotateCw className="h-4 w-4" />
          Retry
        </Button>
      </div>
    </div>
  );
}
