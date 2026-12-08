"use client";
import { useId, useState } from "react";
import { TbSend } from "react-icons/tb";
import { contactSchema, purposes, type ContactInput } from "@/lib/contact-schema";
import { pages } from "@/data/pages";

const f = pages.contact.form;
type Fields = Pick<ContactInput, "name" | "email" | "purpose" | "message"> & { company: string; website: string };
type Result = { ok: true } | { ok: false; error: string; fields?: Record<string, string> };

async function send(data: Fields): Promise<Result> {
  try {
    const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Record<string, string> };
    if (res.ok && json.ok) return { ok: true };
    return { ok: false, error: json.error ?? f.error, fields: json.fields };
  } catch {
    return { ok: false, error: f.error };
  }
}

/** Glass contact form, validated with the same schema the API uses. */
export default function ContactForms() {
  const id = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(["name", "email", "purpose", "company", "message", "website"].map((k) => [k, String(fd.get(k) ?? "")])) as Fields;
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
      setMsg(f.invalid);
      setState("error");
      return;
    }
    setErrors({});
    setState("sending");
    const res = await send(data);
    if (res.ok) {
      setState("done");
      setMsg(f.delivered);
      form.reset();
    } else {
      setErrors(res.fields ?? {});
      setMsg(res.error);
      setState("error");
    }
  };

  const field = (name: keyof Fields, label: string, el: React.ReactNode) => (
    <div>
      <label htmlFor={`${id}-${name}`} className="text-[13.5px] font-medium text-muted">
        {label}
      </label>
      <div className="mt-1.5">{el}</div>
      {errors[name] && (
        <p id={`${id}-${name}-err`} className="mt-1.5 text-[13px] text-danger">
          {errors[name]}
        </p>
      )}
    </div>
  );
  const a = (name: string) => ({ id: `${id}-${name}`, name, "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${id}-${name}-err` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="surface relative grid gap-5 overflow-hidden p-6 sm:p-9" aria-label={f.simpleTitle}>
      <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-[300px] rounded-full opacity-30 blur-[80px]" style={{ background: "var(--grad)" }} />
      <h2 className="relative text-[26px]">{f.simpleTitle}</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", f.name, <input {...a("name")} autoComplete="name" required className="input" />)}
        {field("email", f.email, <input {...a("email")} type="email" autoComplete="email" required className="input" />)}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {field(
          "purpose",
          f.purpose,
          <select {...a("purpose")} defaultValue="Job" className="input">
            {purposes.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>,
        )}
        {field("company", f.company, <input {...a("company")} autoComplete="organization" className="input" />)}
      </div>
      {field("message", f.message, <textarea {...a("message")} rows={6} required className="input resize-y" />)}
      <input type="text" name="website" tabIndex={-1} aria-hidden autoComplete="off" className="absolute -left-[9999px] size-px opacity-0" />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-pri" disabled={state === "sending"}>
          <TbSend className="size-4" aria-hidden /> {state === "sending" ? f.sending : f.send}
        </button>
        <p aria-live="polite" className={`text-[14px] ${state === "done" ? "text-success" : "text-danger"}`}>
          {state === "done" ? `✓ ${msg}` : state === "error" ? msg : ""}
        </p>
      </div>
    </form>
  );
}
