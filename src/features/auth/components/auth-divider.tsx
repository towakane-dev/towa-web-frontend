export function AuthDivider({ label }: { label: string }) {
  return (
    <div className="relative my-space-md flex items-center justify-center">
      <div className="w-full h-[1px] bg-outline-variant" />
      <span className="absolute bg-surface-container-lowest px-3 text-xs text-outline">
        {label}
      </span>
    </div>
  );
}