"use client";

import { useEffect, useState, type SubmitEvent, type SyntheticEvent } from "react";
import { formLabels, type FormSettings } from "@/data/contact";
import styles from "./contact.module.css";

type Props = {
  id: string;
  email: string;
  settings: FormSettings;
  sessions?: string[];
};

type Status = "idle" | "sending" | "sent" | "draftReady" | "error";
type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

export default function ContactForm({ id, email, settings, sessions }: Props) {
  const labels = { ...formLabels, ...settings.labels };
  const { endpoint, subject, rsvp } = settings;
  const [session, setSession] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const sending = status === "sending";

  useEffect(() => {
    if (!rsvp || !sessions?.length || sending) return;

    function selectSession(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[data-session]");
      const title = link?.dataset.session;
      if (link?.hash === `#${id}` && title && sessions?.includes(title)) {
        setSession(title);
        setStatus("idle");
        setErrors((current) => ({ ...current, message: undefined }));
      }
    }

    document.addEventListener("click", selectSession);
    return () => document.removeEventListener("click", selectSession);
  }, [id, rsvp, sessions, sending]);

  function validate(field: Field, input: HTMLInputElement | HTMLTextAreaElement) {
    if (input.validity.valid && (!input.required || input.value.trim())) return;
    return labels[`${field}Error`];
  }

  function fieldProps(field: Field) {
    const fieldId = `${id}-${field}`;
    const check = (event: SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const error = validate(field, event.currentTarget);
      setErrors((current) => ({ ...current, [field]: error }));
    };
    return {
      name: field,
      id: fieldId,
      required: field !== "message" || !session,
      "aria-invalid": !!errors[field],
      "aria-describedby": errors[field] ? `${fieldId}-error` : undefined,
      onBlur: check,
      onChange: errors[field] ? check : undefined,
    };
  }

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (sending || data.get("website")) return;

    const issues: Errors = {};
    let firstInvalid: HTMLElement | undefined;
    for (const field of ["name", "email", "message"] as const) {
      const input = form.elements.namedItem(field);
      if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
        issues[field] = validate(field, input);
        if (issues[field]) firstInvalid ??= input;
      }
    }
    setErrors(issues);
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const name = String(data.get("name")).trim();
    const replyTo = String(data.get("email")).trim();
    const message = String(data.get("message")).trim();

    if (!endpoint) {
      const body = [
        session && `${labels.session} — ${session}`,
        message,
        `${name} <${replyTo}>`,
      ].filter(Boolean).join("\r\n\r\n");
      window.location.assign(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
      setStatus("draftReady");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, name, email: replyTo, session, message }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      form.reset();
      setSession("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  function fieldError(field: Field) {
    return errors[field] && (
      <span className={styles.issue} id={`${id}-${field}-error`} role="alert">
        {errors[field]}
      </span>
    );
  }

  return (
    <form
      className={`panel ${styles.form}`}
      noValidate
      method="post"
      onSubmit={submit}
      onChange={() => setStatus("idle")}
    >
      <fieldset disabled={sending}>
        <label className="sr-only" aria-hidden="true">
          {labels.website}
          <input type="text" name="website" autoComplete="off" tabIndex={-1} />
        </label>
        <div>
          <label htmlFor={`${id}-name`}>{labels.name}</label>
          <input {...fieldProps("name")} autoComplete="name" maxLength={100} />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor={`${id}-email`}>{labels.email}</label>
          <input {...fieldProps("email")} type="email" autoComplete="email" maxLength={254} />
          {fieldError("email")}
        </div>
        {rsvp && !!sessions?.length && (
          <div>
            <label htmlFor={`${id}-session`}>{labels.session}</label>
            <select
              id={`${id}-session`}
              name="session"
              value={session}
              onChange={(event) => {
                setSession(event.target.value);
                setErrors((current) => ({ ...current, message: undefined }));
              }}
            >
              <option value="">{labels.general}</option>
              {sessions.map((title) => <option key={title}>{title}</option>)}
            </select>
          </div>
        )}
        <div>
          <label htmlFor={`${id}-message`}>{session ? labels.notes : labels.message}</label>
          <textarea {...fieldProps("message")} rows={4} maxLength={1000} />
          {fieldError("message")}
        </div>
        <button className="button" type="submit" disabled={sending}>
          {sending ? labels.sending : endpoint ? labels.submit : labels.draft}
        </button>
      </fieldset>
      <p className={styles.feedback} role="status">
        {status === "idle" ? !endpoint && labels.draftHint : labels[status]}
      </p>
    </form>
  );
}
