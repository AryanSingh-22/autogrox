import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createEnquiry } from "./db";
import { ENV } from "./_core/env";
import axios from "axios";

const enquiryInput = z.object({
  fullName: z.string().trim().min(1).max(160),
  phone: z.string().trim().min(7).max(40),
  email: z.string().trim().email().max(320),
  company: z.string().trim().max(180).optional(),
  improvement: z.string().trim().min(1).max(5000),
  enquiryType: z.string().trim().max(80).optional(),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(({ ctx }) => ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  enquiries: router({
    create: publicProcedure.input(enquiryInput).mutation(async ({ input }) => {
      // First persist to DB
      const result = await createEnquiry({ ...input, source: "website" });

      // Google Sheets saving is required
      if (!ENV.googleSheetsWebhookUrl) {
        console.error("[Google Sheets Integration] GOOGLE_SHEETS_WEBHOOK_URL is not configured.");
        throw new Error("Google Sheets Integration Webhook URL is not configured.");
      }

      try {
        const params = new URLSearchParams();
        params.append("name", input.fullName);
        params.append("phone", input.phone);
        params.append("email", input.email);
        params.append("company", input.company || "");
        params.append("improvement", input.improvement);
        params.append("enquiryType", input.enquiryType || "");
        params.append("source", "website");

        const response = await fetch(ENV.googleSheetsWebhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: params.toString(),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const resText = await response.text();
        console.log("[Google Sheets Integration] Response:", resText);
      } catch (error) {
        console.error("[Google Sheets Integration] Failed to send webhook:", error);
        throw new Error("Failed to save enquiry to Google Sheets.");
      }

      return { success: true } as const;
    }),
  }),
});


export type AppRouter = typeof appRouter;
