import type { Metadata, Viewport } from "next";
import { createClient } from "@/lib/supabase/server";
import AdminShell from "@/components/admin/AdminShell";
import PwaProvider from "@/components/admin/pwa/PwaProvider";
import ToastProvider from "@/components/admin/toast/ToastProvider";

export const metadata: Metadata = {
  title: { absolute: "Oda Source Admin" },
  description:
    "Espace de gestion ODA Sources : partenaires, projets, clients, contenus et newsletter.",
  applicationName: "Oda Source Admin",
  // Manifest dédié : c'est lui qui rend l'espace admin installable sous le nom « Oda Source Admin ».
  manifest: "/pwa/admin.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Oda Admin",
    statusBarStyle: "default",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#01215B",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <PwaProvider>
      {/* Capte l'offre d'installation du navigateur dès le chargement : Chrome ne
          l'envoie qu'une fois, souvent avant que l'interface soit prête. */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__odaInstall=e;window.dispatchEvent(new Event('oda-install-ready'))});",
        }}
      />
      <ToastProvider>
        <AdminShell user={user ? { email: user.email ?? "" } : null}>
          {children}
        </AdminShell>
      </ToastProvider>
    </PwaProvider>
  );
}
