import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { Species } from "./model";

export function Compose({
  flower,
  confirm,
}: {
  flower: Species;
  confirm: () => void;
}) {
  const [signed, setSigned] = useState(false);
  const [error, setError] = useState<"message" | "signature">();
  return (
    <>
      <DialogTitle>Plant a {flower}</DialogTitle>
      <DialogDescription>
        Try a fictional note. This preview discards your words and name without
        sending them.
      </DialogDescription>
      <form
        autoComplete="off"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          const form = event.currentTarget;
          for (const key of signed
            ? (["message", "signature"] as const)
            : (["message"] as const)) {
            const field = form.elements.namedItem(key) as
              HTMLTextAreaElement | HTMLInputElement;
            if (!field.value.trim() || field.value.length > field.maxLength) {
              setError(key);
              field.focus();
              return;
            }
          }
          form.reset();
          confirm();
        }}
      >
        <FieldGroup>
          <Field data-invalid={error === "message"}>
            <FieldLabel htmlFor="message">
              Your message (up to 500 characters)
            </FieldLabel>
            <Textarea
              id="message"
              name="message"
              required
              maxLength={500}
              spellCheck={false}
              aria-invalid={error === "message"}
              aria-describedby={error === "message" ? "note-error" : undefined}
              placeholder="I still remember…"
              onChange={() => setError(undefined)}
            />
            {error === "message" ? (
              <FieldError id="note-error">
                Write a few words before planting.
              </FieldError>
            ) : null}
          </Field>
          <label className="flex min-h-11 items-center gap-3 text-base">
            <input
              type="checkbox"
              className="size-5 accent-primary"
              checked={signed}
              onChange={(e) => {
                setSigned(e.target.checked);
                setError(undefined);
              }}
            />
            Sign my note {signed ? "" : "(currently anonymous)"}
          </label>
          {signed ? (
            <Field data-invalid={error === "signature"}>
              <FieldLabel htmlFor="signature">Your name</FieldLabel>
              <Input
                id="signature"
                name="signature"
                required
                maxLength={48}
                spellCheck={false}
                aria-invalid={error === "signature"}
                aria-describedby={
                  error === "signature" ? "name-error" : undefined
                }
                onChange={() => setError(undefined)}
              />
              {error === "signature" ? (
                <FieldError id="name-error">
                  Add a name or leave your note anonymous.
                </FieldError>
              ) : null}
            </Field>
          ) : null}
          <Button type="submit">Plant in preview</Button>
        </FieldGroup>
      </form>
    </>
  );
}
