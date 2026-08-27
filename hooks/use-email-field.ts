"use client";

import { useState, type ChangeEvent } from "react";
import { isValidEmail } from "@/lib/validation";

// Shared behavior for every email input in the app: validates on blur, then
// live on every keystroke afterwards, so the error appears once the user
// has had a chance to finish typing and clears itself the moment the
// address becomes valid.
export function useEmailField(initialValue = "") {
  const [value, setValue] = useState(initialValue);
  const [touched, setTouched] = useState(false);

  const trimmed = value.trim();
  const isValid = trimmed.length === 0 || isValidEmail(trimmed);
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

  return { value, isValid, isInvalid, onChange, onBlur, markTouched, reset };
}
