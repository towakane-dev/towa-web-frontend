import { AuthHeader } from "./auth-header";
import { AuthVisualPanel } from "./auth-visual-panel";

interface AuthSplitLayoutProps {
  ariaLabel: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthSplitLayout({
  ariaLabel,
  title,
  subtitle,
  children,
}: AuthSplitLayoutProps) {
  return (
    <main className="relative overflow-hidden min-h-screen w-full flex flex-col bg-surface-container-lowest md:grid md:grid-cols-2">
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute left-1/2 top-7 bottom-7 -translate-x-1/2 z-10 border-l-[6px] border-dashed border-primary"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-black"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 z-20 w-14 h-14 rounded-full bg-black"
      />
      <AuthVisualPanel />

      <section
        aria-label={ariaLabel}
        className="relative flex flex-1 flex-col justify-between bg-surface-container-lowest overflow-hidden min-h-screen"
      >
        <div className="relative z-10 md:hidden">
          <AuthHeader />
        </div>

        <div className="relative z-10 w-full max-w-lg mx-auto my-auto px-gutter py-space-md sm:px-8">
          <div className="text-center mb-space-lg">
            <h1 className="text-xl sm:text-2xl font-extrabold text-on-surface tracking-tight">
              {title}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-on-surface-variant/80 leading-relaxed max-w-sm mx-auto">
              {subtitle}
            </p>
          </div>

          {children}
        </div>

        <footer className="relative z-10 text-center text-xs text-outline py-space-md">
          <div className="flex items-center justify-center gap-1.5 font-medium">
            <span className="text-secondary-container" aria-hidden="true">
              ★
            </span>
            <span>© 2026 towa Cinema</span>
          </div>
        </footer>
      </section>
    </main>
  );
}
