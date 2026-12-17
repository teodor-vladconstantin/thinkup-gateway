import { supabase } from "@/integrations/supabase/client";

export async function submitForm(form: "contact" | "apply", token: string, data: object) {
  const { error } = await supabase.functions.invoke("submit-form", { body: { form, token, data } });
  if (error) throw new Error("Trimiterea nu a reușit. Încearcă din nou.");
}
