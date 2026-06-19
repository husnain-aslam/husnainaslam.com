"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MessageSquare,
  Calendar,
  ExternalLink,
  Loader2,
  AlertCircle,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/constants";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;
const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!;

const contactChannels = [
  {
    icon: Calendar,
    label: "Schedule a Call",
    description: "Book a 30-minute strategy call",
    href: siteConfig.links.calendly,
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    description: "husnain2010@gmail.com",
    href: siteConfig.links.email,
    external: false,
  },
  {
    icon: ExternalLink,
    label: "LinkedIn",
    description: "Connect on LinkedIn",
    href: siteConfig.links.linkedin,
    external: true,
  },
  {
    icon: MessageSquare,
    label: "WhatsApp",
    description: "Message on WhatsApp",
    href: siteConfig.links.whatsapp,
    external: true,
  },
];

type FormStatus = "idle" | "sending" | "sent" | "error";

export function ContactContent() {
  const formRef = useRef<HTMLFormElement>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!captchaToken) {
      setErrorMessage("Please complete the CAPTCHA verification.");
      return;
    }

    if (!formRef.current) return;

    setStatus("sending");
    setErrorMessage("");

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
      formRef.current.reset();
      recaptchaRef.current?.reset();
      setCaptchaToken(null);
    } catch {
      setStatus("error");
      setErrorMessage(
        "Something went wrong sending your message. Please try again or email me directly."
      );
    }
  }

  function handleCaptchaChange(token: string | null) {
    setCaptchaToken(token);
    if (token) setErrorMessage("");
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4"
          >
            Contact
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-editorial leading-[1.1] max-w-4xl"
          >
            Let&apos;s discuss what you&apos;re building.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl"
          >
            Whether you need a fractional CTO, a technical co-founder, or strategic
            advice on a specific challenge — I am here to help.
          </motion.p>
        </div>
      </section>

      <Section className="border-t border-border pt-0 md:pt-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 -mt-4">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-7"
          >
            <h2 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-8">
              Send a Message
            </h2>

            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight mb-2">Message sent</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Thank you for reaching out. I will get back to you within 24 hours.
                </p>
                <Button
                  variant="secondary"
                  onClick={() => setStatus("idle")}
                >
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Name
                    </label>
                    <Input
                      id="name"
                      name="from_name"
                      placeholder="Your name"
                      required
                      disabled={status === "sending"}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="reply_to"
                      type="email"
                      placeholder="you@company.com"
                      required
                      disabled={status === "sending"}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-2">
                    Company
                  </label>
                  <Input
                    id="company"
                    name="company"
                    placeholder="Your company (optional)"
                    disabled={status === "sending"}
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    How can I help?
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="Brief description of what you need"
                    required
                    disabled={status === "sending"}
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project, timeline, and any specific challenges you are facing..."
                    required
                    disabled={status === "sending"}
                  />
                </div>

                {/* reCAPTCHA */}
                <div>
                  <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={RECAPTCHA_SITE_KEY}
                    onChange={handleCaptchaChange}
                    onExpired={() => setCaptchaToken(null)}
                    theme="dark"
                  />
                </div>

                {/* Error message */}
                {errorMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-2.5 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    {errorMessage}
                  </motion.div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto"
                  disabled={status === "sending"}
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>

          {/* Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="lg:col-span-5"
          >
            <h2 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-8">
              Other Ways to Connect
            </h2>

            <div className="space-y-4">
              {contactChannels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 p-4 bg-card border border-border rounded-xl transition-all hover:border-muted-foreground/30"
                  >
                    <div className="p-2.5 rounded-lg bg-muted">
                      <Icon className="h-4 w-4 text-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{channel.label}</p>
                      <p className="text-xs text-muted-foreground truncate">{channel.description}</p>
                    </div>
                    {channel.external && (
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Calendly placeholder */}
            <div className="mt-8 bg-card border border-border rounded-2xl p-8">
              <h3 className="text-sm font-medium mb-2">Prefer a live conversation?</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Book a free 30-minute strategy call. No pitch, no pressure — just a
                conversation about your product and how I can help.
              </p>
              <Button asChild variant="secondary" className="w-full">
                <a
                  href={siteConfig.links.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Open Calendly
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
