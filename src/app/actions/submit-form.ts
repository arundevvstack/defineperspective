"use server";

import { Resend } from "resend";
import { headers } from "next/headers";
import { supabaseAdmin } from "@/lib/supabase-admin";

const resend = new Resend(process.env.RESEND_API_KEY);

// Field length and validation constraints
const MAX_NAME_LENGTH = 255;
const MAX_EMAIL_LENGTH = 255;
const MAX_COMPANY_LENGTH = 255;
const MAX_INDUSTRY_LENGTH = 255;
const MAX_BUDGET_LENGTH = 100;
const MAX_PHONE_LENGTH = 50;
const MAX_MESSAGE_LENGTH = 5000;
const MAX_SOURCE_URL_LENGTH = 2048;
const MAX_SUBJECT_LENGTH = 100;
const MAX_DYNAMIC_VALUE_LENGTH = 15000; // Accommodates full AI video concepts from AIScriptGenerator

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_SANITIZER = /[^0-9+()\s-]/g;
const CONTROL_CHARS_REGEX = /[\r\n\x00-\x1F\x7F]/g;

// Approved origins for source_url validation
const ALLOWED_ORIGINS = [
  "https://defineperspective.in",
  "https://www.defineperspective.in",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];

/**
 * Sanitizes email subject headers to prevent CRLF injection, control character abuse, and length overflow.
 */
function sanitizeEmailSubject(subject: unknown, fallback: string): string {
  if (typeof subject !== "string") return fallback;
  const cleaned = subject.replace(CONTROL_CHARS_REGEX, " ").trim();
  return cleaned.length > 0 ? cleaned.slice(0, MAX_SUBJECT_LENGTH) : fallback;
}

/**
 * Escapes HTML control characters to prevent HTML injection and XSS in email clients.
 */
function escapeHtml(str: unknown): string {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function sanitizeString(val: unknown, maxLength: number): string | null {
  if (typeof val !== "string") return null;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed.slice(0, maxLength) : null;
}

function sanitizePhone(val: unknown, maxLength: number): string | null {
  if (typeof val !== "string") return null;
  const cleaned = val.trim().replace(PHONE_SANITIZER, "");
  return cleaned.length > 0 ? cleaned.slice(0, maxLength) : null;
}

function validateSourceUrl(rawUrl: unknown, refererHeader: string | null): string {
  if (typeof rawUrl === "string" && rawUrl.trim().length > 0) {
    const trimmed = rawUrl.trim().slice(0, MAX_SOURCE_URL_LENGTH);
    try {
      const parsed = new URL(trimmed);
      if (ALLOWED_ORIGINS.includes(parsed.origin)) {
        return parsed.pathname + parsed.search;
      }
    } catch {
      if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
        return trimmed;
      }
    }
  }
  if (refererHeader) {
    try {
      const parsedRef = new URL(refererHeader);
      if (ALLOWED_ORIGINS.includes(parsedRef.origin)) {
        return parsedRef.pathname + parsedRef.search;
      }
    } catch {
      // ignore invalid referer format
    }
  }
  return "/contact";
}

// In-memory L1 rate limiting map (container-local sliding window)
// Format: { [ip]: { count: number, resetAt: number } }
const rateLimitCache = new Map<string, { count: number; resetAt: number }>();
const MAX_REQUESTS = 5; // 5 requests per window
const WINDOW_MS = 5 * 60 * 1000; // 5 minutes

async function checkL1RateLimit(): Promise<{ limited: boolean; error?: string; ip: string; referer: string | null }> {
  const headersList = await headers();
  const forwardedFor = headersList.get("x-forwarded-for");
  const referer = headersList.get("referer");
  const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "unknown-ip";
  const now = Date.now();

  const rateLimitInfo = rateLimitCache.get(ip);
  if (rateLimitInfo) {
    if (now < rateLimitInfo.resetAt) {
      if (rateLimitInfo.count >= MAX_REQUESTS) {
        console.warn("[submit-form] Rate limit exceeded for client.");
        return { limited: true, error: "Too many requests. Please try again later.", ip, referer };
      }
      rateLimitInfo.count++;
    } else {
      rateLimitCache.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    }
  } else {
    rateLimitCache.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  }

  // Safe cache eviction using forEach
  if (rateLimitCache.size > 1000) {
    rateLimitCache.forEach((value, key) => {
      if (now >= value.resetAt) {
        rateLimitCache.delete(key);
      }
    });
  }

  return { limited: false, ip, referer };
}

/**
 * DEDICATED SERVER ACTION: Contact Form Strategic Consultation
 * Exclusively called by src/components/contact-content.tsx.
 * Performs database-first persistence into public.leads before email notification.
 */
export async function submitContactForm(formData: FormData) {
  try {
    // 1. Honeypot Spam Protection
    const honey = formData.get("_honey");
    if (honey && typeof honey === "string" && honey.trim().length > 0) {
      console.warn("[submitContactForm] Honeypot triggered. Silently rejecting.");
      return { success: true };
    }

    // 2. L1 In-Memory Rate Limiting
    const rateLimit = await checkL1RateLimit();
    if (rateLimit.limited) {
      return { success: false, error: rateLimit.error };
    }

    // 3. Field Normalization & Extraction
    const rawName = formData.get("name");
    const rawEmail = formData.get("email");
    const rawBrand = formData.get("brand") || formData.get("company");
    const rawProjectType = formData.get("projectType") || formData.get("industry");
    const rawBudget = formData.get("budget");
    const rawWhatsapp = formData.get("whatsapp") || formData.get("phone");
    const rawVision = formData.get("vision") || formData.get("message");
    const rawSourceUrl = formData.get("source_url");

    // 4. Server-Side Email Validation (Mandatory)
    const cleanEmail = sanitizeString(rawEmail, MAX_EMAIL_LENGTH)?.toLowerCase() || null;
    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      return { success: false, error: "Validation Error: A valid email address is required." };
    }

    // 5. Sanitized Field Values
    const cleanName = sanitizeString(rawName, MAX_NAME_LENGTH);
    const cleanCompany = sanitizeString(rawBrand, MAX_COMPANY_LENGTH);
    const cleanIndustry = sanitizeString(rawProjectType, MAX_INDUSTRY_LENGTH);
    const cleanBudget = sanitizeString(rawBudget, MAX_BUDGET_LENGTH);
    const cleanPhone = sanitizePhone(rawWhatsapp, MAX_PHONE_LENGTH);
    const cleanMessage = sanitizeString(rawVision, MAX_MESSAGE_LENGTH);
    const cleanSourceUrl = validateSourceUrl(rawSourceUrl, rateLimit.referer);

    // 6. L2 Database-Backed Rate Limiting (Throttle duplicate email submissions within 60s)
    try {
      const sixtySecondsAgo = new Date(Date.now() - 60 * 1000).toISOString();
      const { data: recentLead } = await supabaseAdmin
        .from("leads")
        .select("id")
        .eq("email", cleanEmail)
        .gt("created_at", sixtySecondsAgo)
        .limit(1);

      if (recentLead && recentLead.length > 0) {
        return {
          success: false,
          error: "An inquiry with this email was recently received. Please wait a minute before submitting again.",
        };
      }
    } catch {
      // Best-effort check: proceed if recent query check is unavailable
    }

    // 7. Database-First Insertion (asset_requested is rigidly locked to Contact_Form_Consultation)
    const insertPayload: Record<string, unknown> = {
      name: cleanName,
      email: cleanEmail,
      company: cleanCompany,
      industry: cleanIndustry,
      budget: cleanBudget,
      phone: cleanPhone,
      message: cleanMessage,
      source_url: cleanSourceUrl,
      asset_requested: "Contact_Form_Consultation",
      score: 0,
      source_guide_id: null,
    };

    let leadId: string | null = null;
    try {
      const { data: dbData, error: dbError } = await supabaseAdmin
        .from("leads")
        .insert(insertPayload)
        .select("id")
        .single();

      if (dbError) {
        console.error("[submitContactForm] Database insert error code:", dbError.code || "UNKNOWN_DB_ERROR");
        return {
          success: false,
          error: "Unable to record inquiry. Please try again or email us directly.",
        };
      }
      leadId = dbData?.id || null;
    } catch (dbErr: any) {
      console.error("[submitContactForm] Database connection error code:", dbErr?.code || "DB_CONN_FAILURE");
      return {
        success: false,
        error: "Unable to record inquiry. Please try again or email us directly.",
      };
    }

    // 8. Resend Admin Notification with Subject Sanitization and HTML Escaping
    const safeSubject = "Strategic Consultation Request";
    const escapedFormType = escapeHtml(safeSubject);
    let htmlContent = `<h2>${escapedFormType}</h2><hr/>`;
    const displayFields: [string, string | null][] = [
      ["Name", cleanName],
      ["Email", cleanEmail],
      ["Company / Brand", cleanCompany],
      ["Project Type / Industry", cleanIndustry],
      ["Budget", cleanBudget],
      ["Phone / WhatsApp", cleanPhone],
      ["Project Vision / Message", cleanMessage],
      ["Source URL", cleanSourceUrl],
    ];

    for (const [label, val] of displayFields) {
      if (val) {
        htmlContent += `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(val)}</p>`;
      }
    }

    try {
      const { error: resendError } = await resend.emails.send({
        from: "DP AI Studio <onboarding@resend.dev>",
        to: "defineperspective.in@gmail.com",
        subject: `System Notification: ${safeSubject}`,
        html: htmlContent,
        replyTo: cleanEmail,
      });

      if (resendError) {
        console.error("[submitContactForm] Resend delivery notification failed:", resendError.name || "RESEND_ERROR");
      }
    } catch (emailErr: any) {
      console.error("[submitContactForm] Resend delivery exception:", emailErr?.name || "EMAIL_DISPATCH_EXCEPTION");
    }

    return { success: true, leadId: leadId || undefined };
  } catch (err: any) {
    console.error("[submitContactForm] Unexpected server action error:", err?.name || "INTERNAL_ERROR");
    return { success: false, error: "Internal Server Error" };
  }
}

/**
 * GENERIC SERVER ACTION: Universal Dynamic Form Submission
 * Preserves 100% backward compatibility for LeadMagnetModal, AIScriptGenerator,
 * EfficiencyLeadMagnet, and lead-capture-form.
 * Dispatches Resend email with HTML escaping; does NOT touch public.leads.
 */
export async function submitUniversalForm(formData: FormData) {
  try {
    // 1. Honeypot Spam Protection
    const honey = formData.get("_honey");
    if (honey && typeof honey === "string" && honey.trim().length > 0) {
      console.warn("[submitUniversalForm] Honeypot triggered. Silently rejecting.");
      return { success: true };
    }

    // 2. L1 In-Memory Rate Limiting
    const rateLimit = await checkL1RateLimit();
    if (rateLimit.limited) {
      return { success: false, error: rateLimit.error };
    }

    // 3. Dynamic Payload Parsing (Allows up to 15,000 chars for AI video concepts)
    const dynamicFields: Record<string, string> = {};
    formData.forEach((value, key) => {
      if (!key.startsWith("$ACTION") && key !== "_honey" && typeof value === "string") {
        dynamicFields[key] = value.slice(0, MAX_DYNAMIC_VALUE_LENGTH);
      }
    });

    const rawGenericFormType = dynamicFields.form_type || dynamicFields._subject || "New Inquiry";
    const safeGenericSubject = sanitizeEmailSubject(rawGenericFormType, "New Inquiry");
    const escapedGenericFormType = escapeHtml(safeGenericSubject);
    let genericHtmlContent = `<h2>${escapedGenericFormType}</h2><hr/>`;

    for (const [key, value] of Object.entries(dynamicFields)) {
      if (key !== "form_type" && key !== "_subject" && key !== "redirect") {
        const cleanKey = key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
        genericHtmlContent += `<p><strong>${escapeHtml(cleanKey)}:</strong> ${escapeHtml(value)}</p>`;
      }
    }

    const replyToEmail = dynamicFields.email && EMAIL_REGEX.test(dynamicFields.email.trim()) 
      ? dynamicFields.email.trim() 
      : undefined;

    const { error: genericResendError } = await resend.emails.send({
      from: "DP AI Studio <onboarding@resend.dev>",
      to: "defineperspective.in@gmail.com",
      subject: `System Notification: ${safeGenericSubject}`,
      html: genericHtmlContent,
      replyTo: replyToEmail,
    });

    if (genericResendError) {
      console.error("[submitUniversalForm] Generic Resend delivery error:", genericResendError.name || "RESEND_ERROR");
      return { success: false, error: "Email delivery failed." };
    }

    return { success: true };
  } catch (err: any) {
    console.error("[submitUniversalForm] Unexpected server action error:", err?.name || "INTERNAL_ERROR");
    return { success: false, error: "Internal Server Error" };
  }
}
