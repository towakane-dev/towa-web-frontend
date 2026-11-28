import Link from "next/link";

export function AuthFooterLink({
  question,
  linkLabel,
  href,
}: {
  question: string;
  linkLabel: string;
  href: string;
}) {
  return (
    <p className="mt-space-md text-center text-xs text-on-surface-variant">
      {question}{" "}
      <Link href={href} className="text-primary font-bold hover:underline">
        {linkLabel}
      </Link>
    </p>
  );
}