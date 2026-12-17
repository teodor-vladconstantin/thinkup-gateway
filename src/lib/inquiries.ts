export const INQUIRY_TYPES = [
  { value: "media", label: "Presă și media" },
  { value: "challenge", label: "Parteneriat pentru un challenge nou" },
  { value: "sponsorship", label: "Sponsorizare" },
  { value: "institution", label: "Parteneriat școală sau instituție" },
  { value: "volunteering", label: "Voluntariat și mentorat" },
  { value: "other", label: "Altă întrebare" },
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number]["value"];

export function parseInquiryType(value: string | null): InquiryType {
  return INQUIRY_TYPES.find((t) => t.value === value)?.value ?? "other";
}
