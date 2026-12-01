"use client";

import { Sun, Moon, Monitor } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTheme } from "@/hooks/use-theme";
import { useState, useEffect } from "react";

const options = [
  { value: "light" as const, icon: Sun, label: "Light" },
  { value: "dark" as const, icon: Moon, label: "Dark" },
  { value: "system" as const, icon: Monitor, label: "System" },
];

const ThemeToggle = ({ placement = "floating" }: { placement?: "floating" | "menu" }) => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const compactMenu = placement === "menu";

  useEffect(() => {
    setMounted(true);
  }, []);

  const position = compactMenu ? "inline-flex w-fit" : "fixed bottom-6 left-6 z-50";
  const display = !compactMenu && (pathname === "/" || pathname === "/services" || pathname === "/services/govt-tender" || pathname === "/services/it-solution") ? "hidden lg:flex" : "flex";
  const frame = compactMenu ? position : display + " " + position;
  const surface = frame + " items-center gap-1 rounded-2xl border border-border/50 bg-background/80 p-1.5 backdrop-blur-2xl";

  if (!mounted) {
    return <div aria-hidden="true" className={surface + " h-[46px] w-[114px]"} />;
  }

  return (
    <div role="group" aria-label="Color theme" className={surface + (compactMenu ? "" : " shadow-xl")}>
      {options.map(({ value, icon: Icon, label }) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          data-home-control=""
          aria-pressed={theme === value}
          aria-label={label}
          title={label}
          className={(compactMenu ? "grid size-11 place-items-center " : "p-2 ") +
            "rounded-xl transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary " +
            (theme === value ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground")}
        >
          <Icon aria-hidden="true" className="size-4" />
        </button>
      ))}
    </div>
  );
};

export default ThemeToggle;
