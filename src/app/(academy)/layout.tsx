import { AppShell } from "@/components/layout/app-shell";

export default function AcademyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
