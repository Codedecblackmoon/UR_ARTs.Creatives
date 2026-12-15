import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6 bg-background">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="space-y-2">
          <h1 className="font-display text-7xl font-extrabold text-primary">404</h1>
          <div className="h-0.5 w-16 bg-border mx-auto" />
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-2xl font-bold uppercase text-foreground">
            Page Not Found
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The page you&apos;re looking for could not be found.
          </p>
        </div>

        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 text-sm font-semibold text-primary-foreground bg-primary rounded-full transition-transform hover:scale-105"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
