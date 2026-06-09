"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/button";
import { Field, FormCard } from "@/components/forms";

export function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function submit(formData: FormData) {
    setError("");
    const body = Object.fromEntries(formData);
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "Signup request failed");
      return;
    }

    router.push("/login?pending=1");
  }

  return (
    <FormCard>
      <h1 className="mb-2 text-3xl font-black">Apply for membership</h1>
      <p className="mb-6 text-white/65">
        New profiles are not activated immediately. Admin verification is required before you can log in or request invites.
      </p>

      <form action={submit} className="grid gap-4 sm:grid-cols-2">
        <Field label="Name"><input className="input" name="name" required /></Field>
        <Field label="Email"><input className="input" name="email" type="email" required /></Field>
        <Field label="Password"><input className="input" name="password" type="password" minLength={8} required /></Field>
        <Field label="Phone"><input className="input" name="phone" required /></Field>
        <Field label="Age"><input className="input" name="age" type="number" min={18} required /></Field>
        <Field label="Gender"><input className="input" name="gender" required /></Field>
        <Field label="Instagram ID"><input className="input" name="instagram" placeholder="@username" /></Field>
        <Field label="Area in Pune"><input className="input" name="area" required /></Field>
        <Field label="Student / Working">
          <select className="input" name="occupation" required>
            <option>Student</option>
            <option>Working</option>
          </select>
        </Field>
        <label className="flex items-center gap-3 text-sm text-white/75 sm:col-span-2">
          <input required type="checkbox" /> I confirm I am 18+ and will follow platform and host rules.
        </label>
        {error && <p className="text-sm text-rose-300 sm:col-span-2">{error}</p>}
        <Button className="sm:col-span-2" type="submit">Submit for verification</Button>
      </form>

      <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-white/70">
        Already verified?{" "}
        <Link className="font-semibold text-neon hover:text-pink-300" href="/login">
          Login here
        </Link>
      </div>
    </FormCard>
  );
}
