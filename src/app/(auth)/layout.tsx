import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/server-session";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default async function AuthLayout({ children }: AuthLayoutProps) {
  const session = await getServerSession();
  if (session) {
    redirect("/");
  }

  return children;
}
