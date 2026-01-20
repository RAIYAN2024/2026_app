import { useCallback } from "react";

export const useNumericTextInput = () => {
  const sanitize = (value: string) => value.replace(/[^\d]/g, "");

  const onBeforeInput = useCallback((e: React.FormEvent<HTMLInputElement>) => {
    const event = e as unknown as InputEvent;
    if (event.data && /\D/.test(event.data)) {
      e.preventDefault();
    }
  }, []);

  const onChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const clean = sanitize(e.target.value);
    if (clean !== e.target.value) {
      e.target.value = clean;
    }
  }, []);

  const onPaste = useCallback((e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text");
    const clean = sanitize(pasted);

    const input = e.target as HTMLInputElement;
    const start = input.selectionStart ?? 0;
    const end = input.selectionEnd ?? 0;

    input.value = input.value.slice(0, start) + clean + input.value.slice(end);

    input.setSelectionRange(start + clean.length, start + clean.length);
  }, []);

  const onKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (["e", "E", "+", "-", ".", ","].includes(e.key)) {
      e.preventDefault();
    }
  }, []);

  return {
    type: "text" as const,
    inputMode: "numeric" as const,
    autoComplete: "one-time-code",
    onBeforeInput,
    onChange,
    onPaste,
    onKeyDown,
  };
};
