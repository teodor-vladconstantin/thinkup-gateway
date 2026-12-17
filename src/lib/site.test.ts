import { describe, expect, it } from "vitest";
import { COUNTIES, IMPACT } from "./impact";
import { INQUIRY_TYPES, parseInquiryType } from "./inquiries";

describe("impact", () => {
  it("has as many counties listed as the county figure says", () => {
    expect(COUNTIES).toHaveLength(Number(IMPACT.find((s) => s.id === "counties")!.value));
  });
});

describe("parseInquiryType", () => {
  it("accepts every known type", () => {
    for (const t of INQUIRY_TYPES) expect(parseInquiryType(t.value)).toBe(t.value);
  });
  it("falls back to other", () => {
    expect(parseInquiryType(null)).toBe("other");
    expect(parseInquiryType("<script>")).toBe("other");
  });
});
