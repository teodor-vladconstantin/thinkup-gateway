export type Submission = {
  table: "messages" | "recruitment_applications";
  row: Record<string, string | null>;
};

const TYPES = ["media", "challenge", "sponsorship", "institution", "volunteering", "other"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Returns only the columns a visitor may set, or null if anything is invalid.
export function parseSubmission(body: unknown): Submission | null {
  const { form, data } = (body ?? {}) as { form?: unknown; data?: Record<string, unknown> };
  if (!data || typeof data !== "object") return null;

  let valid = true;
  const text = (key: string, max: number, required = true) => {
    const value = typeof data[key] === "string" ? (data[key] as string).trim() : "";
    if (value.length > max || (required && !value)) valid = false;
    return value || null;
  };
  const match = (key: string, pattern: RegExp, max: number) => {
    const value = text(key, max);
    if (value && !pattern.test(value)) valid = false;
    return value;
  };

  if (form === "contact") {
    const row = {
      type: text("type", 20),
      organization: text("organization", 160, false),
      name: text("name", 120),
      email: match("email", EMAIL, 254),
      subject: text("subject", 160),
      message: text("message", 4000),
    };
    return valid && TYPES.includes(row.type!) ? { table: "messages", row } : null;
  }

  if (form === "apply") {
    const row = {
      id: match("id", UUID, 36),
      campaign_id: match("campaign_id", UUID, 36),
      applicant_name: text("applicant_name", 120),
      applicant_email: match("applicant_email", EMAIL, 254),
      applicant_phone: text("applicant_phone", 40, false),
    };
    return valid ? { table: "recruitment_applications", row } : null;
  }

  return null;
}
