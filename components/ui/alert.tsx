import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type AlertVariant = "default" | "success" | "error";

const variantClasses: Record<AlertVariant, string> = {
  default: "border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100",
  success: "border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-100",
  error: "border-red-200 bg-red-50 text-red-950 dark:border-red-900 dark:bg-red-950 dark:text-red-100",
};

export function Alert({
  title,
  description,
  icon,
  variant = "default",
  className,
}: {
  title: string;
  description?: string;
  icon?: ReactNode;
  variant?: AlertVariant;
  className?: string;
}) {
  return (
    <div className={cn("flex gap-3 rounded-xl border p-4", variantClasses[variant], className)} role={variant === "error" ? "alert" : "status"}>
      {icon ? <div className="mt-0.5 shrink-0">{icon}</div> : null}
      <div>
        <p className="text-sm font-semibold">{title}</p>
        {description ? <p className="mt-1 text-sm opacity-80">{description}</p> : null}
      </div>
    </div>
  );
}
