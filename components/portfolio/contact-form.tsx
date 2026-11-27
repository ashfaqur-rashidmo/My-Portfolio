"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Send } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  subject: z.string().trim().min(3, "Add a short subject."),
  message: z.string().trim().min(10, "Please write at least 10 characters."),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  function onSubmit(values: FormValues) {
    setSubmitted(values);
    reset();
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-8">
        <CheckCircle2 className="size-7 text-emerald-600 dark:text-emerald-300" />
        <h3 className="mt-4 font-display text-xl font-bold">Message validated</h3>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          Thanks, {submitted.name}. Your message passed validation. This demo has no email
          integration configured, so nothing has been sent. Copy the details and email them
          directly if you need to reach me.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-5 rounded-xl border border-border px-4 py-2.5 text-xs font-semibold hover:border-brand/40 hover:text-brand"
        >
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" error={errors.name?.message}>
          <input {...register("name")} type="text" placeholder="Jane Doe" className="field" />
        </Field>
        <Field label="Email address" error={errors.email?.message}>
          <input {...register("email")} type="email" placeholder="jane@example.com" className="field" />
        </Field>
      </div>
      <Field label="Subject" error={errors.subject?.message}>
        <input {...register("subject")} type="text" placeholder="A project, a role, a question…" className="field" />
      </Field>
      <Field label="Message" error={errors.message?.message}>
        <textarea {...register("message")} rows={6} placeholder="A few sentences about what you have in mind…" className="field resize-none" />
      </Field>
      <div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
        >
          <Send className="size-4" /> Validate message
        </button>
        <p className="mt-3 text-[11px] text-muted-foreground">
          No backend is connected — this form validates locally only.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-xs font-semibold">{label}</span>
      {children}
      {error ? <span role="alert" className="text-[11px] text-destructive">{error}</span> : null}
    </label>
  );
}
