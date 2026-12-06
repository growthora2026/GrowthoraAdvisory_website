/**
 * Helper utilities for lead submission rate limiting and deduplication.
 */

/**
 * Returns the UTC ISO string for the start of today (00:00:00.000) in Indian Standard Time (IST, UTC+5:30).
 */
export function getStartOfTodayIST(): string {
  const now = new Date();
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  const istNow = new Date(now.getTime() + istOffsetMs);

  const year = istNow.getUTCFullYear();
  const month = istNow.getUTCMonth();
  const date = istNow.getUTCDate();

  // 00:00:00.000 IST converted back to UTC
  const startOfTodayUtc = new Date(Date.UTC(year, month, date, 0, 0, 0, 0) - istOffsetMs);
  return startOfTodayUtc.toISOString();
}

/**
 * Normalizes phone numbers to standard 10-digit format for reliable matching.
 */
export function normalizePhone(phone?: string | null): string {
  if (!phone) return "";
  const digits = String(phone).replace(/\D/g, "");
  if (digits.length >= 10) {
    return digits.slice(-10);
  }
  return digits;
}

/**
 * Formats an ISO date string to YYYY-MM-DD in IST (Asia/Kolkata).
 */
export function getISTDateKey(isoDateString?: string | null): string {
  if (!isoDateString) return "unknown";
  try {
    const d = new Date(isoDateString);
    if (isNaN(d.getTime())) return "unknown";
    return d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  } catch {
    return String(isoDateString).split("T")[0] || "unknown";
  }
}

/**
 * Checks if a given phone number has exceeded the maximum daily enquiry submissions in Sanity.
 * Default maxAllowed: 2 submissions per calendar day (IST).
 */
export async function checkPhoneDailyLimit(
  sanityClient: any,
  phone: string | undefined | null,
  maxAllowed: number = 2
): Promise<{ allowed: boolean; count: number; message?: string }> {
  if (!phone) return { allowed: true, count: 0 };

  const targetDigits = normalizePhone(phone);
  if (!targetDigits || targetDigits.length < 7) {
    return { allowed: true, count: 0 };
  }

  const startOfTodayIso = getStartOfTodayIST();

  try {
    // Fetch today's leads from Sanity
    const todayLeads: Array<{ _id: string; phone?: string; submittedAt?: string }> =
      await sanityClient.fetch(
        `*[_type == "lead" && submittedAt >= $startOfToday]{
          _id,
          phone,
          submittedAt
        }`,
        { startOfToday: startOfTodayIso }
      );

    const todayMatchCount = (todayLeads || []).filter((lead) => {
      if (!lead.phone) return false;
      return normalizePhone(lead.phone) === targetDigits;
    }).length;

    if (todayMatchCount >= maxAllowed) {
      return {
        allowed: false,
        count: todayMatchCount,
        message:
          "Aapke is mobile number se aaj ki enquiry limit (max 2) poori ho chuki hai. Kripya kal (next day) submit karein ya seedhe humare helpline number par call karein.",
      };
    }

    return { allowed: true, count: todayMatchCount };
  } catch (err) {
    console.error("Error in checkPhoneDailyLimit:", err);
    // In case of query error, allow submission gracefully to prevent blocking legitimate users
    return { allowed: true, count: 0 };
  }
}
