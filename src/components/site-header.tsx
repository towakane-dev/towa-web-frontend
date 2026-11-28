"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { authClient } from "../lib/auth-client";
import Logo from "../assets/logo.webp";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  User02Icon,
  Logout02Icon,
  Ticket02Icon,
} from "@hugeicons/core-free-icons";
import { NotificationBell } from "@/features/notifications/components/notification-bell";

export function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  if (
    pathname.startsWith("/movies/") ||
    pathname.startsWith("/sign-") ||
    pathname.startsWith("/order") ||
    pathname.startsWith("/orders") ||
    pathname.startsWith("/notifications")
  ) {
    return null;
  }

  async function handleLogout() {
    try {
      setIsLoggingOut(true);
      await authClient.signOut();
      router.push("/sign-in");
      router.refresh();
    } catch (error) {
      console.error("Gagal keluar:", error);
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-50 pt-safe bg-surface-container-lowest/95 backdrop-blur-xl border-b border-outline-variant/50 shadow-sm">
      <div className="h-16 md:h-20 px-margin flex items-center justify-between gap-space-sm mx-auto w-full max-w-2xl lg:max-w-6xl">
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <Image src={Logo} alt="towa" className="h-9 w-9 md:h-10 md:w-10 object-contain" />
          <span className="text-headline-md md:text-headline-lg font-black tracking-tight text-on-surface lowercase">
            towa
          </span>
        </Link>

        <div className="flex items-center gap-space-sm shrink-0">
          <NotificationBell isAuthenticated={Boolean(session)} />

          {isPending ? null : session ? (
            <div className="relative group">
              <button
                type="button"
                aria-label="Menu Pengguna"
                className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer"
              >
                <HugeiconsIcon
                  icon={User02Icon}
                  size={20}
                  strokeWidth={1.5}
                  color="currentColor"
                />
              </button>

              {/* Dropdown menu saat di-hover */}
              <div className="absolute right-0 top-full pt-2 w-52 invisible opacity-0 -translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 z-50">
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-1.5 overflow-hidden">
                  {session.user && (
                    <div className="px-3 py-2 border-b border-gray-100 mb-1">
                      <p className="text-label-md font-bold text-gray-900 truncate">
                        {session.user.name || "Pengguna"}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {session.user.email}
                      </p>
                    </div>
                  )}

                  <Link
                    href="/orders"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-label-md font-medium text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                  >
                    <HugeiconsIcon
                      icon={Ticket02Icon}
                      size={18}
                      strokeWidth={1.5}
                      color="currentColor"
                    />
                    <span>Pesanan Saya</span>
                  </Link>

                  <Link
                    href="/profile"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-label-md font-medium text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                  >
                    <HugeiconsIcon
                      icon={User02Icon}
                      size={18}
                      strokeWidth={1.5}
                      color="currentColor"
                    />
                    <span>Profil</span>
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-label-md font-medium text-error hover:bg-red-50 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <HugeiconsIcon
                      icon={Logout02Icon}
                      size={18}
                      strokeWidth={1.5}
                      color="currentColor"
                    />
                    <span>{isLoggingOut ? "Keluar..." : "Keluar"}</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link
              href="/sign-in"
              className="px-5 py-2 md:px-6 md:py-2.5 rounded-full bg-primary text-on-primary text-sm font-bold transition-colors hover:bg-primary-container"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
