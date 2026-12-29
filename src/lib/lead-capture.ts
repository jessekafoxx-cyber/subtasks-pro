/**
 * Lead capture for the free build funnel.
 *
 * Every submission creates (or updates) a contact in this sub-account, tagged
 * "free-build-request", so the build team sees the brief in the CRM.
 */

export type FreeBuildPayload = {
  name: string;
  email: string;
  phone: string;
  business: string;
  industry: string;
  sells: string;
  goal: "leads" | "bookings" | "sales";
  style: string;
  logoFile: File | null;
};

export const INDUSTRIES = [
  "Coaching",
  "Home services",
  "Health & wellness",
  "Beauty",
  "Real estate",
  "Professional services",
  "E-commerce",
  "Other",
];

export const STYLES = ["Clean & minimal", "Bold & modern", "Warm & editorial", "Premium & dark"];

export const GOALS: { value: FreeBuildPayload["goal"]; label: string; hint: string }[] = [
  { value: "leads", label: "Leads", hint: "Get enquiries" },
  { value: "bookings", label: "Bookings", hint: "Fill the calendar" },
  { value: "sales", label: "Sales", hint: "Sell an offer" },
];

/** Draft of the claim step, so the onboarding form can pick up where they left off. */
export const CLAIM_DRAFT_KEY = "freelocal.claim-draft.v1";

export type ClaimDraft = Pick<FreeBuildPayload, "name" | "email" | "phone" | "business">;

export function saveClaimDraft(draft: ClaimDraft) {
  try {
    localStorage.setItem(CLAIM_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    /* storage refused — the onboarding form simply starts empty */
  }
}

export function readClaimDraft(): ClaimDraft | null {
  try {
    const raw = localStorage.getItem(CLAIM_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ClaimDraft>;
    if (!parsed || typeof parsed !== "object") return null;
    return {
      name: typeof parsed.name === "string" ? parsed.name : "",
      email: typeof parsed.email === "string" ? parsed.email : "",
      phone: typeof parsed.phone === "string" ? parsed.phone : "",
      business: typeof parsed.business === "string" ? parsed.business : "",
    };
  } catch {
    return null;
  }
}

/* ---------------- CRM lead capture ---------------- */

const TRACKING_ENDPOINT = "https://backend.leadconnectorhq.com/external-tracking/events";
const TRACKING_ID = "tk_493de58bb3554d41974364c796d2d66c";
const LOCATION_ID = "eB71LEePpSCx92AwPucK";
const PROJECT_ID = "1797476885073986380";

type StandardTrackingFieldKey = string;
type RegisteredCustomFieldId = string;
type TrackingCustomField = { value?: unknown; label: string };
type TrackingFileField = { file?: File | undefined; label: string };
type TrackingImageDataField = { dataUrl?: string; label: string };

const postTrackingEvent = (
  trackingPayload: Record<string, unknown> & {
    formData: Record<StandardTrackingFieldKey, unknown>;
    formLabels: Record<StandardTrackingFieldKey, string>;
  },
  options: {
    customFields?: Record<RegisteredCustomFieldId, TrackingCustomField>;
    fileFields?: Record<RegisteredCustomFieldId, TrackingFileField>;
    imageDataFields?: Record<RegisteredCustomFieldId, TrackingImageDataField>;
  } = {},
) => {
  const { customFields = {}, fileFields = {}, imageDataFields = {} } = options;
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  const body = new FormData();

  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined) continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(imageDataFields)) {
    const dataUrl = field.dataUrl;
    if (!dataUrl) continue;
    if (!dataUrl.startsWith("data:image/")) {
      throw new Error("Image data field must be a data:image/* base64 string");
    }
    eventPayload.formData[key] = dataUrl;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(fileFields)) {
    const file = field.file;
    if (!file) continue;
    if (file.size > 50 * 1024 * 1024) {
      throw new Error("File must be 50 MB or smaller");
    }
    eventPayload.formData[key] = {
      filename: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
    };
    eventPayload.formLabels[key] = field.label;
    body.append(key, file, file.name);
  }

  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }

  body.append("event", JSON.stringify(eventPayload));

  return fetch(TRACKING_ENDPOINT, {
    method: "POST",
    headers: {
      version: "2021-07-28",
    },
    body,
  });
};

// Reuse the published site's analytics session (set by /__vibe/analytics.js) so the
// submission joins the visit's page views; fall back to a fresh id when it is absent
// or unreadable (document.cookie throws in a sandboxed iframe).
const getTrackingSessionId = () => {
  try {
    const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
    if (sid) return sid;
  } catch {}
  return crypto.randomUUID();
};

export async function submitFreeBuildRequest(
  payload: FreeBuildPayload,
  form: { id: string; name: string; tags: string[] } = {
    id: "free-build-request",
    name: "Free Build Request",
    tags: ["free-build-request"],
  },
) {
  const [firstName, ...rest] = payload.name.trim().split(/\s+/);
  const goalLabel = GOALS.find((goal) => goal.value === payload.goal)?.label ?? payload.goal;

  const trackingPayload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId: form.id,
    formData: {
      first_name: firstName ?? "",
      last_name: rest.join(" "),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      organization: payload.business.trim(),
    },
    formLabels: {
      first_name: "First name",
      last_name: "Last name",
      email: "Email",
      phone: "Phone",
      organization: "Business name",
    },
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    userAgent: navigator.userAgent,
    trackingId: TRACKING_ID,
    locationId: LOCATION_ID,
    projectId: PROJECT_ID,
    sessionId: getTrackingSessionId(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
      source: "ai_studio",
      projectId: PROJECT_ID,
      formName: form.name,
      tags: form.tags,
    },
  };

  const response = await postTrackingEvent(trackingPayload, {
    customFields: {
      QYThLONCGrmZ4cMoZy3d: { value: payload.industry, label: "Industry" },
      QxsCoSNnVLnLoCjzYU1a: { value: payload.sells.trim(), label: "What do you sell" },
      gKwis49CU3bsp38gGVaN: { value: goalLabel, label: "Main goal" },
      HzASPtptWt5jdAYiVdOC: { value: payload.style, label: "Style preference" },
    },
    fileFields: {
      y7ZBEDqGn369yV71r8G4: { file: payload.logoFile ?? undefined, label: "Logo" },
    },
  });

  if (!response.ok) throw new Error("Tracking request failed");
  return { ok: true };
}

/* ---------------- free training registration ---------------- */

export type TrainingRegistration = {
  name: string;
  email: string;
  phone: string;
};

/** Saves a training attendee as a contact, tagged "free-training". */
export async function submitTrainingRegistration(payload: TrainingRegistration) {
  const [firstName, ...rest] = payload.name.trim().split(/\s+/);

  const response = await postTrackingEvent({
    type: "external_form_submission",
    timestamp: Date.now(),
    formId: "free-training-registration",
    formData: {
      first_name: firstName ?? "",
      last_name: rest.join(" "),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
    },
    formLabels: {
      first_name: "First name",
      last_name: "Last name",
      email: "Email",
      phone: "Phone",
    },
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    userAgent: navigator.userAgent,
    trackingId: TRACKING_ID,
    locationId: LOCATION_ID,
    projectId: PROJECT_ID,
    sessionId: getTrackingSessionId(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
      source: "ai_studio",
      projectId: PROJECT_ID,
      formName: "Free Training Registration",
      tags: ["free-training"],
    },
  });

  if (!response.ok) throw new Error("Tracking request failed");
  return { ok: true };
}
