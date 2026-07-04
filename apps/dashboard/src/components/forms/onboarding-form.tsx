"use client";

import { onboardingSchema } from "@stockshift/api/schemas";
import { LogEvents } from "@stockshift/events";
import { useTrack } from "@stockshift/events/client";
import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
} from "@stockshift/ui";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@stockshift/ui/form";
import type { z } from "zod";
import { useZodForm } from "@/hooks/use-zod-form";

const businessTypeOptions = [
  { label: "Feed and animal supplies", value: "feed_and_animal_supplies" },
  { label: "Grain and rice", value: "grain_and_rice" },
  { label: "Farm inputs", value: "farm_inputs" },
  { label: "Retail shop", value: "retail_shop" },
  { label: "Food supply", value: "food_supply" },
  { label: "General inventory", value: "general_inventory" },
] as const;

const currencyOptions = [
  { label: "NGN", value: "NGN" },
  { label: "USD", value: "USD" },
  { label: "GHS", value: "GHS" },
] as const;

const timezoneOptions = [
  { label: "Africa/Lagos", value: "Africa/Lagos" },
  { label: "Africa/Accra", value: "Africa/Accra" },
  { label: "UTC", value: "UTC" },
] as const;

export function OnboardingForm() {
  const track = useTrack();

  const form = useZodForm({
    schema: onboardingSchema,
    defaultValues: {
      businessName: "",
      businessType: "feed_and_animal_supplies",
      currencyCode: "NGN",
      timezone: "Africa/Lagos",
    },
  });

  async function onSubmit(data: z.infer<typeof onboardingSchema>) {
    const response = await fetch("/api/onboarding", {
      body: JSON.stringify(data),
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
    });

    if (response.status === 401) {
      window.location.href = "/sign-in";
      return;
    }

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      form.setError("businessName", {
        message: payload?.error ?? "Business setup failed.",
      });
      return;
    }

    track({
      event: LogEvents.WorkspaceCreated.name,
      channel: LogEvents.WorkspaceCreated.channel,
    });

    window.location.href = "/";
  }

  const isPending = form.formState.isSubmitting;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="businessName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Business name</FormLabel>
                <FormControl>
                  <Input placeholder="Morning Feed Depot" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="businessType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Business type</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select business type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {businessTypeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="currencyCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Currency</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {currencyOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="timezone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Timezone</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select timezone" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {timezoneOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <Button type="submit" disabled={isPending} className="w-full">
          {isPending ? "Creating business..." : "Create business"}
        </Button>
      </form>
    </Form>
  );
}

export function OnboardingFormSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-10 w-full" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
      <Skeleton className="h-10 w-full" />
    </div>
  );
}
