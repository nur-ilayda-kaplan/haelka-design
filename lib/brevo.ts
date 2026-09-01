import "server-only";

const BREVO_API_KEY = process.env.BREVO_API_KEY;
const BREVO_LIST_ID = process.env.BREVO_LIST_ID;

export const isBrevoConfigured = Boolean(BREVO_API_KEY && BREVO_LIST_ID);

// Brevo's REST API is a single fetch call, so we talk to it directly
// instead of pulling in their Node SDK as a dependency.
export async function subscribeToBrevoList(
  email: string,
  firstName: string,
): Promise<void> {
  if (!BREVO_API_KEY || !BREVO_LIST_ID) {
    throw new Error(
      "Brevo is not configured. Set BREVO_API_KEY and BREVO_LIST_ID in your environment.",
    );
  }

  const response = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: {
      "api-key": BREVO_API_KEY,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      email,
      attributes: {
        FIRSTNAME: firstName,
      },
      listIds: [Number(BREVO_LIST_ID)],
      updateEnabled: true,
    }),
  });

  if (response.ok) {
    return;
  }

  const body = await response.json().catch(() => null);

  // Brevo returns 400 duplicate_parameter when the contact is already on
  // the list — from the subscriber's point of view that's still a success.
  if (body?.code === "duplicate_parameter") {
    return;
  }

  throw new Error(body?.message || `Brevo request failed (${response.status})`);
}
