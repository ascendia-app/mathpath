import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="container py-14">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="mt-6 h-44 w-full" />
      <Skeleton className="mt-4 h-28 w-full" />
    </main>
  );
}
