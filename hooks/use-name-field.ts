"use client";

import { useState, type ChangeEvent } from "react";
import { isValidFirstName } from "@/lib/validation";

// Mirrors use-email-field's touched/validate-on-blur behavior for the first
// name input: no error until the user has left the field, then live
// validation on every keystroke afterwards.
export function useNameField(initialValue = "") {
  const [value, setValue] = useState(initialValue);
  const [touched, setTouched] = useState(false);

  const trimmed = value.trim();
  // Empty is left to the input's `required` attribute; this only flags a
  // non-empty value that's still too short, matching use-email-field.
  const isValid = trimmed.length === 0 || isValidFirstName(trimmed);
  const isInvalid = touched && !isValid;

  function onChange(event: ChangeEvent<HTMLInputElement>) {
    setValue(event.target.value);
  }

  function onBlur() {
    setTouched(true);
  }

  function markTouched() {
    setTouched(true);
  }

  function reset() {
    setValue(initialValue);
    setTouched(false);
  }

  return {
    value,
    isValid,
    isInvalid,
    onChange,
    onBlur,
    markTouched,
    reset,
  };
}
