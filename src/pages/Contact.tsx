import { useState, type FormEvent } from "react";
import { SEO } from "../components/ui/SEO";
import { contact } from "../content/company";
import { projects } from "../content/projects";
import { useI18n } from "../i18n/I18nContext";

export function Contact() {
  const { t, pick } = useI18n();
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "");
    const org = String(form.get("organisation") ?? "");
    const email = String(form.get("email") ?? "");
    const projectId = String(form.get("project") ?? "");
    const message = String(form.get("message") ?? "");

    const subject = encodeURIComponent(`[VITIB 2035] Contact investisseur — ${name || "Sans nom"}`);
    const body = encodeURIComponent(
      `Nom : ${name}\nOrganisation : ${org}\nEmail : ${email}\nProjet concerné : ${projectId || "—"}\n\nMessage :\n${message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <SEO title={t("contact.title")} description={t("contact.subtitle")} />

      <h1 className="font-display text-3xl font-bold text-white">{t("contact.title")}</h1>
      <p className="mt-2 text-white/70">{t("contact.subtitle")}</p>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs uppercase-spaced text-white/50">{t("contact.phone")}</div>
          <div className="mt-1 font-semibold text-white">{contact.phone}</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs uppercase-spaced text-white/50">{t("contact.email")}</div>
          <div className="mt-1 font-semibold text-white">{contact.email}</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs uppercase-spaced text-white/50">{t("contact.address")}</div>
          <div className="mt-1 text-sm font-semibold text-white">{pick(contact.address)}</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-sm text-white/70">
            {t("contact.form.name")}
            <input
              name="name"
              required
              className="rounded-lg border border-white/15 bg-vitib-blue-dark px-3 py-2 text-white outline-none focus:border-vitib-orange"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm text-white/70">
            {t("contact.form.organisation")}
            <input
              name="organisation"
              className="rounded-lg border border-white/15 bg-vitib-blue-dark px-3 py-2 text-white outline-none focus:border-vitib-orange"
            />
          </label>
        </div>
        <label className="flex flex-col gap-1.5 text-sm text-white/70">
          {t("contact.form.email")}
          <input
            type="email"
            name="email"
            required
            className="rounded-lg border border-white/15 bg-vitib-blue-dark px-3 py-2 text-white outline-none focus:border-vitib-orange"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm text-white/70">
          {t("contact.form.project")}
          <select
            name="project"
            defaultValue=""
            className="rounded-lg border border-white/15 bg-vitib-blue-dark px-3 py-2 text-white outline-none focus:border-vitib-orange"
          >
            <option value="">—</option>
            {projects.map((p) => (
              <option key={p.id} value={`${p.id} — ${pick(p.content).titre}`}>
                {p.id} — {pick(p.content).titre}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm text-white/70">
          {t("contact.form.message")}
          <textarea
            name="message"
            rows={5}
            required
            className="rounded-lg border border-white/15 bg-vitib-blue-dark px-3 py-2 text-white outline-none focus:border-vitib-orange"
          />
        </label>
        <button
          type="submit"
          className="mt-2 self-start rounded-full bg-vitib-orange px-6 py-3 font-display text-sm font-semibold text-vitib-blue-dark hover:bg-vitib-orange-dark"
        >
          {t("contact.form.submit")}
        </button>
        {sent && <p className="text-sm text-vitib-orange">{t("contact.form.success")}</p>}
      </form>
    </div>
  );
}
