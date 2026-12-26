import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";

export const waitlistEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Please enter your email address.")
  .max(255, "That email address is too long.")
  .email("That doesn't look like a valid email address.");

export type WaitlistResult = { ok: true; already: boolean } | { ok: false; message: string };

/** Saves an email to the waitlist. An email that is already saved counts as joined. */
export async function joinWaitlist(rawEmail: string): Promise<WaitlistResult> {
  const parsed = waitlistEmailSchema.safeParse(rawEmail);
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Please check your email." };
  }

  const { error } = await supabase.from("waitlist_subscribers").insert({ email: parsed.data });
  if (!error) return { ok: true, already: false };
  if (error.code === "23505") return { ok: true, already: true };

  console.error("Waitlist sign-up failed", error.code, error.message);
  return { ok: false, message: "We couldn't save your email just now. Please try again." };
}
