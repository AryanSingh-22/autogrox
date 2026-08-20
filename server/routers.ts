import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createEnquiry } from "./googleSheets";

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
      await createEnquiry({ ...input, source: "website" });
      return { success: true } as const;
    }),
  }),
});

export type AppRouter = typeof appRouter;
