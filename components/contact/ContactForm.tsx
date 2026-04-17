"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { gsap } from "gsap";
import { ShimmerButton } from "@/components/ui/ShimmerButton";

type FormData = {
  name: string;
  stageName?: string;
  email: string;
  phone: string;
  projectTypes: string[];
  date?: string;
  location?: string;
  message: string;
};

const PROJECT_TYPES = ["Recap", "Full Set", "Clip", "Photo", "Autre"];

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setValue,
  } = useForm<FormData>({
    defaultValues: {
      projectTypes: [],
    },
  });
  const [submitted, setSubmitted] = useState<null | { firstName: string }>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const types = watch("projectTypes") || [];

  const toggleType = (t: string) => {
    const set = new Set(types);
    if (set.has(t)) set.delete(t);
    else set.add(t);
    setValue("projectTypes", Array.from(set), { shouldDirty: true });
  };

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Erreur envoi");
      const firstName = data.name.trim().split(/\s+/)[0];
      if (formRef.current)
        gsap.to(formRef.current, {
          opacity: 0,
          y: -10,
          duration: 0.4,
          ease: "power3.in",
          onComplete: () => setSubmitted({ firstName }),
        });
      setTimeout(() => {
        if (successRef.current) {
          gsap.fromTo(
            successRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
          );
        }
      }, 450);
    } catch {
      alert("Erreur lors de l'envoi. Réessayez plus tard.");
    }
  };

  if (submitted) {
    return (
      <div ref={successRef} className="mt-16 text-center" style={{ opacity: 0 }}>
        <p
          className="mx-auto max-w-xl"
          style={{
            fontSize: 18,
            fontWeight: 300,
            lineHeight: 1.7,
            color: "var(--text-primary)",
          }}
        >
          Merci <span style={{ color: "var(--accent)" }}>{submitted.firstName}</span>. Votre
          message a bien été envoyé.
          <br />
          Je reviens vers vous sous 24h.
        </p>
        <div className="mt-8 inline-block">
          <a
            href="/"
            className="inline-flex items-center gap-2 uppercase transition-colors hover:text-[var(--accent)]"
            style={{
              fontSize: 12,
              letterSpacing: "0.15em",
              fontWeight: 300,
              color: "var(--text-secondary)",
            }}
          >
            ← Retour à l&apos;accueil
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit(onSubmit)}
      className="mt-16 space-y-12"
      noValidate
    >
      {/* Nom + Nom de scène */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Field label="Nom / Prénom *" error={errors.name?.message}>
          <input
            {...register("name", { required: "Nom requis" })}
            className="input-bertrand"
            autoComplete="name"
          />
        </Field>
        <Field label="Nom de scène">
          <input {...register("stageName")} className="input-bertrand" />
        </Field>
      </div>

      {/* Email + Téléphone */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Field label="Email *" error={errors.email?.message}>
          <input
            {...register("email", {
              required: "Email requis",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Format invalide",
              },
            })}
            type="email"
            className="input-bertrand"
            autoComplete="email"
          />
        </Field>
        <Field label="Téléphone *" error={errors.phone?.message}>
          <input
            {...register("phone", { required: "Téléphone requis" })}
            type="tel"
            className="input-bertrand"
            autoComplete="tel"
          />
        </Field>
      </div>

      {/* Types de projet */}
      <div>
        <div
          className="mb-4 uppercase"
          style={{
            fontSize: 12,
            fontWeight: 300,
            letterSpacing: "0.08em",
            color: "var(--text-tertiary)",
          }}
        >
          Type de projet
        </div>
        <div className="flex flex-wrap gap-3">
          {PROJECT_TYPES.map((t) => {
            const selected = types.includes(t);
            return (
              <button
                key={t}
                type="button"
                onClick={() => toggleType(t)}
                className="pill"
                data-selected={selected ? "true" : "false"}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* Date + Lieu */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Field label="Date approximative">
          <input {...register("date")} className="input-bertrand" />
        </Field>
        <Field label="Lieu">
          <input {...register("location")} className="input-bertrand" />
        </Field>
      </div>

      {/* Message */}
      <Field label="Votre message *" error={errors.message?.message}>
        <textarea
          {...register("message", { required: "Message requis" })}
          className="input-bertrand resize-y"
          style={{ minHeight: 120 }}
        />
      </Field>

      <div className="pt-4 text-center">
        <ShimmerButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Envoi..." : "Envoyer →"}
        </ShimmerButton>
      </div>

      <style jsx>{`
        .input-bertrand {
          background: transparent;
          border: none;
          border-bottom: 1px solid var(--border);
          color: var(--text-primary);
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-weight: 300;
          font-size: 15px;
          padding: 14px 0;
          width: 100%;
          transition: border-color 0.3s ease;
        }
        .input-bertrand:focus {
          outline: none;
          border-bottom-color: var(--accent);
        }
        .pill {
          padding: 8px 20px;
          border: 1px solid var(--border);
          border-radius: 100px;
          font-size: 13px;
          font-weight: 300;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.3s;
          background: transparent;
        }
        .pill:hover {
          border-color: var(--border-hover);
          color: var(--text-primary);
        }
        .pill[data-selected="true"] {
          background: var(--accent);
          border-color: var(--accent);
          color: var(--bg);
          font-weight: 500;
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  children,
  error,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
}) {
  return (
    <label className="block">
      <span
        className="mb-1 block uppercase"
        style={{
          fontSize: 12,
          fontWeight: 300,
          letterSpacing: "0.08em",
          color: "var(--text-tertiary)",
        }}
      >
        {label}
      </span>
      {children}
      {error && (
        <span
          className="mt-1 block"
          style={{ fontSize: 11, color: "#ff6b6b", fontWeight: 300 }}
        >
          {error}
        </span>
      )}
    </label>
  );
}
