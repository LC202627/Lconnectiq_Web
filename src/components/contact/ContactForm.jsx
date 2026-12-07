import React, { useEffect, useRef, useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, Send, Check } from "lucide-react";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

const SERVICES = [
  "Managed Document Control",
  "Managed Project Closeout",
  "Structural Drafting Services",
  "BIM & CAD Support",
  "Remote Project Coordination Support",
  "Project Controls & Reporting",
  "Construction Technology Support",
  "Workflow & Process Improvement",
  "Not sure, need a consultation",
];

// Cloudflare Turnstile site key (public). Set VITE_TURNSTILE_SITE_KEY in the
// build environment; when empty the widget is skipped and the Worker only
// enforces the check if it has TURNSTILE_SECRET_KEY.
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || "";
const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  return new Promise((resolve, reject) => {
    let script = document.querySelector(`script[src="${TURNSTILE_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = TURNSTILE_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", () => resolve(window.turnstile));
    script.addEventListener("error", reject);
  });
}

const inputCls =
  "w-full bg-white/[0.10] border border-white/[0.24] rounded-sm px-3.5 py-3 text-white placeholder:text-white/70 text-[15px] transition-colors duration-200 focus:outline-none focus:border-[#9a8200]";

export default function ContactForm() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    company: "",
    email: "",
    service: "",
    message: "",
    company_url: "", // honeypot — must stay empty
  });

  const [captchaToken, setCaptchaToken] = useState("");
  const captchaRef = useRef(null);
  const widgetId = useRef(null);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !captchaRef.current) return;
    let cancelled = false;
    loadTurnstile()
      .then((ts) => {
        if (cancelled || !captchaRef.current) return;
        widgetId.current = ts.render(captchaRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          callback: (token) => setCaptchaToken(token),
          "expired-callback": () => setCaptchaToken(""),
          "error-callback": () => setCaptchaToken(""),
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      if (widgetId.current != null && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [sent]);

  const resetCaptcha = () => {
    setCaptchaToken("");
    if (widgetId.current != null && window.turnstile) window.turnstile.reset(widgetId.current);
  };

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.first_name || !form.last_name || !form.email || !form.message) return;
    if (TURNSTILE_SITE_KEY && !captchaToken) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, turnstile_token: captchaToken }),
      });
      if (!res.ok) throw new Error(`Inquiry failed (${res.status})`);

      setSent(true);
      setForm({
        first_name: "",
        last_name: "",
        company: "",
        email: "",
        service: "",
        message: "",
        company_url: "",
      });
      toast({ title: "Inquiry sent", description: "We'll respond within one business day." });
    } catch (err) {
      toast({
        title: "Something went wrong",
        description: "Please email info@lconnectiq.com directly.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
      resetCaptcha();
    }
  };

  if (sent) {
    return (
      <div className="bg-white/[0.05] border border-white/[0.16] rounded-sm p-8 md:p-10 text-center">
        <div className="w-14 h-14 rounded-full bg-[#9a8200] text-navy flex items-center justify-center mx-auto">
          <Check size={28} />
        </div>
        <h3 className="text-white font-bold text-2xl mt-5">Inquiry sent</h3>
        <p className="text-white text-[15px] mt-2.5 max-w-[42ch] mx-auto leading-relaxed">
          Thanks. We&apos;ll respond within one business day to learn about your needs and discuss a clear scope, deliverables, and responsibilities.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-gold-soft hover:text-white transition-colors"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white/[0.05] border border-white/[0.16] rounded-sm p-8 md:p-9">
      {/* Honeypot: hidden from users, catches bots */}
      <input
        type="text"
        name="company_url"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={form.company_url}
        onChange={update("company_url")}
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />
      <div className="grid grid-cols-2 gap-3.5 mb-4">
        <div>
          <label htmlFor="cf-first-name" className="block text-xs font-semibold tracking-[0.08em] uppercase text-white/90 mb-1.5">
            First name
          </label>
          <input id="cf-first-name" name="first_name" autoComplete="given-name" required value={form.first_name} onChange={update("first_name")} className={inputCls} />
        </div>
        <div>
          <label htmlFor="cf-last-name" className="block text-xs font-semibold tracking-[0.08em] uppercase text-white/90 mb-1.5">
            Last name
          </label>
          <input id="cf-last-name" name="last_name" autoComplete="family-name" required value={form.last_name} onChange={update("last_name")} className={inputCls} />
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="cf-company" className="block text-xs font-semibold tracking-[0.08em] uppercase text-white/60 mb-1.5">
          Company / organization
        </label>
        <input id="cf-company" name="company" autoComplete="organization" value={form.company} onChange={update("company")} className={inputCls} />
      </div>

      <div className="mb-4">
        <label htmlFor="cf-email" className="block text-xs font-semibold tracking-[0.08em] uppercase text-white/60 mb-1.5">
          Email address
        </label>
        <input id="cf-email" name="email" autoComplete="email" type="email" required value={form.email} onChange={update("email")} className={inputCls} />
      </div>

      <div className="mb-4">
        <label htmlFor="cf-service" className="block text-xs font-semibold tracking-[0.08em] uppercase text-white/60 mb-1.5">
          Service needed
        </label>
        <Select value={form.service} onValueChange={(v) => setForm((f) => ({ ...f, service: v }))}>
          <SelectTrigger id="cf-service" className={`${inputCls} h-auto py-3 data-[placeholder]:text-white/70`}>
            <SelectValue placeholder="Select a service…" />
          </SelectTrigger>
          <SelectContent className="max-h-72">
            {SERVICES.map((s) => (
              <SelectItem key={s} value={s} className="text-navy">
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="mb-5">
        <label htmlFor="cf-message" className="block text-xs font-semibold tracking-[0.08em] uppercase text-white/60 mb-1.5">
          Project details
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          value={form.message}
          onChange={update("message")}
          rows={4}
          className={`${inputCls} resize-y`}
        />
      </div>

      <p className="text-[12px] text-white/80 mb-5 leading-relaxed">
        We use the information you provide to respond to your inquiry, as described in our{" "}
        <a href="/privacy" className="text-gold-soft hover:text-white transition-colors underline">
          privacy policy
        </a>
        .
      </p>

      {TURNSTILE_SITE_KEY && <div ref={captchaRef} className="mb-5 min-h-[65px]" />}

      <button
        type="submit"
        disabled={submitting || (!!TURNSTILE_SITE_KEY && !captchaToken)}
        className="w-full inline-flex items-center justify-center gap-2.5 font-semibold text-[15px] rounded-sm bg-[#9a8200] text-navy px-7 py-3.5 transition-all duration-300 hover:bg-white disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send project inquiry <Send size={16} />
          </>
        )}
      </button>
    </form>
  );
}
