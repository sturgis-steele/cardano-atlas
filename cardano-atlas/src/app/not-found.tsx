import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[70vh] max-w-2xl place-items-center px-4 text-center">
      <div>
        <Compass className="mx-auto h-10 w-10 text-primary" />
        <h1 className="mt-5 text-3xl font-semibold">Route not found</h1>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          This part of the atlas has not been charted yet.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground"
        >
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
