"use server";

import { headers } from "next/headers";
import { isBrevoConfigured, subscribeToBrevoList } from "@/lib/brevo";
import { isRateLimited } from "@/lib/rateLimit";
import { isValidEmail, isValidFirstName } from "@/lib/validation";

const RATE_LIMIT = { limit: 5, windowMs: 60_000 };

export type NewsletterFormState =
  | { status: "success" }
  | {
      status: "error";
      code:
        | "invalid_email"
        | "invalid_name"
        | "consent_required"
        | "rate_limited"
        | "generic";
    }
  | undefined;

export async function subscribeNewsletterAction(
  _prevState: NewsletterFormState,
  formData: FormData,
): Promise<NewsletterFormState> {
  const email = String(formData.get("email") ?? "").trim();
  const firstName = String(formData.get("firstName") ?? "").trim();
  const consent = formData.get("consent") === "on";

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip, RATE_LIMIT)) {
    return { status: "error", code: "rate_limited" };
  }

  if (!consent) {
    return { status: "error", code: "consent_required" };
  }

  if (!isValidEmail(email)) {
    return { status: "error", code: "invalid_email" };
  }

  if (!isValidFirstName(firstName)) {
    return { status: "error", code: "invalid_name" };
  }

  if (!isBrevoConfigured) {
    console.error(
      "Newsletter signup failed: Brevo is not configured (BREVO_API_KEY / BREVO_LIST_ID missing).",
    );
    return { status: "error", code: "generic" };
  }

  try {
    await subscribeToBrevoList(email, firstName);
  } catch (error) {
    console.error("Newsletter signup failed:", (error as Error).message);
    return { status: "error", code: "generic" };
  }

  return { status: "success" };
}
