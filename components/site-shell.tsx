import Link from "next/link";
import { BrainCircuit, Library, Search, Sparkles, Target, TimerReset, Wrench } from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/diagnose", label: "Diagnose", icon: BrainCircuit },
  { href: "/similar", label: "Similar", icon: Sparkles },
  { href: "/weakness", label: "Weakness", icon: Target },
  { href: "/library", label: "Library", icon: Library },
  { href: "/triggers", label: "Triggers", icon: Search },
  { href: "/recognition", label: "Recognition", icon: TimerReset },
  { href: "/settings", label: "Settings", icon: Wrench },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-xl">
      <div className="container flex min-h-16 items-center justify-between gap-4 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label="P3 Diagnosis Engine home">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <BrainCircuit className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold leading-none">P3 Diagnosis Engine</p>
            <p className="hidden text-xs text-muted-foreground sm:block">Reverse-engineer examiner thinking.</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {nav.map((item) => (
            <Button key={item.href} asChild variant="ghost" size="sm">
              <Link href={item.href}>
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            </Button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="hidden sm:inline-flex">9709 P3</Badge>
          <ThemeToggle />
        </div>
      </div>
      <nav className="container flex gap-2 overflow-x-auto pb-3 lg:hidden" aria-label="Mobile navigation">
        {nav.map((item) => (
          <Button key={item.href} asChild variant="outline" size="sm" className="shrink-0">
            <Link href={item.href}>
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          </Button>
        ))}
      </nav>
    </header>
  );
}

export function PageFrame({ children }: { children: React.ReactNode }) {
  return <main className="container py-10 md:py-14">{children}</main>;
}
