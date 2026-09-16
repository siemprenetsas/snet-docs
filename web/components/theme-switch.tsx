"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useSyncExternalStore, type ComponentProps } from "react";
import { useTheme } from "fumadocs-ui/provider/base";
import { cn } from "@/lib/cn";

const themes = [
  { value: "system", label: "Sistema", Icon: Monitor },
  { value: "light", label: "Claro", Icon: Sun },
  { value: "dark", label: "Oscuro", Icon: Moon },
] as const;

export function ThemeSwitch({ className, ...props }: ComponentProps<"div">) {
  const { setTheme, theme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  if (!mounted) {
    return (
      <div
        {...props}
        className={cn("snet-theme-switch", className)}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      {...props}
      className={cn("snet-theme-switch", className)}
      role="group"
      aria-label="Apariencia"
    >
      {themes.map(({ value, label, Icon }) => {
        const active = theme === value;

        return (
          <button
            key={value}
            type="button"
            aria-label={label}
            aria-pressed={active}
            className={cn("snet-theme-switch-btn", active && "is-active")}
            onClick={() => setTheme(value)}
          >
            <Icon aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
