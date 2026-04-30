import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-4 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-muted-foreground">
          DSFD Congress
        </p>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          International Congress in Balneário Camboriú
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Official congress website. Soon you will find event information,
          sponsors, schedule and app download links here.
        </p>

        <div className="mt-8 flex gap-3">
          <Button>
            <Link href="/login">Admin access</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
