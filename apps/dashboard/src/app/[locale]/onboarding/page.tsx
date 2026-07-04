import { Badge } from "@stockshift/ui";
import type { Metadata } from "next";
import { Suspense } from "react";
import { SignupCompletionTracker } from "@/components/analytics/signup-completion-tracker";
import { ErrorBoundary } from "@/components/error-boundary";
import { ErrorFallback } from "@/components/error-fallback";
import {
  OnboardingForm,
  OnboardingFormSkeleton,
} from "@/components/forms/onboarding-form";

export const metadata: Metadata = {
  title: "Onboarding | StockShift",
  description: "Create a StockShift business and choose starter unit settings.",
};

export default async function OnboardingPage() {
  return (
    <ErrorBoundary fallback={<ErrorFallback />}>
      <Suspense fallback={null}>
        <SignupCompletionTracker />
      </Suspense>
      <div className="mx-auto max-w-2xl space-y-8 py-12">
        <header className="space-y-2">
          <Badge
            variant="outline"
            className="border-primary/50 bg-primary/10 text-primary"
          >
            Business setup
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight">
            Create your first business
          </h1>
          <p className="text-muted-foreground">
            Add the business name, sales category, currency, and timezone. Unit
            templates are configured after onboarding.
          </p>
        </header>

        <Suspense fallback={<OnboardingFormSkeleton />}>
          <OnboardingForm />
        </Suspense>
      </div>
    </ErrorBoundary>
  );
}
