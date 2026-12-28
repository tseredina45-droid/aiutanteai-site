'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { leadFormSchema, LeadFormData } from '@/lib/validators/lead';
import { submitLeadAction } from '@/server/actions/leads';
import { reachGoal } from '@/components/common/metrika';
import { Input } from '@/components/ui/input';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useI18n } from '@/i18n';

interface ContactFormProps {
  onSuccess?: () => void;
  className?: string;
  /** Что выбрал клиент: попадает в текст заявки */
  topic?: string;
}

export function ContactForm({ onSuccess, className, topic }: ContactFormProps) {
  const { t } = useI18n();
  const [serverStatus, setServerStatus] = React.useState<{
    success?: boolean;
    message?: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      phone: '',
      agreeToPolicy: true,
      website: '', // Honeypot
    },
  });

  const onSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true);
    setServerStatus(null);

    const formData = new FormData();
    formData.append('phone', data.phone);
    formData.append('agreeToPolicy', String(data.agreeToPolicy));
    if (topic) formData.append('message', topic);
    if (data.website) formData.append('website', data.website);

    try {
      const response = await submitLeadAction(null, formData);

      setServerStatus({
        success: response.success,
        message: response.success ? t.contactForm.successMessage : (response.message || t.contactForm.errorMessage),
      });

      if (response.success) {
        reachGoal('lead_sent');
        reset();
        if (onSuccess) {
          onSuccess();
        }
      }
    } catch {
      setServerStatus({
        success: false,
        message: t.contactForm.errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={className || 'space-y-4'}
      noValidate
    >
      {/* Honeypot поле */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        style={{ display: 'none' }}
        {...register('website')}
      />

      <div>
        <label className="mb-2 block text-sm font-black uppercase tracking-wider text-[#03103b]">
          {t.contactForm.phoneLabel} <span className="text-[#0171fe]">*</span>
        </label>
        <Input
          type="tel"
          placeholder={t.common.phonePlaceholder}
          className="h-12 text-base font-bold text-[#03103b] border-2 border-slate-400 bg-white placeholder:text-slate-500 focus:border-[#0171fe]"
          error={errors.phone ? t.contactForm.phoneRequired : undefined}
          {...register('phone')}
        />
      </div>

      <div className="pt-1">
        <label className="flex items-start gap-2.5 text-xs text-[#03103b] font-bold cursor-pointer">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-2 border-slate-400 bg-white text-[#0171fe] focus:ring-[#0171fe]"
            {...register('agreeToPolicy')}
          />
          <span>
            {t.contactForm.privacyAgreeText}{' '}
            <a href="/privacy" className="underline text-[#0171fe] font-bold hover:text-[#015dd5]">
              {t.contactForm.privacyLinkText}
            </a>
          </span>
        </label>
        {errors.agreeToPolicy && (
          <p className="mt-1 text-xs text-red-600 font-bold">
            {t.contactForm.privacyError}
          </p>
        )}
      </div>

      {serverStatus && (
        <div
          className={`rounded-xl p-4 text-xs font-bold ${
            serverStatus.success
              ? 'bg-emerald-50 border border-emerald-400 text-emerald-950'
              : 'bg-red-50 border border-red-400 text-red-950'
          }`}
        >
          <div className="flex items-center gap-2">
            {serverStatus.success ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 text-red-700" />
            )}
            <span>{serverStatus.message}</span>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="shimmer-btn w-full h-12 rounded-xl text-white font-black text-sm uppercase tracking-wider flex items-center justify-center cursor-pointer disabled:opacity-50 mt-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin text-white mr-2" />
            <span>{t.contactForm.submittingText}</span>
          </>
        ) : (
          <span>{t.contactForm.submitBtnText}</span>
        )}
      </button>
    </form>
  );
}
