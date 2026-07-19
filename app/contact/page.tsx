"use client";

import { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";

import { useForm } from "react-hook-form";

import * as z from "zod";

import { motion } from "framer-motion";

import { Checkbox } from "@/components/ui/checkbox";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";

import { useToast } from "@/components/ui/use-toast";

import { Textarea } from "@/components/ui/textarea";
import { PiSmiley } from "react-icons/pi";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import niceThree from "../../public/images/nice3.0.png";

const FormSchema = z.object({
  first_name: z.string().min(1, "Required"),
  last_name: z.string().min(1, "Required"),
  email: z.string().email("Enter a valid email"),
  job_title: z.string().optional(),
  company_name: z.string().optional(),
  help: z.enum([
    "Evaluate Custos Stator for my company",
    "Get a quote",
    "General question",
    "Other",
  ]),
  services: z.enum([
    "Web Design & Development",
    "Digital Software",
    "AI & Machine Learning",
    "Geospatial Intelligence",
    "Not sure yet",
  ]),
  info: z.string().optional(),
  terms: z.boolean().refine((v) => v === true, {
    message: "Please accept to continue",
  }),
});

type FormValues = z.infer<typeof FormSchema>;

const trustLines = [
  "One team across web, software, AI, and geospatial work — no handoffs between agencies.",
  "Fixed-price scope before anything starts. No open-ended hourly billing.",
  "You talk directly to the person building it, not an account manager.",
];

// Shared, forced-visible styling for every text input/textarea/select on this page.
// The `!` (important) prefix guarantees these win over shadcn's internal light-mode
// defaults, which otherwise render dark-on-dark since this site never toggles a
// `.dark` class — it fakes dark mode with hardcoded Tailwind utilities instead.
const fieldClass =
  "!border-white/15 !bg-void !text-bone placeholder:!text-bone/30 focus-visible:!ring-gold/40";

// Silver/metallic shimmer, echoing the same neutral-50 → neutral-400 tones used in
// every hero heading on the site — same `animate-shimmer` technique as the gold
// version on the Pricing page, just in cool greys.
const shimmerSilver =
  "!bg-[linear-gradient(110deg,#404040,35%,#e5e5e5,50%,#fafafa,60%,#e5e5e5,75%,#404040)] !bg-[length:200%_100%] animate-shimmer !text-void";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      job_title: "",
      company_name: "",
      help: "Get a quote",
      services: "Web Design & Development",
      info: "",
      terms: false,
    },
  });

  async function onSubmit(data: FormValues) {
    try {
      setLoading(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Something went wrong");
      }

      setSubmitted(true);
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="p-10 w-full bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden">
      <Navbar />

      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
        {/* Single, restrained accent — the form is the point of this page, not the decoration */}
        <motion.img
          src={niceThree.src}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -top-8 right-[-20px] hidden w-[150px] opacity-30 lg:block"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ repeat: Infinity, repeatType: "mirror", duration: 6, ease: "easeInOut" }}
        />

        <div className="container-edge relative z-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-gold/60" />
                <span className="eyebrow">Contact</span>
              </div>
              <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400/60 md:text-6xl">
                Let&apos;s talk about what you&apos;re building.
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-bone/60">
                Tell us the problem. We&apos;ll help you work
                out what it actually needs.
              </p>

              <div className="mt-10 space-y-4 border-t border-white/10 pt-8">
                {trustLines.map((line) => (
                  <p key={line} className="text-sm leading-relaxed text-bone/55">
                    {line}
                  </p>
                ))}
              </div>
            </div>

            <Form {...form}>
              {!submitted ? (
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-5 rounded-lg border border-white/10 bg-umber/20 p-8"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="first_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-wide text-bone/50">
                            First name *
                          </FormLabel>
                          <FormControl>
                            <Input {...field} className={fieldClass} />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="last_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-wide text-bone/50">
                            Last name *
                          </FormLabel>
                          <FormControl>
                            <Input {...field} className={fieldClass} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wide text-bone/50">
                          Email *
                        </FormLabel>
                        <FormControl>
                          <Input {...field} className={fieldClass} />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="job_title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-wide text-bone/50">
                            Job title
                          </FormLabel>
                          <FormControl>
                            <Input {...field} className={fieldClass} />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="company_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-wide text-bone/50">
                            Company name
                          </FormLabel>
                          <FormControl>
                            <Input {...field} className={fieldClass} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="services"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wide text-bone/50">
                          Service you&apos;re interested in
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className={fieldClass}>
                              <SelectValue placeholder="Select an option" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Web Design & Development">
                              Web Design & Development
                            </SelectItem>
                            <SelectItem value="Digital Software">
                              Digital Software
                            </SelectItem>
                            <SelectItem value="AI & Machine Learning">
                              AI & Machine Learning
                            </SelectItem>
                            <SelectItem value="Geospatial Intelligence">
                              Geospatial Intelligence
                            </SelectItem>
                            <SelectItem value="Not sure yet">Not sure yet</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="help"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wide text-bone/50">
                          How can we help?
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className={fieldClass}>
                              <SelectValue placeholder="Select an option" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Evaluate Custos Stator for my company">
                              Evaluate Custos Stator for my company
                            </SelectItem>
                            <SelectItem value="Get a quote">Get a quote</SelectItem>
                            <SelectItem value="General question">General question</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="info"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wide text-bone/50">
                          Anything else?
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            style={{ height: "100px" }}
                            {...field}
                            className={fieldClass}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="terms"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start gap-3">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="mt-0.5 border-white/20"
                          />
                        </FormControl>
                        <div className="text-xs font-light leading-relaxed text-bone/50">
                          I agree to Custos Stator&apos;s terms &amp; conditions following up on this inquiry by email.
                        </div>
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    disabled={loading}
                    className={`w-full font-semibold shadow-[0_0_24px_rgba(255,255,255,0.08)] transition-transform hover:scale-[1.01] ${shimmerSilver}`}
                  >
                    {loading ? "Sending..." : "Send message"}
                  </Button>
                </form>
              ) : (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-lg border border-white/10 bg-umber/20 px-8 text-center">
                  <PiSmiley className="text-6xl text-gold" />
                  <p className="mt-8 max-w-xs text-base leading-relaxed text-bone/60">
                    We&apos;ve received your inquiry and will be in touch by email
                    shortly.
                  </p>
                </div>
              )}
            </Form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}