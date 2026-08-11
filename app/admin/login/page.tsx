"use client";

import { useActionState } from "react";
import { loginAction } from "./actions";

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    undefined,
  );

  return (
    <main className="flex min-h-screen items-center justify-center bg-(--haelka-white-beige) px-6">
      <div className="w-full max-w-sm rounded-2xl border border-[rgba(92,76,66,0.14)] bg-white p-8 shadow-[0_16px_38px_rgba(92,76,66,0.12)]">
        <h1 className="font-serif text-2xl text-(--haelka-ink)">
          Yönetim Girişi
        </h1>
        <p className="mt-2 text-sm text-(--haelka-ink-soft)">
          Ürünleri düzenlemek için giriş yapın.
        </p>

        <form action={formAction} className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm text-(--haelka-ink)">
            Kullanıcı adı
            <input
              type="text"
              name="username"
              required
              autoComplete="username"
              className="rounded-lg border border-[rgba(92,76,66,0.2)] bg-(--haelka-white-beige) px-3 py-2 text-(--haelka-ink) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm text-(--haelka-ink)">
            Şifre
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="rounded-lg border border-[rgba(92,76,66,0.2)] bg-(--haelka-white-beige) px-3 py-2 text-(--haelka-ink) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
            />
          </label>

          {state?.error ? (
            <p className="text-sm text-red-600">{state.error}</p>
          ) : null}

          <button
            type="submit"
            disabled={isPending}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-(--haelka-peanut) px-5 py-2.5 text-sm font-semibold text-white transition-opacity duration-300 hover:opacity-90 disabled:opacity-60"
          >
            {isPending ? "Giriş yapılıyor…" : "Giriş yap"}
          </button>
        </form>
      </div>
    </main>
  );
}
