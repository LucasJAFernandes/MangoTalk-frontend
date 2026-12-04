"use client";

import { Button } from "@/components/atoms/Button";
import FormCard from "@/components/organisms/FormCard";
import { FormInput as Input } from "@/components/atoms/FormInput";
import { Label } from "@/components/atoms/Label";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const resendSchema = z.object({
  email: z.string().email("Valid email is required"),
});

type ResendValues = z.infer<typeof resendSchema>;

export default function ResendInvitationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const form = useForm<ResendValues>({
    resolver: zodResolver(resendSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: ResendValues) => {
    try {
    } catch {
    }
    setSubmittedEmail(values.email.trim());
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="flex-1 w-full backdrop-blur-sm" data-neural-quiet>
        <div className="mx-auto max-w-7xl px-3 sm:px-6 w-full">
          <div className="grid place-items-center p-6 py-16">
            <FormCard maxWidth="md" showBrand title="Check your email">
              <div className="p-6 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30">
                  <svg className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <p className="text-sm text-muted-foreground">
                  If a pending registration exists for <span className="font-medium">{submittedEmail}</span>, we will send a new invitation email with a link to complete your registration.
                </p>
                <Link href="/auth" className="block text-sm font-medium text-primary hover:underline">
                  Back to Sign in
                </Link>
              </div>
            </FormCard>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 w-full backdrop-blur-sm" data-neural-quiet>
      <div className="mx-auto max-w-7xl px-3 sm:px-6 w-full">
        <div className="grid place-items-center p-6 py-16">
          <FormCard
            maxWidth="md"
            showBrand
            title="Resend Invitation"
            description="Enter your email to receive a new invitation link"
          >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 p-6">
              <p className="text-xs text-muted-foreground">
                If you registered but haven&apos;t completed the process, enter your email below and we&apos;ll send a new invitation link to set your password.
              </p>
              <div>
                <Label className="mb-1 block">Email</Label>
                <Input type="email" placeholder="your@email.com" {...form.register("email")} />
                {form.formState.errors.email && (
                  <p className="mt-1 text-xs text-red-600">{form.formState.errors.email.message}</p>
                )}
              </div>
              <Button type="submit" disabled={form.formState.isSubmitting} className="w-full">
                {form.formState.isSubmitting ? "Sending..." : "Resend Invitation"}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Remember your password?{" "}
                <Link href="/auth" className="font-medium text-primary hover:underline">
                  Sign in
                </Link>
              </p>
            </form>
          </FormCard>
        </div>
      </div>
    </main>
  );
}
