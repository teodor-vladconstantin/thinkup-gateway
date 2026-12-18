import PageHeader from '@/components/PageHeader';
import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { usePostHog } from 'posthog-js/react';
import { z } from 'zod';
import { chunk, fetchCampaignBySlug, fetchQuestions, submitApplication } from '@/lib/recruitment';
import { Button } from '@/components/ui/button';
import Turnstile from '@/components/Turnstile';
import PrivacyNotice from '@/components/PrivacyNotice';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import CampaignQuestionsForm, { type AnswerFiles, type AnswerValues } from '@/components/recruitment/CampaignQuestionsForm';
import StepperForm, { type FormStep } from '@/components/recruitment/StepperForm';
import { campaignTypeLabels } from '@/types/recruitment';

const QUESTIONS_PER_PAGE = 4;

const applicantSchema = z.object({
  applicantName: z.string().trim().min(1, 'Numele este obligatoriu'),
  applicantEmail: z.string().trim().email('Adresă de email invalidă'),
  applicantPhone: z.string().trim().optional(),
});

export default function Apply() {
  const { slug } = useParams<{ slug: string }>();
  const { toast } = useToast();
  const posthog = usePostHog();
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [values, setValues] = useState<AnswerValues>({});
  const [files, setFiles] = useState<AnswerFiles>({});
  const [token, setToken] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['apply-campaign', slug],
    queryFn: async () => {
      if (!slug) return { campaign: null, questions: [] };
      const campaign = await fetchCampaignBySlug(slug);
      if (!campaign || campaign.status !== 'published') return { campaign, questions: [] };
      const questions = await fetchQuestions(campaign.id);
      return { campaign, questions };
    },
    enabled: Boolean(slug),
  });

  const campaign = data?.campaign;
  const questions = useMemo(() => data?.questions ?? [], [data]);
  const questionPages = useMemo(() => chunk(questions, QUESTIONS_PER_PAGE), [questions]);

  const now = Date.now();
  const notYetOpen = campaign?.opens_at ? new Date(campaign.opens_at).getTime() > now : false;
  const alreadyClosed = campaign?.closes_at ? new Date(campaign.closes_at).getTime() < now : false;
  const isOpen = campaign?.status === 'published' && !notYetOpen && !alreadyClosed;

  const handleValueChange = (questionId: string, value: string | string[]) => {
    setValues((current) => ({ ...current, [questionId]: value }));
  };

  const handleFileChange = (questionId: string, file: File | null) => {
    setFiles((current) => {
      if (!file) {
        const next = { ...current };
        delete next[questionId];
        return next;
      }
      return { ...current, [questionId]: file };
    });
  };

  const steps: FormStep[] = useMemo(() => {
    const applicantStep: FormStep = {
      key: 'applicant',
      title: 'Datele tale',
      content: (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="applicantName" className="text-brand-ink">
              Nume complet <span className="text-red-500">*</span>
            </Label>
            <Input
              id="applicantName"
              value={applicantName}
              onChange={(event) => setApplicantName(event.target.value)}
              className="rounded-none border-brand-plum/40 bg-white focus:border-brand-plum"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="applicantEmail" className="text-brand-ink">
              Email <span className="text-red-500">*</span>
            </Label>
            <Input
              id="applicantEmail"
              type="email"
              value={applicantEmail}
              onChange={(event) => setApplicantEmail(event.target.value)}
              className="rounded-none border-brand-plum/40 bg-white focus:border-brand-plum"
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="applicantPhone" className="text-brand-ink">Telefon</Label>
            <Input
              id="applicantPhone"
              type="tel"
              value={applicantPhone}
              onChange={(event) => setApplicantPhone(event.target.value)}
              className="rounded-none border-brand-plum/40 bg-white focus:border-brand-plum"
            />
          </div>
        </div>
      ),
      validate: () => {
        const result = applicantSchema.safeParse({ applicantName, applicantEmail, applicantPhone });
        return result.success ? null : (result.error.issues[0]?.message ?? 'Date invalide');
      },
    };

    const pageSteps: FormStep[] = questionPages.map((pageQuestions, index) => ({
      key: `page-${index}`,
      title: questionPages.length > 1 ? `Întrebări ${index + 1}/${questionPages.length}` : undefined,
      content: (
        <CampaignQuestionsForm
          questions={pageQuestions}
          values={values}
          files={files}
          onValueChange={handleValueChange}
          onFileChange={handleFileChange}
        />
      ),
      validate: () => {
        const missing = pageQuestions.find((question) => {
          if (!question.is_required) return false;
          if (question.type === 'file_upload') return !files[question.id];
          const value = values[question.id];
          return value === undefined || value === '' || (Array.isArray(value) && value.length === 0);
        });
        return missing ? `${missing.label} este obligatoriu.` : null;
      },
    }));

    return [applicantStep, ...pageSteps];
  }, [questionPages, applicantName, applicantEmail, applicantPhone, values, files]);

  const handleSubmit = async () => {
    if (!campaign || !isOpen) return;

    const applicantResult = applicantSchema.safeParse({ applicantName, applicantEmail, applicantPhone });
    if (!applicantResult.success) return;

    if (!token) {
      toast({ title: 'Verificare necesară', description: 'Așteaptă verificarea de sub formular și încearcă din nou.', variant: 'destructive' });
      return;
    }

    setSubmitting(true);
    try {
      await submitApplication({
        turnstileToken: token,
        campaignId: campaign.id,
        questions,
        applicantName: applicantResult.data.applicantName,
        applicantEmail: applicantResult.data.applicantEmail,
        applicantPhone: applicantResult.data.applicantPhone,
        values,
        files,
      });
      setSubmitted(true);
      posthog?.capture('recruitment_application_submitted', {
        campaign_id: campaign.id,
        campaign_slug: slug,
        campaign_type: campaign.type,
      });
      toast({ title: 'Aplicație trimisă!', description: 'Îți mulțumim, te vom contacta în curând.' });
    } catch (error) {
      toast({
        title: 'Trimiterea a eșuat',
        description: error instanceof Error ? error.message : 'A apărut o eroare neașteptată.',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
      setAttempt((n) => n + 1);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <PageHeader title="Alătură-te Academiei">Se încarcă formularul...</PageHeader>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="bg-white text-brand-ink">
        <PageHeader title="Campanie negăsită" />
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="mb-8 text-lg">Această campanie de recrutare nu există sau nu mai este disponibilă.</p>
          <Link to="/join-us" className="inline-block bg-brand-plum px-7 py-3 font-semibold text-white hover:bg-brand-ink">Vezi campaniile deschise</Link>
        </div>
      </div>
    );
  }

  if (!isOpen) {
    const message = campaign.status === 'closed' || alreadyClosed
      ? 'Această campanie de recrutare s-a încheiat. Revino mai târziu pentru o nouă deschidere.'
      : notYetOpen
        ? 'Această campanie nu a început încă. Revino la data deschiderii.'
        : 'Această campanie de recrutare nu este momentan disponibilă.';

    return (
      <div className="bg-white text-brand-ink">
        <PageHeader title={campaign.title} />
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="mb-3 text-2xl font-semibold text-brand-plum">Recrutarea este momentan închisă</h2>
          <p className="mb-8 text-lg">{message}</p>
          <Link to="/join-us" className="inline-block bg-brand-plum px-7 py-3 font-semibold text-white hover:bg-brand-ink">Vezi campaniile deschise</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white text-brand-ink">
      <PageHeader title={campaign.title}>{campaign.description || campaignTypeLabels[campaign.type]}</PageHeader>
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-3xl font-bold text-brand-plum">Formular de aplicare</h2>
        <p className="mb-8 mt-2 text-brand-ink/70">Completează toate câmpurile obligatorii.</p>
            {submitted ? (
              <div className="border border-green-200 bg-green-50 p-6 text-center text-green-800">
                <p className="text-lg font-semibold">Aplicația a fost trimisă cu succes.</p>
                <p className="mt-2 text-sm">Vom analiza aplicația ta pentru {campaign.title.toLowerCase()} și te vom contacta.</p>
              </div>
            ) : (
              <>
              <StepperForm
                steps={steps}
                onSubmit={handleSubmit}
                submitLabel="Trimite aplicația"
                submitting={submitting}
                onValidationError={(message) =>
                  toast({ title: 'Date lipsă sau invalide', description: message, variant: 'destructive' })
                }
              />
              <div className="mt-6 space-y-4">
                <PrivacyNotice />
                <Turnstile key={attempt} onToken={setToken} />
              </div>
              </>
            )}
      </div>
    </div>
  );
}
