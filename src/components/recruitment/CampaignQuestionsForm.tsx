import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { CampaignQuestion } from '@/types/recruitment';
import { cn } from '@/lib/utils';

export type AnswerValues = Record<string, string | string[]>;
export type AnswerFiles = Record<string, File>;

type CampaignQuestionsFormProps = {
  questions: CampaignQuestion[];
  values: AnswerValues;
  files: AnswerFiles;
  onValueChange: (questionId: string, value: string | string[]) => void;
  onFileChange: (questionId: string, file: File | null) => void;
  disabled?: boolean;
};

const getScaleBounds = (question: CampaignQuestion) => {
  const min = Number(question.options?.[0]);
  const max = Number(question.options?.[1]);
  return {
    min: Number.isFinite(min) ? min : 1,
    max: Number.isFinite(max) ? max : 5,
  };
};

export default function CampaignQuestionsForm({
  questions,
  values,
  files,
  onValueChange,
  onFileChange,
  disabled,
}: CampaignQuestionsFormProps) {
  return (
    <div className="space-y-6">
      {questions.map((question) => {
        const value = values[question.id];

        return (
          <div key={question.id} className="space-y-2">
            <Label htmlFor={question.id} className="text-gray-700">
              {question.label}
              {question.is_required && <span className="text-red-500"> *</span>}
            </Label>
            {question.help_text && <p className="text-xs text-gray-500">{question.help_text}</p>}

            {question.type === 'long_text' ? (
              <Textarea
                id={question.id}
                value={(value as string) ?? ''}
                onChange={(event) => onValueChange(question.id, event.target.value)}
                required={question.is_required}
                disabled={disabled}
                className="min-h-[120px] bg-gray-50 border-gray-200 focus:border-purple-500 focus:ring-purple-500/20"
              />
            ) : question.type === 'dropdown' ? (
              <Select
                value={(value as string) ?? ''}
                onValueChange={(next) => onValueChange(question.id, next)}
                disabled={disabled}
              >
                <SelectTrigger className="h-10 rounded-none border-brand-plum/40 bg-white px-3 text-sm text-brand-ink focus:border-brand-plum focus:ring-2 focus:ring-brand-mauve/30 focus:ring-offset-0 [&>svg]:text-brand-plum [&>svg]:opacity-100">
                  <SelectValue placeholder="Selectează o opțiune" />
                </SelectTrigger>
                <SelectContent className="rounded-none border-brand-plum/40 bg-white text-brand-ink">
                  {(question.options ?? []).map((option) => (
                    <SelectItem key={option} value={option} className="cursor-pointer rounded-none text-sm focus:bg-brand-mist focus:text-brand-plum data-[state=checked]:font-semibold data-[state=checked]:text-brand-plum">
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : question.type === 'single_choice' ? (
              <div className="flex flex-col gap-3 rounded-md border border-gray-200 bg-gray-50 p-3">
                {(question.options ?? []).map((option) => (
                  <label key={option} className="flex items-center gap-2 text-sm text-gray-700">
                    <input
                      type="radio"
                      name={question.id}
                      checked={value === option}
                      onChange={() => onValueChange(question.id, option)}
                      disabled={disabled}
                      className="h-4 w-4 accent-brand-plum"
                    />
                    {option}
                  </label>
                ))}
              </div>
            ) : question.type === 'multiple_choice' ? (
              <div className="flex flex-col gap-3 rounded-md border border-gray-200 bg-gray-50 p-3">
                {(question.options ?? []).map((option) => {
                  const selected = Array.isArray(value) && value.includes(option);
                  return (
                    <label key={option} className="flex items-center gap-2 text-sm text-gray-700">
                      <Checkbox
                        className="h-4 w-4 rounded-none border-brand-plum/60 data-[state=checked]:border-brand-plum data-[state=checked]:bg-brand-plum data-[state=checked]:text-white focus-visible:ring-brand-mauve/40"
                        checked={selected}
                        disabled={disabled}
                        onCheckedChange={(checked) => {
                          const current = Array.isArray(value) ? value : [];
                          const next = checked ? [...current, option] : current.filter((item) => item !== option);
                          onValueChange(question.id, next);
                        }}
                      />
                      {option}
                    </label>
                  );
                })}
              </div>
            ) : question.type === 'file_upload' ? (
              <Input
                id={question.id}
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                required={question.is_required && !files[question.id]}
                disabled={disabled}
                onChange={(event) => onFileChange(question.id, event.target.files?.[0] ?? null)}
                className="rounded-none border-brand-plum/40 bg-white text-brand-ink file:mr-3 file:rounded-none file:border-0 file:bg-brand-mist file:px-3 file:font-semibold file:text-brand-plum focus:border-brand-plum"
              />
            ) : question.type === 'scale' ? (
              (() => {
                const { min, max } = getScaleBounds(question);
                const steps = Array.from({ length: max - min + 1 }, (_, index) => min + index);
                return (
                  <div className="flex flex-wrap gap-2">
                    {steps.map((step) => (
                      <button
                        key={step}
                        type="button"
                        disabled={disabled}
                        onClick={() => onValueChange(question.id, String(step))}
                        className={cn(
                          'h-10 w-10 rounded-md border text-sm font-medium transition',
                          value === String(step)
                            ? 'border-purple-500 bg-purple-500 text-white'
                            : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-purple-300',
                        )}
                      >
                        {step}
                      </button>
                    ))}
                  </div>
                );
              })()
            ) : (
              <Input
                id={question.id}
                type={
                  question.type === 'email'
                    ? 'email'
                    : question.type === 'phone'
                      ? 'tel'
                      : question.type === 'date'
                        ? 'date'
                        : question.type === 'number'
                          ? 'number'
                          : 'text'
                }
                value={(value as string) ?? ''}
                onChange={(event) => onValueChange(question.id, event.target.value)}
                required={question.is_required}
                disabled={disabled}
                className="bg-gray-50 border-gray-200 focus:border-purple-500 focus:ring-purple-500/20"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
