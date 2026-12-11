import { describe, expect, it, vi } from "vitest";

import {
  COMPANY_CONTACT_EMAIL,
  CONTACT_ENDPOINT,
  EMPTY_CONTACT_FORM,
  sendContactMessage,
  validateContactField,
  validateContactForm,
} from "@/lib/contact-form";

const VALID_FORM = {
  name: "María O'Brien-López",
  email: "maria@example.com",
  phone: "+1 (555) 123-4567",
  academicLevel: "postgraduate",
  service: "thesis",
  message: "I need help structuring the methodology chapter of my thesis.",
};

describe("validateContactForm", () => {
  it("accepts a complete, well-formed submission and trims it", () => {
    const result = validateContactForm({ ...VALID_FORM, name: `  ${VALID_FORM.name}  ` });

    expect(result).toEqual({ isValid: true, data: VALID_FORM });
  });

  it("requires every field", () => {
    const result = validateContactForm(EMPTY_CONTACT_FORM);

    expect(result.isValid).toBe(false);
    expect(Object.keys(result.errors).sort()).toEqual(
      ["academicLevel", "email", "message", "name", "phone", "service"],
    );
    expect(result.errors.name).toBe("Full name is required.");
  });

  it("treats whitespace-only input as missing", () => {
    const result = validateContactForm({ ...VALID_FORM, message: "      " });

    expect(result.errors.message).toBe("Message is required.");
  });

  it.each([
    ["name", "J", /at least 2/],
    ["name", "x".repeat(101), /at most 100/],
    ["name", "<script>alert(1)</script>", /only contain letters/],
    ["name", "Robert'); DROP TABLE users;--", /only contain letters/],
    ["email", "not-an-email", /valid email/],
    ["email", "a@b", /valid email/],
    ["email", `${"a".repeat(250)}@x.com`, /too long/],
    ["phone", "call me", /only contain digits/],
    ["phone", "12345", /too short/],
    ["phone", "1234567890123456", /too long/],
    ["academicLevel", "phd", /academic level/],
    ["service", "free_essay", /service you need/],
    ["message", "Too short", /at least 20/],
    ["message", "x".repeat(5001), /at most 5000/],
  ])("rejects invalid %s %j", (field, value, expected) => {
    const result = validateContactForm({ ...VALID_FORM, [field]: value });

    expect(result.isValid).toBe(false);
    expect(result.errors[field]).toMatch(expected);
  });
});

describe("validateContactField", () => {
  it("returns undefined for a valid value and a message otherwise", () => {
    expect(validateContactField("email", "ok@example.com")).toBeUndefined();
    expect(validateContactField("email", "")).toBe("Email address is required.");
  });
});

describe("sendContactMessage", () => {
  const jsonResponse = (body, ok = true, status = 200) => ({ ok, status, json: async () => body });

  it("posts the submission to the company inbox relay", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({ success: "true" }));

    await sendContactMessage(VALID_FORM, fetchImpl);

    expect(CONTACT_ENDPOINT).toBe(`https://formsubmit.co/ajax/${COMPANY_CONTACT_EMAIL}`);
    expect(COMPANY_CONTACT_EMAIL).toBe("paretso@yahoo.com");
    const [url, request] = fetchImpl.mock.calls[0];
    expect(url).toBe(CONTACT_ENDPOINT);
    expect(request.method).toBe("POST");
    const payload = JSON.parse(request.body);
    expect(payload).toMatchObject({
      _replyto: VALID_FORM.email,
      Name: VALID_FORM.name,
      Phone: VALID_FORM.phone,
      "Academic level": "Postgraduate",
      Service: "Thesis Writing",
      Message: VALID_FORM.message,
    });
  });

  it("throws when the relay reports failure despite HTTP 200", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({ success: "false", message: "Form not activated" }));

    await expect(sendContactMessage(VALID_FORM, fetchImpl)).rejects.toThrow("Form not activated");
  });

  it("throws on an HTTP error without a JSON body", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => { throw new Error("html"); } });

    await expect(sendContactMessage(VALID_FORM, fetchImpl)).rejects.toThrow("status 500");
  });

  it("propagates network failures", async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError("Failed to fetch"));

    await expect(sendContactMessage(VALID_FORM, fetchImpl)).rejects.toThrow("Failed to fetch");
  });
});
