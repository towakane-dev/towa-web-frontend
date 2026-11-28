"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MailIcon, LockIcon } from "@hugeicons/core-free-icons";
import { authClient } from "@/lib/auth-client";
import { useGoogleSignIn } from "../hooks/use-google-sign-in";
import { AuthSplitLayout } from "../components/auth-split-layout";
import { AuthErrorBanner } from "../components/auth-error-banner";
import { AuthInput } from "../components/auth-input";
import { AuthDivider } from "../components/auth-divider";
import { GoogleButton } from "../components/auth-google-button";
import { AuthSubmitButton } from "../components/auth-submit-button";
import { AuthFooterLink } from "../components/auth-footer-link";

export function SignInPage() {
  const router = useRouter();
  const {
    signInWithGoogle,
    loading: googleLoading,
    error: googleError,
  } = useGoogleSignIn();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function getNextPath() {
    const next = new URLSearchParams(window.location.search).get("next");
    return next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { error: authError } = await authClient.signIn.email({
      email,
      password,
      rememberMe,
    });

    if (authError) {
      setError(authError.message ?? "Gagal masuk, coba lagi.");
      setLoading(false);
      return;
    }

    router.push(getNextPath());
    router.refresh();
  }

  return (
    <AuthSplitLayout
      ariaLabel="Formulir Masuk towa"
      title="Yuk masuk dulu!"
      subtitle="Pesan tiket bioskop favoritmu dan nikmati film terbaik hari ini."
    >
      <form onSubmit={handleSubmit} className="space-y-3">
        <AuthErrorBanner message={error ?? googleError} />

        <AuthInput
          id="email"
          label="Email"
          icon={MailIcon}
          type="email"
          autoComplete="username"
          placeholder="Masukkan email kamu"
          value={email}
          onChange={setEmail}
        />
        <AuthInput
          id="password"
          label="Kata Sandi"
          icon={LockIcon}
          type="password"
          autoComplete="current-password"
          placeholder="Masukkan kata sandi kamu"
          value={password}
          onChange={setPassword}
        />

        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-space-sm cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            />
            <span className="text-xs font-medium text-on-surface-variant">
              Ingat saya
            </span>
          </label>
          <span className="text-xs font-semibold text-primary opacity-50 cursor-not-allowed">
            Lupa Kata Sandi?
          </span>
        </div>

        <AuthSubmitButton text="Masuk Sekarang" loading={loading} />
      </form>

      <AuthFooterLink
        question="Belum punya akun?"
        linkLabel="Daftar Sekarang"
        href="/sign-up"
      />

      <AuthDivider label="atau dengan" />

      <GoogleButton
        text="Login dengan Google"
        loading={googleLoading}
        onClick={() => signInWithGoogle(getNextPath())}
      />
    </AuthSplitLayout>
  );
}

export default SignInPage;
