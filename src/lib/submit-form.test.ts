import { describe, expect, it } from "vitest";
import { parseSubmission } from "../../supabase/functions/submit-form/validate";

const contact = { type: "media", organization: "", name: "Ana", email: "ana@exemplu.ro", subject: "Salut", message: "Test" };

describe("parseSubmission", () => {
  it("accepts a contact message and drops unknown columns", () => {
    expect(parseSubmission({ form: "contact", data: { ...contact, id: "x" } })).toEqual({
      table: "messages",
      row: { type: "media", organization: null, name: "Ana", email: "ana@exemplu.ro", subject: "Salut", message: "Test" },
    });
  });

  it("rejects bad input", () => {
    expect(parseSubmission(null)).toBeNull();
    expect(parseSubmission({ form: "other", data: contact })).toBeNull();
    expect(parseSubmission({ form: "contact", data: { ...contact, email: "nu" } })).toBeNull();
    expect(parseSubmission({ form: "contact", data: { ...contact, type: "spam" } })).toBeNull();
    expect(parseSubmission({ form: "contact", data: { ...contact, message: "a".repeat(4001) } })).toBeNull();
  });

  it("accepts an application and ignores status", () => {
    const id = "3f2b8a1e-9c4d-4e5f-8a6b-1c2d3e4f5a6b";
    expect(
      parseSubmission({
        form: "apply",
        data: { id, campaign_id: id, applicant_name: "Ana", applicant_email: "ana@exemplu.ro", status: "accepted" },
      }),
    ).toEqual({
      table: "recruitment_applications",
      row: { id, campaign_id: id, applicant_name: "Ana", applicant_email: "ana@exemplu.ro", applicant_phone: null },
    });
  });
});
