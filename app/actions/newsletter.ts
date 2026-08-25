"use server";

import { isBrevoConfigured, subscribeToBrevoList } from "@/lib/brevo";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type NewsletterFormState =
  | { status: "success" }
  | { status: "error"; code: "invalid_email" | "consent_required" | "generic" }
  | undefined;

export async function subscribeNewsletterAction(
  _prevState: NewsletterFormState,
  formData: FormData,
): Promise<NewsletterFormState> {
  const email = String(formData.get("email") ?? "").trim();
  const consent = formData.get("consent") === "on";

  if (!consent) {
    return { status: "error", code: "consent_required" };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return { status: "error", code: "invalid_email" };
  }

  if (!isBrevoConfigured) {
    console.error(
      "Newsletter signup failed: Brevo is not configured (BREVO_API_KEY / BREVO_LIST_ID missing).",
    );
    return { status: "error", code: "generic" };
  }

  try {
    await subscribeToBrevoList(email);
  } catch (error) {
    console.error("Newsletter signup failed:", (error as Error).message);
    return { status: "error", code: "generic" };
  }

  return { status: "success" };
}
