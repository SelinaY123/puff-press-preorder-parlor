import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { joinWaitlist } from "@/lib/waitlist";

type Status = "idle" | "saving" | "joined" | "already" | "error";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("saving");
    const result = await joinWaitlist(email);
    if (result.ok) {
      setStatus(result.already ? "already" : "joined");
      setEmail("");
    } else {
      setStatus("error");
      setMessage(result.message);
    }
  }

  if (status === "joined" || status === "already") {
    return (
      <div role="status" className="rounded-2xl bg-card px-6 py-7 text-center shadow-soft">
        <p className="font-serif text-2xl">
          {status === "joined" ? "You're on the list ✨" : "You're already on the list ✨"}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          We'll email you first about Batch 1 drops & secret charms.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="waitlist-email" className="sr-only">
          Email address
        </label>
        <Input
          id="waitlist-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          maxLength={255}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "waitlist-error" : undefined}
          className="h-12 rounded-full border-input bg-card px-5 text-base"
        />
        <Button
          type="submit"
          disabled={status === "saving"}
          className="h-12 shrink-0 rounded-full px-7 text-sm font-medium tracking-wide"
        >
          {status === "saving" ? "Joining…" : "Join the list"}
        </Button>
      </div>
      {status === "error" && (
        <p id="waitlist-error" role="alert" className="text-sm text-destructive">
          {message}
        </p>
      )}
    </form>
  );
}
