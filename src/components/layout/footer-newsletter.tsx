"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { subscribeToNewsletter } from "@/lib/actions/newsletter";

export function FooterNewsletter() {
  const t = useTranslations("home.footer.newsletter");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [email, setEmail] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    const res = await subscribeToNewsletter({ email });
    setStatus(res.ok ? "success" : "error");
    if (res.ok) setEmail("");
  }

  if (status === "success") {
    return (
      <p className="text-[12px] text-[#FF1F2D]/80 font-medium py-2">
        {t("success")}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <form onSubmit={onSubmit} className="flex items-center gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("placeholder")}
          disabled={status === "loading"}
          className="flex-1 min-w-0 bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-[13px] text-white placeholder:text-white/20 focus:outline-none focus:border-white/20 transition-colors disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="shrink-0 w-9 h-9 rounded-lg bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white/50 hover:text-white hover:bg-white/[0.1] transition-all disabled:opacity-40"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 7h12M8 3l5 4-5 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </form>
      {status === "error" && (
        <p className="text-[11px] text-red-400/70">{t("error")}</p>
      )}
    </div>
  );
}
