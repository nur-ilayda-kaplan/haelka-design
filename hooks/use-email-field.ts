"use client";

import { useState, type ChangeEvent } from "react";
import { isValidEmail, suggestEmailCorrection } from "@/lib/validation";

// Shared behavior for every email input in the app: validates on blur, then
// live on every keystroke afterwards, so the error appears once the user
// has had a chance to finish typing and clears itself the moment the
// address becomes valid.
export function useEmailField(initialValue = "") {
  const [value, setValue] = useState(initialValue);
  const [touched, setTouched] = useState(false);
  const [suggestionDismissed, setSuggestionDismissed] = useState(false);

  const trimmed = value.trim();
  const isValid = trimmed.length === 0 || isValidEmail(trimmed);
  const isInvalid = touched && !isValid;
  // Only offer a typo fix once the address is otherwise well-formed — a
  // suggestion, never a blocker, so it doesn't fire on a half-typed email.
  const suggestion =
    !suggestionDismissed && isValid && trimmed.length > 0
      ? suggestEmailCorrection(trimmed)
      : null;

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    setValue(event.target.value);
    setSuggestionDismissed(false);
  }

  function onBlur() {
    setTouched(true);
  }

  function markTouched() {
    setTouched(true);
  }

  function applySuggestion() {
    if (!suggestion) {
      return;
    }
    setValue(suggestion);
    setSuggestionDismissed(true);
  }

  function dismissSuggestion() {
    setSuggestionDismissed(true);
  }

  function reset() {
    setValue(initialValue);
    setTouched(false);
    setSuggestionDismissed(false);
  }

  return {
    value,
    isValid,
    isInvalid,
    suggestion,
    onChange,
    onBlur,
    markTouched,
    applySuggestion,
    dismissSuggestion,
    reset,
  };
}
