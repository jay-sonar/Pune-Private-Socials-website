"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/button";
import { Field, FormCard } from "@/components/forms";

export function LoginForm({ pending = false }: { pending?: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");

  async function submit(formData: FormData) {
    setError("");
    const res = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false
    });

    if (res?.error === "PENDING_VERIFICATION") {
      setError("Your profile is submitted but not verified yet. Admin approval is required before login.");
      return;
    }

    if (res?.error) {
      setError("Invalid email or password.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <FormCard>
      <h1 className="mb-2 text-3xl font-black">Member login</h1>
      <p className="mb-6 text-white/65">Only verified members can access the private dashboard.</p>

      {pending && (
        <div className="mb-5 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100">
          Your signup request was submitted. Please wait for admin verification before logging in.
        </div>
      )}

      <form action={submit} className="space-y-4">
        <Field label="Email"><input className="input" name="email" type="email" required /></Field>
        <Field label="Password"><input className="input" name="password" type="password" required /></Field>
        {error && <p className="text-sm text-rose-300">{error}</p>}
        <Button type="submit" className="w-full">Login</Button>
      </form>

      <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-white/70">
        New to Pune Private Socials?{" "}
        <Link className="font-semibold text-neon hover:text-pink-300" href="/register">
          Apply for membership
        </Link>
      </div>
    </FormCard>
  );
}
