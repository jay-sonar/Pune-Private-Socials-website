import { LoginForm } from "@/components/login-form";

export default function LoginPage({ searchParams }: { searchParams: { pending?: string } }) {
  return (
    <main className="px-4 py-12">
      <LoginForm pending={searchParams.pending === "1"} />
    </main>
  );
}
