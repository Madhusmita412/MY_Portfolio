"use client";

import { CheckCircle2, ExternalLink, Loader2, Mail, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SectionHeading } from "@/components/section-heading";

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setSent(false);
    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      subject: String(formData.get("subject") || ""),
      message: String(formData.get("message") || ""),
      company: String(formData.get("company") || "")
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "Could not send message.");
      toast.success("Message sent. I will get back to you soon.");
      setSent(true);
      form.reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="section-pad bg-secondary/25">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk about AI systems, product builds, or research work."
          description="Use the secure form below. Messages are validated, rate-limited, protected with a honeypot field, and sent through Resend."
        />
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Card className="glass p-6">
            <Mail className="mb-6 h-8 w-8 text-primary" />
            <h3 className="text-2xl font-semibold">Available for focused opportunities</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              I am interested in AI/ML engineering, full-stack product roles, research internships, and teams that care about quality.
            </p>
            <div className="mt-8 grid gap-3 text-sm">
              <p className="rounded-md border p-3">Response target: within 24-48 hours</p>
              <p className="rounded-md border p-3">Best fit: AI products, research tooling, developer platforms</p>
            </div>
          </Card>
          <Card className="p-6">
            <form onSubmit={submit} className="grid gap-4">
              <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input name="name" placeholder="Your name" required minLength={2} />
                <Input name="email" type="email" placeholder="Email address" required />
              </div>
              <Input name="subject" placeholder="Subject" required minLength={4} />
              <Textarea name="message" placeholder="Tell me about the opportunity, project, or question..." required minLength={20} />
              <Button type="submit" disabled={loading} size="lg" className={sent ? "bg-emerald-500 text-white hover:bg-emerald-500" : ""}>
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : sent ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
                {loading ? "Sending…" : sent ? "Message Sent" : "Send Message"}
              </Button>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>Your details are used only to reply to this message.</span>
                <a href="mailto:madhusmitachoudhary759@gmail.com" className="inline-flex items-center gap-1 text-primary hover:underline">
                  Email directly <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
