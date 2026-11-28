"use client";

import { useState, type ComponentProps } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ViewIcon, ViewOffIcon } from "@hugeicons/core-free-icons";

type HugeIcon = ComponentProps<typeof HugeiconsIcon>["icon"];

interface AuthInputProps {
  id: string;
  label: string;
  icon: HugeIcon;
  type?: "text" | "email" | "password";
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
  minLength?: number;
}

export function AuthInput({
  id, label, icon, type = "text", value, onChange, placeholder, autoComplete, minLength,
}: AuthInputProps) {
  const isPassword = type === "password";
  const [show, setShow] = useState(false);

  return (
    <div className="space-y-1">
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-on-surface"
      >
        {label}
      </label>
      <div className="relative flex items-center bg-gray-50 rounded-lg border border-outline-variant focus-within:border-primary transition-all">
        <HugeiconsIcon
          icon={icon}
          size={18}
          className="absolute left-3 text-outline pointer-events-none"
        />
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full bg-transparent py-2.5 pl-10 text-sm rounded-lg focus:outline-none ${isPassword ? "pr-10" : "pr-3.5"}`}
        />
        {isPassword && (
          <button
            type="button"
            aria-label={show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            onClick={() => setShow((v) => !v)}
            className="absolute right-1 w-9 h-9 flex items-center justify-center text-outline hover:text-on-surface cursor-pointer"
          >
            <HugeiconsIcon icon={show ? ViewOffIcon : ViewIcon} size={18} />
          </button>
        )}
      </div>
    </div>
  );
}