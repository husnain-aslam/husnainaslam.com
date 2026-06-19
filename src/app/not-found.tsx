import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6">
      <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground mb-4">
        404
      </p>
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-editorial mb-4">
        Page not found
      </h1>
      <p className="text-muted-foreground mb-8 text-center max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Button asChild variant="secondary">
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>
      </Button>
    </div>
  );
}
