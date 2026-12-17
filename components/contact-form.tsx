"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
const clean = (v: FormDataEntryValue | null) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");

function check(name: string, email: string, message: string): Errors {
  const e: Errors = {};
  if (name.length < 2 || name.length > 80) e.name = "Indiquez votre nom (2 à 80 caractères).";
  if (email.length > 120 || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/.test(email)) e.email = "Indiquez une adresse e-mail valide, par exemple nom@domaine.com.";
  if (message.length < 10 || message.length > 1500) e.message = "Écrivez un message de 10 à 1500 caractères.";
  return e;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "mail" | "error">("idle");
  const opened = useRef(0);
  useEffect(() => { opened.current = Date.now(); }, []);
  const key = site.web3formsKey;

  async function submit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget, data = new FormData(form);
    const name = oneLine(clean(data.get("name"))), email = oneLine(clean(data.get("email"))), message = clean(data.get("message"));
    const found = check(name, email, message);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { (form.elements.namedItem(first) as HTMLElement).focus(); return; }
    // Anti-robots : champ invisible rempli, ou envoi en moins de 3 secondes.
    if (clean(data.get("website")) || Date.now() - opened.current < 3000) { setState("error"); return; }

    const subject = `Message de ${name} via le portfolio`;
    if (!key) {
      location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${name}\n${email}`)}`;
      setState("mail");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: key, subject, name, email, message }),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw new Error();
      form.reset();
      opened.current = Date.now();
      setState("sent");
    } catch { setState("error"); }
  }

  const aria = (f: keyof Errors) => ({ "aria-invalid": !!errors[f], "aria-describedby": errors[f] ? `${f}-err` : undefined });
  const err = (f: keyof Errors) => errors[f] && <p id={`${f}-err`} className="mt-1.5 text-[0.95rem] font-medium text-threat">{errors[f]}</p>;

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 border border-line bg-raise p-6 md:p-8">
      <h2 className="text-2xl">Écrire un message</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="name" className="mb-1.5 block font-semibold">Nom</label><input id="name" name="name" autoComplete="name" maxLength={80} required className="field" {...aria("name")} />{err("name")}</div>
        <div><label htmlFor="email" className="mb-1.5 block font-semibold">E-mail</label><input id="email" name="email" type="email" autoComplete="email" maxLength={120} required className="field" {...aria("email")} />{err("email")}</div>
      </div>
      <div><label htmlFor="message" className="mb-1.5 block font-semibold">Message</label><textarea id="message" name="message" rows={6} maxLength={1500} required className="field" {...aria("message")} />{err("message")}</div>
      <div hidden><label htmlFor="website">Ne pas remplir</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending"} className="btn btn-main disabled:opacity-60">{state === "sending" ? "Envoi en cours" : key ? "Envoyer le message" : "Préparer l'e-mail"}</button>
        {!key && <p className="text-[0.95rem] text-soft">Votre messagerie s&apos;ouvre avec le message prêt à envoyer.</p>}
      </div>
      <p role="status" className="font-medium empty:hidden">
        {state === "sent" && "Message envoyé, merci. Je vous répondrai par e-mail."}
        {state === "mail" && `Si votre messagerie ne s'est pas ouverte, écrivez-moi à ${site.email}.`}
        {state === "error" && `L'envoi n'a pas abouti. Réessayez dans quelques secondes ou écrivez-moi à ${site.email}.`}
      </p>
    </form>
  );
}
