import { createClient } from "https://esm.sh/@supabase/supabase-js@2.97.0";

// Drains public.storage_deletion_queue: removes the files via the Storage API, then the queue rows.
// Needs the service-role bearer token (verify_jwt stays on). Invoke daily after the purge cron.
Deno.serve(async () => {
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data, error } = await db.from("storage_deletion_queue").select("path").limit(500);
  if (error) return new Response(error.message, { status: 500 });
  const paths = (data ?? []).map((r) => r.path);
  if (!paths.length) return new Response(JSON.stringify({ removed: 0 }));

  const { error: rmErr } = await db.storage.from("recruitment-uploads").remove(paths);
  if (rmErr) return new Response(rmErr.message, { status: 500 });
  await db.from("storage_deletion_queue").delete().in("path", paths);
  return new Response(JSON.stringify({ removed: paths.length }));
});
