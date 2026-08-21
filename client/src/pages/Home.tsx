// Quiet Systems direction: left-anchored editorial rhythm, warm surfaces, thin signal rules, calm interactions.
import { FormEvent, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  MessageCircle,
  Menu,
  Send,
  Sparkles,
  MessageSquareText,
  Radar,
  Waypoints,
  X,
} from "lucide-react";
import { contactHref, emailHref, isPlaceholder, siteConfig } from "@/lib/siteConfig";

const helpItems = [
  {
    number: "01",
    title: "Lead & customer follow-up",
    copy: "Reduce missed enquiries, reminders and follow-up gaps across the customer journey.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Workflow automation",
    copy: "Simplify repetitive tasks and connect everyday business processes.",
    icon: Waypoints,
  },
  {
    number: "03",
    title: "AI assistants",
    copy: "Explore practical assistants for customer queries, internal information and team productivity.",
    icon: MessageSquareText,
  },
  {
    number: "04",
    title: "Digital readiness review",
    copy: "Understand where your current tools, data and processes are ready for improvement.",
    icon: Radar,
  },
];

const auditOutcomes = [
  "Review of repetitive or manual workflows",
  "Identification of practical automation opportunities",
  "Simple next-step recommendations based on the business context",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const mailLink = emailHref(siteConfig.email);
  const phoneLink = contactHref(siteConfig.phone);
  const linkedinAvailable = !isPlaceholder(siteConfig.linkedIn);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return;
    const required = ["name", "phone", "email", "improvement"];
    const missing = required.some((field) => !String(data.get(field) || "").trim());
    if (missing) {
      setFormError("Please complete the required fields so we can understand your enquiry.");
      return;
    }
    setIsSubmitting(true);
    try {
      // Submit directly to Google Sheets via the Apps Script Web App URL.
      // This works on both local dev and Vercel production since the browser
      // makes the request directly — no backend server needed.
      const webhookUrl = import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL;
      if (!webhookUrl) {
        throw new Error("Webhook URL not configured");
      }

      const params = new URLSearchParams();
      params.append("name", String(data.get("name") || "").trim());
      params.append("phone", String(data.get("phone") || "").trim());
      params.append("email", String(data.get("email") || "").trim());
      params.append("company", String(data.get("company") || "").trim());
      params.append("improvement", String(data.get("improvement") || "").trim());
      params.append("enquiryType", "digital-readiness-audit");
      params.append("source", "website");

      const response = await fetch(webhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });

      // Google Apps Script redirects return opaque responses with mode: "no-cors",
      // so we treat any non-error response as success.
      setSubmitted(true);
      form.reset();
    } catch {
      setFormError("We could not save your enquiry just now. Please email us directly and we will help from there.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--paper)] text-[var(--ink)]">
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#top" aria-label="AutoGroX home" onClick={closeMenu}>
            <img className="header-logo" src="/manus-storage/AutoGroX_logo_primary_transparent_4096px_297fa600.png" alt="AutoGroX" />
          </a>
          <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
            <a href="#what-we-do" onClick={closeMenu}>What we do</a>
            <a href="#free-audit" onClick={closeMenu}>Free audit</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Get free audit <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> AI automation agency <span className="eyebrow-place">Ahmedabad, India</span></div>
            <h1 id="hero-title">Practical AI automation for <em>growing businesses.</em></h1>
            <p className="hero-lede">We help businesses identify practical ways to improve lead follow-up, customer response and repetitive workflows using AI and automation.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Get a free digital readiness audit <ArrowUpRight size={17} /></a>

            </div>
          </div>
          <div className="hero-visual" aria-label="Abstract workflow connection graphic">
            <div className="visual-caption">Business problem <span /> practical next step</div>
            <img src="/manus-storage/autogrox-workflow-hero_50be22bc.png" alt="Abstract connected workflow diagram" />
            <div className="visual-note"><span className="note-index">A</span><span>Find the friction<br />before adding complexity.</span></div>
          </div>
          <a className="scroll-cue" href="#what-we-do" aria-label="Scroll to what we do"><span>Scroll to explore</span><ChevronDown size={18} /></a>
        </section>

        <section id="what-we-do" className="section shell" aria-labelledby="what-title">
          <div className="section-rail"><span>01</span><span className="rail-line" /><span>What we help with</span></div>
          <div className="section-content help-layout">
            <div className="section-intro">
              <h2 id="what-title">Practical automation for everyday business workflows.</h2>
              <p>Start with the business problem. We help you find practical opportunities for better follow-up, faster response and less repetitive work.</p>
            </div>
            <div className="help-grid">
              {helpItems.map(({ number, title, copy, icon: Icon }) => (
                <article className="help-card" key={number}>
                  <div className="card-top"><span>{number}</span><Icon size={22} strokeWidth={1.5} /></div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <span className="card-arrow"><ArrowDownRight size={18} /></span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="free-audit" className="audit-section" aria-labelledby="audit-title">
          <div className="shell audit-inner">
            <div className="section-rail light"><span>02</span><span className="rail-line" /><span>Free digital readiness audit</span></div>
            <div className="audit-content">
              <div>
                <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> A useful first conversation</p>
                <h2 id="audit-title">Not sure where AI can help your business?</h2>
                <p className="audit-copy">Start with a free digital readiness audit. Share a few details about your business and we will review where AI or automation could be useful.</p>
              </div>
              <div className="outcome-list">
                {auditOutcomes.map((outcome) => <div className="outcome" key={outcome}><span><Check size={15} /></span><p>{outcome}</p></div>)}
                <a className="button button-light" href="#contact">Request free audit <ArrowUpRight size={17} /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section shell contact-section" aria-labelledby="contact-title">
          <div className="section-rail"><span>03</span><span className="rail-line" /><span>Contact</span></div>
          <div className="section-content contact-layout">
            <div className="contact-intro">
              <h2 id="contact-title">Tell us what you want to improve.</h2>
              <p>Share a few details and we will connect with you to understand the business and discuss practical next steps.</p>
              <div className="contact-details">
                {phoneLink ? <a href={phoneLink}><span>Phone</span>{siteConfig.phone}</a> : <div><span>Phone</span>{siteConfig.phone}</div>}
                {mailLink ? <a href={mailLink}><span>Email</span>{siteConfig.email}</a> : <div><span>Email</span>{siteConfig.email}</div>}
                <div><span>Based in</span>{siteConfig.location}</div>
              </div>
            </div>
            <div className="form-wrap">
              {submitted ? <div className="success-state"><div className="success-icon"><Check size={22} /></div><h3>Thank you — we have your note.</h3><p>We will review the context you shared and connect with you. If the placeholders above are still visible, please call or email us directly for now.</p><button className="text-link" onClick={() => setSubmitted(false)}>Send another enquiry <ArrowUpRight size={15} /></button></div> : <form onSubmit={onSubmit} noValidate>
                <div className="form-row"><label>Full name <span>*</span><input name="name" required placeholder="Your name" /></label><label>Phone <span>*</span><input name="phone" required placeholder="Your phone number" /></label></div>
                <div className="form-row"><label>Email <span>*</span><input type="email" name="email" required placeholder="you@company.com" /></label><label>Company<input name="company" placeholder="Company name" /></label></div>
                <label>What would you like to improve? <span>*</span><textarea name="improvement" required rows={4} placeholder="A follow-up gap, a repetitive task, a customer response challenge…" /></label>
                <label className="sr-only">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
                {formError && <p className="form-error" role="alert">{formError}</p>}
                <p className="consent">By submitting, you agree to be contacted by AutoGroX regarding your enquiry.</p>
                <button type="submit" className="button button-primary form-submit" disabled={createEnquiry.isPending}>{createEnquiry.isPending ? "Sending…" : "Request free audit"} <Send size={16} /></button>
              </form>}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer shell">
        <div className="footer-brand"><img className="footer-logo" src="/manus-storage/AutoGroX_logo_white_blue_transparent_4096px_7a484aef.png" alt="AutoGroX" /><span>{siteConfig.location.replace(", ", " — ")}</span></div>
        <div className="footer-meta">© {new Date().getFullYear()} AutoGroX <span className="footer-separator">•</span> {siteConfig.legalLine}</div>
        {linkedinAvailable && <a href={siteConfig.linkedIn} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>}
      </footer>
    </div>
  );
}
