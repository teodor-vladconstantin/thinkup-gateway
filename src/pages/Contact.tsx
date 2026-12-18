import PageHeader from "@/components/PageHeader";

import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { usePostHog } from "posthog-js/react";
import Turnstile from "@/components/Turnstile";
import PrivacyNotice from "@/components/PrivacyNotice";
import { submitForm } from "@/lib/submitForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { INQUIRY_TYPES, parseInquiryType } from "@/lib/inquiries";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send } from "lucide-react";

export default function Contact() {
  const { toast } = useToast();
  const posthog = usePostHog();
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    type: parseInquiryType(searchParams.get("tip")),
    organization: "",
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const failed = await submitForm("contact", token, formData).then(() => false, () => true);

    setLoading(false);
    setAttempt((n) => n + 1);
    if (failed) {
      toast({
        title: "Mesajul nu a fost trimis",
        description: "Încearcă din nou sau scrie-ne la contact@think-up.academy.",
        variant: "destructive",
      });
      return;
    }

    posthog?.capture('contact_form_submitted', { type: formData.type });
    toast({
      title: "Mesaj trimis",
      description: "Îți răspundem cât de curând.",
    });
    setFormData((prev) => ({ ...prev, organization: "", name: "", email: "", subject: "", message: "" }));
  };

  return (
    <div className="bg-white text-brand-ink">
      <PageHeader title="Hai să vorbim">
        Presă, parteneriate, sponsorizări sau o întrebare: alege tipul solicitării și completează formularul.
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-20 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="mb-2 text-3xl font-bold text-brand-plum">Trimite-ne un mesaj</h2>
          <p className="mb-8 text-brand-ink/70">De obicei răspundem în 24 de ore.</p>
          <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="type" className="text-brand-ink">Tipul solicitării</Label>
                <Select value={formData.type} onValueChange={(type) => setFormData((prev) => ({ ...prev, type }))}>
                  <SelectTrigger id="type" className="h-10 rounded-none border-brand-plum/40 bg-white px-3 text-sm text-brand-ink focus:border-brand-plum focus:ring-2 focus:ring-brand-mauve/30 focus:ring-offset-0 [&>svg]:text-brand-plum [&>svg]:opacity-100">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-none border-brand-plum/40 bg-white text-brand-ink">
                    {INQUIRY_TYPES.map((t) => (
                      <SelectItem key={t.value} value={t.value} className="cursor-pointer rounded-none text-sm focus:bg-brand-mist focus:text-brand-plum data-[state=checked]:font-semibold data-[state=checked]:text-brand-plum">
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="organization" className="text-brand-ink">Organizație (opțional)</Label>
                <Input
                  id="organization"
                  name="organization"
                  maxLength={160}
                  value={formData.organization}
                  onChange={handleChange}
                  className="rounded-none border-brand-plum/40 bg-white focus:border-brand-plum"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name" className="text-brand-ink">Nume complet</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Ana Popescu"
                  maxLength={120}
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="rounded-none border-brand-plum/40 bg-white focus:border-brand-plum"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-brand-ink">Adresă de email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="ana@exemplu.ro"
                  maxLength={254}
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="rounded-none border-brand-plum/40 bg-white focus:border-brand-plum"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-brand-ink">Subiect</Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="Cu ce te putem ajuta?"
                  maxLength={160}
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="rounded-none border-brand-plum/40 bg-white focus:border-brand-plum"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-brand-ink">Mesaj</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Scrie mesajul aici..."
                  maxLength={4000}
                  value={formData.message}
                  onChange={handleChange}
                  className="min-h-[140px] rounded-none border-brand-plum/40 bg-white focus:border-brand-plum resize-none"
                />
              </div>

              <PrivacyNotice />

              <Turnstile key={attempt} onToken={setToken} />

              <Button 
                type="submit" 
                disabled={loading || !token} 
                className="h-12 w-full rounded-none bg-brand-plum text-base font-semibold text-white hover:bg-brand-ink"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" /> Se trimite...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Trimite mesajul <Send className="h-4 w-4" />
                  </span>
                )}
              </Button>
            </form>
        </div>
        <dl className="h-fit border-t-[10px] border-brand-plum text-lg">
          <div className="border-b border-brand-plum/25 py-5">
            <dt className="font-semibold text-brand-plum">Email</dt>
            <dd><a href="mailto:contact@think-up.academy" className="underline underline-offset-4">contact@think-up.academy</a></dd>
          </div>
          <div className="border-b border-brand-plum/25 py-5">
            <dt className="font-semibold text-brand-plum">Telefon</dt>
            <dd>+40 747 045 744, luni–vineri, 9:00–17:00</dd>
          </div>
          <div className="border-b border-brand-plum/25 py-5">
            <dt className="font-semibold text-brand-plum">Adresă</dt>
            <dd>Aleea Băișoara 2a, Cluj-Napoca 400394, România</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

