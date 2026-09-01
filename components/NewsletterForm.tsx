"use client";

import { useActionState, type FormEvent } from "react";
import Link from "next/link";
import {
  subscribeNewsletterAction,
  type NewsletterFormState,
} from "@/app/actions/newsletter";
import { useLanguage } from "@/components/LanguageProvider";
import { useEmailField } from "@/hooks/use-email-field";
import { useNameField } from "@/hooks/use-name-field";

export default function NewsletterForm() {
  const { messages } = useLanguage();
  const [state, formAction, isPending] = useActionState<
    NewsletterFormState,
    FormData
  >(subscribeNewsletterAction, undefined);
  const email = useEmailField();
  const name = useNameField();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    email.markTouched();
    name.markTouched();
    if (!email.isValid || !name.isValid) {
      event.preventDefault();
    }
  }

  if (state?.status === "success") {
    return (
      <p className="mt-6 rounded-xl border border-[rgba(92,76,66,0.14)] bg-[rgba(255,255,255,0.5)] px-5 py-4 text-base font-medium text-(--haelka-ink)">
        {messages.home.newsletter.successMessage}
      </p>
    );
  }

  const [suggestionBefore, suggestionAfter] =
    messages.home.newsletter.emailSuggestionTemplate.split("{suggestion}");

  const errorMessage = name.isInvalid
    ? messages.home.newsletter.invalidNameError
    : email.isInvalid
      ? messages.home.newsletter.invalidEmailError
      : state?.status === "error"
        ? state.code === "invalid_email"
          ? messages.home.newsletter.invalidEmailError
          : state.code === "invalid_name"
            ? messages.home.newsletter.invalidNameError
            : state.code === "consent_required"
              ? messages.home.newsletter.consentRequiredError
              : state.code === "rate_limited"
                ? messages.home.newsletter.rateLimitedError
                : messages.home.newsletter.genericError
        : null;

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      className="mt-6 flex flex-col gap-4"
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="newsletter-name">
          {messages.home.newsletter.nameLabel}
        </label>
        <input
          id="newsletter-name"
          type="text"
          name="firstName"
          required
          value={name.value}
          onChange={name.onChange}
          onBlur={name.onBlur}
          aria-invalid={name.isInvalid}
          placeholder={messages.home.newsletter.namePlaceholder}
          className={`w-full flex-1 rounded-full border bg-(--haelka-white-beige) px-5 py-3 text-(--haelka-ink) focus:outline-none focus-visible:ring-2 ${
            name.isInvalid
              ? "border-red-500 focus-visible:ring-red-500"
              : "border-[rgba(92,76,66,0.2)] focus-visible:ring-(--haelka-peanut)"
          }`}
        />
        <label className="sr-only" htmlFor="newsletter-email">
          {messages.home.newsletter.emailLabel}
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          required
          value={email.value}
          onChange={email.onChange}
          onBlur={email.onBlur}
          aria-invalid={email.isInvalid}
          placeholder={messages.home.newsletter.emailPlaceholder}
          className={`w-full flex-1 rounded-full border bg-(--haelka-white-beige) px-5 py-3 text-(--haelka-ink) focus:outline-none focus-visible:ring-2 ${
            email.isInvalid
              ? "border-red-500 focus-visible:ring-red-500"
              : "border-[rgba(92,76,66,0.2)] focus-visible:ring-(--haelka-peanut)"
          }`}
        />
        <button
          type="submit"
          disabled={isPending || email.isInvalid || name.isInvalid}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-(--haelka-peanut) px-6 py-3 text-sm font-semibold text-white transition-opacity duration-300 hover:opacity-90 disabled:opacity-60"
        >
          {isPending
            ? messages.home.newsletter.submitPendingLabel
            : messages.home.newsletter.submitLabel}
        </button>
      </div>

      {email.suggestion ? (
        <p className="flex items-center gap-2 text-sm text-(--haelka-ink-soft)">
          <span>
            {suggestionBefore}
            <button
              type="button"
              onClick={email.applySuggestion}
              className="font-semibold text-(--haelka-ink) underline underline-offset-2 hover:text-(--haelka-peanut)"
            >
              {email.suggestion}
            </button>
            {suggestionAfter}
          </span>
          <button
            type="button"
            onClick={email.dismissSuggestion}
            aria-label={messages.home.newsletter.emailSuggestionDismissAriaLabel}
            className="text-(--haelka-ink-soft) hover:text-(--haelka-ink) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
          >
            ×
          </button>
        </p>
      ) : null}

      <label className="flex items-start gap-2.5 text-sm text-(--haelka-ink-soft)">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-[rgba(92,76,66,0.3)] text-(--haelka-peanut) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)"
        />
        <span>
          {messages.home.newsletter.consentTextBeforeLink}
          <Link
            href="/kvkk-aydinlatma-metni"
            target="_blank"
            className="font-semibold text-(--haelka-ink) underline underline-offset-2 hover:text-(--haelka-peanut)"
          >
            {messages.home.newsletter.consentLinkText}
          </Link>
          {messages.home.newsletter.consentTextAfterLink}
        </span>
      </label>

      {errorMessage ? (
        <p className="text-sm text-red-600">{errorMessage}</p>
      ) : null}
    </form>
  );
}
