import { createClient } from "https://esm.sh/@supabase/supabase-js@2.97.0";
import { parseSubmission } from "./validate.ts";

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, sentry-trace, baggage",
  "Content-Type": "application/json",
};

const reply = (status: number, error?: string) =>
  new Response(JSON.stringify(error ? { error } : { ok: true }), { status, headers });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return reply(405, "method_not_allowed");

  const secret = Deno.env.get("TURNSTILE_SECRET_KEY");
  if (!secret) return reply(500, "not_configured");

  const body = await req.json().catch(() => null);
  const submission = parseSubmission(body);
  if (!submission || typeof body.token !== "string") return reply(400, "invalid_input");

  const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: body.token }),
  }).then((r) => r.json());
  if (!check.success) return reply(403, "captcha_failed");

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // The service role bypasses RLS, so the campaign rules are checked here.
  if (submission.table === "recruitment_applications") {
    const { data: campaign } = await db
      .from("recruitment_campaigns")
      .select("status, opens_at, closes_at")
      .eq("id", submission.row.campaign_id!)
      .maybeSingle();
    const now = Date.now();
    const open =
      campaign?.status === "published" &&
      !(campaign.opens_at && Date.parse(campaign.opens_at) > now) &&
      !(campaign.closes_at && Date.parse(campaign.closes_at) < now);
    if (!open) return reply(403, "campaign_closed");
  }

  const { error } = await db.from(submission.table).insert(submission.row);
  if (error) {
    console.error(error.code, error.message);
    return reply(500, "insert_failed");
  }
  return reply(200);
});
