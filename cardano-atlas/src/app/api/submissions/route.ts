import { NextRequest, NextResponse } from "next/server";
import { config } from "@/lib/config";
import { createProjectSubmission } from "@/lib/data/repository";
import { checkRateLimit } from "@/lib/services/rate-limit";
import { projectSubmissionSchema } from "@/lib/validation";

function requestKey(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "local"
  );
}

export async function POST(request: NextRequest) {
  const rateLimit = checkRateLimit(requestKey(request), config.submissionRateLimitPerMinute);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded", resetAt: rateLimit.resetAt },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = projectSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid submission",
        issues: parsed.error.flatten()
      },
      { status: 400 }
    );
  }

  if (config.walletSignatureRequired && !parsed.data.walletSignature) {
    return NextResponse.json(
      { error: "Wallet signature is required for project claims in this deployment." },
      { status: 401 }
    );
  }

  const receipt = await createProjectSubmission(parsed.data);
  return NextResponse.json({ data: receipt, remaining: rateLimit.remaining }, { status: 202 });
}
