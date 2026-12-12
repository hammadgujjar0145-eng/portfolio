import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, CheckCircle2, Github, Instagram, Linkedin, Loader2, Mail, Send } from "lucide-react";
import { contact, links } from "../data/content";
import { Reveal } from "../components/Reveal";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name (at least 2 characters).").max(80, "Name is too long."),
  email: z.string().trim().email("Enter a valid email address.").max(120),
  subject: z.string().trim().min(3, "Enter a subject (at least 3 characters).").max(120, "Subject is too long."),
  message: z.string().trim().min(10, "Write a message of at least 10 characters.").max(2000, "Message must be under 2000 characters."),
  website: z.string().max(0).optional(), // honeypot: real people leave this empty
});
type FormValues = z.infer<typeof schema>;
type Status = "idle" | "loading" | "success" | "error";

const channels = [
  { label: "Email", value: links.email, href: `mailto:${links.email}`, Icon: Mail },
  { label: "LinkedIn", value: "hammad-jameel", href: links.linkedin, Icon: Linkedin },
  { label: "GitHub", value: "hammadgujjar0145-eng", href: links.github, Icon: Github },
  { label: "Instagram", value: "@ch__hammad_gujjar", href: links.instagram, Icon: Instagram },
];

const field =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-azure/70 focus:outline-none focus:ring-2 focus:ring-azure/30";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const openedAt = useRef(Date.now());
  const { register, handleSubmit, getValues, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", subject: "", message: "", website: "" },
  });

  const mailtoFallback = () => {
    const v = getValues();
    const body = `${v.message}\n\n${v.name} (${v.email})`;
    return `mailto:${links.email}?subject=${encodeURIComponent(v.subject || "Hello from your portfolio")}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = async (values: FormValues) => {
    setStatus("loading");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, elapsed: Date.now() - openedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "The message could not be sent.");
      setStatus("success");
      reset();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "The message could not be sent.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <h2 className="h2">{contact.headline}</h2>
          <p className="lead">{contact.text}</p>
          <ul className="mt-9 space-y-3">
            {channels.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(label === "Email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className="glass group flex items-center gap-4 rounded-2xl p-4 transition hover:border-azure/40"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-azure/25 to-violet/25 text-blue-200"><Icon size={18} aria-hidden="true" /></span>
                  <span>
                    <span className="block text-xs text-slate-500">{label}</span>
                    <span className="block text-sm text-white">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="glass space-y-5 rounded-3xl p-6 sm:p-8" aria-describedby="form-status">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm text-slate-300">Name</label>
                <input id="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} {...register("name")} />
                {errors.name && <p id="name-err" className="mt-1.5 text-xs text-rose-300">{errors.name.message}</p>}
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm text-slate-300">Email</label>
                <input id="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} {...register("email")} />
                {errors.email && <p id="email-err" className="mt-1.5 text-xs text-rose-300">{errors.email.message}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="mb-1.5 block text-sm text-slate-300">Subject</label>
              <input id="subject" className={field} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "subject-err" : undefined} {...register("subject")} />
              {errors.subject && <p id="subject-err" className="mt-1.5 text-xs text-rose-300">{errors.subject.message}</p>}
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm text-slate-300">Message</label>
              <textarea id="message" rows={6} className={`${field} resize-y`} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} {...register("message")} />
              {errors.message && <p id="message-err" className="mt-1.5 text-xs text-rose-300">{errors.message.message}</p>}
            </div>

            {/* Honeypot: hidden from people and assistive tech, bots tend to fill it */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="website">Leave this field empty</label>
              <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
            </div>

            <button type="submit" disabled={status === "loading"} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
              {status === "loading" ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" />Sending...</> : <><Send size={16} aria-hidden="true" />Send message</>}
            </button>

            <div id="form-status" aria-live="polite" className="min-h-[1.5rem]">
              {status === "success" && (
                <p className="flex items-start gap-2 text-sm text-emerald-300"><CheckCircle2 size={17} className="mt-0.5 shrink-0" aria-hidden="true" />Message sent. Thank you, I will reply by email.</p>
              )}
              {status === "error" && (
                <div className="space-y-2 text-sm text-rose-300">
                  <p className="flex items-start gap-2"><AlertCircle size={17} className="mt-0.5 shrink-0" aria-hidden="true" />{serverError}</p>
                  <a href={mailtoFallback()} className="inline-flex items-center gap-1.5 text-blue-200 underline underline-offset-4">
                    <Mail size={14} aria-hidden="true" />Send it from your email app instead
                  </a>
                </div>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
