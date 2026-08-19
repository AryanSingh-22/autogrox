# AutoGroX Correction Brief Notes

## Source files
- `AutoGroX_Website_Correction_and_Launch_Plan_Intern_Tasks_2026-08-19.pdf`
- `README.txt`

## Primary outcome from the correction brief
Do not rebuild the website. Refine the approved one-page direction, connect the enquiry data flow, clean the production build, select the publishing method, and provide evidence that the lead journey works.

## Non-negotiable rule
No new sections, no invented proof points, and no redesign of the brand identity. Improve the existing site, connect the missing backend, test it, and prepare it for launch.

## Implementation order from the brief
| Phase | Required focus |
|---|---|
| P0 | Baseline and backup of the current project |
| P1 | Brand assets and contact safety |
| P2 | Visual and copy refinements |
| P3 | Lead-data backend |
| P4 | Production cleanup |
| P5 | Hosting decision and deployment preparation |
| P6 | QA and founder review pack |

## Brand and contact safety requirements
| Area | Required correction |
|---|---|
| Header | Replace any placeholder or constructed wordmark/symbol with the approved AutoGroX logo/wordmark from the supplied ZIP/assets |
| Footer | Use the approved small wordmark or mark variant if suitable |
| Favicon | Replace the temporary favicon with the supplied approved favicon asset |
| Open Graph | Prepare approved logo-based social preview treatment after final domain is known |
| Asset handling | Do not redraw, proportionally alter, or invent variants outside the supplied files |

The brief explicitly says **not** to publish the current personal mobile number. Until the approved business number is confirmed, the public phone CTA should be removed or hidden. A WhatsApp CTA should only be added if the founder confirms the approved business number is enabled for WhatsApp.

## Visual and copy refinements
| Element | Required correction |
|---|---|
| Cards / boxes | Use 12–16px corner radius; target about 14px on service cards, contact form wrapper, and hero visual. Keep borders subtle and add very light depth |
| Buttons | Use 8–10px radius with a soft shadow; hover may translate slightly upward with slightly stronger shadow; on press reduce the shadow |
| Avoid | Heavy glossy 3D, skeuomorphic gradients, neon glows, perspective tilts, and oversized drop shadows |
| Service numbers 01–04 | Increase size to about 20px and make them bolder |
| Service icons | Increase to about 28–30px; use consistent Lucide family icons |
| Vertical spacing | Reduce major top/bottom section spacing by roughly 10–15% if the page still feels long |
| Copy change | Replace “Make the next step easier to see.” with “Practical automation for everyday business workflows.” while keeping the current H1 |

## Recommended service icon direction
| Service | Suggested icon family |
|---|---|
| Lead & Customer Follow-up | MessageCircleCheck / UserRoundCheck |
| Workflow Automation | Workflow / Waypoints |
| AI Assistants | MessageSquareText / Sparkles |
| Digital Readiness Review | ClipboardCheck / Radar |

## Lead capture recommendation for v1
The preferred v1 storage is **Google Sheets + Google Apps Script**, not a custom database-first flow. The public website should submit to an Apps Script web endpoint, which writes to a Google Sheet in the AutoGroX company Drive. Optional email alerts may be added after successful writes, but the Sheet remains the source of truth.

## Suggested Google Sheet structure
File name: `AutoGroX Website Enquiries`
Tab name: `Website Enquiries`

| Column | Purpose |
|---|---|
| submitted_at_ist | Timestamp in Asia/Kolkata |
| lead_id | Unique ID |
| name | Required |
| phone | Required |
| email | Required |
| company | Optional |
| improvement | Visitor request |
| source | Website |
| status | Default `New` |
| notes | Internal follow-up notes |

## Backend implementation and test expectations
| Step | Requirement |
|---|---|
| 1 | Create the Google Sheet in the company Drive |
| 2 | Create an Apps Script `doPost(e)` endpoint that returns JSON/text success or error |
| 3 | Validate required fields server-side; trim/sanitize text; validate email and phone; reject when honeypot is filled |
| 4 | Append one lead row with IST timestamp, unique lead ID, source=`Website`, status=`New` |
| 5 | Optional internal email notification after successful write |
| 6 | Connect the frontend with loading, success, and failure states; prevent duplicate clicks |
| 7 | Production test with real desktop and mobile submissions |
| 8 | Document account ownership and durable company control |

## Security notes from the brief
Never put Google Sheet credentials or private tokens in browser JavaScript. Use HTTPS only. Sanitize values before rendering them in any dashboard. Guard against formula injection when writing to Sheets. Use locking in Apps Script if concurrent writes may occur.

## Supplied brand asset guidance from README
| Use case | Recommended file |
|---|---|
| Website header | `AutoGroX_logo_primary_transparent_4096px.png` |
| Dark website/footer | `AutoGroX_logo_white_blue_transparent_4096px.png` |
| Favicon | `AutoGroX_favicon.ico` |
| LinkedIn company profile | `AutoGroX_LinkedIn_company_logo_400x400.png` |

## Brand colour references from README
| Color | Hex |
|---|---|
| Deep navy-black | `#111827` |
| Electric blue | `#2563EB` |
| Dark background | `#051020` |
| White | `#FFFFFF` |

## Immediate implementation implications
1. Replace the current text-only wordmark treatment with the supplied AutoGroX logo asset.
2. Replace the temporary favicon with the supplied `.ico` file.
3. Update the contact presentation to remove or hide any phone CTA if the current number is not the approved business number.
4. Apply the specific card/button/spacing refinements without adding new sections.
5. Prefer Google Sheets + Apps Script as the v1 enquiry backend once the endpoint details are available.
