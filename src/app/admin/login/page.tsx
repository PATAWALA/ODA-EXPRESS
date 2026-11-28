import { createClient } from "@/lib/supabase/server";
import LoginForm from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  const { redirect } = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // N'accepte que des chemins internes pour éviter une redirection ouverte.
  const safeRedirect =
    redirect && redirect.startsWith("/admin") && !redirect.startsWith("//")
      ? redirect
      : "/admin";

  return <LoginForm redirectTo={safeRedirect} hasSession={Boolean(user)} />;
}
