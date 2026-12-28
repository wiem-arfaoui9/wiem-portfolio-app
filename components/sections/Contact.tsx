"use client";

import { useState } from "react";
import { Check, CheckCircle2, Copy, Mail, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import { gmailComposeUrl, socials } from "@/data/nav";

const field =
  "w-full rounded-lg border border-border-subtle bg-bg px-4 py-3 text-base font-normal text-ink focus:border-violet-soft focus:outline-none";

export default function Contact() {
  const [opened, setOpened] = useState(false);

  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // No backend: the form prepares an email in the visitor's own mail client.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = String(f.get("subject") ?? "");
    const body = `${f.get("message") ?? ""}\n\n— ${f.get("name") ?? ""} (${f.get("email") ?? ""})`;
    window.open(gmailComposeUrl(socials.email, subject, body), "_blank", "noopener,noreferrer");
    setOpened(true);
  };

  return (
    <section id="contact" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="07 / Contact" title="Un stage à proposer ? Écrivez&#8209;moi." />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          <div className="glass self-start rounded-lg p-6">
            <p className="text-lg leading-relaxed text-ink-muted">
              Je suis disponible pour un stage de PFE 2026/2027 en développement full-stack. Je réponds par email à{" "}
              <span className="break-words font-semibold text-ink">{socials.email}</span>.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={gmailComposeUrl(socials.email)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-violet px-5 py-3 font-bold text-white transition-opacity hover:opacity-90"
              >
                <Mail size={16} aria-hidden /> M&apos;écrire
              </a>
              <button
                onClick={copyEmail}
                className="glass inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-3 font-bold text-ink transition-colors hover:border-violet-soft"
              >
                {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
                <span aria-live="polite">{copied ? "Email copié" : "Copier l'email"}</span>
              </button>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 border-t border-border-subtle pt-5 text-sm font-semibold text-ink">
              {socials.linkedin && (
                <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-violet-soft">
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
              )}
              <a href={socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-violet-soft">
                <GithubIcon size={16} /> {socials.githubUser}
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="glass rounded-lg p-6">
            {opened ? (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 text-center">
                <CheckCircle2 className="text-cyan" size={36} />
                <p className="font-display text-lg font-bold text-ink">Gmail s&apos;est ouvert dans un nouvel onglet.</p>
                <p className="text-sm text-ink-muted">
                  Il ne reste qu&apos;à cliquer sur « Envoyer ». Sinon, écrivez-moi directement à l&apos;adresse indiquée.
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {[
                  { name: "name", label: "Nom", type: "text", autoComplete: "name" },
                  { name: "email", label: "Email", type: "email", autoComplete: "email" },
                  { name: "subject", label: "Objet", type: "text", autoComplete: "off" },
                ].map((f) => (
                  <label key={f.name} className="grid gap-2 text-sm font-bold text-ink-muted">
                    {f.label}
                    <input required name={f.name} type={f.type} autoComplete={f.autoComplete} className={field} />
                  </label>
                ))}
                <label className="grid gap-2 text-sm font-bold text-ink-muted">
                  Message
                  <textarea required name="message" rows={5} className={field} />
                </label>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-violet px-5 py-3 font-bold text-white transition-opacity hover:opacity-90"
                >
                  Préparer l&apos;email <Send size={15} aria-hidden />
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
