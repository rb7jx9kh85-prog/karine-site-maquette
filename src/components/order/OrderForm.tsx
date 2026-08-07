"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { site } from "@/lib/site";

const occasions = [
  "Anniversaire enfant",
  "Anniversaire adulte",
  "Baptême",
  "Événement / fête de famille",
  "Autre",
];

const budgets = [
  "Moins de 60 CHF",
  "60 – 100 CHF",
  "100 – 150 CHF",
  "150 CHF et plus",
  "Je ne sais pas encore",
];

type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full rounded-xl border border-chocolat/15 bg-white/70 px-4 py-3 text-sm text-chocolat placeholder:text-chocolat/35 transition-colors duration-300 focus:border-framboise focus:bg-white outline-none sm:text-base";

function pillClass(active: boolean) {
  return `shrink-0 rounded-full border px-4 py-2 text-sm font-medium whitespace-nowrap transition-all duration-300 hover:-translate-y-0.5 ${
    active
      ? "border-chocolat bg-chocolat text-creme"
      : "border-chocolat/15 text-chocolat/70 hover:border-framboise hover:text-framboise"
  }`;
}

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-2">
        {htmlFor ? (
          <label htmlFor={htmlFor} className="text-sm font-medium text-chocolat/80">
            {label}
          </label>
        ) : (
          <span className="text-sm font-medium text-chocolat/80">{label}</span>
        )}
        {hint && <span className="text-xs text-chocolat/40">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

/**
 * Sends the request straight to Karine's inbox via Web3Forms — no backend of
 * our own. The access key is a public identifier, not a secret: Web3Forms
 * expects it embedded in client code and matches it against the registered
 * domain.
 */
export default function OrderForm() {
  const [occasion, setOccasion] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: real visitors never see or fill this field.
    if (data.get("botcheck")) return;

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const eventDate = String(data.get("event_date") ?? "");
    const guests = String(data.get("guests") ?? "").trim();
    const budget = String(data.get("budget") ?? "");
    const idea = String(data.get("idea") ?? "").trim();

    setStatus("loading");
    setErrorMessage(null);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: site.web3formsAccessKey,
          subject: `Nouvelle demande de création — ${name}`,
          from_name: site.name,
          name,
          email,
          replyto: email,
          message: [
            `Occasion : ${occasion || "Non précisée"}`,
            `Budget indicatif : ${budget || "Non précisé"}`,
            `Date souhaitée : ${eventDate || "Non précisée"}`,
            `Nombre de convives : ${guests || "Non précisé"}`,
            `Téléphone : ${phone || "Non précisé"}`,
            "",
            "Description du projet :",
            idea,
          ].join("\n"),
          Occasion: occasion || "Non précisée",
          "Budget indicatif": budget || "Non précisé",
          "Date souhaitée": eventDate || "Non précisée",
          "Nombre de convives": guests || "Non précisé",
          Téléphone: phone || "Non précisé",
        }),
      });

      const result: { success?: boolean; message?: string } = await res.json();

      if (res.ok && result.success) {
        setFirstName(name.split(" ")[0] || name);
        setStatus("success");
        form.reset();
        setOccasion(null);
      } else {
        setStatus("error");
        setErrorMessage(result.message ?? null);
      }
    } catch {
      setStatus("error");
      setErrorMessage(null);
    }
  }

  if (status === "success") {
    return (
      <div className="animate-fade-up rounded-3xl border border-framboise/30 bg-white/70 p-8 text-center sm:p-12">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-framboise/15 text-2xl text-framboise">
          ✓
        </span>
        <h3 className="mt-5 font-serif text-2xl font-medium text-chocolat">
          Merci{firstName ? `, ${firstName}` : ""} !
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-chocolat/65">
          Votre demande est bien arrivée chez Karine. Elle vous répond
          généralement sous 24 à 48h, par email.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-framboise underline-offset-4 hover:underline"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Honeypot: hidden from real visitors, only a bot fills it in. */}
      <label className="hidden" aria-hidden="true">
        Ne remplissez pas ce champ
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Prénom et nom" htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Camille Dupont"
            className={inputClass}
          />
        </Field>
        <Field label="Email" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="camille@email.com"
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Téléphone" htmlFor="phone" hint="optionnel">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="079 000 00 00"
            className={inputClass}
          />
        </Field>
        <Field label="Date de l'événement" htmlFor="event_date" hint="optionnel">
          <input id="event_date" name="event_date" type="date" className={inputClass} />
        </Field>
      </div>

      <fieldset>
        <legend className="mb-2 flex items-baseline gap-2">
          <span className="text-sm font-medium text-chocolat/80">Occasion</span>
          <span className="text-xs text-chocolat/40">optionnel</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {occasions.map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={occasion === o}
              onClick={() => setOccasion((current) => (current === o ? null : o))}
              className={pillClass(occasion === o)}
            >
              {o}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Nombre de convives" htmlFor="guests" hint="optionnel">
          <input
            id="guests"
            name="guests"
            type="number"
            min={1}
            inputMode="numeric"
            placeholder="Environ 20"
            className={inputClass}
          />
        </Field>
        <Field label="Budget indicatif" htmlFor="budget" hint="optionnel">
          <select id="budget" name="budget" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Choisir une fourchette
            </option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        label="Votre idée"
        htmlFor="idea"
        hint="thème, couleurs, inspirations, la personne fêtée…"
      >
        <textarea
          id="idea"
          name="idea"
          required
          rows={5}
          placeholder="Ex. : un gâteau deux étages sur le thème de l'espace, en bleu nuit et doré, pour les 5 ans de mon fils qui adore les fusées…"
          className={`${inputClass} resize-none`}
        />
      </Field>

      {status === "error" && (
        <p className="rounded-xl border border-framboise/30 bg-rose/20 px-4 py-3 text-sm text-chocolat/80">
          {errorMessage ?? "Un souci est survenu lors de l'envoi."} Vous pouvez
          réessayer, ou écrire directement à{" "}
          <a
            href={site.contact.emailHref}
            className="font-medium underline underline-offset-2"
          >
            {site.contact.email}
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-framboise px-8 py-3.5 text-sm font-medium text-creme shadow-lg shadow-framboise/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose hover:text-chocolat disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {status === "loading" ? (
            <>
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Envoi en cours…
            </>
          ) : (
            "Envoyer ma demande"
          )}
        </button>
        <p className="text-xs text-chocolat/45">
          Vos informations ne servent qu&apos;à répondre à votre demande.
        </p>
      </div>
    </form>
  );
}
