import { beforeEach, describe, expect, it, vi } from "vitest";

const { createEnquiryMock } = vi.hoisted(() => ({
  createEnquiryMock: vi.fn(),
}));

vi.mock("./db", () => ({
  createEnquiry: createEnquiryMock,
}));

import { appRouter } from "./routers";

describe("enquiries.create", () => {
  beforeEach(() => {
    createEnquiryMock.mockReset();
    createEnquiryMock.mockResolvedValue(undefined);
  });

  it("validates and persists a complete website enquiry", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as never,
      res: {} as never,
    });

    const result = await caller.enquiries.create({
      fullName: "QA Test User",
      phone: "9999999999",
      email: "qa@example.com",
      company: "Example Co",
      improvement: "Reduce manual lead follow-up.",
      enquiryType: "digital-readiness-audit",
    });

    expect(result).toEqual({ success: true });
    expect(createEnquiryMock).toHaveBeenCalledWith({
      fullName: "QA Test User",
      phone: "9999999999",
      email: "qa@example.com",
      company: "Example Co",
      improvement: "Reduce manual lead follow-up.",
      enquiryType: "digital-readiness-audit",
      source: "website",
    });
  });

  it("rejects an invalid email before calling the database helper", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {} as never,
      res: {} as never,
    });

    await expect(
      caller.enquiries.create({
        fullName: "QA Test User",
        phone: "9999999999",
        email: "not-an-email",
        improvement: "Reduce manual lead follow-up.",
      }),
    ).rejects.toMatchObject({ code: "BAD_REQUEST" });

    expect(createEnquiryMock).not.toHaveBeenCalled();
  });
});
