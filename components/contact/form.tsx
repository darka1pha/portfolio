'use client';

import React, { useState } from 'react';
import {
  Form as FormProvider,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormControl,
} from '../ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { sendEmail } from '@/lib/actions';
import SubmitButton from '../shared/submitButton';
import { Toaster } from '../ui/toaster';
import { useToast } from '@/hooks/use-toast';
import { FadeIn } from '@/components/animations';
import { contactFormSchema, type ContactFormData } from '@/lib/utils/validation';
import { PERSONAL_INFO } from '@/lib/constants/navigation';

const INQUIRY_SCOPES = [
  'Full-Time Role',
  'Frontend Architecture',
  'Greenfield Web App',
  '3D / WebGL Project',
  'Technical Consulting',
] as const;

export default function ContactForm() {
  const toast = useToast();
  const [selectedScope, setSelectedScope] = useState<string>('');

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      website: '',
    },
    mode: 'onTouched',
  });

  const handleSelectScope = (scope: string) => {
    const next = selectedScope === scope ? '' : scope;
    setSelectedScope(next);
    if (next) {
      const currentSubject = form.getValues('subject').trim();
      const stripped = INQUIRY_SCOPES.reduce(
        (acc, item) => acc.replace(`[${item}] `, '').replace(item, '').trim(),
        currentSubject
      );
      form.setValue(
        'subject',
        stripped ? `[${next}] ${stripped}` : `${next} Inquiry`,
        { shouldValidate: true, shouldDirty: true }
      );
    }
  };

  const formActions = async (formData: FormData) => {
    const isComplete = await form.trigger();

    if (isComplete) {
      try {
        const res = await sendEmail(formData);
        if (res.ok) {
          toast.toast({
            title: 'Message Dispatched',
            description:
              'Thank you for reaching out! I will reply within 24 hours.',
          });
          form.reset();
          setSelectedScope('');
        } else {
          toast.toast({
            title: 'Could Not Send Message',
            description:
              res.error ||
              `Please try again or write directly to ${PERSONAL_INFO.email}.`,
            variant: 'destructive',
          });
        }
      } catch {
        toast.toast({
          title: 'Direct Email Available',
          description: `Could not send via automated gateway. Please email ${PERSONAL_INFO.email}`,
          variant: 'destructive',
        });
      }
    }
  };

  return (
    <FadeIn delay={0.15}>
      <div className='glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl'>
        <div className='mb-6'>
          <h3 className='text-2xl font-bold text-white mb-2'>Send a Message</h3>
          <p className='text-xs sm:text-sm text-zinc-400'>
            Select an inquiry topic or fill in your details below. All messages land directly in my primary inbox.
          </p>
        </div>

        {/* 1-Click Inquiry Scope Chips */}
        <div className='mb-6'>
          <span className='block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2.5'>
            Quick Topic (Optional)
          </span>
          <div className='flex flex-wrap gap-2'>
            {INQUIRY_SCOPES.map((scope) => {
              const isSelected = selectedScope === scope;
              return (
                <button
                  key={scope}
                  type='button'
                  onClick={() => handleSelectScope(scope)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-teal-500 text-black shadow-md shadow-teal-500/20'
                      : 'glass-panel-subtle text-zinc-300 hover:text-white hover:border-teal-500/30'
                  }`}
                >
                  {scope}
                </button>
              );
            })}
          </div>
        </div>

        <FormProvider {...form}>
          <form className='space-y-6' action={formActions}>
            {/* Honeypot field to deter bots */}
            <input
              type='text'
              name='website'
              tabIndex={-1}
              autoComplete='off'
              aria-hidden='true'
              className='hidden'
            />

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
              <FormField
                control={form.control}
                name='name'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className='text-xs font-semibold uppercase tracking-wider text-zinc-300'>
                      Your Name
                    </FormLabel>
                    <FormControl>
                      <Input placeholder='e.g., Alex Johnson' {...field} />
                    </FormControl>
                    <FormMessage className='text-xs text-rose-400' />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name='email'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className='text-xs font-semibold uppercase tracking-wider text-zinc-300'>
                      Email Address
                    </FormLabel>
                    <FormControl>
                      <Input
                        type='email'
                        placeholder='e.g., alex@company.com'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className='text-xs text-rose-400' />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name='subject'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='text-xs font-semibold uppercase tracking-wider text-zinc-300'>
                    Subject / Project Scope
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder='e.g., Next.js Web App Development / Full-time role'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className='text-xs text-rose-400' />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name='message'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='text-xs font-semibold uppercase tracking-wider text-zinc-300'>
                    Message
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder='Tell me about your goals, timeline, and any specific technical requirements...'
                      rows={5}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className='text-xs text-rose-400' />
                </FormItem>
              )}
            />

            <div className='pt-2 flex flex-col sm:flex-row items-center justify-between gap-4'>
              <span className='text-[11px] text-zinc-500'>
                🔒 Your privacy is respected. No spam guaranteed.
              </span>
              <SubmitButton className='w-full sm:w-auto'>
                Dispatch Message
              </SubmitButton>
            </div>
          </form>
          <Toaster />
        </FormProvider>
      </div>
    </FadeIn>
  );
}
