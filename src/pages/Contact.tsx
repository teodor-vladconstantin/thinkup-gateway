
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { usePostHog } from "posthog-js/react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { INQUIRY_TYPES, parseInquiryType } from "@/lib/inquiries";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";

export default function Contact() {
  const { toast } = useToast();
  const posthog = usePostHog();
  const [loading, setLoading] = useState(false);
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

    const { error } = await supabase.from("messages").insert([formData]);

    setLoading(false);
    if (error) {
      toast({
        title: "Mesajul nu a fost trimis",
        description: "Încearcă din nou sau scrie-ne la contact@think-up.academy.",
        variant: "destructive",
      });
      return;
    }

    posthog?.capture('contact_form_submitted', { subject: formData.subject, type: formData.type });
    toast({
      title: "Mesaj trimis",
      description: "Îți răspundem cât de curând.",
    });
    setFormData((prev) => ({ ...prev, organization: "", name: "", email: "", subject: "", message: "" }));
  };

  return (
    <div className="min-h-screen bg-[#1a0b2e] flex flex-col items-center justify-center p-4 md:p-8 pt-24 font-sans">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start pt-12">
         {/* Left Side: Info */}
        <div className="space-y-8 text-white">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
              Hai să <span className="font-serif italic text-purple-300">vorbim</span>
            </h1>
            <p className="text-lg text-purple-100/70 leading-relaxed font-light">
              Presă, parteneriate, sponsorizări sau o întrebare: alege tipul solicitării și completează formularul.
            </p>
          </div>
          
          <div className="space-y-6 pt-8 border-t border-white/10">
            <div className="flex items-start gap-4">
              <div className="p-4 bg-white/5 rounded-full text-purple-300">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Email</h3>
                <p className="text-purple-200/60">contact@think-up.academy</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-4 bg-white/5 rounded-full text-purple-300">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Telefon</h3>
                <p className="text-purple-200/60">+40 747 045 744</p>
                <p className="text-purple-200/60">Luni–vineri, 9:00–17:00</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-4 bg-white/5 rounded-full text-purple-300">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Adresă</h3>
                <p className="text-purple-200/60">Aleea Băișoara 2a</p>
                <p className="text-purple-200/60">Cluj-Napoca 400394, România</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <Card className="border-0 shadow-2xl bg-white rounded-2xl overflow-hidden self-start">
          <CardHeader className="p-8 pb-4">
            <CardTitle className="text-2xl font-bold text-gray-900">Trimite-ne un mesaj</CardTitle>
            <CardDescription className="text-gray-500">
              De obicei răspundem în 24 de ore.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 pt-4">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="type" className="text-gray-700">Tipul solicitării</Label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="h-10 w-full rounded-md border border-gray-200 bg-gray-50 px-3 text-sm text-gray-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                >
                  {INQUIRY_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="organization" className="text-gray-700">Organizație (opțional)</Label>
                <Input
                  id="organization"
                  name="organization"
                  maxLength={160}
                  value={formData.organization}
                  onChange={handleChange}
                  className="bg-gray-50 border-gray-200 focus:border-purple-500 focus:ring-purple-500/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name" className="text-gray-700">Nume complet</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Ana Popescu"
                  maxLength={120}
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-gray-50 border-gray-200 focus:border-purple-500 focus:ring-purple-500/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-gray-700">Adresă de email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="ana@exemplu.ro"
                  maxLength={254}
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-gray-50 border-gray-200 focus:border-purple-500 focus:ring-purple-500/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-gray-700">Subiect</Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="Cu ce te putem ajuta?"
                  maxLength={160}
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="bg-gray-50 border-gray-200 focus:border-purple-500 focus:ring-purple-500/20"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-gray-700">Mesaj</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Scrie mesajul aici..."
                  maxLength={4000}
                  value={formData.message}
                  onChange={handleChange}
                  className="min-h-[140px] bg-gray-50 border-gray-200 focus:border-purple-500 focus:ring-purple-500/20 resize-none"
                />
              </div>

              <Button 
                type="submit" 
                disabled={loading} 
                className="w-full bg-[#1a0b2e] hover:bg-[#2d1b4e] text-white font-semibold py-6 text-lg transition-all duration-300 shadow-lg"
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
          </CardContent>
        </Card>

      </div>
    </div>
  );
}

