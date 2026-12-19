import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Compass className="h-6 w-6" />
      </div>
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
        The workspace route you are looking for does not exist in NebulaOne.
      </p>
      <Button asChild className="mt-5">
        <Link href="/dashboard">Return to Dashboard</Link>
      </Button>
    </div>
  );
}
