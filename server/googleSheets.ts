const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwXhraFAq41hxMiHINiyUPKZdzkY6EeeITCr11zxVp0ZT4KBvVCMR5bALfdFuw3eeqnLg/exec";

export type SheetEnquiry = {
  fullName: string;
  phone: string;
  email: string;
  company?: string;
  improvement: string;
  enquiryType?: string;
  source?: string;
};

export async function createEnquiry(input: SheetEnquiry) {
  const body = new URLSearchParams({
    name: input.fullName,
    phone: input.phone,
    email: input.email,
    company: input.company ?? "",
    improvement: input.improvement,
    enquiryType: input.enquiryType ?? "",
    source: input.source ?? "website",
  });

  const response = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  if (!response.ok) {
    throw new Error(`Google Sheets request failed: ${response.status}`);
  }

  return { success: true };
}